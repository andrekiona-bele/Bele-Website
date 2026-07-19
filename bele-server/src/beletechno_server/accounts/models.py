from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class UserType(models.TextChoices):
        CLIENT = "CLIENT", "Client"
        SALESPERSON = "SALESPERSON", "Salesperson"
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
