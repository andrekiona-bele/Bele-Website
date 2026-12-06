from datetime import datetime
from pathlib import Path

from django.core.exceptions import ImproperlyConfigured
from django.core.management.utils import get_random_secret_key
from django.utils import timezone
from environs import Env

BASE_DIR = Path(__file__).resolve().parent.parent
env = Env()
env.read_env(str(BASE_DIR / ".env.marketing"), recurse=False)

DEBUG = env.bool("MARKETING_DEBUG", default=False)
ALLOWED_HOSTS = env.list("MARKETING_ALLOWED_HOSTS", default=["localhost", "127.0.0.1"])
USE_HTTPS = env.bool("MARKETING_USE_HTTPS", default=False)
SECRET_KEY = env.str("MARKETING_SECRET_KEY", default="")
if USE_HTTPS and not SECRET_KEY:
    raise ImproperlyConfigured("MARKETING_SECRET_KEY is required when using HTTPS.")
if not SECRET_KEY:
    SECRET_KEY = get_random_secret_key()

MARKETING_STATE_DIR = Path(env.str("MARKETING_STATE_DIR", default=str(BASE_DIR / "marketing-state")))
if not MARKETING_STATE_DIR.is_absolute():
    MARKETING_STATE_DIR = BASE_DIR / MARKETING_STATE_DIR
MARKETING_BLOCK_FILE = MARKETING_STATE_DIR / "blocked"

try:
    MARKETING_SITE_UNTIL = datetime.fromisoformat(
        env.str("MARKETING_SITE_UNTIL", default="2027-01-06T00:00:00+02:00")
    )
except ValueError as exc:
    raise ImproperlyConfigured("MARKETING_SITE_UNTIL must be an ISO 8601 date and time.") from exc
if timezone.is_naive(MARKETING_SITE_UNTIL):
    raise ImproperlyConfigured("MARKETING_SITE_UNTIL must include a UTC offset.")

INSTALLED_APPS = [
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.flatpages",
    "django.contrib.sites",
    "django.contrib.sitemaps",
    "django.contrib.staticfiles",
    "website",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "website.availability.MarketingAvailabilityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "project.marketing_urls"
WSGI_APPLICATION = "project.wsgi.application"
TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.messages.context_processors.messages",
                "project.context_processors.site_context",
            ],
        },
    },
]

DATABASES = {"default": {"ENGINE": "django.db.backends.sqlite3", "NAME": MARKETING_STATE_DIR / "db.sqlite3"}}
SITE_ID = 1
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
USE_TZ = True
FRONTEND_URL = ""
MESSAGE_STORAGE = "django.contrib.messages.storage.cookie.CookieStorage"

STATIC_URL = "/static/"
STATIC_ROOT = MARKETING_STATE_DIR / "staticfiles"
STATICFILES_DIRS = [BASE_DIR / "static"]

if USE_HTTPS:
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
    SECURE_SSL_REDIRECT = True
    SECURE_HSTS_SECONDS = 3600
    CSRF_COOKIE_SECURE = True
    SESSION_COOKIE_SECURE = True

EMAIL_HOST = env.str("MARKETING_EMAIL_HOST", default="")
WEBSITE_CONTACT_FORMS_ENABLED = bool(EMAIL_HOST)
EMAIL_PORT = env.int("MARKETING_EMAIL_PORT", default=587)
EMAIL_HOST_USER = env.str("MARKETING_EMAIL_USER", default="")
EMAIL_HOST_PASSWORD = env.str("MARKETING_EMAIL_PASSWORD", default="")
EMAIL_USE_TLS = env.bool("MARKETING_EMAIL_USE_TLS", default=True)
EMAIL_USE_SSL = env.bool("MARKETING_EMAIL_USE_SSL", default=False)
EMAIL_TIMEOUT = 10
DEFAULT_FROM_EMAIL = env.str("MARKETING_FROM_EMAIL", default="no-reply@beletechno.com")
WEBSITE_ENQUIRY_EMAIL = env.str("MARKETING_ENQUIRY_EMAIL", default="info@beletechno.com")
