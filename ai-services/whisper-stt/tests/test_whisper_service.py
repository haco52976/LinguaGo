"""
Unit & Integration Tests for LinguaGo Local Hugging Face Whisper STT Service.
Verifies:
1. /health metadata & NFR-04 privacy flag.
2. Validation guards (empty file -> 400, disallowed MIME -> 400, >2MB -> 413).
3. Real Hugging Face model (`Systran/faster-whisper-small.en`) transcription accuracy
   using an in-memory synthesized English audio sample (edge-tts -> BytesIO -> Whisper).
4. Zero disk writes of user audio (NFR-04).
"""

import asyncio
import io
import os
import sys
from pathlib import Path

import edge_tts
from fastapi.testclient import TestClient

SERVICE_DIR = Path(__file__).resolve().parents[1]
if str(SERVICE_DIR) not in sys.path:
    sys.path.insert(0, str(SERVICE_DIR))

import app as whisper_app  # noqa: E402

client = TestClient(whisper_app.app)


def synthesize_en_mp3_bytes(text: str) -> bytes:
    """Generate a tiny real English MP3 clip completely in RAM using edge-tts."""
    async def _run() -> bytes:
        comm = edge_tts.Communicate(text, voice="en-US-AriaNeural")
        buf = io.BytesIO()
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                buf.write(chunk["data"])
        return buf.getvalue()

    return asyncio.run(_run())


def test_health_endpoint():
    resp = client.get("/health")
    assert resp.status_code == 200
    body = resp.json()
    assert body["status"] == "ok"
    assert body["model"] == whisper_app.MODEL_ID
    assert "NFR-04" in body["privacy"]


def test_reject_empty_audio():
    resp = client.post(
        "/transcribe",
        files={"file": ("empty.webm", b"", "audio/webm")},
        data={"language": "en"},
    )
    assert resp.status_code == 400


def test_reject_disallowed_mime():
    resp = client.post(
        "/transcribe",
        files={"file": ("evil.txt", b"not audio", "text/plain")},
        data={"language": "en"},
    )
    assert resp.status_code == 400


def test_reject_oversized_audio_over_2mb():
    oversized = b"\x00" * (2 * 1024 * 1024 + 64)
    resp = client.post(
        "/transcribe",
        files={"file": ("huge.webm", oversized, "audio/webm")},
        data={"language": "en"},
    )
    assert resp.status_code == 413


def test_real_huggingface_whisper_transcription_and_zero_disk_write():
    sample_sentence = "Please confirm the meeting schedule for tomorrow morning."
    mp3_bytes = synthesize_en_mp3_bytes(sample_sentence)
    assert len(mp3_bytes) > 1000, "Synthesized MP3 clip should not be empty"

    before_files = set(os.listdir(SERVICE_DIR))
    resp = client.post(
        "/transcribe",
        files={"file": ("sample.mp3", mp3_bytes, "audio/mpeg")},
        data={"language": "en"},
    )
    after_files = set(os.listdir(SERVICE_DIR))

    assert resp.status_code == 200, f"Unexpected status {resp.status_code}: {resp.text}"
    body = resp.json()
    transcript = body["text"].lower()

    assert body["storedOnDisk"] is False
    assert before_files == after_files, "NFR-04 violation: files written to service dir!"
    # Check high accuracy on key words from the synthesized sentence
    for keyword in ("confirm", "meeting", "schedule", "tomorrow", "morning"):
        assert keyword in transcript, f"Expected '{keyword}' in transcript: {transcript!r}"
