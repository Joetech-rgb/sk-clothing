import json

import pytest

from apps.messaging import email_resend as rs
from apps.messaging.factory import ProviderNotConfigured, fake_email, get_email_provider

KEY = "re_secret_key_123"
TO = "ama@example.com"


def provider(status=200, body=b'{"id": "em_1"}', error=None):
    instance = rs.ResendEmailProvider(KEY, "S.K Clothing <orders@example.com>")
    seen = []

    def post(request):
        seen.append(request)
        if error is not None:
            raise error
        return status, body

    instance._post = post
    instance.seen = seen
    return instance


def send(instance, **kwargs):
    key = "payment_received-7"
    return instance.send(TO, "Your order", "Thanks.", idempotency_key=key, **kwargs)


def test_a_sent_email_is_accepted_with_its_id():
    result = send(provider())
    assert result.accepted and result.provider_id == "em_1"


def test_the_request_carries_the_key_idempotency_key_and_json_body():
    instance = provider()
    send(instance, html="<p>Thanks.</p>")
    request = instance.seen[0]
    assert request.full_url == rs.URL
    assert request.get_header("Authorization") == f"Bearer {KEY}"
    assert request.get_header("Idempotency-key") == "payment_received-7"
    body = json.loads(request.data)
    assert body["to"] == [TO] and body["subject"] == "Your order" and body["text"] == "Thanks."
    assert body["from"] == "S.K Clothing <orders@example.com>" and body["html"] == "<p>Thanks.</p>"


def test_html_is_left_out_when_not_given():
    instance = provider()
    send(instance)
    assert "html" not in json.loads(instance.seen[0].data)


@pytest.mark.parametrize("status", [400, 404, 422])
def test_a_bad_request_is_permanent(status):
    result = send(provider(status=status, body=b'{"message": "bad"}'))
    assert not result.accepted and not result.retryable and result.error == f"resend_http_{status}"


@pytest.mark.parametrize("status", [401, 403, 409, 429, 500, 503])
def test_fixable_or_temporary_failures_are_retried(status):
    result = send(provider(status=status, body=b"{}"))
    assert not result.accepted and result.retryable and result.error == f"resend_http_{status}"


def test_a_dropped_connection_is_retried():
    result = send(provider(error=rs._Unreachable()))
    assert not result.accepted and result.retryable and result.error == "resend_unreachable"


@pytest.mark.parametrize("body", [b"not json", b"{}", b'{"id": ""}', b'{"id": 5}'])
def test_an_unreadable_success_is_retried_safely(body):
    result = send(provider(body=body))
    assert not result.accepted and result.retryable


def test_errors_never_contain_the_key_or_the_address():
    for status, body in ((200, b"not json"), (422, b"{}"), (500, b"{}")):
        error = send(provider(status=status, body=body)).error
        assert KEY not in error and TO not in error


def test_build_needs_both_settings(monkeypatch):
    monkeypatch.delenv("RESEND_API_KEY", raising=False)
    monkeypatch.setenv("EMAIL_FROM", "S.K <orders@example.com>")
    with pytest.raises(ProviderNotConfigured) as caught:
        rs.build()
    assert KEY not in str(caught.value)
    monkeypatch.setenv("RESEND_API_KEY", KEY)
    monkeypatch.delenv("EMAIL_FROM")
    with pytest.raises(ProviderNotConfigured):
        rs.build()


def test_the_factory_returns_resend_when_the_setting_names_it(monkeypatch, settings):
    monkeypatch.setenv("RESEND_API_KEY", KEY)
    monkeypatch.setenv("EMAIL_FROM", "S.K <orders@example.com>")
    settings.EMAIL_PROVIDER = "apps.messaging.email_resend.build"
    assert isinstance(get_email_provider(), rs.ResendEmailProvider)


def test_the_factory_refuses_when_nothing_is_set_and_debug_is_off(monkeypatch, settings):
    monkeypatch.delenv("EMAIL_PROVIDER", raising=False)
    settings.EMAIL_PROVIDER = ""
    settings.DEBUG = False
    with pytest.raises(ProviderNotConfigured):
        get_email_provider()


def test_the_fake_is_used_in_debug_but_never_when_deployed(monkeypatch, settings):
    monkeypatch.delenv("EMAIL_PROVIDER", raising=False)
    settings.EMAIL_PROVIDER = ""
    settings.DEBUG = True
    monkeypatch.setenv("DJANGO_SETTINGS_MODULE", "config.settings.local")
    assert get_email_provider() is fake_email()
    monkeypatch.setenv("DJANGO_SETTINGS_MODULE", "config.settings.prod")
    with pytest.raises(ProviderNotConfigured):
        get_email_provider()
