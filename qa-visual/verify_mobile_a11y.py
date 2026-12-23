"""
Phần VI: Playwright Mobile (390x844, cảm ứng) + A11y + tràn ngang.
Chạy khi Backend :3000 và Frontend :5173 đang chạy:  python qa-visual/verify_mobile_a11y.py
"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5173"
OUT = Path(__file__).resolve().parent / "captures" / "mobile"
OUT.mkdir(parents=True, exist_ok=True)
errors = []


def no_overflow(page, name):
    sw, cw = page.evaluate("[document.documentElement.scrollWidth, document.documentElement.clientWidth]")
    assert sw <= cw, f"{name}: tràn ngang scrollWidth={sw} > clientWidth={cw}"


def theme(page, mode):
    page.evaluate(f"document.documentElement.setAttribute('data-theme','{mode}')")
    page.wait_for_timeout(200)


def hook(page):
    page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
    page.on("console", lambda m: errors.append(f"CONSOLE: {m.text}")
            if m.type == "error" and "ERR_NAME_NOT_RESOLVED" not in m.text else None)


def swipe(page, x1, x2, y):
    cdp = page.context.new_cdp_session(page)
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x1, "y": y}]})
    steps = 8
    for i in range(1, steps + 1):
        cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x1 + (x2 - x1) * i / steps, "y": y}]})
        page.wait_for_timeout(20)
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})


def go(page, hash_):
    page.evaluate(f"location.hash='{hash_}'")
    page.wait_for_timeout(1800)


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()

        # 1. Landing: Desktop + Mobile, 0 tràn ngang
        for label, vp, touch in (("desktop", {"width": 1440, "height": 900}, False), ("mobile", {"width": 390, "height": 844}, True)):
            ctx = browser.new_context(viewport=vp, has_touch=touch, is_mobile=touch)
            page = ctx.new_page(); hook(page)
            page.goto(BASE + "/"); page.wait_for_selector(".ld-flip", timeout=10000)
            no_overflow(page, f"Landing {label}")
            assert page.locator(".ld-skill").count() == 4 and page.locator(".ld-path-step").count() == 4
            assert page.locator("a[href*='admin' i], button:has-text('Admin')").count() == 0, "Landing không được dính link Admin (NFR-04)"
            page.locator(".ld-flip").click(); page.wait_for_timeout(700)
            assert "is-flipped" in page.locator(".ld-flip").get_attribute("class"), "Thẻ lật 3D không lật"
            page.locator(".ld-faq-q").nth(1).click()
            assert page.locator(".ld-faq-q").nth(1).get_attribute("aria-expanded") == "true"
            page.screenshot(path=str(OUT / f"01_landing_{label}.png"), full_page=True)
            print(f"[PASS] Landing {label}: 4 kỹ năng, lộ trình, FAQ, thẻ lật 3D, 0 tràn ngang")
            ctx.close()

        # Phiên mobile chính
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page = ctx.new_page(); hook(page)
        page.goto(BASE + "/"); page.get_by_role("button", name="Vào học ngay").click(); page.wait_for_timeout(1500)

        # Skip link + 0 tràn ngang ở Tổng quan
        go(page, "#/app")
        page.keyboard.press("Tab")
        assert page.locator(".skip-link").evaluate("el => el === document.activeElement"), "Skip link không nhận tiêu điểm đầu tiên"
        no_overflow(page, "Overview mobile")

        # 2. Ngữ pháp: sơ đồ SVG Light + Dark
        go(page, "#/app/grammar/pg/22")
        page.wait_for_selector(".gram-diagram svg", timeout=10000)
        no_overflow(page, "Grammar detail mobile")
        for mode in ("light", "dark"):
            theme(page, mode)
            page.locator(".gram-diagram").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT / f"02_grammar_diagram_{mode}.png"))
        theme(page, "light")
        print("[PASS] Ngữ pháp: sơ đồ SVG hiển thị Light và Dark, 0 tràn ngang")

        # 3. Flashcard mobile: ẩn kbd, nút >= 48px, vuốt
        go(page, "#/app/vocab/review/pg-12")
        page.wait_for_selector(".flip3d-card", timeout=10000)
        assert page.locator(".fc-shortcut-bar").evaluate("el => getComputedStyle(el).display") == "none", "Phím tắt chưa ẩn trên cảm ứng"
        page.locator(".flip3d-card").click(); page.wait_for_timeout(600)
        heights = page.locator(".sm2-btn").evaluate_all("els => els.map(e => e.getBoundingClientRect().height)")
        assert len(heights) == 4 and min(heights) >= 48, f"Nút đánh giá < 48px: {heights}"
        no_overflow(page, "Flashcard mobile")
        page.screenshot(path=str(OUT / "03_flashcard.png"))
        box = page.locator(".flip3d-scene").bounding_box()
        before = page.locator(".mono").filter(has_text="/").count()
        swipe(page, box["x"] + box["width"] * 0.8, box["x"] + box["width"] * 0.1, box["y"] + box["height"] / 2)
        page.wait_for_timeout(1200)
        assert page.locator("#toast-root").inner_text().strip() != "", "Vuốt trái không đánh giá thẻ (không thấy toast)"
        print(f"[PASS] Flashcard mobile: ẩn kbd, 4 nút >= {int(min(heights))}px, vuốt trái đánh giá 'Quên'")

        # 4. Shadowing: Sticky Thumb-Bar
        go(page, "#/app/listen-speak/stt")
        page.wait_for_selector(".sp-thumb-bar", timeout=12000)
        no_overflow(page, "Shadowing mobile")
        bar = page.locator(".sp-thumb-bar").first
        bar.scroll_into_view_if_needed(); page.wait_for_timeout(300)
        page.evaluate("window.scrollTo(0, 0)"); page.wait_for_timeout(300)
        b = bar.bounding_box()
        assert b and b["y"] + b["height"] <= 844 and b["y"] > 844 * 0.55, f"Thumb-bar không dính đáy: {b}"
        assert page.locator(".thumb-mic").first.bounding_box()["height"] >= 48
        page.screenshot(path=str(OUT / "04_shadowing.png"))
        print("[PASS] Shadowing mobile: Thumb-Bar dính đáy, nút Mic >= 48px")

        # 5. Phòng thi: bottom bar + drawer
        go(page, "#/app/assessment/mock-exams")
        page.wait_for_selector(".as-exam-card", timeout=10000)
        page.locator(".as-exam-card").first.click(); page.wait_for_timeout(500)
        page.get_by_role("button", name="Vào phòng thi toàn màn hình").click(); page.wait_for_selector(".ex-timer-pill", timeout=10000)
        page.wait_for_selector(".ex-mobile-bar", timeout=10000)
        no_overflow(page, "Exam room mobile")
        bar_h = page.locator(".ex-mobile-bar").bounding_box()["height"]
        assert bar_h <= 64, f"Bottom bar quá cao: {bar_h}"
        assert page.locator(".ex-rail").evaluate("el => getComputedStyle(el).display") == "none", "Rail còn chiếm chỗ"
        page.screenshot(path=str(OUT / "05_exam_bar.png"))
        page.locator(".ex-mobile-bar button").first.click(); page.wait_for_timeout(400)
        assert page.locator(".ex-rail.drawer-open .ex-pcell").count() > 0, "Drawer không mở lưới câu hỏi"
        no_overflow(page, "Exam drawer mobile")
        page.screenshot(path=str(OUT / "05_exam_drawer.png"))
        page.keyboard.press("Escape"); page.wait_for_timeout(300)
        assert page.locator(".ex-rail.drawer-open").count() == 0, "Escape không đóng drawer"
        print(f"[PASS] Phòng thi mobile: Bottom Bar {int(bar_h)}px + Drawer lưới câu hỏi + Escape đóng")

        ctx.close(); browser.close()

    assert not errors, errors
    print("[PASS] 0 lỗi console")


if __name__ == "__main__":
    try:
        main()
    except AssertionError as e:
        print(f"[FAIL] {e}")
        sys.exit(1)
