from django.conf import settings
from django.contrib import admin
from django.urls import include, path
from django.views.decorators.csrf import csrf_exempt

from .graphql_view import GraphQLView
from .schema import schema
from .views import status_view

urlpatterns = [
    path("admin/", admin.site.urls),
    path("openid/", include("oidc_provider.urls", namespace="oidc_provider")),
    path(
        "graphql/",
        csrf_exempt(GraphQLView.as_view(schema=schema, graphql_ide="graphiql" if settings.DEBUG else None)),
    ),
    path("status/", status_view, name="status"),
    path("", include("oidc.urls")),
    path("", include("website.urls")),
    path("", include("django.contrib.flatpages.urls")),
]
