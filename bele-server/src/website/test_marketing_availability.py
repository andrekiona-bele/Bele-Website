from datetime import datetime, timedelta
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from django.core.management import call_command
from django.http import HttpResponse
from django.test import RequestFactory, SimpleTestCase

from .availability import MarketingAvailabilityMiddleware


class MarketingAvailabilityTests(SimpleTestCase):
    def setUp(self):
        directory = self.enterContext(TemporaryDirectory())
        self.cutoff = datetime.fromisoformat("2027-01-06T00:00:00+02:00")
        self.enterContext(self.settings(
            MARKETING_SITE_UNTIL=self.cutoff,
            MARKETING_BLOCK_FILE=Path(directory) / "blocked",
        ))
        self.now = self.enterContext(patch("website.availability.timezone.now"))
        self.now.return_value = self.cutoff - timedelta(microseconds=1)
        self.request = RequestFactory().get("/static/css/website.css")
        self.middleware = MarketingAvailabilityMiddleware(lambda request: HttpResponse("available"))

    def test_blocks_at_cutoff(self):
        self.assertEqual(self.middleware(self.request).status_code, 200)
        self.now.return_value = self.cutoff
        blocked = self.middleware(self.request)
        self.assertEqual(blocked.status_code, 503)
        self.assertEqual(blocked["Cache-Control"], "no-store")

    def test_manual_block_takes_effect_without_restarting(self):
        call_command("marketing_site", "block", stdout=StringIO())
        self.assertEqual(self.middleware(self.request).status_code, 503)
        call_command("marketing_site", "unblock", stdout=StringIO())
        self.assertEqual(self.middleware(self.request).status_code, 200)

        self.now.return_value = self.cutoff
        call_command("marketing_site", "unblock", stdout=StringIO())
        self.assertEqual(self.middleware(self.request).status_code, 503)
