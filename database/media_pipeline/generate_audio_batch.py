"""
LinguaGo Batch Native Audio TTS Generator & PostgreSQL URL Updater (Phần IV — Mũi 1).

Generates lightweight .mp3 audio files using Microsoft Edge Neural TTS (`edge-tts`)
with multi-speaker support (Male + Female US/UK voices concatenated via ffmpeg for
TOEIC Listening Part 3 dialogues) and writes clean relative URLs (`/media/...`)
into PostgreSQL (`TU_VUNG.AudioURL`, `BAI_HOC.AudioURL`).

Features:
- 100% Idempotent: skips already-generated non-empty .mp3 files (fast resume).
- Concurrent async generation with configurable semaphore + automatic retries.
- Fixes the 2 legacy 404 seed URLs (`/media/audio/toeic-p3-a2-1.mp3`, `/media/audio/speaking-a2-1.mp3`).
- Supports `--only all|fixes|listening|reading|vocab` and `--concurrency N`.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
import subprocess
import tempfile
import time
from pathlib import Path
from typing import Any, Dict, List, Tuple

import edge_tts
import psycopg2
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parents[2]
load_dotenv(ROOT_DIR / ".env")

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://linguago:linguago123@127.0.0.1:5433/linguago",
)
MEDIA_ROOT = ROOT_DIR / "database" / "media"

VOICE_US_FEMALE = "en-US-AriaNeural"
VOICE_US_MALE = "en-US-GuyNeural"
VOICE_UK_FEMALE = "en-GB-SoniaNeural"
VOICE_UK_MALE = "en-GB-RyanNeural"


def clean_text_for_tts(text: str) -> str:
    """Strip cloze blanks, HTML, and excessive whitespace for clean speech synthesis."""
    s = str(text or "")
    s = re.sub(r"<[^>]+>", " ", s)
    s = re.sub(r"_{2,}|\[\s*\d+\s*\]|\(\s*\d+\s*\)", " blank ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


async def synth_single_mp3(
    text: str,
    out_path: Path,
    voice: str = VOICE_US_FEMALE,
    retries: int = 3,
) -> bool:
    """Synthesize a single MP3 file with retry and atomic write."""
    if out_path.exists() and out_path.stat().st_size > 256:
        return False  # skipped (already exists)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    cleaned = clean_text_for_tts(text)
    if not cleaned:
        return False

    tmp_path = out_path.with_suffix(".tmp.mp3")
    last_err: Exception | None = None
    for attempt in range(1, retries + 1):
        try:
            comm = edge_tts.Communicate(cleaned, voice=voice)
            await comm.save(str(tmp_path))
            if tmp_path.exists() and tmp_path.stat().st_size > 128:
                tmp_path.replace(out_path)
                return True
        except Exception as exc:
            last_err = exc
            if tmp_path.exists():
                tmp_path.unlink(missing_ok=True)
            await asyncio.sleep(0.6 * attempt)

    raise RuntimeError(f"Failed TTS for {out_path.name}: {last_err}")


async def synth_dialogue_mp3(
    segments: List[Dict[str, str]],
    out_path: Path,
) -> bool:
    """Synthesize a multi-speaker dialogue by rendering each turn then stitching via ffmpeg."""
    if out_path.exists() and out_path.stat().st_size > 512:
        return False

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="lg_tts_") as tmpdir:
        tmp_dir_path = Path(tmpdir)
        part_files: List[Path] = []
        for i, seg in enumerate(segments):
            voice = seg.get("voice") or (VOICE_US_MALE if i % 2 == 1 else VOICE_US_FEMALE)
            part_mp3 = tmp_dir_path / f"seg_{i:02d}.mp3"
            await synth_single_mp3(seg["en"], part_mp3, voice=voice)
            part_files.append(part_mp3)

        if len(part_files) == 1:
            part_files[0].replace(out_path)
            return True

        concat_list = tmp_dir_path / "list.txt"
        concat_list.write_text(
            "\n".join(f"file '{p.as_posix()}'" for p in part_files),
            encoding="utf-8",
        )
        tmp_out = out_path.with_suffix(".tmp.mp3")
        proc = subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-f",
                "concat",
                "-safe",
                "0",
                "-i",
                str(concat_list),
                "-c:a",
                "libmp3lame",
                "-b:a",
                "64k",
                str(tmp_out),
            ],
            capture_output=True,
            text=True,
        )
        if proc.returncode != 0 or not tmp_out.exists():
            raise RuntimeError(f"ffmpeg concat failed for {out_path.name}: {proc.stderr[-300:]}")
        tmp_out.replace(out_path)
        return True


async def generate_legacy_fixes() -> Dict[str, int]:
    """Generate the 2 legacy seed files that were previously 404."""
    out_dir = MEDIA_ROOT / "audio"
    created = 0
    skipped = 0

    # 1. /media/audio/toeic-p3-a2-1.mp3 (MaBH = 4)
    p1 = out_dir / "toeic-p3-a2-1.mp3"
    did = await synth_dialogue_mp3(
        [
            {"voice": VOICE_US_FEMALE, "en": "Have you confirmed the conference room for Friday?"},
            {"voice": VOICE_US_MALE, "en": "Yes, I booked Room 302 at ten A.M., and the projector is already tested."},
        ],
        p1,
    )
    created += int(did)
    skipped += int(not did)

    # 2. /media/audio/speaking-a2-1.mp3 (MaBH = 5)
    p2 = out_dir / "speaking-a2-1.mp3"
    did = await synth_single_mp3(
        "We have finalized the quarterly budget and shared the report with all departments.",
        p2,
        voice=VOICE_US_FEMALE,
    )
    created += int(did)
    skipped += int(not did)

    return {"created": created, "skipped": skipped}


async def generate_listening_batch(conn) -> Dict[str, int]:
    """Generate multi-speaker MP3s for all BAI_HOC WHERE LoaiKyNang = 'Nghe'."""
    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT MaBH, TieuDe, NoiDung, LoiThoai, AudioURL
            FROM BAI_HOC
            WHERE LoaiKyNang = 'Nghe'
            ORDER BY MaBH
            """
        )
        rows = cur.fetchall()

    created = 0
    skipped = 0
    updated_urls: List[Tuple[str, int]] = []

    for ma_bh, title, noi_dung, loi_thoai, audio_url in rows:
        if audio_url and audio_url.startswith("/media/"):
            rel_url = audio_url
        else:
            rel_url = f"/media/listening/lesson-{ma_bh}.mp3"
        out_path = MEDIA_ROOT / rel_url.removeprefix("/media/")

        segments: List[Dict[str, str]] = []
        try:
            parsed = json.loads(noi_dung)
            if isinstance(parsed, dict) and isinstance(parsed.get("segments"), list):
                segments = parsed["segments"]
        except Exception:
            pass

        if segments:
            did = await synth_dialogue_mp3(segments, out_path)
        else:
            text = loi_thoai or noi_dung or title
            did = await synth_single_mp3(text, out_path, voice=VOICE_US_FEMALE)

        created += int(did)
        skipped += int(not did)
        updated_urls.append((rel_url, ma_bh))

    with conn.cursor() as cur:
        cur.executemany("UPDATE BAI_HOC SET AudioURL = %s WHERE MaBH = %s", updated_urls)
    conn.commit()
    return {"total": len(rows), "created": created, "skipped": skipped}


