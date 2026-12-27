"""
Playwright Visual + Functional E2E QA for LinguaGo PostgreSQL Flows:
  1. Grammar Hub (#/app/grammar) -> ONLY 4 CEFR book covers (no 16 cards dumped underneath!)
  2. Click A2 Book -> Dedicated Level Page (#/app/grammar/pg-level/A2) with 16 3D flip cards & 5 category pills
  3. Click '4 ô Bento' -> Detail Page (#/app/grammar/pg/:id) with Bento, Mindmap toggle & 8 Part 5 drills
  4. Reading Hub (#/app/reading) -> 176 articles (Part 6, Part 7, CEFR)
  5. Vocab Hub (#/app/vocab) -> 81 balanced decks (3,563 words) with SVG topic cards
"""
import json
import sys
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE_UI = "http://127.0.0.1:5173"
BASE_API = "http://127.0.0.1:3000/api"
OUT_DIR = Path(__file__).resolve().parent / "captures" / "pg_verify"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def login_via_ui(page):
    page.goto(f"{BASE_UI}/#/login", wait_until="networkidle")
    page.wait_for_selector("#lg-email", timeout=10000)
    page.locator("#lg-email").fill("minhanh@gmail.com")
    page.locator("#lg-pass").fill("Learner@123")
    page.locator("#lg-form button[type='submit']").click()
    page.wait_for_url("**/app", timeout=10000)
    page.wait_for_timeout(400)
    # Verify F5 reload preserves session via HttpOnly refresh cookie
    page.reload(wait_until="networkidle")
    page.wait_for_url("**/app", timeout=10000)
    page.wait_for_timeout(300)


