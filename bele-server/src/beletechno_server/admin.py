from django.contrib import admin

from .models import Address, Blob, Country, EmailTransmission


@admin.register(Country)
class CountryAdmin(admin.ModelAdmin):
    list_display = ("name", "iso_code")
    search_fields = ("name", "iso_code")


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ("line1", "city", "country")


@admin.register(Blob)
class BlobAdmin(admin.ModelAdmin):
    list_display = ("original_filename", "content_type", "size_bytes", "uploaded_by", "created_at")


@admin.register(EmailTransmission)
class EmailTransmissionAdmin(admin.ModelAdmin):
    list_display = ("to_email", "subject", "status", "created_at")
    list_filter = ("status",)