def extract_reading_text(title: str, noi_dung: str) -> str:
    """Extract clean spoken passage text from BAI_HOC.NoiDung JSON (or plain text)."""
    try:
        parsed = json.loads(noi_dung)
        if isinstance(parsed, dict):
            if isinstance(parsed.get("sentences"), list) and parsed["sentences"]:
                return " ".join(str(s) for s in parsed["sentences"][:24])
            if parsed.get("passage"):
                return str(parsed["passage"])[:2600]
    except Exception:
        pass
    return (noi_dung or title)[:2400]


async def generate_reading_batch(conn, concurrency: int = 8, limit: int = 0) -> Dict[str, int]:
    """Generate MP3 audio for all 176 Reading articles (DocHieu) and update BAI_HOC.AudioURL."""
    with conn.cursor() as cur:
        sql = "SELECT MaBH, TieuDe, NoiDung FROM BAI_HOC WHERE LoaiKyNang = 'DocHieu' ORDER BY MaBH"
        if limit > 0:
            sql += f" LIMIT {int(limit)}"
        cur.execute(sql)
        rows = cur.fetchall()

    sem = asyncio.Semaphore(concurrency)
    created = 0
    skipped = 0
    failed = 0
    updates: List[Tuple[str, int]] = []

    async def worker(row_idx: int, ma_bh: int, title: str, noi_dung: str):
        nonlocal created, skipped, failed
        rel_url = f"/media/reading/{ma_bh}.mp3"
        out_path = MEDIA_ROOT / "reading" / f"{ma_bh}.mp3"
        voice = VOICE_US_FEMALE if row_idx % 2 == 0 else VOICE_UK_FEMALE
        text = extract_reading_text(title, noi_dung)
        async with sem:
            try:
                did = await synth_single_mp3(text, out_path, voice=voice)
                if did:
                    created += 1
                else:
                    skipped += 1
                if out_path.exists() and out_path.stat().st_size > 128:
                    updates.append((rel_url, ma_bh))
            except Exception as exc:
                failed += 1
                print(f"[reading WARN] MaBH={ma_bh}: {exc}")

    await asyncio.gather(*(worker(i, r[0], r[1], r[2]) for i, r in enumerate(rows)))

    if updates:
        with conn.cursor() as cur:
            cur.executemany("UPDATE BAI_HOC SET AudioURL = %s WHERE MaBH = %s", updates)
        conn.commit()

    return {"total": len(rows), "created": created, "skipped": skipped, "failed": failed, "db_updated": len(updates)}


