from django.core.cache import cache

LIMIT = 5
WINDOW_SECONDS = 60 * 60


def throttle_or_raise(key: str, limit: int = LIMIT, window_seconds: int = WINDOW_SECONDS) -> bool:
    """Returns True if the action is allowed, False if the caller is over the limit.

    Stopgap using Django's local-memory cache (Redis isn't wired up until a later
    phase) — good enough for a single-process dev/small-deployment throttle on a
    public, unauthenticated, email-sending mutation.
    """
    cache_key = f"throttle:{key}"
    attempts = cache.get(cache_key, 0)
    if attempts >= limit:
        return False
    cache.set(cache_key, attempts + 1, timeout=window_seconds)
    return True
