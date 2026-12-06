from django.conf import settings
from django.contrib import messages
from django.shortcuts import redirect, render

from .constants import (
    ABOUT_COPY,
    DELIVERY_STEPS,
    ECOMMERCE_PACKAGES,
    HERO_PILLS,
    HOSTING_FEATURES,
    INDUSTRIES,
    MISSION,
    PRIMARY_NAV,
    PRODUCTS,
    SITE_STATS,
    SOLUTIONS,
    TRUST_POINTS,
    WEB_PACKAGES,
)
from .forms import ConsultationForm, ContactForm
from .notify import notify_marketing_enquiry


def home_view(request):
    return render(
        request,
        "website/home.html",
        {
            "active_nav": "home",
            "about_copy": ABOUT_COPY,
            "hero_pills": HERO_PILLS,
            "industries": INDUSTRIES[:6],
            "mission": MISSION,
            "primary_nav": PRIMARY_NAV,
            "products": PRODUCTS[:3],
            "site_stats": SITE_STATS,
            "solutions": SOLUTIONS[:6],
            "web_packages": WEB_PACKAGES[:1],
        },
    )


def services_view(request):
    return render(
        request,
        "website/services.html",
        {
            "active_nav": "services",
            "primary_nav": PRIMARY_NAV,
            "solutions": SOLUTIONS,
            "delivery_steps": DELIVERY_STEPS,
        },
    )


def sectors_view(request):
    return render(
        request,
        "website/sectors.html",
        {
            "active_nav": "sectors",
            "primary_nav": PRIMARY_NAV,
            "industries": INDUSTRIES,
        },
    )


def products_view(request):
    return render(
        request,
        "website/products.html",
        {
            "active_nav": "products",
            "primary_nav": PRIMARY_NAV,
            "products": PRODUCTS,
        },
    )


def pricing_view(request):
    return render(
        request,
        "website/pricing.html",
        {
            "active_nav": "pricing",
            "primary_nav": PRIMARY_NAV,
            "web_packages": WEB_PACKAGES,
            "ecommerce_packages": ECOMMERCE_PACKAGES,
            "hosting_features": HOSTING_FEATURES,
        },
    )


def about_view(request):
    return render(
        request,
        "website/about.html",
        {
            "active_nav": "about",
            "primary_nav": PRIMARY_NAV,
            "about_copy": ABOUT_COPY,
            "mission": MISSION,
            "trust_points": TRUST_POINTS,
        },
    )


def contact_view(request):
    contact_form = ContactForm(prefix="contact")
    consultation_form = ConsultationForm(prefix="consult")
    contact_forms_enabled = getattr(settings, "WEBSITE_CONTACT_FORMS_ENABLED", True)

    if contact_forms_enabled and request.method == "POST":
        form_kind = request.POST.get("form_kind")
        if form_kind == "contact":
            contact_form = ContactForm(request.POST, prefix="contact")
            if contact_form.is_valid():
                cleaned = contact_form.cleaned_data
                sent = notify_marketing_enquiry(
                    "Website contact enquiry",
                    [
                        f"Name: {cleaned['full_name']}",
                        f"Email: {cleaned['email']}",
                        f"Company: {cleaned['company']}",
                        "",
                        cleaned["message"],
                    ],
                )
                if sent:
                    messages.success(request, "Your message has been sent. The Bele team will follow up shortly.")
                    return redirect("website-contact")
                messages.error(request, "Your message could not be sent. Please use the email link below.")
                contact_form.add_error(None, "Email delivery is temporarily unavailable.")
        elif form_kind == "consult":
            consultation_form = ConsultationForm(request.POST, prefix="consult")
            if consultation_form.is_valid():
                cleaned = consultation_form.cleaned_data
                sent = notify_marketing_enquiry(
                    "Website consultation request",
                    [
                        f"Name: {cleaned['full_name']}",
                        f"Email: {cleaned['email']}",
                        f"Organization: {cleaned['organization']}",
                        f"Focus area: {cleaned['focus_area']}",
                        "",
                        cleaned["brief"],
                    ],
                )
                if sent:
                    messages.success(request, "Consultation request received. We will contact you with next steps.")
                    return redirect("website-contact")
                messages.error(request, "Your request could not be sent. Please use the email link below.")

    return render(
        request,
        "website/contact.html",
        {
            "active_nav": "contact",
            "primary_nav": PRIMARY_NAV,
            "consultation_form": consultation_form,
            "contact_forms_enabled": contact_forms_enabled,
            "contact_form": contact_form,
        },
    )


def coming_soon_view(request):
    return render(request, "website/coming_soon.html")
