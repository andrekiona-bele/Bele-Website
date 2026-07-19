from django.conf import settings
from django.core.mail import send_mail

from .models import EmailVerificationToken


def send_verification_email(user):
    verification = EmailVerificationToken.objects.create(user=user)
    verify_url = f"{settings.BACKEND_URL.rstrip('/')}/verify-email/{verification.token}/"
    send_mail(
        subject="Verify your Bele Technologies account",
        message=(
            f"Hi {user.get_full_name() or user.username},\n\n"
            f"Please verify your email address by visiting:\n{verify_url}\n\n"
            "This link expires in 72 hours."
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user.email],
    )
    return verify_url
