import json
import os
import time
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright

BASE_URL = "http://127.0.0.1:5173"
REF_ROOT = Path(r"d:\Project\Software_Final\design_references")
OUT_ROOT = Path(r"d:\Project\Software_Final\linguago-web\qa-visual\captures")


def compare_images(ref_path: Path, cap_path: Path):
    if not ref_path.exists():
        return {"ref_missing": True, "similarity": 0.0, "mae": 999.0}
    im_ref = Image.open(ref_path).convert("RGB")
    im_cap = Image.open(cap_path).convert("RGB")
    ref_size = im_ref.size
    cap_size = im_cap.size

    # Resize cap to ref_size for structural/color MAE comparison
    if cap_size != ref_size:
        im_cap_cmp = im_cap.resize(ref_size, Image.Resampling.BILINEAR)
    else:
        im_cap_cmp = im_cap

    diff = ImageChops.difference(im_ref, im_cap_cmp)
    stat = ImageStat.Stat(diff)
    mae = sum(stat.mean) / 3.0
    similarity = max(0.0, round((1.0 - mae / 255.0) * 100.0, 2))
    height_ratio = round(cap_size[1] / max(1, ref_size[1]), 2)
    return {
        "ref_size": ref_size,
        "cap_size": cap_size,
        "height_ratio": height_ratio,
        "mae": round(mae, 2),
        "similarity": similarity,
    }


def wait_settled(page, ms=450):
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(ms)


