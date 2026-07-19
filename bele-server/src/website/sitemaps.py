from django.contrib.sitemaps import Sitemap
from django.urls import reverse


class StaticViewSitemap(Sitemap):
    priority = 0.8
    changefreq = "weekly"

    def items(self):
        return [
            "website-home",
            "website-services",
            "website-sectors",
            "website-products",
            "website-pricing",
            "website-about",
            "website-contact",
            "website-coming-soon",
        ]

    def location(self, item):
        return reverse(item)
