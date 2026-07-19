from dataclasses import dataclass
from typing import Any, Optional

from django.http import HttpRequest, HttpResponse
from strawberry.django.views import GraphQLView as BaseGraphQLView

from beletechno_server.services.auth_service import get_user_from_token


@dataclass
class Context:
    request: HttpRequest
    response: HttpResponse
    user: Optional[Any] = None

    def __getitem__(self, key):
        return getattr(self, key)

    def get(self, key):
        return getattr(self, key)


class GraphQLView(BaseGraphQLView):
    def get_context(self, request, response):
        return Context(request=request, response=response, user=get_user_from_token(request))