def main():
    OUT_ROOT.mkdir(parents=True, exist_ok=True)
    for sub in ["01_Desktop_Web", "02_Dark_Mode", "03_Mobile_Web", "04_Admin_Portal"]:
        (OUT_ROOT / sub).mkdir(parents=True, exist_ok=True)

    results = []
    console_errors = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # ------------------------------------------------------------
        # 1. DESKTOP WEB LIGHT MODE (28 screens, 1440x900 @2x)
        # ------------------------------------------------------------
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
        page = ctx.new_page()
        page.on("pageerror", lambda err: console_errors.append(f"PAGEERROR: {err}"))
        page.on("console", lambda msg: console_errors.append(f"CONSOLE[{msg.type}]: {msg.text}") if msg.type == "error" else None)

        def cap(folder, filename, full_page=True):
            out_path = OUT_ROOT / folder / filename
            page.screenshot(path=str(out_path), full_page=full_page)
            cmp_res = compare_images(REF_ROOT / folder / filename, out_path)
            status = "PASS" if (cmp_res["similarity"] >= 92.0 and 0.85 <= cmp_res.get("height_ratio", 1.0) <= 1.15) else "DIFF"
            row = {"file": f"{folder}/{filename}", "status": status, **cmp_res}
            results.append(row)
            print(f"[{status:4}] {folder}/{filename:36s} sim={cmp_res['similarity']:6.2f}% h_ratio={cmp_res.get('height_ratio', 0):.2f} ref={cmp_res.get('ref_size')} cap={cmp_res.get('cap_size')}")

        # Reset backend state first
        page.request.post("http://127.0.0.1:3000/api/state/reset", data={"keepCustom": False})

        desktop_routes = [
            ("01_Landing.png", "#/", None),
            ("02_Login.png", "#/login", None),
            ("03_Overview.png", "#/app", None),
            ("04_Path_Timeline_CEFR.png", "#/app/path", None),
            ("05_Path_SCurve_A2.png", "#/app/path/A2", None),
            ("06_Vocab_Topics_SVG.png", "#/app/vocab", None),
            ("07_Vocab_Flashcard_Front.png", "#/app/vocab/review/deck-a2-5", None),
            ("08_Vocab_Flashcard_Back_SM2.png", "#/app/vocab/review/deck-a2-5", lambda pg: (pg.click("#fc-reveal-btn"), pg.wait_for_timeout(650))),
            ("09_Grammar_Handbook_Books.png", "#/app/grammar", None),
            ("10_Grammar_Level_A2_Lessons.png", "#/app/grammar/level/A2", None),
            ("11_Grammar_Lesson_3D_Flip.png", "#/app/grammar/lesson/gl-a2-4", None),
            ("12_Grammar_Detail_Bento.png", "#/app/grammar/detail/g1", None),
            ("13_Grammar_Detail_Mindmap.png", "#/app/grammar/detail/g1", lambda pg: (pg.click('[data-gdview="mindmap"]'), pg.wait_for_timeout(300))),
            ("14_Reading_Library_Levels.png", "#/app/reading", None),
            ("15_Reading_Article_SkyPlayer.png", "#/app/reading/rd-1", None),
            ("16_Writing_Library_Standard.png", "#/app/writing", None),
            ("17_Writing_Library_Personal.png", "#/app/writing", lambda pg: (pg.click('[data-wrht="mine"]'), pg.wait_for_timeout(300))),
            ("18_Writing_Studio.png", "#/app/writing/wr-1", None),
            ("19_ListenSpeak_Hub.png", "#/app/listen-speak", None),
            ("20_Listening_Unit_Studio.png", "#/app/listen-speak/unit/lu-a2-2", None),
            ("21_Listening_Dictation.png", "#/app/listen-speak/dictation", None),
            ("22_Speaking_STT.png", "#/app/listen-speak/stt", None),
            ("23_Speaking_Roleplay.png", "#/app/listen-speak/roleplay", None),
            ("24_Assessment_Test_Center.png", "#/app/assessment", None),
            ("25_Assessment_Exam_Room.png", "#/app/assessment/take/unit-u4", None),
            ("26_Progress_Real_Metrics.png", "#/app/progress", None),
            ("27_Profile_Info.png", "#/app/profile", None),
            ("28_Profile_Settings_AI.png", "#/app/profile?section=ai", None),
        ]

        for fname, route, action in desktop_routes:
            page.goto(f"{BASE_URL}/{route}")
            wait_settled(page, 450)
            if action:
                action(page)
            cap("01_Desktop_Web", fname)

        # ------------------------------------------------------------
        # 2. DARK MODE (4 screens, 1440x900 @2x) — toggle via real UI button #tb-theme!
        # ------------------------------------------------------------
        page.goto(f"{BASE_URL}/#/app")
        wait_settled(page, 400)
        page.click("#tb-theme")
        wait_settled(page, 400)
        dark_routes = [
            ("01_Overview_Dark.png", "#/app"),
            ("02_Path_SCurve_Dark.png", "#/app/path/A2"),
            ("03_Reading_SkyPlayer_Dark.png", "#/app/reading/rd-1"),
            ("04_Listening_Unit_Dark.png", "#/app/listen-speak/unit/lu-a2-2"),
        ]
        for fname, route in dark_routes:
            page.goto(f"{BASE_URL}/{route}")
            wait_settled(page, 450)
            cap("02_Dark_Mode", fname)

        # Restore light theme via real UI button
        page.click("#tb-theme")
        wait_settled(page, 300)
        ctx.close()

        # ------------------------------------------------------------
        # 3. MOBILE WEB RESPONSIVE (9 screens, 390x844 @2x)
        # ------------------------------------------------------------
        mctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True)
        mpage = mctx.new_page()
        mpage.on("pageerror", lambda err: console_errors.append(f"MOB PAGEERROR: {err}"))

        def mcap(filename, full_page=True):
            out_path = OUT_ROOT / "03_Mobile_Web" / filename
            mpage.screenshot(path=str(out_path), full_page=full_page)
            cmp_res = compare_images(REF_ROOT / "03_Mobile_Web" / filename, out_path)
            status = "PASS" if (cmp_res["similarity"] >= 90.0 and 0.80 <= cmp_res.get("height_ratio", 1.0) <= 1.20) else "DIFF"
            row = {"file": f"03_Mobile_Web/{filename}", "status": status, **cmp_res}
            results.append(row)
            print(f"[{status:4}] 03_Mobile_Web/{filename:32s} sim={cmp_res['similarity']:6.2f}% h_ratio={cmp_res.get('height_ratio', 0):.2f} ref={cmp_res.get('ref_size')} cap={cmp_res.get('cap_size')}")

        mob_routes = [
            ("01_Mobile_Overview.png", "#/app", None, True),
            ("02_Mobile_Path_Timeline.png", "#/app/path", None, True),
            ("03_Mobile_Path_SCurve.png", "#/app/path/A2", None, True),
            ("04_Mobile_Vocab_Flashcard.png", "#/app/vocab/review/deck-a2-5", None, True),
            ("05_Mobile_Grammar_3D_Flip.png", "#/app/grammar/lesson/gl-a2-4", None, True),
            ("06_Mobile_Reading_SkyPlayer.png", "#/app/reading/rd-1", None, True),
            ("07_Mobile_Listening_Unit.png", "#/app/listen-speak/unit/lu-a2-2", None, True),
            ("08_Mobile_Progress.png", "#/app/progress", None, True),
            ("09_Mobile_More_Sheet.png", "#/app", lambda pg: (pg.click("#mob-more-btn"), pg.wait_for_timeout(350)), False),
        ]
        for fname, route, action, full_p in mob_routes:
            mpage.goto(f"{BASE_URL}/{route}")
            wait_settled(mpage, 450)
            if action:
                action(mpage)
            mcap(fname, full_page=full_p)
        mctx.close()

        # ------------------------------------------------------------
        # 4. ADMIN PORTAL (5 screens, 1440x900 @2x)
        # ------------------------------------------------------------
        actx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
        apage = actx.new_page()
        apage.on("pageerror", lambda err: console_errors.append(f"ADMIN PAGEERROR: {err}"))

        def acap(filename):
            out_path = OUT_ROOT / "04_Admin_Portal" / filename
            apage.screenshot(path=str(out_path), full_page=True)
            cmp_res = compare_images(REF_ROOT / "04_Admin_Portal" / filename, out_path)
            status = "PASS" if (cmp_res["similarity"] >= 92.0 and 0.85 <= cmp_res.get("height_ratio", 1.0) <= 1.15) else "DIFF"
            row = {"file": f"04_Admin_Portal/{filename}", "status": status, **cmp_res}
            results.append(row)
            print(f"[{status:4}] 04_Admin_Portal/{filename:30s} sim={cmp_res['similarity']:6.2f}% h_ratio={cmp_res.get('height_ratio', 0):.2f} ref={cmp_res.get('ref_size')} cap={cmp_res.get('cap_size')}")

        apage.goto(f"{BASE_URL}/#/admin/login")
        wait_settled(apage, 400)
        acap("01_Admin_Login.png")

        apage.click("#adm-demo-fill")
        apage.click('button[type="submit"]')
        wait_settled(apage, 500)
        acap("02_Admin_Vocab_CRUD.png")

        apage.click('[data-admtab="lessons"]')
        wait_settled(apage, 300)
        acap("03_Admin_Lessons_CRUD.png")

        apage.click('[data-admtab="questions"]')
        wait_settled(apage, 300)
        acap("04_Admin_Questions_CRUD.png")

        apage.click('[data-admtab="audit"]')
        wait_settled(apage, 300)
        acap("05_Admin_Audit_Log.png")

        actx.close()
        browser.close()

    passed = sum(1 for r in results if r["status"] == "PASS")
    report = {"total": len(results), "passed": passed, "diff": len(results) - passed, "console_errors": console_errors, "results": results}
    (OUT_ROOT / "report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSUMMARY: {passed}/{len(results)} PASS | Console errors: {len(console_errors)}")
    for e in console_errors[:10]:
        print("  ERR:", e)


if __name__ == "__main__":
    main()
