#!/bin/sh

# Detener el script si hay algún error
set -e

echo "--- 1. Aplicando Migraciones de Base de Datos ---"
alembic upgrade head

echo "--- 2. Iniciando FastAPI; el seed demo requiere un comando explícito ---"
if [ "${RENDER:-false}" = "true" ]; then
    # Render terminates TLS at its edge. No forwarded client address or scheme is needed.
    set -- --no-proxy-headers
else
    set -- --proxy-headers --forwarded-allow-ips "${FORWARDED_ALLOW_IPS:-127.0.0.1}"
fi
exec uvicorn main:app --host 0.0.0.0 --port "${PORT:-8000}" --workers 1 "$@"
