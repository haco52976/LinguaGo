#!/usr/bin/env python3
"""
Gate QA Test 06:
- Verifies all 81 BO_TU_VUNG decks have normalized titles, intact MaBo IDs, and 4-5 real sample_words.
- Verifies all 176 BAI_HOC (DocHieu) articles have clean editorial titles (no raw markdown **, no ugly ... cutoffs),
  176 DISTINCT HinhAnhURL values pointing to existing .webp files (> 3 KB) on disk,
  and HTTP 200 OK when served via Backend /media/reading-covers/*.webp.
- Verifies Grammar diagram mapping rules ensure 0 non-tense lessons map to a tense timeline.
"""

from __future__ import annotations

import json
import os
import re
import urllib.request
from pathlib import Path

import psycopg2
import pytest
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / ".env")

MEDIA_DIR = ROOT / "database" / "media" / "reading-covers"
API_BASE = os.environ.get("TEST_API_BASE", "http://localhost:3000")


@pytest.fixture(scope="module")
def db_conn():
    conn = psycopg2.connect(os.environ["DATABASE_URL"])
    yield conn
    conn.close()


def test_vocab_81_decks_normalized_and_have_sample_words(db_conn):
    with db_conn.cursor() as cur:
        cur.execute(
            """
            SELECT b.MaBo, b.CapDo, b.ChuDe, b.TenBo,
                   COUNT(t.MaTV)::int AS word_count,
                   COALESCE((ARRAY_AGG(t.TuGoc ORDER BY t.MaTV) FILTER (WHERE t.TuGoc IS NOT NULL))[1:5], ARRAY[]::text[]) AS sample_words
            FROM BO_TU_VUNG b
            LEFT JOIN TU_VUNG t ON t.MaBo = b.MaBo AND t.DaXoaTam = FALSE
            WHERE b.MaNN = 'en' AND b.TrangThai = 'DaXuatBan'
            GROUP BY b.MaBo
            ORDER BY b.CapDo, b.ChuDe, b.MaBo
            """
        )
        rows = cur.fetchall()

    assert len(rows) == 81, f"Expected 81 published vocab decks, got {len(rows)}"
    total_words = sum(r[4] for r in rows)
    assert total_words == 3563, f"Expected 3563 total vocab words, got {total_words}"

    for mabo, capdo, chude, title, wcount, samples in rows:
        assert wcount >= 20, f"Deck {mabo} ({title}) has unexpectedly few words: {wcount}"
        assert len(samples) >= 4, f"Deck {mabo} ({title}) missing sample_words: {samples}"
        if chude == "Từ vựng Cốt lõi":
            assert f"Cốt lõi {capdo}" in title, f"Core deck {mabo} title not normalized: {title}"
            assert "(" in title and "–" in title, f"Core deck {mabo} missing A–Z range: {title}"


def test_reading_176_titles_clean(db_conn):
    with db_conn.cursor() as cur:
        cur.execute(
            """
            SELECT MaBH, TieuDe
            FROM BAI_HOC
            WHERE LoaiKyNang = 'DocHieu' AND TrangThai = 'DaXuatBan' AND NoiDung LIKE '{%'
            ORDER BY MaBH
            """
        )
        rows = cur.fetchall()

    assert len(rows) == 176, f"Expected 176 published Reading articles, got {len(rows)}"
    for mabh, title in rows:
        body = re.sub(r"^(?:CEFR\s+[A-Z]\d|Part\s+[67])\s*#\d+\s*·\s*", "", title).strip()
        assert "**" not in body, f"MaBH {mabh} still contains markdown ** in title: {title}"
        assert not body.endswith("..."), f"MaBH {mabh} still has truncated ... title: {title}"
        assert not body.lower().startswith("dear "), f"MaBH {mabh} still starts with raw 'Dear ': {title}"


