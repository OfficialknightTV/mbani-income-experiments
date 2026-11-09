"""Synthetic, one-SKU order reservation demo."""

import json
import sqlite3
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Barrier


def reserve(db, channel, order_id, sku, quantity):
    if any(not isinstance(key, str) or not key.strip() for key in (channel, order_id, sku)):
        raise ValueError("Channel, order ID and canonical SKU are required")
    if type(quantity) is not int or not 1 <= quantity <= 1_000_000:
        raise ValueError("Expected a positive integer quantity within the demo limit")

    with closing(sqlite3.connect(db, timeout=10)) as conn, conn:
        conn.execute("BEGIN IMMEDIATE")
        prior = conn.execute(
            "SELECT sku, quantity, status FROM decisions WHERE channel = ? AND order_id = ?",
            (channel, order_id),
        ).fetchone()
        if prior is not None:
            if prior[:2] != (sku, quantity):
                raise ValueError("Order key was already used with different items")
            return {"status": prior[2], "replayed": True}

        updated = conn.execute(
            "UPDATE inventory SET available = available - ? WHERE sku = ? AND available >= ?",
            (quantity, sku, quantity),
        ).rowcount
        if updated:
            status = "reserved"
        elif conn.execute("SELECT 1 FROM inventory WHERE sku = ?", (sku,)).fetchone():
            status = "out_of_stock"
        else:
            status = "unknown_sku"

        conn.execute(
            "INSERT INTO decisions VALUES (?, ?, ?, ?, ?)",
            (channel, order_id, sku, quantity, status),
        )
        return {"status": status, "replayed": False}


def verify(db):
    with closing(sqlite3.connect(db)) as conn, conn:
        conn.executescript("""
            CREATE TABLE inventory (
                sku TEXT PRIMARY KEY,
                available INTEGER NOT NULL CHECK (available >= 0)
            );
            CREATE TABLE decisions (
                channel TEXT NOT NULL, order_id TEXT NOT NULL, sku TEXT NOT NULL,
                quantity INTEGER NOT NULL CHECK (quantity > 0),
                status TEXT NOT NULL,
                PRIMARY KEY (channel, order_id)
            );
            INSERT INTO inventory VALUES ('DEMO-1', 1), ('DEMO-ROLLBACK', 1);
            CREATE TRIGGER reject_test_decision BEFORE INSERT ON decisions
            WHEN NEW.order_id = 'ORDER-FAIL'
            BEGIN SELECT RAISE(ABORT, 'synthetic decision-write failure'); END;
        """)

    starting_gate = Barrier(2)

    def request(channel):
        starting_gate.wait(timeout=5)
        return channel, reserve(db, channel, "ORDER-1", "DEMO-1", 1)

    with ThreadPoolExecutor(max_workers=2) as pool:
        initial = dict(pool.map(request, ("store-a", "store-b")))
    assert sorted(r["status"] for r in initial.values()) == ["out_of_stock", "reserved"]

    winner = next(channel for channel, r in initial.items() if r["status"] == "reserved")
    replay = reserve(db, winner, "ORDER-1", "DEMO-1", 1)
    assert replay == {"status": "reserved", "replayed": True}
    try:
        reserve(db, winner, "ORDER-1", "DEMO-1", 2)
    except ValueError as exc:
        assert str(exc) == "Order key was already used with different items"
    else:
        raise AssertionError("Changed payload accepted for an existing order key")

    assert reserve(db, "store-a", "ORDER-2", "ABSENT", 1)["status"] == "unknown_sku"

    try:
        reserve(db, "store-a", "ORDER-FAIL", "DEMO-ROLLBACK", 1)
    except sqlite3.IntegrityError as exc:
        assert "synthetic decision-write failure" in str(exc)
    else:
        raise AssertionError("Expected the decision write to fail")

    with closing(sqlite3.connect(db)) as conn:
        balances = dict(conn.execute("SELECT sku, available FROM inventory"))
        records = conn.execute("SELECT COUNT(*) FROM decisions").fetchone()[0]
    assert balances == {"DEMO-1": 0, "DEMO-ROLLBACK": 1} and records == 3
    return {
        "data": "synthetic",
        "concurrent_requests": initial,
        "replay": replay,
        "changed_payload_rejected": True,
        "unknown_sku_detected": True,
        "stock_after_race": balances["DEMO-1"],
        "stock_after_failed_write": balances["DEMO-ROLLBACK"],
        "durable_decisions": records,
    }


if __name__ == "__main__":
    with TemporaryDirectory(prefix="mbani-order-pilot-") as directory:
        print(json.dumps(verify(Path(directory) / "synthetic.sqlite3"), indent=2))
