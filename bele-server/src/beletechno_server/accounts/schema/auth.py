"""GraphQL permission classes gating resolvers on the Bearer-token-resolved user."""

from strawberry.permission import BasePermission

from beletechno_server.services.auth_service import is_user_blocked


class IsAuthenticated(BasePermission):
    message = "Not authenticated."

    def has_permission(self, source, info, **kwargs) -> bool:
        user = info.context.user
        return user is not None and not is_user_blocked(user)

