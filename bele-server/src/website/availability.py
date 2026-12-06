from django.conf import settings
from django.http import HttpResponse
from django.utils import timezone


def marketing_unavailable_reason():
    if timezone.now() >= settings.MARKETING_SITE_UNTIL:
        return "the publication window has ended"
    try:
        settings.MARKETING_BLOCK_FILE.stat()
    except FileNotFoundError:
        return None
    return "the site was manually blocked"


class MarketingAvailabilityMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request.get_host()
        if marketing_unavailable_reason():
            return HttpResponse(
                "The Bele Technologies website is currently unavailable.\n",
                status=503,
                content_type="text/plain; charset=utf-8",
                headers={"Cache-Control": "no-store"},
            )

        response = self.get_response(request)
        response.headers["Cache-Control"] = "no-cache" if response.streaming else "no-store"
        return response
