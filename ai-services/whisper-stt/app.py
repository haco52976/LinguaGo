"""
LinguaGo Local Hugging Face Whisper STT Microservice (UC-21 & NFR-04)

Model: Systran/faster-whisper-small.en (Hugging Face CTranslate2 INT8 — runs fast on CPU or CUDA).
Privacy (NFR-04): Uploaded audio bytes are processed strictly in RAM via io.BytesIO
and NEVER written to disk or persisted to any database.
"""

from __future__ import annotations

import io
import os
import time
from typing import Optional

import av
import numpy as np
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from faster_whisper import WhisperModel

MODEL_ID = os.getenv("WHISPER_MODEL_ID", "Systran/faster-whisper-small.en")
DEVICE = os.getenv("WHISPER_DEVICE", "cpu")  # cpu | cuda | auto
COMPUTE_TYPE = os.getenv("WHISPER_COMPUTE_TYPE", "int8")  # int8 | float16
MAX_AUDIO_BYTES = int(os.getenv("WHISPER_MAX_AUDIO_BYTES", str(2 * 1024 * 1024)))
ALLOWED_MIME_PREFIXES = (
    "audio/webm",
    "audio/wav",
    "audio/x-wav",
    "audio/ogg",
    "audio/mpeg",
    "audio/mp3",
    "audio/mp4",
    "audio/m4a",
    "application/octet-stream",
)

app = FastAPI(title="LinguaGo Local Whisper STT", version="1.0.0")

_model_instance: Optional[WhisperModel] = None


def decode_audio_in_memory(audio_bytes: bytes, sample_rate: int = 16000) -> np.ndarray:
    """Decode any audio stream (webm/mp3/wav/ogg/m4a) to 16kHz mono float32 strictly in RAM (NFR-04).
    Future-proof for PyAV 19+ on Python 3.14."""
    resampler = av.audio.resampler.AudioResampler(format="s16", layout="mono", rate=sample_rate)
    chunks = []
    with av.open(io.BytesIO(audio_bytes)) as container:
        for frame in container.decode(audio=0):
            for resampled in resampler.resample(frame):
                chunks.append(resampled.to_ndarray().reshape(-1))
        for resampled in resampler.resample(None):
            chunks.append(resampled.to_ndarray().reshape(-1))
    if not chunks:
        return np.zeros(0, dtype=np.float32)
    return np.concatenate(chunks).astype(np.float32) / 32768.0


def get_whisper_model() -> WhisperModel:
    """Lazy-load and cache the Hugging Face faster-whisper model."""
    global _model_instance
    if _model_instance is None:
        _model_instance = WhisperModel(
            MODEL_ID,
            device=DEVICE,
            compute_type=COMPUTE_TYPE,
        )
    return _model_instance


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "linguago-whisper-stt",
        "model": MODEL_ID,
        "device": DEVICE,
        "computeType": COMPUTE_TYPE,
        "modelLoaded": _model_instance is not None,
        "privacy": "RAM-only in-memory processing (NFR-04)",
    }


@app.post("/transcribe")
async def transcribe(
    file: UploadFile = File(...),
    language: str = Form("en"),
):
    content_type = (file.content_type or "").split(";")[0].strip().lower()
    if content_type and not any(content_type.startswith(p) for p in ALLOWED_MIME_PREFIXES):
        raise HTTPException(
            status_code=400,
            detail=f"Định dạng âm thanh không được hỗ trợ: {content_type}",
        )

    audio_bytes = await file.read()
    if not audio_bytes:
        raise HTTPException(status_code=400, detail="Tệp âm thanh rỗng.")
    if len(audio_bytes) > MAX_AUDIO_BYTES:
        raise HTTPException(
            status_code=413,
            detail=f"Dung lượng âm thanh vượt quá giới hạn {MAX_AUDIO_BYTES // (1024 * 1024)}MB.",
        )

    t0 = time.perf_counter()
    try:
        model = get_whisper_model()
        # NFR-04: Decode & transcribe strictly in RAM (numpy float32) — never touch disk!
        audio_pcm = decode_audio_in_memory(audio_bytes, sample_rate=16000)
        if audio_pcm.size == 0:
            raise HTTPException(status_code=400, detail="Không thể giải mã luồng âm thanh.")
        segments, info = model.transcribe(
            audio_pcm,
            language=(language or "en")[:2],
            beam_size=1,
            vad_filter=True,
        )
        text = " ".join(seg.text.strip() for seg in segments if seg.text).strip()
        elapsed_ms = round((time.perf_counter() - t0) * 1000)
        return {
            "text": text,
            "language": getattr(info, "language", language[:2]),
            "durationSec": round(getattr(info, "duration", 0.0), 2),
            "elapsedMs": elapsed_ms,
            "model": MODEL_ID,
            "storedOnDisk": False,
        }
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Whisper transcribe failed: {exc}") from exc
