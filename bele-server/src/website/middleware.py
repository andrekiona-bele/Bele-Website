class MarketingModeMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request.website_mode = "live"
        return self.get_response(request)
