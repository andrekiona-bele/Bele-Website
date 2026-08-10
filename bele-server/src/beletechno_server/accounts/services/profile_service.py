"""Profile-facing account operations: identity edits, password changes,
verification resends, and notification preferences. Split from
auth_service (registration/token/blocking concerns) so each file stays
focused on one slice of the account lifecycle."""

from django.contrib.auth import password_validation
from django.core.exceptions import ValidationError

from beletechno_server.accounts.models import NotificationPreference
from beletechno_server.accounts.throttle import throttle_or_raise


def update_profile(*, user, full_name: str, company_name: str | None) -> tuple[bool, list[str]]:
    full_name = full_name.strip()
    if not full_name:
        return False, ["Full name is required."]

    first_name, _, last_name = full_name.partition(" ")
    user.first_name = first_name
    user.last_name = last_name
    user.save(update_fields=["first_name", "last_name"])

    client_profile = getattr(user, "client_profile", None)
    if client_profile is not None and company_name is not None:
        company_name = company_name.strip()
        if not company_name:
            return False, ["Company name is required."]
        client_profile.organization.name = company_name
        client_profile.organization.save(update_fields=["name"])

    return True, []


def change_password(*, user, current_password: str, new_password: str) -> tuple[bool, list[str]]:
    if not user.check_password(current_password):
        return False, ["Your current password is incorrect."]

    try:
        password_validation.validate_password(new_password, user=user)
    except ValidationError as exc:
        return False, list(exc.messages)

    user.set_password(new_password)
    user.save(update_fields=["password"])
    return True, []


def resend_verification_email(*, user, client_ip: str) -> tuple[bool, list[str]]:
    from oidc.emails import send_verification_email

    if user.email_verified:
        return False, ["Your email address is already verified."]

    if not throttle_or_raise(f"resend-verification:{client_ip}:{user.pk}", limit=3):
        return False, ["Too many attempts. Please try again later."]

    send_verification_email(user)
    return True, []


def get_notification_preferences(*, user) -> NotificationPreference:
    preferences, _ = NotificationPreference.objects.get_or_create(user=user)
    return preferences


def update_notification_preferences(
    *, user, product_updates: bool, account_activity: bool, security_alerts: bool
) -> NotificationPreference:
    preferences, _ = NotificationPreference.objects.update_or_create(
        user=user,
        defaults={
            "product_updates": product_updates,
            "account_activity": account_activity,
            "security_alerts": security_alerts,
        },
    )
    return preferences
