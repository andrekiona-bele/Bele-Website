import strawberry

from beletechno_server.accounts.services.profile_service import get_notification_preferences


@strawberry.type
class NotificationPreferencesType:
    product_updates: bool
    account_activity: bool
    security_alerts: bool


@strawberry.type
class MeType:
    id: strawberry.ID
    email: str
    full_name: str
    user_type: str
    email_verified: bool
    company_name: str | None
    notification_preferences: NotificationPreferencesType


@strawberry.type
class RegisterClientResult:
    ok: bool
    errors: list[str]


def build_me(user) -> MeType:
    client_profile = getattr(user, "client_profile", None)
    preferences = get_notification_preferences(user=user)
    return MeType(
        id=strawberry.ID(str(user.pk)),
        email=user.email,
        full_name=user.get_full_name() or user.username,
        user_type=user.user_type,
        email_verified=user.email_verified,
        company_name=client_profile.organization.name if client_profile else None,
        notification_preferences=NotificationPreferencesType(
            product_updates=preferences.product_updates,
            account_activity=preferences.account_activity,
            security_alerts=preferences.security_alerts,
        ),
    )


@strawberry.type
class ProfileActionResult:
    """Shared result shape for the profile-facing mutations (updateProfile,
    changePassword, resendVerificationEmail, updateNotificationPreferences)
    — each hands back the fresh `me` alongside ok/errors so the frontend
    can sync from one response instead of a separate refetch."""

    ok: bool
    errors: list[str]
    me: MeType | None = None
