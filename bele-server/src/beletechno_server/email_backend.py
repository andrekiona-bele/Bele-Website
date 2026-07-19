"""
Custom EMAIL_BACKEND: sends via Resend when RESEND_API_KEY is configured,
otherwise falls back to Django's console backend â€” so dev never needs a
real API key, and every send is logged to bele_server.EmailTransmission
either way.
"""

import resend
from django.conf import settings
from django.core.mail.backends.base import BaseEmailBackend
from django.core.mail.backends.console import EmailBackend as ConsoleEmailBackend

from beletechno_server.models import EmailTransmission


class ResendOrConsoleBackend(BaseEmailBackend):
    def send_messages(self, email_messages):
        if not settings.RESEND_API_KEY:
            return ConsoleEmailBackend(fail_silently=self.fail_silently).send_messages(email_messages)

        resend.api_key = settings.RESEND_API_KEY
        sent_count = 0
        for message in email_messages:
            try:
                response = resend.Emails.send(
                    {
                        "from": message.from_email,
                        "to": message.to,
                        "subject": message.subject,
                        "text": message.body,
                    }
                )
                EmailTransmission.objects.create(
                    to_email=", ".join(message.to),
                    subject=message.subject,
                    status=EmailTransmission.Status.SENT,
                    provider_message_id=response.get("id", "") if isinstance(response, dict) else "",
                )
                sent_count += 1
            except Exception as exc:
                EmailTransmission.objects.create(
                    to_email=", ".join(message.to),
                    subject=message.subject,
                    status=EmailTransmission.Status.FAILED,
                    error_message=str(exc),
                )
                if not self.fail_silently:
                    raise
        return sent_count

