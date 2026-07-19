"""
Overrides oauth2_provider's AuthorizationView to block a suspended
salesperson at the moment of authorization, not only in the GraphQL `me`
resolver â€” two independent enforcement points for the same rule, since one
is reached by a browser (login) and the other by an API client (bearer
token) and either could be hit first. Mounted in oidc/urls.py ahead of the
`include("oauth2_provider.urls")` so it shadows the stock view for this path
while leaving `{% url 'oauth2_provider:authorize' %}` reversible as normal.
"""

from django.contrib.auth import logout
from django.shortcuts import redirect
from oauth2_provider.views import AuthorizationView as BaseAuthorizationView

from beletechno_server.services.auth_service import is_user_blocked


class AuthorizationView(BaseAuthorizationView):
    def get(self, request, *args, **kwargs):
        if request.user.is_authenticated and is_user_blocked(request.user):
            logout(request)
            return redirect("login")
        return super().get(request, *args, **kwargs)

