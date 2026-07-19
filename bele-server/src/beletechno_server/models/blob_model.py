from django.conf import settings
from django.db import models

from .base_model import BaseModel


class Blob(BaseModel):
    """A stored file — quotation PDFs, contracts, client-uploaded documents.
    Backed by S3 in production and local filesystem storage in dev, selected
    via DEFAULT_FILE_STORAGE (see bele_server.services.blob_service)."""

    file = models.FileField(upload_to="blobs/%Y/%m/")
    original_filename = models.CharField(max_length=255)
    content_type = models.CharField(max_length=100, blank=True)
    size_bytes = models.PositiveBigIntegerField(default=0)
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="uploaded_blobs"
    )

    def __str__(self):
        return self.original_filename