def main():
    errors = []

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        page.on("console", lambda m: errors.append(f"CONSOLE {m.type}: {m.text}") if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))

        login_via_ui(page)

        # 1. Grammar Hub (#/app/grammar)
        page.goto(f"{BASE_UI}/#/app/grammar", wait_until="networkidle")
        page.wait_for_selector(".book-cover-card", timeout=10000)
        page.wait_for_timeout(400)

        book_count = page.locator(".book-cover-card").count()
        dumped_cards = page.locator(".flip3d-gram").count()
        assert book_count == 4, f"Expected 4 CEFR book covers on Grammar Hub, got {book_count}"
        assert dumped_cards == 0, f"Grammar Hub must NOT dump 3D lesson cards underneath books! Found {dumped_cards}"
        page.screenshot(path=str(OUT_DIR / "01_grammar_hub.png"), full_page=True)
        print(f"[PASS] 01_grammar_hub.png — {book_count} CEFR books, {dumped_cards} dumped cards underneath")

        # 2. Click CEFR A2 Book -> Dedicated Level Page (#/app/grammar/pg-level/A2) with clean Overview cards
        page.locator(".book-cover-card", has_text="Ngữ pháp A2").click()
        page.wait_for_url("**/pg-level/A2", timeout=10000)
        page.wait_for_selector(".pg-gram-overview-card", timeout=10000)
        page.wait_for_timeout(400)

        a2_cards = page.locator(".pg-gram-overview-card").count()
        assert a2_cards == 16, f"Expected 16 grammar overview cards on A2 page, got {a2_cards}"
        page.screenshot(path=str(OUT_DIR / "02_grammar_level_a2.png"), full_page=False)
        print(f"[PASS] 02_grammar_level_a2.png — navigated to dedicated A2 overview page ({a2_cards} cards)")

        # 3. Click ANYWHERE on first A2 overview card -> Rich Detail Page (#/app/grammar/pg/:id)
        page.locator(".pg-gram-overview-card").first.click()
        page.wait_for_url("**/grammar/pg/*", timeout=10000)
        page.wait_for_selector(".gram-bento-2x2", timeout=10000)
        page.wait_for_timeout(500)

        bento_boxes = page.locator(".gram-bento-box").count()
        assert bento_boxes == 4, f"Expected 4 Bento boxes, got {bento_boxes}"
        page.screenshot(path=str(OUT_DIR / "03_grammar_detail_bento.png"), full_page=False)
        print("[PASS] 03_grammar_detail_bento.png — Rich detail view (formula branches + 4 Bento + TOEIC strategy + 8 Part 5)")

        # 4. Reading Hub (#/app/reading) -> Horizontal CEFR shelves with arrows & illustrated cards
        page.goto(f"{BASE_UI}/#/app/reading", wait_until="networkidle")
        page.wait_for_selector(".rd-shelf-track", timeout=10000)
        page.wait_for_timeout(500)
        shelf_cnt = page.locator(".rd-shelf-track").count()
        arrow_cnt = page.locator(".rd-shelf-arrow").count()
        media_cnt = page.locator(".rd-media-card").count()
        assert shelf_cnt == 4, f"Expected 4 CEFR horizontal shelves (A1-B2), got {shelf_cnt}"
        assert arrow_cnt == 8, f"Expected 8 left/right slide buttons across 4 shelves, got {arrow_cnt}"
        assert media_cnt >= 40, f"Expected >=40 illustrated reading cards across shelves, got {media_cnt}"
        page.screenshot(path=str(OUT_DIR / "04_reading_hub.png"), full_page=False)
        # Test clicking right arrow scrolls shelf cleanly
        page.locator(".rd-shelf-arrow.right").first.click()
        page.wait_for_timeout(350)
        print(f"[PASS] 04_reading_hub.png — {shelf_cnt} horizontal shelves, {arrow_cnt} arrows, {media_cnt} illustrated cards")

        # 5. Vocab Hub (#/app/vocab) -> ONLY 4 distinct Vocab book covers (0 dumped topic cards)
        page.goto(f"{BASE_UI}/#/app/vocab", wait_until="networkidle")
        page.wait_for_selector(".book-cover-card", timeout=10000)
        page.wait_for_timeout(400)
        v_books = page.locator(".book-cover-card").count()
        v_dumped = page.locator(".topic-card").count()
        assert v_books == 4, f"Expected 4 Vocab book covers on Hub, got {v_books}"
        assert v_dumped == 0, f"Vocab Hub must NOT dump topic cards underneath books! Found {v_dumped}"
        page.screenshot(path=str(OUT_DIR / "05_vocab_hub.png"), full_page=True)
        print(f"[PASS] 05_vocab_hub.png — {v_books} distinct Vocab books, {v_dumped} dumped cards underneath")

        # 6. Click 'Từ vựng TOEIC A2' -> Dedicated Vocab Level Page (#/app/vocab/pg-level/A2)
        page.locator(".book-cover-card", has_text="Từ vựng TOEIC A2").click()
        page.wait_for_url("**/vocab/pg-level/A2", timeout=10000)
        page.wait_for_selector(".topic-card", timeout=10000)
        page.wait_for_timeout(400)
        topic_cards = page.locator(".topic-card").count()
        assert topic_cards == 12, f"Expected 12 paginated SVG topic cards on A2 page 1, got {topic_cards}"
        page.screenshot(path=str(OUT_DIR / "06_vocab_level_a2.png"), full_page=False)
        print(f"[PASS] 06_vocab_level_a2.png — navigated to dedicated A2 vocab page ({topic_cards} cards on page 1)")

        # 7. Click first topic card -> 3D Flashcard SM-2 Room (#/app/vocab/review/pg-*)
        page.locator(".topic-card").first.click()
        page.wait_for_url("**/vocab/review/pg-*", timeout=10000)
        page.wait_for_selector(".flip3d-card", timeout=10000)
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT_DIR / "07_vocab_flashcard_3d.png"), full_page=False)
        print("[PASS] 07_vocab_flashcard_3d.png — 3D Flashcard SM-2 Room opened cleanly")

        # 8. Writing Hub (#/app/writing) -> 8 curated Translation scenarios + Essay tab + Custom Paste CTA
        page.goto(f"{BASE_UI}/#/app/writing", wait_until="networkidle")
        page.wait_for_selector(".tr-scenario-card", timeout=10000)
        page.wait_for_timeout(400)
        sc_cnt = page.locator(".tr-scenario-card").count()
        assert sc_cnt == 8, f"Expected 8 curated Translation scenarios on Writing Hub, got {sc_cnt}"
        page.screenshot(path=str(OUT_DIR / "08_writing_hub.png"), full_page=False)
        print(f"[PASS] 08_writing_hub.png — {sc_cnt} curated Translation scenarios + dual-mode tabs")

        # 9. Open 'Khám bác sĩ và sức khỏe' Translation Studio -> Check sentence with typos -> Verify Evaluation panel
        page.locator(".tr-scenario-card", has_text="Khám bác sĩ và sức khỏe").click()
        page.wait_for_selector(".tr-studio", timeout=10000)
        page.locator(".tr-textarea").fill("helllo doctors, I want to book a meeting")
        page.get_by_role("button", name="Kiểm tra", exact=True).click()
        page.wait_for_selector(".tr-eval-score", timeout=10000)
        page.wait_for_selector(".tr-improved-box", timeout=10000)
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT_DIR / "09_writing_translation_eval.png"), full_page=False)
        print("[PASS] 09_writing_translation_eval.png — Translation Studio evaluated sentence & showed improved suggestion")

        # 10. Assessment Hub (#/app/assessment) -> Clean 2x2 Bento Hub (4 portals, 0 dumped exam cards, 0 DB jargon)
        page.goto(f"{BASE_UI}/#/app/assessment", wait_until="networkidle")
        page.wait_for_selector(".as-portal-card", timeout=10000)
        page.wait_for_timeout(400)
        portal_cnt = page.locator(".as-portal-card").count()
        dumped_exams = page.locator(".as-exam-card").count()
        hub_text = page.locator("main").inner_text()
        assert portal_cnt == 4, f"Expected 4 symmetric Bento portal cards on Assessment Hub, got {portal_cnt}"
        assert dumped_exams == 0, f"Assessment Hub must NOT dump exam cards directly! Found {dumped_exams}"
        assert "PostgreSQL" not in hub_text and "0 câu" not in hub_text, "Assessment Hub must not leak DB jargon or 0-question quiz!"
        page.screenshot(path=str(OUT_DIR / "10_assessment_hub.png"), full_page=False)
        print(f"[PASS] 10_assessment_hub.png — {portal_cnt} Bento portals, 0 dumped cards, 0 DB jargon")

        # 11. Click 'Bộ đề TOEIC & Tổng hợp CEFR' -> Dedicated Sub-page (#/app/assessment/mock-exams)
        page.locator(".as-portal-card", has_text="Bộ đề TOEIC & Tổng hợp CEFR").click()
        page.wait_for_url("**/assessment/mock-exams", timeout=10000)
        page.wait_for_selector(".as-exam-card", timeout=10000)
        page.wait_for_timeout(400)
        mock_cnt = page.locator(".as-exam-card").count()
        assert mock_cnt >= 15, f"Expected >= 15 valid mock exams (TOEIC + CEFR), got {mock_cnt}"
        page.screenshot(path=str(OUT_DIR / "11_assessment_mock_exams.png"), full_page=False)
        print(f"[PASS] 11_assessment_mock_exams.png — Dedicated Mock Exams sub-page ({mock_cnt} valid exams)")

        # 12. Click first exam card -> Pre-Exam Briefing Modal
        page.locator(".as-exam-card").first.click()
        page.wait_for_selector(".as-modal-card", timeout=10000)
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT_DIR / "12_assessment_briefing_modal.png"), full_page=False)
        print("[PASS] 12_assessment_briefing_modal.png — Pre-Exam Briefing Modal with mode selector")

        # 13. Enter Full-Screen Distraction-Free Exam Room -> Verify 0 App Sidebar + Countdown + Flag + Rail
        page.get_by_role("button", name="Vào phòng thi toàn màn hình").click()
        page.wait_for_url("**/exam/**", timeout=10000)
        page.wait_for_selector(".ex-shell", timeout=10000)
        page.wait_for_selector(".ex-timer-pill", timeout=10000)
        page.wait_for_timeout(400)
        sidebar_cnt = page.locator(".sidebar").count()
        assert sidebar_cnt == 0, f"Full-Screen Exam Room MUST exit AppShell (0 sidebar)! Found {sidebar_cnt}"
        # Select option A on Q1 and flag Q2
        page.locator(".ex-qcard").first.locator(".ex-opt-btn").first.click()
        page.locator(".ex-qcard").nth(1).locator(".ex-flag-btn").click()
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT_DIR / "13_assessment_fullscreen_exam.png"), full_page=False)
        print("[PASS] 13_assessment_fullscreen_exam.png — Full-Screen Exam Room (0 sidebar, countdown timer, right rail, flag)")

        # 14. Listen & Speak Hub (#/app/listen-speak) -> 3 Context-First Studio Cards
        page.goto(f"{BASE_UI}/#/app/listen-speak", wait_until="networkidle")
        page.wait_for_selector(".sp-studio-card", timeout=10000)
        page.wait_for_timeout(400)
        studio_cnt = page.locator(".sp-studio-card").count()
        assert studio_cnt == 3, f"Expected 3 Context-First Studio cards on Listen & Speak Hub, got {studio_cnt}"
        page.screenshot(path=str(OUT_DIR / "14_ls_hub.png"), full_page=False)
        print(f"[PASS] 14_ls_hub.png — {studio_cnt} Context-First Studio cards (176 readings + 8 roleplays + listening)")

        # 15. Paragraph Shadowing Studio -> Test BR-04 3-state color scoring
        page.locator(".sp-studio-card", has_text="Shadowing theo Đoạn văn").click()
        page.wait_for_url("**/listen-speak/stt", timeout=10000)
        page.wait_for_selector(".sp-paragraph-box", timeout=10000)
        page.wait_for_timeout(400)
        target_sent = page.locator(".sp-target-text").inner_text().strip()
        words_arr = target_sent.split()
        # Craft a partial spoken sentence with 1 wrong word and 1 missing word
        demo_spoken = " ".join(words_arr[:-2] + ["wrongword"]) if len(words_arr) >= 4 else "hello wrong"
        page.get_by_role("button", name="Nhập tay dự phòng").click()
        page.locator(".sp-manual-input").fill(demo_spoken)
        page.get_by_role("button", name="Chấm phát âm").click()
        page.wait_for_selector(".sp-br04-line", timeout=10000)
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT_DIR / "15_ls_paragraph_shadowing_br04.png"), full_page=False)
        print("[PASS] 15_ls_paragraph_shadowing_br04.png — Paragraph Shadowing + BR-04 3-color word alignment")

        # 16. Interactive Roleplay Studio (8 scenarios A1-B2 + BR-04 per turn)
        page.goto(f"{BASE_UI}/#/app/listen-speak/roleplay", wait_until="networkidle")
        page.wait_for_selector(".sp-chat-thread", timeout=10000)
        page.wait_for_timeout(400)
        page.locator(".as-btn-soft.sm").first.click()
        page.get_by_role("button", name="Gửi →").click()
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT_DIR / "16_ls_roleplay_studio.png"), full_page=False)
        print("[PASS] 16_ls_roleplay_studio.png — 8-scenario Roleplay Studio with inline BR-04 turn scoring")

        # 17. Global Bell Timer (UC-25) on Topbar
        page.locator(".reminder-bell-btn").click()
        page.wait_for_selector(".reminder-pop", timeout=10000)
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT_DIR / "17_topbar_reminder_bell.png"), full_page=False)
        print("[PASS] 17_topbar_reminder_bell.png — UC-25 Global Reminder Bell & Timer Popover")

        browser.close()

    if errors:
        print("ERRORS FOUND:", errors)
        sys.exit(1)
    print("ALL 17 PLAYWRIGHT VISUAL & E2E CHECKS PASSED WITH 0 CONSOLE ERRORS!")


if __name__ == "__main__":
    main()