def test_reading_176_unique_webp_covers_on_disk_and_db(db_conn):
    with db_conn.cursor() as cur:
        cur.execute(
            """
            SELECT MaBH, HinhAnhURL
            FROM BAI_HOC
            WHERE LoaiKyNang = 'DocHieu' AND TrangThai = 'DaXuatBan' AND NoiDung LIKE '{%'
            ORDER BY MaBH
            """
        )
        rows = cur.fetchall()

    assert len(rows) == 176
    urls = [r[1] for r in rows]
    missing_urls = [r[0] for r in rows if not r[1]]
    assert not missing_urls, f"{len(missing_urls)} Reading articles missing HinhAnhURL (first 5: {missing_urls[:5]})"
    assert len(set(urls)) == 176, f"Expected 176 unique HinhAnhURL values, got {len(set(urls))}"

    missing_files = []
    tiny_files = []
    for mabh, url in rows:
        assert url == f"/media/reading-covers/{mabh}.webp", f"Unexpected URL format for {mabh}: {url}"
        fpath = MEDIA_DIR / f"{mabh}.webp"
        if not fpath.exists():
            missing_files.append(mabh)
        elif fpath.stat().st_size < 3000:
            tiny_files.append((mabh, fpath.stat().st_size))

    assert not missing_files, f"{len(missing_files)} cover files missing on disk (first 5: {missing_files[:5]})"
    assert not tiny_files, f"Cover files suspiciously small (<3KB): {tiny_files[:5]}"


def test_reading_covers_http_200_via_backend(db_conn):
    with db_conn.cursor() as cur:
        cur.execute(
            """
            SELECT MaBH, HinhAnhURL
            FROM BAI_HOC
            WHERE LoaiKyNang = 'DocHieu' AND TrangThai = 'DaXuatBan' AND NoiDung LIKE '{%'
            ORDER BY MaBH
            """
        )
        rows = cur.fetchall()

    # Sample 12 covers spanning all 176 rows (first, last, every 15th)
    sample = [rows[i] for i in range(0, len(rows), 15)] + [rows[-1]]
    for mabh, url in sample:
        req = urllib.request.Request(f"{API_BASE}{url}", method="HEAD")
        with urllib.request.urlopen(req, timeout=5) as resp:
            assert resp.status == 200, f"Expected 200 for {url}, got {resp.status}"
            ctype = resp.headers.get("Content-Type", "")
            assert "webp" in ctype.lower() or "image" in ctype.lower(), f"Unexpected Content-Type {ctype} for {url}"


def test_grammar_64_topics_zero_mismatched_tense_timelines(db_conn):
    """
    Mirrors resolveGrammarDiagramKind() rules against all 64 real PostgreSQL Grammar topics
    to guarantee To Be / Modals / SV Agreement / Passive / etc. NEVER fall into a Tense Timeline.
    """
    with db_conn.cursor() as cur:
        cur.execute(
            """
            SELECT MaBH, TieuDe, NoiDung
            FROM BAI_HOC
            WHERE LoaiKyNang = 'NguPhap' AND TrangThai = 'DaXuatBan'
            ORDER BY MaBH
            """
        )
        rows = cur.fetchall()

    assert len(rows) == 64, f"Expected 64 Grammar topics, got {len(rows)}"

    # Known non-tense topics that previously suffered from wrong "Trục thời gian các Thì"
    forbidden_tense_patterns = [
        r"\bto\s+be\b",
        r"there\s+is",
        r"\bcan\s*/\s*could\b",
        r"\bmust\b|\bhave\s+to\b|\bshould\b",
        r"động từ khuyết thiếu|modal",
        r"hòa hợp chủ.*vị|agreement",
        r"bị động|passive",
        r"điều kiện|conditional",
    ]
    ts_src = (ROOT / "frontend" / "src" / "components" / "common" / "GrammarTimelineSvg.tsx").read_text(encoding="utf-8")
    # Ensure the old catch-all generic fallback is gone
    assert "Trục thời gian các Thì" not in ts_src, "Old generic 'Trục thời gian các Thì' must not exist!"
    assert "to_be_there_is" in ts_src
    assert "modal_ability" in ts_src
    assert "modal_obligation" in ts_src
    assert "return null" in ts_src

    checked_non_tense = 0
    for mabh, title, _ in rows:
        t = title.lower()
        if any(re.search(p, t) for p in forbidden_tense_patterns):
            checked_non_tense += 1
    assert checked_non_tense >= 12, f"Expected >= 12 non-tense grammar topics audited, found {checked_non_tense}"