async def generate_vocab_batch(conn, concurrency: int = 20, limit: int = 0) -> Dict[str, int]:
    """Generate MP3 audio for all 3,563 TOEIC vocab words and update TU_VUNG.AudioURL."""
    with conn.cursor() as cur:
        sql = "SELECT MaTV, TuGoc FROM TU_VUNG ORDER BY MaTV"
        if limit > 0:
            sql += f" LIMIT {int(limit)}"
        cur.execute(sql)
        rows = cur.fetchall()

    sem = asyncio.Semaphore(concurrency)
    created = 0
    skipped = 0
    failed = 0
    updates: List[Tuple[str, int]] = []
    t0 = time.perf_counter()

    async def worker(row_idx: int, ma_tu: int, word: str):
        nonlocal created, skipped, failed
        rel_url = f"/media/vocab/{ma_tu}.mp3"
        out_path = MEDIA_ROOT / "vocab" / f"{ma_tu}.mp3"
        voice = VOICE_US_FEMALE if row_idx % 3 != 0 else VOICE_US_MALE
        async with sem:
            try:
                did = await synth_single_mp3(word, out_path, voice=voice)
                if did:
                    created += 1
                else:
                    skipped += 1
                if out_path.exists() and out_path.stat().st_size > 128:
                    updates.append((rel_url, ma_tu))
            except Exception as exc:
                failed += 1
                if failed <= 10:
                    print(f"[vocab WARN] MaTu={ma_tu} ({word}): {exc}")

    # Process in chunks of 400 so progress is visible and DB updates persist incrementally
    chunk_size = 400
    for start in range(0, len(rows), chunk_size):
        chunk = rows[start : start + chunk_size]
        chunk_updates_before = len(updates)
        await asyncio.gather(
            *(worker(start + i, r[0], r[1]) for i, r in enumerate(chunk))
        )
        new_updates = updates[chunk_updates_before:]
        if new_updates:
            with conn.cursor() as cur:
                cur.executemany("UPDATE TU_VUNG SET AudioURL = %s WHERE MaTV = %s", new_updates)
            conn.commit()
        elapsed = round(time.perf_counter() - t0, 1)
        print(
            f"[vocab] {min(start + chunk_size, len(rows))}/{len(rows)} processed "
            f"(created={created}, skipped={skipped}, failed={failed}, elapsed={elapsed}s)",
            flush=True,
        )

    return {"total": len(rows), "created": created, "skipped": skipped, "failed": failed, "db_updated": len(updates)}


async def main_async(only: str, concurrency: int, limit: int) -> None:
    conn = psycopg2.connect(DATABASE_URL)
    report: Dict[str, Any] = {}
    try:
        if only in ("all", "fixes"):
            report["fixes"] = await generate_legacy_fixes()
            print("[fixes]", report["fixes"], flush=True)
        if only in ("all", "listening"):
            report["listening"] = await generate_listening_batch(conn)
            print("[listening]", report["listening"], flush=True)
        if only in ("all", "reading"):
            report["reading"] = await generate_reading_batch(conn, concurrency=min(concurrency, 10), limit=limit)
            print("[reading]", report["reading"], flush=True)
        if only in ("all", "vocab"):
            report["vocab"] = await generate_vocab_batch(conn, concurrency=concurrency, limit=limit)
            print("[vocab]", report["vocab"], flush=True)
    finally:
        conn.close()

    print("AUDIO_BATCH_REPORT:", json.dumps(report, ensure_ascii=False))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="LinguaGo Batch TTS Audio Generator")
    parser.add_argument(
        "--only",
        choices=["all", "fixes", "listening", "reading", "vocab"],
        default="all",
    )
    parser.add_argument("--concurrency", type=int, default=18)
    parser.add_argument("--limit", type=int, default=0, help="Optional row limit for testing (0 = all)")
    args = parser.parse_args()
    asyncio.run(main_async(args.only, args.concurrency, args.limit))
