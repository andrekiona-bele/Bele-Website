import strawberry

from beletechno_server.graphql.profile_schema import MeType, build_me
from beletechno_server.services.auth_service import is_user_blocked


@strawberry.type
class Query:
    @strawberry.field
    def me(self, info: strawberry.Info) -> MeType | None:
        user = info.context.user
        if user is None or is_user_blocked(user):
            return None
        return build_me(user)
