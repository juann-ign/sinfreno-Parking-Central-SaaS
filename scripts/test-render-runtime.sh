#!/bin/sh
# Smoke test of the production image on a private network with a local TLS database.
set -eu
image=${1:?Pass a production backend image built from the candidate}
work=$(mktemp -d)
mount_dir=$work
if command -v cygpath >/dev/null 2>&1; then mount_dir=$(cygpath -am "$work"); fi
id="sinfreno-render-qa-$(openssl rand -hex 10)"
db_host="ep-qa.region.aws.neon.tech"
docker_qa() { MSYS_NO_PATHCONV=1 docker --context desktop-linux "$@"; }
cleanup() {
    # Only identities created by this invocation are eligible for cleanup.
    if [ -n "${api_id:-}" ]; then docker_qa rm -f "$api_id" >/dev/null; fi
    if [ -n "${db_id:-}" ]; then docker_qa rm -f "$db_id" >/dev/null; fi
    if [ -n "${net_id:-}" ]; then docker_qa network rm "$net_id" >/dev/null; fi
    rm -f "$work/db.key" "$work/db.crt"
    rmdir "$work"
}
trap cleanup EXIT
MSYS_NO_PATHCONV=1 openssl req -new -x509 -newkey rsa:2048 -nodes -days 1 -subj "/CN=$db_host" \
    -addext "subjectAltName=DNS:$db_host" -keyout "$mount_dir/db.key" -out "$mount_dir/db.crt" 2>/dev/null
chmod 644 "$work/db.crt"
net_id=$(docker_qa network create --internal "$id")
POSTGRES_PASSWORD=$(openssl rand -hex 24)
export POSTGRES_PASSWORD
db_id=$(docker_qa run -d --network "$id" --network-alias "$db_host" \
    --tmpfs /var/lib/postgresql/data -e POSTGRES_PASSWORD -e POSTGRES_DB=fixture \
    -v "$mount_dir:/qa:ro" --entrypoint sh postgres:15-alpine -ec '
        cp /qa/db.key /tmp/db.key && cp /qa/db.crt /tmp/db.crt
        chown postgres:postgres /tmp/db.key && chmod 600 /tmp/db.key
        exec docker-entrypoint.sh postgres -c ssl=on -c ssl_key_file=/tmp/db.key -c ssl_cert_file=/tmp/db.crt')
for attempt in $(seq 1 30); do
    if docker_qa exec "$db_id" pg_isready -h 127.0.0.1 -d fixture >/dev/null; then break; fi
    sleep 1
done
DATABASE_URL="postgresql://postgres:$POSTGRES_PASSWORD@$db_host/fixture?sslmode=verify-full&sslrootcert=/tmp/db.crt"
SECRET_KEY=$(openssl rand -hex 48)
export DATABASE_URL SECRET_KEY
api_id=$(docker_qa run -d --network "$id" --network-alias api \
    -e DATABASE_URL -e SECRET_KEY -e RENDER=true -e APP_ENV=production -e PORT=10001 \
    -e 'FORWARDED_ALLOW_IPS=*' -e WEB_CONCURRENCY=2 \
    -e AUTH_RATE_LIMIT_ENABLED=true -e 'CORS_ORIGINS=["https://frontend.example.org"]' \
    -v "$mount_dir/db.crt:/tmp/db.crt:ro" "$image")

docker_qa run --rm -i --network "$id" --entrypoint python "$image" - <<'PY'
import time
import httpx
with httpx.Client(base_url="http://api:10001", timeout=3, trust_env=False) as client:
    for _ in range(45):
        try:
            if client.get("/").status_code == 200:
                break
        except httpx.TransportError:
            pass
        time.sleep(1)
    else:
        raise RuntimeError("API did not become reachable on the configured PORT")
    headers = {"Origin": "https://frontend.example.org", "Access-Control-Request-Method": "POST"}
    assert client.options("/api/v1/auth/login", headers=headers).headers["access-control-allow-origin"] == headers["Origin"]
    alternate = client.post("/api/v1/auth/login/", headers={"X-Forwarded-Proto": "https"})
    assert alternate.status_code == 404 and "location" not in alternate.headers
PY
docker_qa exec -i "$api_id" python - <<'PY'
from pathlib import Path
from sqlalchemy import text
from app.core.database import engine
argv = Path("/proc/1/cmdline").read_bytes().split(b"\x00")
assert b"--no-proxy-headers" in argv and b"--forwarded-allow-ips" not in argv
assert argv[argv.index(b"--workers") + 1] == b"1"
with engine.connect() as db:
    assert db.scalar(text("select ssl from pg_stat_ssl where pid=pg_backend_pid()")) is True
    assert db.scalar(text("select count(*) from alembic_version")) == 1
    assert db.scalar(text("select count(*) from usuarios")) == 0
PY
echo "Render profile passed on local PostgreSQL with verified TLS, migrations, zero users, PORT and CORS."
