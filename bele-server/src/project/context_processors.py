from django.conf import settings


def site_context(request):
    """Site-wide template context for shared marketing pages."""
    frontend_url = settings.FRONTEND_URL.rstrip("/")
    return {
        "site_name": "Bele Technologies",
        "site_address": "Plot 75448, Unit G06, Tsholofelo East, Gaborone, Botswana",
        "site_phone": "+267 73502577",
        "frontend_url": frontend_url,
        "account_access_url": f"{frontend_url}/sign-in" if frontend_url else "",
        "footer_show_explore": True,
        "footer_show_company": True,
        "footer_show_support": True,
        "footer_show_legal": True,
    }
