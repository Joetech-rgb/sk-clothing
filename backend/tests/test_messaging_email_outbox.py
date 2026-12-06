"""The outbox sends email as well as SMS: queued once per key, sent through the email provider,
bodies cleared at the end, failures retried or given up on exactly as for SMS."""

import pytest
from pytest_django.fixtures import SettingsWrapper

from apps.messaging import services
from apps.messaging.factory import fake_email, fake_sms
from apps.messaging.models import OutboxMessage
from apps.messaging.providers import FakeEmailProvider, SendResult

pytestmark = pytest.mark.django_db


@pytest.fixture(autouse=True)
def _use_fake_email(settings: SettingsWrapper) -> FakeEmailProvider:
    settings.EMAIL_PROVIDER = "fake"
    fake = fake_email()
    fake.sent.clear()
    return fake


def _queue(key: str, **overrides: object) -> tuple[OutboxMessage, bool]:
    args: dict = {
        "to": "customer@example.com",
        "subject": "Your order",
        "text": "Plain text",
        "html": "<p>Plain text</p>",
        "template": "order_confirmation",
        "idempotency_key": key,
        "enqueue": False,
    }
    args.update(overrides)
    return services.queue_email(**args)


class _StubProvider:
    def __init__(self, result: SendResult) -> None:
        self.result = result

    def send(
        self, to: str, subject: str, text: str, *, html: str | None = None, idempotency_key: str
    ) -> SendResult:
        return self.result


def test_queue_email_stores_a_pending_email() -> None:
    message, created = _queue("email-outbox-1")
    assert created is True
    assert message.channel == "email"
    assert message.status == OutboxMessage.Status.PENDING
    assert message.subject == "Your order"
    assert message.body == "Plain text"
    assert message.html_body == "<p>Plain text</p>"


def test_queueing_the_same_key_twice_makes_one_row() -> None:
    first, created_first = _queue("email-outbox-2")
    second, created_second = _queue("email-outbox-2", subject="A different subject")
    assert created_first is True
    assert created_second is False
    assert first.pk == second.pk
    assert OutboxMessage.objects.filter(idempotency_key="email-outbox-2").count() == 1


def test_a_key_and_a_recipient_are_required() -> None:
    with pytest.raises(ValueError):
        _queue("")
    with pytest.raises(ValueError):
        _queue("email-outbox-3", to="")


def test_a_long_address_fits() -> None:
    address = "a" * 60 + "@" + "b" * 60 + ".example.com"
    message, _ = _queue("email-outbox-4", to=address)
    message.refresh_from_db()
    assert message.recipient == address


def test_deliver_sends_through_the_email_provider(_use_fake_email: FakeEmailProvider) -> None:
    message, _ = _queue("email-outbox-5")
    assert services.deliver(message.pk) == OutboxMessage.Status.SENT
    assert _use_fake_email.sent == [("customer@example.com", "Your order", "Plain text")]
    message.refresh_from_db()
    assert message.status == OutboxMessage.Status.SENT
    assert message.provider_id.startswith("fake-email-")
    assert message.body == ""
    assert message.html_body == ""
    assert message.attempts == 1


def test_a_retryable_failure_goes_back_to_pending(monkeypatch: pytest.MonkeyPatch) -> None:
    result = SendResult(accepted=False, error="rate_limited", retryable=True)
    monkeypatch.setattr(services, "get_email_provider", lambda: _StubProvider(result))
    message, _ = _queue("email-outbox-6")
    assert services.deliver(message.pk) == OutboxMessage.Status.PENDING
    message.refresh_from_db()
    assert message.last_error == "rate_limited"
    assert message.attempts == 1
    assert message.body == "Plain text"  # kept for the next try


def test_a_permanent_failure_gives_up_and_clears_the_body(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    result = SendResult(accepted=False, error="invalid_address", retryable=False)
    monkeypatch.setattr(services, "get_email_provider", lambda: _StubProvider(result))
    message, _ = _queue("email-outbox-7")
    assert services.deliver(message.pk) == OutboxMessage.Status.FAILED
    message.refresh_from_db()
    assert message.last_error == "invalid_address"
    assert message.body == ""
    assert message.html_body == ""


def test_a_missing_email_setting_is_retried_not_lost(
    settings: SettingsWrapper, monkeypatch: pytest.MonkeyPatch
) -> None:
    settings.EMAIL_PROVIDER = ""
    settings.DEBUG = False
    monkeypatch.delenv("EMAIL_PROVIDER", raising=False)
    message, _ = _queue("email-outbox-8")
    assert services.deliver(message.pk) == OutboxMessage.Status.PENDING
    message.refresh_from_db()
    assert message.last_error == "provider_exception"
    assert message.body == "Plain text"


def test_sms_still_goes_through_the_sms_provider(settings: SettingsWrapper) -> None:
    settings.SMS_PROVIDER = "fake"
    before = len(fake_sms().sent)
    message, _ = services.queue_sms(
        to_e164="+233200000000",
        text="hello",
        template="test",
        idempotency_key="email-outbox-sms-1",
        enqueue=False,
    )
    assert services.deliver(message.pk) == OutboxMessage.Status.SENT
    assert len(fake_sms().sent) == before + 1
