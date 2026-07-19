from django.contrib.sitemaps.views import sitemap
from django.shortcuts import redirect
from django.urls import path

from .sitemaps import StaticViewSitemap
from .views import (
    about_view,
    coming_soon_view,
    contact_view,
    home_view,
    pricing_view,
    products_view,
    sectors_view,
    services_view,
)

sitemaps = {"static": StaticViewSitemap}

urlpatterns = [
    path("", home_view, name="website-home"),
    path("services/", services_view, name="website-services"),
    path("sectors/", sectors_view, name="website-sectors"),
    path("products/", products_view, name="website-products"),
    path("pricing/", pricing_view, name="website-pricing"),
    path("about/", about_view, name="website-about"),
    path("contact/", contact_view, name="website-contact"),
    path("coming-soon/", coming_soon_view, name="website-coming-soon"),
    path("sitemap.xml", sitemap, {"sitemaps": sitemaps}, name="django.contrib.sitemaps.views.sitemap"),
    path("partners/", lambda request: redirect("/about/#partners")),
    path("careers/", lambda request: redirect("website-coming-soon")),
    path("book-consultation/", lambda request: redirect("/contact/#consultation")),
]
