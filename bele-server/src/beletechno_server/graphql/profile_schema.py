import strawberry


@strawberry.type
class MeType:
    id: strawberry.ID
    email: str
    full_name: str
    user_type: str
    email_verified: bool


@strawberry.type
class RegisterClientResult:
    ok: bool
    errors: list[str]
