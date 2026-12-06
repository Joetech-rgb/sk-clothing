"""The Resend email provider. Standard library only: no SDK, no new dependency.

Select it with EMAIL_PROVIDER=apps.messaging.email_resend.build and set, in the server's
environment (secrets, never in the repo):

    RESEND_API_KEY   the API key from the Resend dashboard
    EMAIL_FROM       a sender on a domain verified in Resend, for example
                     "S.K Clothing <orders@yourdomain.com>"

Until a domain is verified in Resend, it only delivers to the account owner's own address, so use
the fake provider for everything else.

Resend takes an Idempotency-Key header, so a retried send is not sent twice. Which answers are
permanent and which are worth retrying is our reading and must be confirmed against Resend's own
documentation and a real test send before this is switched on: a bad request or an invalid
address is permanent; rate limiting, bad credentials or an unverified domain (fixable while the
message waits), a conflict, and any server error are retried.

Never log the API key, a message, or an email address. Only short error codes are logged.
"""

import json
import logging
import os
import urllib.error
import urllib.request
from typing import Any

from .factory import ProviderNotConfigured
from .providers import SendResult

logger = logging.getLogger(__name__)

URL = "https://api.resend.com/emails"
MAX_RESPONSE_BYTES = 1_000_000
# HTTP answers worth retrying besides any 5xx: bad credentials, unverified domain, rate limit,
# and a conflict with a request that is still running under the same idempotency key.
RETRYABLE_HTTP = frozenset({401, 403, 409, 429})


class _Unreachable(Exception):
    pass


class ResendEmailProvider:
    def __init__(self, api_key: str, sender: str, *, timeout: float = 10.0) -> None:
        self._api_key = api_key
        self._sender = sender
        self._timeout = timeout

    def _build_request(
        self, payload: dict[str, Any], idempotency_key: str
    ) -> urllib.request.Request:
        headers = {
            "Authorization": f"Bearer {self._api_key}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        }
        if idempotency_key:
            headers["Idempotency-Key"] = idempotency_key[:256]
        return urllib.request.Request(
            URL, data=json.dumps(payload).encode(), method="POST", headers=headers
        )

    def _post(self, request: urllib.request.Request) -> tuple[int, bytes]:
        try:
            with urllib.request.urlopen(request, timeout=self._timeout) as response:
                return response.status, response.read(MAX_RESPONSE_BYTES)
        except urllib.error.HTTPError as error:
            return error.code, error.read(MAX_RESPONSE_BYTES)
        except (urllib.error.URLError, TimeoutError, OSError) as error:
            raise _Unreachable from error

    def send(
        self, to: str, subject: str, text: str, *, html: str | None = None, idempotency_key: str
    ) -> SendResult:
        payload: dict[str, Any] = {
            "from": self._sender,
            "to": [to],
            "subject": subject,
            "text": text,
        }
        if html:
            payload["html"] = html
        try:
            status, raw = self._post(self._build_request(payload, idempotency_key))
        except _Unreachable:
            return self._failed("resend_unreachable", retryable=True)
        if status >= 400:
            retryable = status >= 500 or status in RETRYABLE_HTTP
            return self._failed(f"resend_http_{status}", retryable=retryable)
        try:
            body = json.loads(raw)
        except ValueError:
            return self._failed("resend_unreadable", retryable=True)
        message_id = body.get("id") if isinstance(body, dict) else None
        if not isinstance(message_id, str) or not message_id:
            return self._failed("resend_no_id", retryable=True)
        return SendResult(accepted=True, provider_id=message_id[:64])

    @staticmethod
    def _failed(error: str, *, retryable: bool) -> SendResult:
        logger.warning("resend did not take a message (%s)", error)
        return SendResult(accepted=False, error=error, retryable=retryable)


def build() -> ResendEmailProvider:
    api_key = os.environ.get("RESEND_API_KEY", "").strip()
    sender = os.environ.get("EMAIL_FROM", "").strip()
    if not api_key or not sender:
        raise ProviderNotConfigured("RESEND_API_KEY and EMAIL_FROM must both be set")
    return ResendEmailProvider(api_key, sender)
