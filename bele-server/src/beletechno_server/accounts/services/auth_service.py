"""
Auth service for the GraphQL resource server and the OAuth post-login hook.

Django is both the OAuth2/OIDC Authorization Server *and* the resource
server serving /graphql/, so bearer tokens are validated by looking them up
directly against oauth2_provider's own AccessToken table instead of
round-tripping through an introspection/userinfo HTTP call to ourselves.
"""

import re

from oauth2_provider.models import AccessToken

from beletechno_server.accounts.models import User


def _extract_bearer_token(request) -> str | None:
    auth_header = request.META.get("HTTP_AUTHORIZATION", "")
    match = re.match(r"^Bearer\s+(.+)$", auth_header, re.IGNORECASE)
    return match.group(1) if match else None


def get_user_from_token(request):
    raw_token = _extract_bearer_token(request)
    if not raw_token:
        return None

    token = AccessToken.objects.select_related("user").filter(token=raw_token).first()
    if not token or token.user_id is None or not token.is_valid(["openid"]):
        return None

    return token.user


def is_user_blocked(user) -> bool:
    """A suspended salesperson is blocked account-wide, not just hidden in
    the portal UI â€” used both by the OAuth post-login hook (accounts.oauth_hooks)
    and the GraphQL `me` resolver, so the enforcement point is one function,
    not duplicated logic that could drift out of sync."""
    if user.user_type == User.UserType.SALESPERSON:
        profile = getattr(user, "salesperson_profile", None)
        if profile is not None and profile.is_suspended:
            return True
    return False

