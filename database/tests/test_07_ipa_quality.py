"""
Unit Test Gate 7 — 100% IPA Transcription Quality Audit
Verifies all 3,563 active TU_VUNG words and all 1,760 Reading glossary entries
have clean, valid Unicode IPA without missing values, extra spaces, retroflex ɳ,
ASCII apostrophes/colons, uppercase letters, or digits.
"""
from __future__ import annotations

import json
import os
import re
from pathlib import Path

import psycopg2
import pytest
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / ".env")
DSN = os.environ.get("DATABASE_URL", "postgresql://linguago:linguago123@127.0.0.1:5433/linguago")

BAD_IPA_RE = re.compile(r"[A-Z0-9ɳ'’:·]|^/\s|\s/$")


@pytest.fixture(scope="module")
def db_conn():
    conn = psycopg2.connect(DSN)
    yield conn
    conn.close()


def test_vocab_ipa_100_percent_clean(db_conn):
    with db_conn.cursor() as cur:
        cur.execute("SELECT MaTV, TuGoc, PhienAmIPA FROM TU_VUNG WHERE DaXoaTam = FALSE ORDER BY MaTV")
        rows = cur.fetchall()

    assert len(rows) >= 3500
    bad = []
    for matv, word, ipa in rows:
        if not ipa or not ipa.startswith("/") or not ipa.endswith("/") or len(ipa) < 3:
            bad.append((matv, word, ipa, "missing_or_short"))
        elif BAD_IPA_RE.search(ipa):
            bad.append((matv, word, ipa, "dirty_chars_or_spaces"))
    assert not bad, f"Found {len(bad)} dirty TU_VUNG IPA rows (sample: {bad[:10]})"


def test_reading_glossary_ipa_100_percent_clean(db_conn):
    with db_conn.cursor() as cur:
        cur.execute("SELECT MaBH, NoiDung FROM BAI_HOC WHERE LoaiKyNang = 'DocHieu' AND NoiDung LIKE '{%'")
        rows = cur.fetchall()

    assert len(rows) == 176
    bad = []
    for mabh, raw_nd in rows:
        data = json.loads(raw_nd)
        for g in data.get("glossary", []):
            ipa = str(g.get("ipa", "") or "")
            if not ipa or not ipa.startswith("/") or not ipa.endswith("/") or BAD_IPA_RE.search(ipa):
                bad.append((mabh, g.get("word"), ipa))
    assert not bad, f"Found {len(bad)} dirty Reading glossary IPA entries (sample: {bad[:10]})"
