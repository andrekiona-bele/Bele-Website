"""
Thin re-export of django-vite's tags under our own library name, so
templates can `{% load vite_tags %}` (matching the reference project)
instead of `{% load django_vite %}`.
"""

from django import template
from django_vite.templatetags.django_vite import (
    vite_asset,
    vite_asset_url,
    vite_hmr_client,
    vite_legacy_asset,
    vite_legacy_polyfills,
    vite_preload_asset,
    vite_react_refresh,
)

register = template.Library()

register.simple_tag(vite_hmr_client)
register.simple_tag(vite_asset)
register.simple_tag(vite_preload_asset)
register.simple_tag(vite_asset_url)
register.simple_tag(vite_legacy_polyfills)
register.simple_tag(vite_legacy_asset)
register.simple_tag(vite_react_refresh)
