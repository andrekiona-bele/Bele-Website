from django.conf import settings
from django.core.mail import send_mail


def notify_marketing_enquiry(subject, lines):
    return send_mail(
        subject=subject,
        message="\n".join(lines),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[getattr(settings, "WEBSITE_ENQUIRY_EMAIL", settings.DEFAULT_FROM_EMAIL)],
        fail_silently=True,
    )
