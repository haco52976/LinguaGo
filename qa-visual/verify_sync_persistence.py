"""
E2E đồng bộ PostgreSQL + kiểm tra bền vững sau khi restart Backend (Nhóm 2).

Cách chạy (Backend :3000 và Frontend :5173 đang chạy):
  1) python qa-visual/verify_sync_persistence.py before
       -> học 1 bài ngữ pháp, 1 bài đọc, 1 câu nói; chụp ảnh; lưu snapshot
  2) Restart Backend (Ctrl+C rồi npm start)
  3) python qa-visual/verify_sync_persistence.py after
       -> so sánh API với snapshot, kiểm tra 3 trang UI và 0 lỗi console
"""
import json
import sys
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE_UI = "http://127.0.0.1:5173"
BASE_API = "http://127.0.0.1:3000/api"
OUT = Path(__file__).resolve().parent / "captures" / "sync"
OUT.mkdir(parents=True, exist_ok=True)
SNAP = OUT / "snapshot.json"


def call(method, path, body=None):
    req = urllib.request.Request(
        BASE_API + path,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Content-Type": "application/json"},
        method=method,
    )
    with urllib.request.urlopen(req, timeout=15) as r:
        return json.loads(r.read() or b"null")


def a2_first_unit():
    return call("GET", "/sync/path")["levels"][1]["units"][0]


def snapshot():
    ov, path, pr = call("GET", "/sync/overview"), call("GET", "/sync/path"), call("GET", "/sync/progress")
    return {
        "overview": {k: ov[k] for k in (
            "completedGrammarCount", "completedReadingCount", "masteredVocabCount",
            "avgExamScore10", "streak", "learnedMinToday", "dailyGoalMin", "level")},
        "path": [[u["id"], u["percent"], {t: s["done"] for t, s in u["skills"].items()}]
                 for l in path["levels"] for u in l["units"]],
        "speakingTopId": pr["speaking"][0]["id"] if pr["speaking"] else 0,
        "speakingScore": pr["speaking"][0]["score"] if pr["speaking"] else None,
        "grammarDone": pr["skills"]["grammar"]["done"],
        "readingDone": pr["skills"]["reading"]["done"],
        "examIds": [e["id"] for e in pr["exams"]],
    }


def learn():
    unit = a2_first_unit()
    g = next(i for i in unit["skills"]["grammar"]["items"] if not i["completed"]) if \
        any(not i["completed"] for i in unit["skills"]["grammar"]["items"]) else None
    r = next((i for i in unit["skills"]["reading"]["items"] if not i["completed"]), None)
    if g:
        call("POST", f"/grammar/lessons/{g['id']}/complete", {})
    if r:
        call("POST", f"/reading/articles/{r['id']}/complete", {"scorePct": 80, "score": 80})
    call("POST", "/sync/speaking-log", {"transcript": "e2e shadowing line", "score": 91, "missedWords": []})
    # xác nhận ngay trước khi restart: dữ liệu đã nằm trong PostgreSQL
    after = a2_first_unit()
    if g:
        assert any(i["id"] == g["id"] and i["completed"] for i in after["skills"]["grammar"]["items"]), "Ngữ pháp chưa lưu"
    if r:
        assert any(i["id"] == r["id"] and i["completed"] for i in after["skills"]["reading"]["items"]), "Đọc hiểu chưa lưu"


def ui_check(tag):
    errors = []
    snap = snapshot()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 1100})
        page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
        page.on("console", lambda m: errors.append(f"CONSOLE: {m.text}")
                if m.type == "error" and "ERR_NAME_NOT_RESOLVED" not in m.text else None)
        page.goto(BASE_UI + "/")
        page.get_by_role("button", name="Vào học ngay").click()
        page.wait_for_timeout(1500)

        page.evaluate("location.hash='#/app'")
        page.wait_for_selector(".hub-card, .kpi-num", timeout=10000)
        page.wait_for_timeout(800)
        assert f"🔥 {snap['overview']['streak']}" in page.locator("body").inner_text(), "Streak trên topbar sai"
        page.screenshot(path=str(OUT / f"{tag}_overview.png"), full_page=True)

        page.evaluate("location.hash='#/app/path/A2'")
        page.wait_for_selector(".scurve-node", timeout=10000)
        g = a2_first_unit()["skills"]["grammar"]
        assert f"Ngữ pháp {g['done']}/{g['total']}" in page.locator("body").inner_text(), "Bản đồ S-Curve sai %"
        page.screenshot(path=str(OUT / f"{tag}_path.png"), full_page=True)

        page.evaluate("location.hash='#/app/progress'")
        page.wait_for_selector(".kpi-num", timeout=10000)
        page.wait_for_timeout(800)
        body = page.locator("body").inner_text()
        assert f"{snap['grammarDone']}/64" in body, "Tiến độ ngữ pháp sai"
        assert "Luyện nói" in body, "Lịch sử luyện nói trống"
        page.screenshot(path=str(OUT / f"{tag}_progress.png"), full_page=True)
        browser.close()
    assert not errors, errors
    print(f"[PASS] UI {tag}: Tổng quan, Lộ trình, Tiến độ đúng số liệu, 0 lỗi console")


def main():
    phase = sys.argv[1] if len(sys.argv) > 1 else ""
    if phase == "before":
        learn()
        SNAP.write_text(json.dumps(snapshot(), indent=1))
        ui_check("before")
        print("[OK] Đã lưu snapshot. Bây giờ restart Backend rồi chạy: after")
    elif phase == "after":
        before = json.loads(SNAP.read_text())
        now = snapshot()
        if before != now:
            for k in before:
                if before[k] != now[k]:
                    print(f"[DIFF] {k}\n  trước: {before[k]}\n  sau  : {now[k]}")
            sys.exit(1)
        print("[PASS] API sau restart giữ nguyên 100% số liệu")
        ui_check("after")
    else:
        print(__doc__)
        sys.exit(2)


if __name__ == "__main__":
    main()
