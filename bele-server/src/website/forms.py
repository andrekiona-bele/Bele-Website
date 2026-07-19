from django import forms


class ContactForm(forms.Form):
    full_name = forms.CharField(max_length=120)
    email = forms.EmailField()
    company = forms.CharField(max_length=120, required=False)
    message = forms.CharField(widget=forms.Textarea(attrs={"rows": 4}))


class ConsultationForm(forms.Form):
    full_name = forms.CharField(max_length=120)
    email = forms.EmailField()
    organization = forms.CharField(max_length=120)
    focus_area = forms.CharField(max_length=120)
    brief = forms.CharField(widget=forms.Textarea(attrs={"rows": 4}))
