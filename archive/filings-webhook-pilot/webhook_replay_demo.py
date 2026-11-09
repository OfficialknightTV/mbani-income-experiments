"""Offline regression sample for the received/processed filing event pair."""

import hashlib
import hmac
import json


EVENT_TYPES = {"filing.received", "filing.processed"}


def signature_for(body, timestamp, secret):
    signed_bytes = timestamp.encode("ascii") + b"." + body
    return hmac.new(secret, signed_bytes, hashlib.sha256).hexdigest()


def classify_delivery(body, headers, secret, now, seen):
    timestamp = headers.get("X-Filing-Timestamp", "")
    signature = headers.get("X-Filing-Signature-256", "")
    if not timestamp.isascii() or not timestamp.isdecimal() or len(timestamp) > 12:
        return "invalid_timestamp"
    if abs(now - int(timestamp)) > 300:
        return "outside_time_window"
    if not signature.isascii() or not hmac.compare_digest(
        signature_for(body, timestamp, secret), signature
    ):
        return "bad_signature"

    try:
        payload = json.loads(body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return "invalid_payload"
    if not isinstance(payload, dict):
        return "invalid_payload"
    filing_id = payload.get("filing_id")
    event_type = headers.get("X-Filing-Event")
    if not isinstance(filing_id, str) or not filing_id.strip():
        return "invalid_payload"
    if event_type not in EVENT_TYPES or payload.get("event_type") != event_type:
        return "unexpected_event"

    identity = (filing_id, event_type)
    if identity in seen:
        return "duplicate"
    seen.add(identity)
    return "accepted"


def fixture(event_type, timestamp, secret):
    body = json.dumps({"event_type": event_type, "filing_id": "900001"}).encode("utf-8")
    timestamp = str(timestamp)
    return body, {
        "X-Filing-Timestamp": timestamp,
        "X-Filing-Signature-256": signature_for(body, timestamp, secret),
        "X-Filing-Event": event_type,
    }


def main():
    now = 1_794_200_000
    secret = b"synthetic-test-key"
    received = fixture("filing.received", now, secret)
    processed = fixture("filing.processed", now, secret)
    retry = fixture("filing.received", now + 10, secret)
    stale = fixture("filing.received", now - 301, secret)
    changed_body = received[0].replace(b"900001", b"900002"), received[1]
    changed_header = received[0], {**received[1], "X-Filing-Event": "filing.processed"}
    cases = [
        ("initial receipt", received, "accepted"),
        ("retry with a fresh signature", retry, "duplicate"),
        ("same filing, different lifecycle event", processed, "accepted"),
        ("stale signature", stale, "outside_time_window"),
        ("altered body", changed_body, "bad_signature"),
        ("header differs from signed event", changed_header, "unexpected_event"),
    ]

    seen = set()
    for name, (body, headers), expected in cases:
        actual = classify_delivery(body, headers, secret, now + 10, seen)
        if actual != expected:
            raise AssertionError(f"{name}: expected {expected}, got {actual}")
        print(f"PASS {name}: {actual}")
    if len(seen) != 2:
        raise AssertionError(f"Expected two accepted event keys, got {len(seen)}")
    print("6/6 synthetic fixtures passed. Two lifecycle events accepted once each.")


if __name__ == "__main__":
    main()
