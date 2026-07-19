from Cryptodome.PublicKey import RSA
from django.conf import settings
from django.core.management.base import BaseCommand
from oidc_provider.models import Client, ResponseType, RSAKey

from beletechno_server.accounts.models import User
from beletechno_server.employees.models import SalespersonProfile

PORTALS = [
    {
        "client_id": "client-portal",
        "name": "Bele Client Portal",
        "redirect_path": "/auth-callback?portal=client",
    },
    {
        "client_id": "sales-portal",
        "name": "Bele Sales Portal",
        "redirect_path": "/auth-callback?portal=sales",
    },
]


class Command(BaseCommand):
    """
    One-shot, idempotent local-dev setup: RSA signing key, both portals'
    OIDC Clients, and a test user per role. Safe to re-run.

    NOTE: django-oidc-provider 0.8.4 always shows a one-time consent screen
    for "public" clients using the authorization-code flow (its
    is_client_allowed_to_skip_consent() only lets require_consent=False take
    effect for "confidential" clients or implicit-flow response types). We
    use public clients deliberately (PKCE, no secret in the browser), so the
    first-login consent prompt can't be suppressed on this library version â€”
    reuse_consent=True at least caches it per user/client.
    """

    help = "Idempotently sets up the OIDC RSA key, portal clients, and local test users."

    def handle(self, *args, **options):
        self._ensure_rsa_key()
        self._seed_clients()
        self._seed_test_users()

    def _ensure_rsa_key(self):
        if RSAKey.objects.exists():
            self.stdout.write("RSA key already exists â€” skipping.")
            return
        key = RSA.generate(2048)
        rsakey = RSAKey.objects.create(key=key.exportKey("PEM").decode("utf-8"))
        self.stdout.write(self.style.SUCCESS(f"Created RSA key with kid: {rsakey.kid}"))

    def _seed_clients(self):
        code_response_type, _ = ResponseType.objects.get_or_create(
            value="code", defaults={"description": "code (Authorization Code Flow)"}
        )
        frontend = settings.FRONTEND_URL.rstrip("/")

        for portal in PORTALS:
            client, created = Client.objects.get_or_create(
                client_id=portal["client_id"],
                defaults={"name": portal["name"]},
            )
            client.name = portal["name"]
            client.client_type = "public"
            client.require_consent = False
            client.reuse_consent = True
            client.redirect_uris = [f"{frontend}{portal['redirect_path']}"]
            client.post_logout_redirect_uris = [frontend]
            client.scope = ["openid", "profile", "email"]
            client.save()
            client.response_types.set([code_response_type])

            verb = "Created" if created else "Updated"
            self.stdout.write(self.style.SUCCESS(f"{verb} OIDC client '{client.client_id}'"))

    def _seed_test_users(self):
        if not User.objects.filter(username="sales.test").exists():
            user = User.objects.create_user(
                username="sales.test",
                email="sales.test@beletechno.com",
                password="SalesTest123!",
                first_name="Sam",
                last_name="Salesperson",
                user_type=User.UserType.SALESPERSON,
                email_verified=True,
            )
            SalespersonProfile.objects.create(user=user)
            self.stdout.write(self.style.SUCCESS("Created test salesperson: sales.test / SalesTest123!"))
        else:
            self.stdout.write("Test salesperson already exists â€” skipping.")

        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser(
                username="admin", email="admin@beletechno.com", password="AdminTest123!"
            )
            self.stdout.write(self.style.SUCCESS("Created superuser: admin / AdminTest123!"))
        else:
            self.stdout.write("Superuser already exists â€” skipping.")




