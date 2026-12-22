"""
Gate 3 — Playwright E2E Verification for Phần IV (Real MP3 Audio + Server-Side AI Status + 0 HTTP 404).
"""

from __future__ import annotations

import os
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT_DIR = Path(
    r"C:\Users\LENOVO\.gemini\antigravity\brain\2a1dc3ab-d907-4dd8-b799-05f49a808ce8\scratch"
)
OUT_DIR.mkdir(parents=True, exist_ok=True)
BASE_URL = os.getenv("FRONTEND_BASE_URL", "http://127.0.0.1:5173")


def main() -> None:
    http_404s = []
    console_errors = []

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 900})

        page.on(
            "response",
            lambda r: http_404s.append(r.url)
            if r.status == 404 and "/media/" in r.url
            else None,
        )
        page.on(
            "console",
            lambda m: console_errors.append(m.text)
            if m.type == "error" and "GSI_LOGGER" not in m.text and "403" not in m.text
            else None,
        )

        # 1. Login
        page.goto(f"{BASE_URL}/#/login", wait_until="networkidle")
        page.fill("#lg-email", "minhanh@gmail.com")
        page.fill("#lg-pass", "Learner@123")
        page.click("#lg-form button[type=submit]")
        page.wait_for_url("**/#/app**", timeout=10000)

        # 2. Check Profile -> Server-Side AI Status (no insecure localStorage Gemini key)
        page.goto(f"{BASE_URL}/#/app/profile?section=ai", wait_until="networkidle")
        page.wait_for_timeout(1000)
        body_text = page.inner_text("body")
        assert "CHẤM VIẾT & DỊCH (LLM)" in body_text, "Missing Server-side LLM card"
        assert "NHẬN DẠNG GIỌNG NÓI (STT)" in body_text, "Missing Server-side STT card"
        assert "KHO AUDIO BẢN XỨ (TTS)" in body_text, "Missing Server-side Media card"
        assert "AIza" not in body_text, "Insecure client Gemini key input still present!"
        page.screenshot(path=str(OUT_DIR / "phan4_profile_ai_status.png"))
        print("CHECK 1 PASS: Profile Server-Side AI Status verified (0 client API key inputs).")

        # 3. Check Reading Article with Real Native MP3 <audio> element (readyState >= 1)
        page.goto(f"{BASE_URL}/#/app/reading/pg-389", wait_until="networkidle")
        page.wait_for_timeout(1500)
        audio_info = page.evaluate(
            """async () => {
                const el = document.querySelector('audio');
                if (!el) return { found: false };
                if (el.readyState < 1) {
                    await new Promise((resolve) => {
                        const t = setTimeout(resolve, 4000);
                        el.addEventListener('loadedmetadata', () => { clearTimeout(t); resolve(); }, { once: true });
                        el.addEventListener('canplay', () => { clearTimeout(t); resolve(); }, { once: true });
                    });
                }
                return {
                    found: true,
                    src: el.getAttribute('src'),
                    readyState: el.readyState,
                    duration: el.duration,
                    error: el.error ? el.error.code : null,
                };
            }"""
        )
        print("READING AUDIO INFO:", audio_info)
        assert audio_info.get("found"), "No <audio> element rendered in PgReadingReaderView!"
        assert "/media/reading/389.mp3" in str(audio_info.get("src")), f"Unexpected audio src: {audio_info}"
        assert audio_info.get("readyState", 0) >= 1 and not audio_info.get("error"), f"Audio failed to load: {audio_info}"
        page.screenshot(path=str(OUT_DIR / "phan4_reading_native_audio.png"))
        print("CHECK 2 PASS: Reading Native MP3 loaded cleanly with duration =", round(audio_info["duration"], 1), "s")

        # 4. Check Vocab Flashcard API returns populated audio_url & serves 200 via /media proxy
        vocab_audio_url = None
        def capture_vocab(resp):
            nonlocal vocab_audio_url
            if "/api/toeic/vocab" in resp.url and resp.status == 200:
                try:
                    data = resp.json()
                    items = data.get("items") or []
                    if items and items[0].get("audio_url"):
                        vocab_audio_url = items[0]["audio_url"]
                except Exception:
                    pass
        page.on("response", capture_vocab)
        page.goto(f"{BASE_URL}/#/app/vocab/pg-due?level=A1", wait_until="networkidle")
        page.wait_for_timeout(1500)
        if not vocab_audio_url:
            page.goto(f"{BASE_URL}/#/app/vocab/review/pg-due?level=A1", wait_until="networkidle")
            page.wait_for_timeout(1500)
        assert vocab_audio_url and vocab_audio_url.startswith("/media/vocab/"), f"Expected populated vocab audio_url, got: {vocab_audio_url}"
        media_check = page.evaluate(
            """async (url) => {
                const res = await fetch(url, { method: 'HEAD' });
                return { url, status: res.status, contentType: res.headers.get('content-type') };
            }""",
            vocab_audio_url,
        )
        print("VOCAB MEDIA PROXY CHECK:", media_check)
        assert media_check["status"] == 200, f"Expected 200 for {vocab_audio_url}, got {media_check}"
        print("CHECK 3 PASS: Vocab Flashcard MP3 serves HTTP 200 through Vite /media proxy.")

        browser.close()

    assert len(http_404s) == 0, f"Found 404 media requests: {http_404s}"
    assert len(console_errors) == 0, f"Console errors: {console_errors}"
    print("ALL PHAN 4 PLAYWRIGHT E2E CHECKS PASSED (0 media 404, 0 console errors)!")


if __name__ == "__main__":
    main()
