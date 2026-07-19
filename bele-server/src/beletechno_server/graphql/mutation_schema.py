import strawberry
from django.contrib.auth import password_validation
from django.core.exceptions import ValidationError
from django.db import transaction

from beletechno_server.accounts.models import ClientProfile, User
from beletechno_server.accounts.throttle import throttle_or_raise
from beletechno_server.graphql.profile_schema import RegisterClientResult
from beletechno_server.organizations.models import Organization
from oidc.emails import send_verification_email


def _client_ip(request):
    return request.META.get("REMOTE_ADDR", "unknown")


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
        throttle_key = f"register-client:{_client_ip(request)}:{email.lower()}"
        if not throttle_or_raise(throttle_key):
            return RegisterClientResult(ok=False, errors=["Too many attempts. Please try again later."])

        if User.objects.filter(email__iexact=email).exists():
            return RegisterClientResult(ok=False, errors=["An account with this email already exists."])

        try:
            password_validation.validate_password(password)
        except ValidationError as exc:
            return RegisterClientResult(ok=False, errors=list(exc.messages))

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
        return RegisterClientResult(ok=True, errors=[])
