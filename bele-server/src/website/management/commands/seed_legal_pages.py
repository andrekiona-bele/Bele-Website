from pathlib import Path

from django.conf import settings
from django.contrib.flatpages.models import FlatPage
from django.contrib.sites.models import Site
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Seeds legal flatpages from website legal_seed templates."

    def add_arguments(self, parser):
        parser.add_argument("--domain", help="Canonical domain for the legal pages and sitemap.")

    def handle(self, *args, domain, **options):
        template_dir = Path(__file__).resolve().parents[2] / "templates" / "website" / "legal_seed"
        name = "Bele Technologies"
        site, _ = Site.objects.get_or_create(
            id=settings.SITE_ID, defaults={"domain": domain or "localhost:8000", "name": name}
        )
        if domain and (site.domain != domain or site.name != name):
            site.domain = domain
            site.name = name
            site.save(update_fields=["domain", "name"])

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
