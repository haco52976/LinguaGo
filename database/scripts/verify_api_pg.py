import json
import sys
import urllib.error
import urllib.parse
import urllib.request

BASE = "http://127.0.0.1:3000/api"


def req(method, path, body=None):
    url = BASE + path
    data = json.dumps(body).encode("utf-8") if body is not None else None
    headers = {"Content-Type": "application/json"} if data is not None else {}
    r = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(r, timeout=10) as resp:
        return resp.status, json.loads(resp.read().decode("utf-8"))


def check(name, cond, detail=""):
    status = "PASS" if cond else "FAIL"
    print(f"[{status}] {name}" + (f" — {detail}" if detail else ""))
    if not cond:
        sys.exit(1)


def main():
    # 1. Health + PostgreSQL 22 tables
    code, health = req("GET", "/health")
    db = health.get("database", {})
    check(
        "GET /api/health",
        code == 200 and db.get("connected") is True and db.get("tableCount") == 22,
        f"connected={db.get('connected')}, tables={db.get('tableCount')}",
    )

    # 2. TOEIC Summary (81 balanced decks, 3563 words)
    code, summary = req("GET", "/toeic/summary")
    totals = summary.get("totals", {})
    check(
        "GET /api/toeic/summary",
        code == 200 and totals.get("words") == 3563 and totals.get("decks") == 81,
        f"decks={totals.get('decks')}, words={totals.get('words')}, levels={len(summary.get('byLevel', []))}",
    )

    # 3. Paginated Decks (every deck 30-55 words)
    code, decks = req("GET", "/toeic/decks?level=A2&page=1&limit=12")
    check(
        "GET /api/toeic/decks?level=A2&page=1&limit=12",
        code == 200 and len(decks.get("items", [])) == 12 and decks["pagination"]["total"] == 18 and all(30 <= d["word_count"] <= 55 for d in decks["items"]),
        f"items={len(decks.get('items', []))}, totalA2={decks['pagination']['total']}",
    )

    # 4. Paginated & Searchable Vocab
    code, vocab = req("GET", "/toeic/vocab?q=contract&page=1&limit=10")
    items = vocab.get("items", [])
    check(
        "GET /api/toeic/vocab?q=contract",
        code == 200 and len(items) >= 1 and any("contract" in x["word"].lower() for x in items),
        f"matched={vocab['pagination']['total']}, first={items[0]['word'] if items else None}",
    )

    first_id = items[0]["id"]

    # 5. SM-2 Rating persisted in PostgreSQL
    code, rated = req("POST", f"/toeic/vocab/{first_id}/rate", {"q": 4})
    check(
        f"POST /api/toeic/vocab/{first_id}/rate",
        code == 200 and rated.get("n", 0) >= 1 and rated.get("ef", 0) >= 1.3,
        f"ef={rated.get('ef')}, iv={rated.get('iv')}, n={rated.get('n')}",
    )

    # 6. Toggle Save persisted in PostgreSQL (toggle twice to leave clean)
    code, s1 = req("POST", f"/toeic/vocab/{first_id}/save")
    code2, s2 = req("POST", f"/toeic/vocab/{first_id}/save")
    check(
        f"POST /api/toeic/vocab/{first_id}/save",
        code == 200 and code2 == 200 and s1["saved"] != s2["saved"],
        f"toggle1={s1['saved']} -> toggle2={s2['saved']}",
    )

    # 7. Admin PG CRUD: Upsert -> Soft Delete (6s) -> Undo -> Audit Log
    code, created = req(
        "POST",
        "/admin/pg/vocab",
        {
            "deckId": decks["items"][0]["id"],
            "word": "verify_pg_e2e_word",
            "ipa": "/ˈvɛrɪfaɪ/",
            "meaning": "kiểm thử tích hợp PostgreSQL",
            "example": "We verify the PostgreSQL API end-to-end.",
        },
    )
    new_id = created.get("id")
    check("POST /api/admin/pg/vocab (insert)", code == 200 and bool(new_id), f"id={new_id}")

    code, deleted = req("DELETE", f"/admin/pg/vocab/{new_id}")
    check(
        f"DELETE /api/admin/pg/vocab/{new_id} (6s soft-delete)",
        code == 200 and deleted.get("id") == new_id,
        f"id={deleted.get('id')}, word={deleted.get('word')}",
    )

    code, restored = req("POST", f"/admin/pg/vocab/{new_id}/undo")
    check(
        f"POST /api/admin/pg/vocab/{new_id}/undo",
        code == 200 and restored.get("restored") is True,
        f"restored={restored.get('restored')}",
    )

    code, audit = req("GET", "/admin/pg/audit?limit=10")
    check(
        "GET /api/admin/pg/audit",
        code == 200 and len(audit.get("items", [])) >= 3,
        f"audit_rows={len(audit.get('items', []))}",
    )

    # Soft-delete the test word so the 2s scheduler purges it cleanly (or keep DB count exact at 3563)
    req("DELETE", f"/admin/pg/vocab/{new_id}")
    print("ALL POSTGRESQL API END-TO-END CHECKS PASSED!")


if __name__ == "__main__":
    main()
