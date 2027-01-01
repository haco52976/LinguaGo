"""
Unit Test Gate 7 — 100% Strict Dictionary-Grade IPA Quality Audit
Verifies all 3,563 active TU_VUNG words and all 1,760 Reading glossary entries
comply with strict Unicode IPA:
  - Whitelist characters only (no c/q/x/y, uppercase, digits, acute ´, cedilla ¸, comma ,, Greek η/Λ, integral ∫, retroflex ɳ)
  - Zero archaic ʌɪ (/sʌɪn/) and zero legacy VDict ASCII diphthongs (ai, au, ei, oi, ou)
  - Zero short ASCII i/u before consonants (/skil/, /put/, /ful/)
  - Golden spot-check assertions for previously corrupted words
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

STRICT_IPA_ALLOWED = set("abdefhijklmnoprstuvwzɑæɒɔəɚɛɜɝɪʊʌŋʃʒθðɡˈˌː.()-/ ")
LEGACY_VDICT_RE = re.compile(
    r"ʌɪ|(?:ai|au|ei|oi|ou)|(?<![aeoɔ])i(?=[pbtdkɡfvθðszʃʒmnŋlr])|(?<![aoə])u(?=[pbtdkɡfvθðszʃʒmnŋlr])|^/\s|\s/$"
)

GOLDEN_IPA = {
    "apron": "/ˈeɪprən/",
    "light": "/laɪt/",
    "sign": "/saɪn/",
    "arrive": "/əˈraɪv/",
    "hold": "/hoʊld/",
    "skill": "/skɪl/",
    "goal": "/ɡoʊl/",
    "put": "/pʊt/",
    "full": "/fʊl/",
    "dining room": "/ˈdaɪnɪŋ ruːm/",
    "alongside": "/əˌlɔŋˈsaɪd/",
    "funding": "/ˈfʌndɪŋ/",
    "product": "/ˈprɒdʌkt/",
    "property": "/ˈprɒpərti/",
    "strong": "/strɔŋ/",
    "physically": "/ˈfɪzɪkli/",
    "fill out": "/fɪl aʊt/",
}


@pytest.fixture(scope="module")
def db_conn():
    conn = psycopg2.connect(DSN)
    yield conn
    conn.close()


def _check_strict(ipa: str) -> str | None:
    if not ipa or not ipa.startswith("/") or not ipa.endswith("/") or len(ipa) < 3:
        return "missing_or_short"
    bad_chars = [ch for ch in ipa if ch not in STRICT_IPA_ALLOWED]
    if bad_chars:
        return f"non_ipa_chars:{bad_chars[:3]}"
    if LEGACY_VDICT_RE.search(ipa):
        return "legacy_vdict_vowels_or_spaces"
    return None


def test_vocab_ipa_100_percent_strict(db_conn):
    with db_conn.cursor() as cur:
        cur.execute("SELECT MaTV, TuGoc, PhienAmIPA FROM TU_VUNG WHERE DaXoaTam = FALSE ORDER BY MaTV")
        rows = cur.fetchall()

    assert len(rows) >= 3500
    bad = []
    by_word = {}
    for matv, word, ipa in rows:
        err = _check_strict(ipa or "")
        if err:
            bad.append((matv, word, ipa, err))
        by_word[word.strip().lower()] = ipa
    assert not bad, f"Found {len(bad)} non-strict TU_VUNG IPA rows (sample: {bad[:10]})"

    for w, expected in GOLDEN_IPA.items():
        assert by_word.get(w) == expected, f"Golden IPA mismatch for '{w}': got {by_word.get(w)!r}, expected {expected!r}"


def test_reading_glossary_ipa_100_percent_strict(db_conn):
    with db_conn.cursor() as cur:
        cur.execute("SELECT MaBH, NoiDung FROM BAI_HOC WHERE LoaiKyNang = 'DocHieu' AND NoiDung LIKE '{%'")
        rows = cur.fetchall()

    assert len(rows) == 176
    bad = []
    for mabh, raw_nd in rows:
        data = json.loads(raw_nd)
        for g in data.get("glossary", []):
            ipa = str(g.get("ipa", "") or "")
            err = _check_strict(ipa)
            if err:
                bad.append((mabh, g.get("word"), ipa, err))
    assert not bad, f"Found {len(bad)} non-strict Reading glossary IPA entries (sample: {bad[:10]})"
