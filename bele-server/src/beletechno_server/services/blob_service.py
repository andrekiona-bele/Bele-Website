"""
File storage service.

The approved dependency list has raw boto3/botocore but not django-storages,
so there's no ready-made Storage backend to swap in. Instead: when
AWS_STORAGE_BUCKET_NAME is configured, uploads go straight to S3 via boto3
and the Blob just records the resulting key/URL; otherwise the file is saved
through Django's own (local filesystem) FileField storage. Either way,
callers only ever go through this module â€” never boto3 or the filesystem
directly.
"""

import uuid

import boto3
from django.conf import settings
from django.core.files.uploadedfile import UploadedFile

from beletechno_server.models import Blob


def _s3_client():
    return boto3.client("s3", region_name=settings.AWS_S3_REGION_NAME or None)


def store_blob(uploaded_file: UploadedFile, uploaded_by=None) -> Blob:
    if settings.AWS_STORAGE_BUCKET_NAME:
        key = f"blobs/{uuid.uuid4()}/{uploaded_file.name}"
        _s3_client().upload_fileobj(uploaded_file, settings.AWS_STORAGE_BUCKET_NAME, key)
        blob = Blob.objects.create(
            original_filename=uploaded_file.name,
            content_type=uploaded_file.content_type or "",
            size_bytes=uploaded_file.size,
            uploaded_by=uploaded_by,
        )
        blob.file.name = key
        blob.save(update_fields=["file"])
        return blob

    return Blob.objects.create(
        file=uploaded_file,
        original_filename=uploaded_file.name,
        content_type=uploaded_file.content_type or "",
        size_bytes=uploaded_file.size,
        uploaded_by=uploaded_by,
    )


def get_blob_url(blob: Blob) -> str:
    if settings.AWS_STORAGE_BUCKET_NAME:
        return _s3_client().generate_presigned_url(
            "get_object",
            Params={"Bucket": settings.AWS_STORAGE_BUCKET_NAME, "Key": blob.file.name},
            ExpiresIn=3600,
        )
    return blob.file.url


def delete_blob(blob: Blob) -> None:
    if settings.AWS_STORAGE_BUCKET_NAME:
        _s3_client().delete_object(Bucket=settings.AWS_STORAGE_BUCKET_NAME, Key=blob.file.name)
    else:
        blob.file.delete(save=False)
    blob.delete()

