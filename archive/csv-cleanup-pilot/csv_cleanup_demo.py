"""Show a $15 CSV cleanup on fictional inventory rows."""

import csv
import io
from collections import defaultdict


def cleanup(source):
    reader = csv.DictReader(source, strict=True)
    if reader.fieldnames != ["sku", "description", "category"]:
        raise ValueError("Expected sku, description, category columns")

    rows_by_sku = defaultdict(list)
    exceptions = []
    for row in reader:
        if None in row or None in row.values():
            raise ValueError(f"Unexpected number of fields at line {reader.line_num}")
        normalized = {name: value.strip() for name, value in row.items()}
        if not normalized["sku"]:
            exceptions.append({**normalized, "line": reader.line_num, "reason": "missing_sku"})
            continue
        rows_by_sku[normalized["sku"]].append((reader.line_num, normalized))

    clean_rows = []
    duplicates_removed = 0
    for group in rows_by_sku.values():
        _, first = group[0]
        if any(row != first for _, row in group[1:]):
            exceptions.extend({**row, "line": line, "reason": "conflicting_sku"} for line, row in group)
        else:
            clean_rows.append(first)
            duplicates_removed += len(group) - 1
    return clean_rows, exceptions, duplicates_removed


def show_csv(rows, columns):
    output = io.StringIO(newline="")
    writer = csv.DictWriter(output, fieldnames=columns, lineterminator="\n")
    writer.writeheader()
    writer.writerows(rows)
    return output.getvalue()


def demo():
    sample = """sku,description,category
0001, Anchor ,Hardware
0001,Anchor,Hardware
0002,Hinge,Hardware
0002,Hinge,Fixtures
, Bolt ,Hardware
0003,"Nuts, pack of 6",Hardware
"""
    clean, review, removed = cleanup(io.StringIO(sample))
    assert [row["sku"] for row in clean] == ["0001", "0003"]
    assert clean[0]["description"] == "Anchor"
    assert clean[1]["description"] == "Nuts, pack of 6"
    assert [row["reason"] for row in review] == ["missing_sku", "conflicting_sku", "conflicting_sku"]
    assert removed == 1
    assert len(clean) + len(review) + removed == 6

    for malformed in ("0001,Anchor\n", "0001,Anchor,Hardware,extra\n"):
        try:
            cleanup(io.StringIO("sku,description,category\n" + malformed))
        except ValueError:
            continue
        raise AssertionError("Accepted a malformed row")

    print("INPUT (six fictional rows)")
    print(sample)
    print("CLEAN")
    print(show_csv(clean, ["sku", "description", "category"]))
    print("REVIEW")
    print(show_csv(review, ["sku", "description", "category", "line", "reason"]))
    print(f"Reconciled: {len(clean)} clean + {len(review)} review + {removed} duplicate = 6 input rows")


if __name__ == "__main__":
    demo()
