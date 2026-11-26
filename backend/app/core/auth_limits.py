"""Short-lived, per-process budgets for the public authentication routes."""

from collections import deque
from contextlib import contextmanager
import hmac
from math import ceil
from secrets import token_bytes
from threading import Lock
from time import monotonic

from fastapi import HTTPException
from pydantic import ValidationError

from app.core.account_credentials import account_email


def too_many(seconds):
    wait = max(1, ceil(seconds))
    return HTTPException(
        status_code=429,
        detail=f"Demasiados intentos. Volvé a intentar en {wait} s.",
        headers={"Retry-After": str(wait), "Cache-Control": "no-store"},
    )


class AttemptWindow:
    """Only accepted requests occupy memory, up to the endpoint's total limit."""

    def __init__(self, seconds, per_account, total, *, concurrent=None, clock=monotonic):
        self.seconds = seconds
        self.per_account = per_account
        self.total = total
        self.concurrent = concurrent
        self.clock = clock
        self._lock = Lock()
        self._secret = token_bytes(32)
        self._events = deque()
        self._by_account = {}
        self._active = 0

    def _identity(self, email):
        # Oversized, invalid identities cannot create unbounded keys.
        if len(email) > 2048:
            canonical = ""
        else:
            try:
                canonical = account_email.validate_python(email)
            except ValidationError:
                canonical = email.strip()
        return hmac.digest(self._secret, canonical.encode("utf-8"), "sha256")

    def _reserve(self, email):
        key = self._identity(email)
        with self._lock:
            now = self.clock()
            while self._events and self._events[0][0] <= now - self.seconds:
                _, expired_key = self._events.popleft()
                history = self._by_account[expired_key]
                history.popleft()
                if not history:
                    del self._by_account[expired_key]
            available_at = now
            if len(self._events) >= self.total:
                available_at = self._events[0][0] + self.seconds
            history = self._by_account.get(key)
            if history and len(history) >= self.per_account:
                available_at = max(available_at, history[0] + self.seconds)
            if available_at > now:
                raise too_many(available_at - now)
            if self.concurrent is not None and self._active >= self.concurrent:
                raise too_many(1)
            if history is None:
                history = self._by_account[key] = deque()
            history.append(now)
            self._events.append((now, key))
            self._active += 1

    @contextmanager
    def attempt(self, email):
        self._reserve(email)
        try:
            yield
        finally:
            with self._lock:
                self._active -= 1


def auth_windows(settings):
    if not (settings.RENDER or settings.AUTH_RATE_LIMIT_ENABLED):
        return {}
    seconds = settings.AUTH_RATE_WINDOW_SECONDS
    return {
        # Bound simultaneous Argon2 work as well as the attempts per minute.
        "login": AttemptWindow(seconds, settings.AUTH_LOGIN_PER_ACCOUNT, settings.AUTH_LOGIN_TOTAL, concurrent=2),
        "discovery": AttemptWindow(seconds, settings.AUTH_DISCOVERY_PER_ACCOUNT, settings.AUTH_DISCOVERY_TOTAL),
    }
