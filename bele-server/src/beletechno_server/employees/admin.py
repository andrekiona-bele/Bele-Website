from django.contrib import admin

from .models import SalespersonProfile


@admin.register(SalespersonProfile)
class SalespersonProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "is_suspended")
    list_filter = ("is_suspended",)
