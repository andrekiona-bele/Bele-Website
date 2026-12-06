from django.contrib.flatpages import views as flatpages
from django.urls import include, path

from .views import status_view

urlpatterns = [
    path("status/", status_view, name="status"),
    path("", include("website.urls")),
    path("privacy-policy/", flatpages.flatpage, {"url": "/privacy-policy/"}),
    path("terms-and-conditions/", flatpages.flatpage, {"url": "/terms-and-conditions/"}),
    path("cookie-policy/", flatpages.flatpage, {"url": "/cookie-policy/"}),
]
