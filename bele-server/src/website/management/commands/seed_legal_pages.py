from pathlib import Path

from django.contrib.flatpages.models import FlatPage
from django.contrib.sites.models import Site
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Seeds legal flatpages from website legal_seed templates."

    def handle(self, *args, **options):
        template_dir = Path(__file__).resolve().parents[2] / "templates" / "website" / "legal_seed"
        site = Site.objects.get_current()
        site, _ = Site.objects.get_or_create(
            id=1, defaults={"domain": "localhost:8000", "name": "Bele Technologies"}
        )

        pages = {
            "/cookie-policy/": ("Cookie Policy", "cookie_policy.html"),
            "/privacy-policy/": ("Privacy Policy", "privacy_policy.html"),
            "/terms-and-conditions/": ("Terms and Conditions", "terms_and_conditions.html"),
        }
        for url, (title, filename) in pages.items():
            content = (template_dir / filename).read_text(encoding="utf-8")
            page, _ = FlatPage.objects.update_or_create(url=url, defaults={"title": title, "content": content, "template_name": "flatpages/default.html"})
            page.sites.add(site)
            self.stdout.write(self.style.SUCCESS(f"Seeded {url}"))
