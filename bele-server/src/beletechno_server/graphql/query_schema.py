import strawberry

from beletechno_server.graphql.profile_schema import MeType
from beletechno_server.services.auth_service import is_user_blocked


@strawberry.type
class Query:
    @strawberry.field
    def me(self, info: strawberry.Info) -> MeType | None:
        user = info.context.user
        if user is None or is_user_blocked(user):
            return None
        return MeType(
            id=strawberry.ID(str(user.pk)),
            email=user.email,
            full_name=user.get_full_name() or user.username,
            user_type=user.user_type,
            email_verified=user.email_verified,
        )
