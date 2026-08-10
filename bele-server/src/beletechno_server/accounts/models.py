from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class UserType(models.TextChoices):
        CLIENT = "CLIENT", "Client"
        SALESPERSON = "SALESPERSON", "Salesperson"
        PARTNER = "PARTNER", "Partner"
        ADMIN = "ADMIN", "Admin"

    user_type = models.CharField(max_length=20, choices=UserType.choices)
    email_verified = models.BooleanField(default=False)

    def __str__(self):
        return self.email or self.username


class ClientProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="client_profile")
    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="client_profiles"
    )

    def __str__(self):
        return f"{self.user} @ {self.organization}"


class NotificationPreference(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="notification_preference")
    product_updates = models.BooleanField(default=True)
    account_activity = models.BooleanField(default=True)
    security_alerts = models.BooleanField(default=True)

    def __str__(self):
        return f"Notification preferences â€” {self.user}"

