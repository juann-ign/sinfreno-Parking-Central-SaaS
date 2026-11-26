"""A checked-in connection may have expired while a database was idle."""
from sqlalchemy import text

from app.core.config import settings
from app.core.database import build_engine
from scripts.access_test_data import require_disposable_database


def test_next_checkout_recovers_after_postgres_closes_the_idle_connection():
    require_disposable_database()
    # Use the Render pool with the confirmed local disposable URL only.
    pool = build_engine(settings.DATABASE_URL, render=True)
    try:
        with pool.connect() as idle, pool.connect() as control:
            idle_pid = idle.scalar(text("select pg_backend_pid()"))
            idle.close()  # Return exactly this connection to the pool before invalidation.
            terminated = control.scalar(text("select pg_terminate_backend(:pid, 5000)"), {"pid": idle_pid})
            assert terminated
            with pool.connect() as recovered:
                assert recovered.scalar(text("select pg_backend_pid()")) != idle_pid
                assert recovered.scalar(text("select 1")) == 1
    finally:
        pool.dispose()
