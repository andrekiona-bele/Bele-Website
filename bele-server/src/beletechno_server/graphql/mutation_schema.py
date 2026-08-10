import strawberry

from beletechno_server.accounts.services.auth_service import register_client
from beletechno_server.accounts.services.profile_service import (
    change_password,
    resend_verification_email,
    update_notification_preferences,
    update_profile,
)
from beletechno_server.graphql.profile_schema import ProfileActionResult, RegisterClientResult, build_me


def _client_ip(request):
    return request.META.get("REMOTE_ADDR", "unknown")


def _unauthenticated_result() -> ProfileActionResult:
    return ProfileActionResult(ok=False, errors=["You need to sign in to do that."], me=None)


@strawberry.type
class Mutation:
    @strawberry.mutation
    def register_client(
        self,
        info: strawberry.Info,
        email: str,
        password: str,
        full_name: str,
        company_name: str,
    ) -> RegisterClientResult:
        request = info.context.request
        ok, errors = register_client(
            email=email,
            password=password,
            full_name=full_name,
            company_name=company_name,
            client_ip=_client_ip(request),
        )
        return RegisterClientResult(ok=ok, errors=errors)

    @strawberry.mutation
    def update_profile(
        self,
        info: strawberry.Info,
        full_name: str,
        company_name: str | None = None,
    ) -> ProfileActionResult:
        user = info.context.user
        if user is None:
            return _unauthenticated_result()

        ok, errors = update_profile(user=user, full_name=full_name, company_name=company_name)
        return ProfileActionResult(ok=ok, errors=errors, me=build_me(user) if ok else None)

    @strawberry.mutation
    def change_password(
        self,
        info: strawberry.Info,
        current_password: str,
        new_password: str,
    ) -> ProfileActionResult:
        user = info.context.user
        if user is None:
            return _unauthenticated_result()

        ok, errors = change_password(user=user, current_password=current_password, new_password=new_password)
        return ProfileActionResult(ok=ok, errors=errors, me=build_me(user) if ok else None)

    @strawberry.mutation
    def resend_verification_email(self, info: strawberry.Info) -> ProfileActionResult:
        user = info.context.user
        if user is None:
            return _unauthenticated_result()

        ok, errors = resend_verification_email(user=user, client_ip=_client_ip(info.context.request))
        return ProfileActionResult(ok=ok, errors=errors, me=build_me(user) if ok else None)

    @strawberry.mutation
    def update_notification_preferences(
        self,
        info: strawberry.Info,
        product_updates: bool,
        account_activity: bool,
        security_alerts: bool,
    ) -> ProfileActionResult:
        user = info.context.user
        if user is None:
            return _unauthenticated_result()

        update_notification_preferences(
            user=user,
            product_updates=product_updates,
            account_activity=account_activity,
            security_alerts=security_alerts,
        )
        return ProfileActionResult(ok=True, errors=[], me=build_me(user))
