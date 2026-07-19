"""
Custom claims injected into id_token/userinfo — referenced from settings.py
as OIDC_USERINFO. Keeps the "what does a token say about a user" concern
inside the oidc app, separate from the accounts app's actual auth-service
concern (validating a presented token) and business models.
"""


def userinfo(claims, user):
    claims["user_type"] = user.user_type
    claims["email_verified"] = user.email_verified
    claims["name"] = user.get_full_name() or user.username
    return claims
