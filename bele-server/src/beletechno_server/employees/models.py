from django.conf import settings
from django.db import models


class SalespersonProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="salesperson_profile"
    )
    is_suspended = models.BooleanField(
        default=False,
        help_text="Suspended by a sales manager — distinct from is_active (account disabled by IT).",
    )

    def __str__(self):
        return str(self.user)
