from secrets import token_urlsafe

import pytest
from fastapi import HTTPException

from app.core.auth_limits import AttemptWindow, auth_windows
from app.core.config import Settings


def test_render_always_enforces_both_budgets():
    config = Settings(
        _env_file=None, APP_ENV="production", RENDER=True, AUTH_RATE_LIMIT_ENABLED=False,
        DATABASE_URL="postgresql://fixture:unused@ep-fixture.region.aws.neon.tech/demo?sslmode=verify-full",
        SECRET_KEY=token_urlsafe(32), CORS_ORIGINS=["https://parking.example.com"],
    )
    assert set(auth_windows(config)) == {"login", "discovery"}


def test_sliding_window_expires_without_extending_on_denial():
    now = 0
    window = AttemptWindow(10, per_account=1, total=2, clock=lambda: now)
    with window.attempt("first@example.com"):
        pass
    now = 3
    with window.attempt("invited@example.com"):
        pass

    for now in [4, 5, 8]:
        with pytest.raises(HTTPException) as rejected, window.attempt(" invited@EXAMPLE.COM "):
            pytest.fail("Account admitted before its window expired")
        assert rejected.value.status_code == 429
        assert rejected.value.headers["Retry-After"] == str(13 - now)
    now = 10
    with pytest.raises(HTTPException) as still_limited, window.attempt("invited@example.com"):
        pytest.fail("Expiry of another identity must not clear this account's budget")
    assert still_limited.value.headers["Retry-After"] == "3"
    with window.attempt("third@example.com"):
        pass
    now = 13
    with window.attempt("invited@example.com"):
        pass


def test_saturated_window_never_allocates_a_bucket_for_a_rejected_identity():
    window = AttemptWindow(60, per_account=1, total=1, clock=lambda: 0)
    with window.attempt("allowed@example.com"):
        pass
    for i in range(10):
        with pytest.raises(HTTPException), window.attempt(f"other{i}@example.com"):
            pytest.fail("Global budget exceeded")
    assert len(window._events) == len(window._by_account) == 1
    assert all(isinstance(key, bytes) and len(key) == 32 for key in window._by_account)


def test_simultaneous_login_work_is_bounded_and_releases_its_slot_on_error():
    window = AttemptWindow(60, per_account=3, total=3, concurrent=2)
    with window.attempt("first@example.com"):
        with pytest.raises(ValueError), window.attempt("second@example.com"):
            with pytest.raises(HTTPException) as busy, window.attempt("third@example.com"):
                pytest.fail("Too many concurrent attempts")
            assert busy.value.status_code == 429
            assert busy.value.headers["Retry-After"] == "1"
            raise ValueError("An admitted operation failed")
        with window.attempt("third@example.com"):
            pass
