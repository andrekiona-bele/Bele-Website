from Cryptodome.PublicKey import RSA
from django.conf import settings
from django.core.management.base import BaseCommand
from oidc_provider.models import Client, ResponseType, RSAKey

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
    {
        "client_id": "partner-portal",
        "name": "Bele Partner Portal",
        "redirect_path": "/auth-callback?portal=partner",
    },
    {
        "client_id": "admin-portal",
        "name": "Bele Admin Portal",
        "redirect_path": "/auth-callback?portal=admin",
    },
]


class Command(BaseCommand):
    """Idempotently sets up OIDC signing keys and public portal clients."""

    help = "Idempotently sets up the OIDC RSA key and portal clients."

    def handle(self, *args, **options):
        self._ensure_rsa_key()
        self._seed_clients()

    def _ensure_rsa_key(self):
        if RSAKey.objects.exists():
            self.stdout.write("RSA key already exists - skipping.")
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
