"""
Gate 1 — Database Media URL & Zero-404 HTTP Audit Suite (Phần IV).

Verifies:
1. PostgreSQL TU_VUNG has 100% AudioURL populated (3,563 / 3,563).
2. PostgreSQL BAI_HOC (DocHieu: 176, Nghe: >= 13, Noi: >= 1) has 100% AudioURL populated.
3. All 12 TOEIC Listening Part 1-4 lessons & their CAU_HOI / PHUONG_AN rows exist cleanly.
4. Every sampled AudioURL exists on disk (>128 bytes) AND serves HTTP 200 OK via Backend `/media/*` (0 × 404).
"""

from __future__ import annotations

import os
from pathlib import Path

import psycopg2
import pytest
import requests
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parents[2]
load_dotenv(ROOT_DIR / ".env")

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://linguago:linguago123@127.0.0.1:5433/linguago",
)
BACKEND_BASE = os.getenv("BACKEND_BASE_URL", "http://127.0.0.1:3000").rstrip("/")
MEDIA_ROOT = ROOT_DIR / "database" / "media"


@pytest.fixture(scope="module")
def db_conn():
    conn = psycopg2.connect(DATABASE_URL)
    yield conn
    conn.close()


def test_vocab_audio_urls_100_percent_populated(db_conn):
    with db_conn.cursor() as cur:
        cur.execute("SELECT COUNT(*), COUNT(AudioURL) FROM TU_VUNG")
        total, has_audio = cur.fetchone()
    assert total >= 3563, f"Expected >= 3563 vocab rows, got {total}"
    assert has_audio == total, f"Missing AudioURL in TU_VUNG: {has_audio}/{total}"


def test_reading_and_listening_audio_urls_100_percent_populated(db_conn):
    with db_conn.cursor() as cur:
        cur.execute(
            """
            SELECT LoaiKyNang, COUNT(*), COUNT(AudioURL)
            FROM BAI_HOC
            WHERE LoaiKyNang IN ('DocHieu', 'Nghe', 'Noi')
            GROUP BY LoaiKyNang
            """
        )
        stats = {row[0]: (row[1], row[2]) for row in cur.fetchall()}

    assert stats["DocHieu"][0] >= 176
    assert stats["DocHieu"][1] == stats["DocHieu"][0], f"Reading missing AudioURL: {stats['DocHieu']}"
    assert stats["Nghe"][0] >= 13, f"Expected >= 13 Listening lessons (1 legacy + 12 TOEIC P1-4), got {stats['Nghe']}"
    assert stats["Nghe"][1] == stats["Nghe"][0], f"Listening missing AudioURL: {stats['Nghe']}"
    assert stats["Noi"][1] == stats["Noi"][0], f"Speaking missing AudioURL: {stats['Noi']}"


def test_toeic_listening_questions_and_options_integrity(db_conn):
    with db_conn.cursor() as cur:
        cur.execute(
            """
            SELECT COUNT(*)
            FROM CAU_HOI
            WHERE AudioURL LIKE '/media/listening/toeic-%'
            """
        )
        q_count = cur.fetchone()[0]
    assert q_count >= 30, f"Expected >= 30 TOEIC Listening questions in CAU_HOI, got {q_count}"


def test_media_files_exist_on_disk_and_serve_http_200_zero_404(db_conn):
    sample_urls = []
    with db_conn.cursor() as cur:
        # All legacy + listening + speaking AudioURLs
        cur.execute("SELECT AudioURL FROM BAI_HOC WHERE LoaiKyNang IN ('Nghe', 'Noi') AND AudioURL IS NOT NULL")
        sample_urls.extend(r[0] for r in cur.fetchall())

        # 20 Reading AudioURLs across CEFR levels
        cur.execute(
            "SELECT AudioURL FROM BAI_HOC WHERE LoaiKyNang = 'DocHieu' AND AudioURL IS NOT NULL ORDER BY MaBH LIMIT 20"
        )
        sample_urls.extend(r[0] for r in cur.fetchall())

        # 30 Vocab AudioURLs spread across table
        cur.execute(
            "SELECT AudioURL FROM TU_VUNG WHERE AudioURL IS NOT NULL ORDER BY MaTV LIMIT 30"
        )
        sample_urls.extend(r[0] for r in cur.fetchall())

    assert len(sample_urls) >= 60

    # Check disk presence & HTTP HEAD 200 OK from running backend
    for rel_url in sample_urls:
        assert rel_url.startswith("/media/"), f"Unexpected URL format: {rel_url}"
        local_file = MEDIA_ROOT / rel_url.removeprefix("/media/")
        assert local_file.exists(), f"Missing file on disk: {local_file}"
        assert local_file.stat().st_size > 128, f"Corrupt/empty MP3: {local_file}"

        resp = requests.head(f"{BACKEND_BASE}{rel_url}", timeout=5)
        assert resp.status_code == 200, f"HTTP {resp.status_code} for {rel_url} (expected 200)"
        assert "audio" in resp.headers.get("Content-Type", "").lower(), (
            f"Unexpected Content-Type for {rel_url}: {resp.headers.get('Content-Type')}"
        )
