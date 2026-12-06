"""Chooses the SMS provider. Everything else asks here and talks to the SmsProvider interface.

SMS_PROVIDER (a setting) picks it:
- "fake": records messages instead of sending them. For tests and local work only.
- a dotted path such as "apps.messaging.sms_hubtel.build": a function returning a provider.
- unset: the fake in DEBUG, otherwise nothing, so staging and production refuse to send until a
  real provider is configured. It is refused outright under the staging and production settings.
"""

import os
from importlib import import_module

from django.conf import settings

from .providers import EmailProvider, FakeEmailProvider, FakeSmsProvider, SmsProvider


class ProviderNotConfigured(RuntimeError):
    pass


_fake = FakeSmsProvider()


def fake_sms() -> FakeSmsProvider:
    """The shared fake, so tests can read what was 'sent'."""
    return _fake


def _deployed() -> bool:
    """True when running with the staging or production settings."""
    return os.environ.get("DJANGO_SETTINGS_MODULE", "").endswith((".prod", ".staging"))


def get_sms_provider() -> SmsProvider:
    name = getattr(settings, "SMS_PROVIDER", "")
    if name == "fake" or (not name and settings.DEBUG):
        if _deployed():  # a stray setting must never make codes vanish on a live site
            raise ProviderNotConfigured("the fake SMS provider cannot be used when deployed")
        return _fake
    if not name:
        raise ProviderNotConfigured("SMS_PROVIDER is not set")
    module, _, attribute = name.rpartition(".")
    if not module:
        raise ProviderNotConfigured(f"SMS_PROVIDER {name!r} is not a dotted path")
    return getattr(import_module(module), attribute)()


_fake_email = FakeEmailProvider()


def fake_email() -> FakeEmailProvider:
    """The shared fake, so tests can read what was 'sent'."""
    return _fake_email


def get_email_provider() -> EmailProvider:
    """EMAIL_PROVIDER (a setting or an environment variable) picks it, like SMS_PROVIDER."""
    name = getattr(settings, "EMAIL_PROVIDER", "") or os.environ.get("EMAIL_PROVIDER", "")
    if name == "fake" or (not name and settings.DEBUG):
        if _deployed():
            raise ProviderNotConfigured("the fake email provider cannot be used when deployed")
        return _fake_email
    if not name:
        raise ProviderNotConfigured("EMAIL_PROVIDER is not set")
    module, _, attribute = name.rpartition(".")
    if not module:
        raise ProviderNotConfigured(f"EMAIL_PROVIDER {name!r} is not a dotted path")
    return getattr(import_module(module), attribute)()
