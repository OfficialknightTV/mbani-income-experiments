"""Validate one fictional bill-of-lading layout from pre-extracted text."""

import argparse
import json
import re
from collections import defaultdict
from datetime import date
from pathlib import Path


def validate(text):
    labels = {
        "bol number": "bol_number",
        "ship date": "ship_date",
        "shipper": "shipper",
        "consignee": "consignee",
        "total pieces": "total_pieces",
    }
    candidates = defaultdict(set)
    for line in text.splitlines():
        label, separator, value = line.partition(":")
        field = labels.get(label.strip().casefold())
        if separator and field and value.strip():
            candidates[field].add(value.strip())

    record = {}
    issues = []
    for field in labels.values():
        values = candidates[field]
        if not values:
            issues.append({"field": field, "reason": "missing"})
            continue
        if len(values) > 1:
            issues.append({"field": field, "reason": "conflicting_values"})
            continue

        value = next(iter(values))
        try:
            if field == "bol_number" and not re.fullmatch(r"[A-Z0-9-]{3,40}", value):
                raise ValueError
            if field == "ship_date":
                if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", value):
                    raise ValueError
                value = date.fromisoformat(value).isoformat()
            if field == "total_pieces":
                if not re.fullmatch(r"[1-9][0-9]{0,5}", value):
                    raise ValueError
                value = int(value)
        except ValueError:
            issues.append({"field": field, "reason": "invalid_format_or_value"})
            continue
        record[field] = value

    return {"status": "review" if issues else "ready", "record": record, "issues": issues}


def verify():
    complete = """BOL number: DEMO-472
Ship date: 2026-11-09
Shipper: Fictional Shipping Co
Consignee: Fictional Receiving Co
Total pieces: 24"""
    missing = complete.replace("Total pieces: 24", "")
    conflict = complete + "\nTotal pieces: 42"
    invalid = complete.replace("2026-11-09", "2026-02-30").replace("24", "-4")
    duplicate = complete + "\nTotal pieces: 24"

    results = {name: validate(sample) for name, sample in (
        ("complete", complete), ("missing", missing), ("conflict", conflict),
        ("invalid", invalid), ("duplicate", duplicate),
    )}
    assert results["complete"] == {
        "status": "ready",
        "record": {
            "bol_number": "DEMO-472", "ship_date": "2026-11-09",
            "shipper": "Fictional Shipping Co", "consignee": "Fictional Receiving Co",
            "total_pieces": 24,
        },
        "issues": [],
    }
    assert results["missing"]["issues"] == [{"field": "total_pieces", "reason": "missing"}]
    assert results["conflict"]["issues"] == [{"field": "total_pieces", "reason": "conflicting_values"}]
    assert results["invalid"]["issues"] == [
        {"field": "ship_date", "reason": "invalid_format_or_value"},
        {"field": "total_pieces", "reason": "invalid_format_or_value"},
    ]
    for name in ("missing", "conflict", "invalid"):
        assert results[name]["status"] == "review"
        assert "total_pieces" not in results[name]["record"]
    assert results["duplicate"] == results["complete"]
    return {"data": "synthetic", "checks_passed": len(results), "cases": results}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("text_file", type=Path, nargs="?", help="UTF-8 input file, or omit to run the checks")
    args = parser.parse_args()
    result = validate(args.text_file.read_text(encoding="utf-8-sig")) if args.text_file else verify()
    print(json.dumps(result, indent=2))
