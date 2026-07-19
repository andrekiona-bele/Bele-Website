from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import ClientProfile, User


@admin.register(User)
class BeleUserAdmin(UserAdmin):
    list_display = ("username", "email", "user_type", "email_verified", "is_active", "is_staff")
    list_filter = ("user_type", "email_verified", "is_active", "is_staff")
    fieldsets = UserAdmin.fieldsets + (
        ("Bele account info", {"fields": ("user_type", "email_verified")}),
    )


@admin.register(ClientProfile)
class ClientProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "organization")
