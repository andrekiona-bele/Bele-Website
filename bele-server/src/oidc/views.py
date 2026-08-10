from django.contrib import messages
from django.contrib.auth import views as auth_views
from django.shortcuts import redirect
from django.urls import reverse_lazy
from django.views.generic.edit import FormView

from beletechno_server.accounts.services.auth_service import register_client

from .forms import PartnerRegisterForm
from .models import EmailVerificationToken


class LoginView(auth_views.LoginView):
    template_name = "registration/login.html"


class RegisterView(FormView):
    template_name = "registration/register.html"
    form_class = PartnerRegisterForm
    success_url = reverse_lazy("login")

    def _client_ip(self):
        return self.request.META.get("REMOTE_ADDR", "unknown")

    def form_valid(self, form):
        ok, errors = register_client(
            email=form.cleaned_data["email"],
            password=form.cleaned_data["password"],
            full_name=form.cleaned_data["full_name"],
            company_name=form.cleaned_data["company_name"],
            client_ip=self._client_ip(),
        )
        if not ok:
            for error in errors:
                form.add_error(None, error)
            return self.form_invalid(form)

        messages.success(
            self.request,
            "Your partner account request has been created. Check your email to verify your address, then sign in.",
        )
        return super().form_valid(form)


class LogoutView(auth_views.LogoutView):
    next_page = "login"


class PasswordResetView(auth_views.PasswordResetView):
    template_name = "registration/password_reset_form.html"
    email_template_name = "registration/password_reset_email.html"
    subject_template_name = "registration/password_reset_subject.txt"
    success_url = "/password-reset/done/"


class PasswordResetDoneView(auth_views.PasswordResetDoneView):
    template_name = "registration/password_reset_done.html"


class PasswordResetConfirmView(auth_views.PasswordResetConfirmView):
    template_name = "registration/password_reset_confirm.html"
    success_url = "/password-reset/complete/"


class PasswordResetCompleteView(auth_views.PasswordResetCompleteView):
    template_name = "registration/password_reset_complete.html"


def verify_email_view(request, token):
    try:
        verification = EmailVerificationToken.objects.select_related("user").get(token=token)
    except EmailVerificationToken.DoesNotExist:
        messages.error(request, "This verification link is invalid. Request a new account email if you still need access.")
        return redirect("login")

    if verification.used_at is not None:
        messages.info(request, "This email address has already been verified. You can sign in now.")
        return redirect("login")

    if verification.is_expired():
        messages.warning(request, "This verification link has expired. Request a fresh verification email to continue.")
        return redirect("login")

    verification.mark_used()
    user = verification.user
    user.email_verified = True
    user.save(update_fields=["email_verified"])
    messages.success(request, "Your email address has been verified. Sign in to continue.")
    return redirect("login")