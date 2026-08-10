"""
Auth service for the GraphQL resource server and the OAuth post-login hook.

Django is both the OAuth2/OIDC Authorization Server *and* the resource
server serving /graphql/, so bearer tokens are validated by looking them up
directly against oauth2_provider's own AccessToken table instead of
round-tripping through an introspection/userinfo HTTP call to ourselves.
"""

import re

from django.contrib.auth import password_validation
from django.core.exceptions import ValidationError
from django.db import transaction
from oauth2_provider.models import AccessToken

from beletechno_server.accounts.models import ClientProfile, User
from beletechno_server.accounts.throttle import throttle_or_raise
from beletechno_server.organizations.models import Organization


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


def register_client(*, email: str, password: str, full_name: str, company_name: str, client_ip: str) -> tuple[bool, list[str]]:
    """Create a CLIENT user + Organization + ClientProfile and send the
    verification email. Shared by the GraphQL `registerClient` mutation and
    the Django-rendered `/register/` page so the two entry points can't
    drift out of sync on validation, throttling, or account setup."""
    from oidc.emails import send_verification_email

    throttle_key = f"register-client:{client_ip}:{email.lower()}"
    if not throttle_or_raise(throttle_key):
        return False, ["Too many attempts. Please try again later."]

    if User.objects.filter(email__iexact=email).exists():
        return False, ["An account with this email already exists."]

    try:
        password_validation.validate_password(password)
    except ValidationError as exc:
        return False, list(exc.messages)

    first_name, _, last_name = full_name.partition(" ")

    with transaction.atomic():
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name,
            user_type=User.UserType.CLIENT,
        )
        organization = Organization.objects.create(name=company_name)
        ClientProfile.objects.create(user=user, organization=organization)

    send_verification_email(user)
    return True, []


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

