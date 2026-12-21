"""
Stage 3 — GOLD Layer SQL Builder
Consumes validated Silver JSONL files and produces fast, idempotent PostgreSQL SQL seeds:
  - database/seeds/003_seed_grammar_toeic.sql (64 Grammar Lessons + 10 Assessments)
  - database/seeds/004_seed_part5_bank.sql    (2,248 Part 5 MCQs + 8,992 Options + Exam links)
"""
import json
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SILVER_DIR = ROOT / "staging" / "silver"
SEEDS_DIR = ROOT / "seeds"


def esc(val: str) -> str:
    return "'" + str(val).replace("'", "''").replace("\x00", "") + "'"


EXAM_SPECS = [
    # 4 CEFR Level Exams (15 questions each)
    ("A1", "Đề TOEIC Part 5 — Nền tảng Ngữ pháp A1 (15 câu)", "DayDu", 12, "level", "A1", 15),
    ("A2", "Đề TOEIC Part 5 — Thì & Từ loại công sở A2 (15 câu)", "DayDu", 12, "level", "A2", 15),
    ("B1", "Đề TOEIC Part 5–6 — Bị động, Điều kiện & Mệnh đề B1 (15 câu)", "DayDu", 15, "level", "B1", 15),
    ("B2", "Đề TOEIC Part 5–6 — Đảo ngữ, Giả định & Liên từ B2 (15 câu)", "DayDu", 15, "level", "B2", 15),
    # 6 Thematic TOEIC Part 5 Exams (20 questions each)
    ("A2", "Chuyên đề TOEIC Part 5 · Từ loại (Word Families — 20 câu)", "DayDu", 15, "gkey", "word_form", 20),
    ("A2", "Chuyên đề TOEIC Part 5 · Chia Thì & Động từ (20 câu)", "DayDu", 15, "gkey", "verb_tense", 20),
    ("B1", "Chuyên đề TOEIC Part 5 · Giới từ Công sở (20 câu)", "DayDu", 15, "gkey", "preposition", 20),
    ("B1", "Chuyên đề TOEIC Part 5 · Liên từ & Mệnh đề (20 câu)", "DayDu", 15, "gkey", "conjunction", 20),
    ("B1", "Chuyên đề TOEIC Part 5 · Bị động & Mệnh đề quan hệ (20 câu)", "DayDu", 15, "gkey_multi", "passive_voice,relative_clause", 20),
    ("A2", "Chuyên đề TOEIC Part 5 · Đại từ & So sánh (20 câu)", "DayDu", 15, "gkey_multi", "pronoun,comparison,quantifier", 20),
]


def build_003_grammar_sql(grammar_items: list[dict]) -> Path:
    lines = [
        "-- ============================================================================",
        "-- GOLD Seed 003: 64 TOEIC/CEFR A1-B2 Grammar Lessons & 10 TOEIC Assessments",
        "-- Generated from database/staging/silver/grammar_lessons_silver.jsonl",
        "-- ============================================================================",
        "BEGIN;",
        "",
        "-- Clean legacy plain-text grammar stub so all 64 lessons use structured JSON",
        "DELETE FROM BAI_HOC WHERE LoaiKyNang = 'NguPhap' AND NoiDung NOT LIKE '{%';",
        "",
        "-- 1. Upsert 64 Grammar Lessons into BAI_HOC (16 per CEFR level A1-B2)",
    ]

    for g in grammar_items:
        content_json = json.dumps(
            {
                "category": g["category"],
                "grammarKey": g["grammarKey"],
                "cefrjRef": g["cefrjRef"],
                "formula": g["formula"],
                "summary": g["summary"],
                "usage": g["usage"],
                "signalWords": g["signalWords"],
                "commonMistake": g["commonMistake"],
                "examples": g["examples"],
                "miniQuiz": g["miniQuiz"],
            },
            ensure_ascii=False,
        )
        lines.append(
            f"""INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, {esc(g['title'])}, 'NguPhap', {esc(content_json)}, {g['order']}, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = {esc(g['level'])} ORDER BY MaKH LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';"""
        )

    lines.append("")
    lines.append("-- 2. Ensure 10 TOEIC Assessments exist in BAI_KIEM_TRA (idempotent)")
    for lv, title, loai, mins, _, _, _ in EXAM_SPECS:
        lines.append(
            f"""INSERT INTO BAI_KIEM_TRA (MaNN, MaQTV, TieuDe, CapDo, LoaiKiemTra, ThoiGianPhut, TrangThai)
SELECT 'en', q.MaND, {esc(title)}, {esc(lv)}, {esc(loai)}, {mins}, 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q
WHERE NOT EXISTS (SELECT 1 FROM BAI_KIEM_TRA b WHERE b.TieuDe = {esc(title)})
LIMIT 1;"""
        )

    lines.append("")
    lines.append("COMMIT;")
    out_path = SEEDS_DIR / "003_seed_grammar_toeic.sql"
    out_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return out_path


def build_004_part5_sql(questions: list[dict]) -> Path:
    lines = [
        "-- ============================================================================",
        "-- GOLD Seed 004: 2,248 TOEIC Part 5 MCQs + 8,992 Options + Exam Mappings",
        "-- Uses set-based TEMP table for sub-second, 100% idempotent PostgreSQL load",
        "-- ============================================================================",
        "BEGIN;",
        "",
        "CREATE TEMP TABLE tmp_part5_import (",
        "    idx         INT PRIMARY KEY,",
        "    cap_do      VARCHAR(5) NOT NULL,",
        "    gkey        VARCHAR(40) NOT NULL,",
        "    stem        TEXT NOT NULL,",
        "    exp         TEXT NOT NULL,",
        "    opt1        VARCHAR(300) NOT NULL,",
        "    opt2        VARCHAR(300) NOT NULL,",
        "    opt3        VARCHAR(300) NOT NULL,",
        "    opt4        VARCHAR(300) NOT NULL,",
        "    ans_order   INT NOT NULL CHECK (ans_order IN (1, 2, 3, 4))",
        ") ON COMMIT DROP;",
        "",
    ]

    # Batch INSERT into temp table (200 rows per statement)
    BATCH = 200
    for start in range(0, len(questions), BATCH):
        chunk = questions[start : start + BATCH]
        vals = []
        for offset, q in enumerate(chunk):
            idx = start + offset + 1
            opts = q["options"]
            vals.append(
                f"({idx}, {esc(q['level'])}, {esc(q['grammarKey'])}, {esc(q['stem'])}, {esc(q['explanation'])}, "
                f"{esc(opts[0])}, {esc(opts[1])}, {esc(opts[2])}, {esc(opts[3])}, {q['answerIndex'] + 1})"
            )
        lines.append(
            "INSERT INTO tmp_part5_import (idx, cap_do, gkey, stem, exp, opt1, opt2, opt3, opt4, ans_order) VALUES\n  "
            + ",\n  ".join(vals)
            + ";"
        )

    lines.append("")
    lines.append("-- Insert missing CAU_HOI rows idempotently")
    lines.append(
        """INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
SELECT 'en', (SELECT MaND FROM QUAN_TRI_NOI_DUNG ORDER BY MaND LIMIT 1), t.cap_do, t.stem, t.exp
FROM tmp_part5_import t
WHERE NOT EXISTS (SELECT 1 FROM CAU_HOI c WHERE c.NoiDungCH = t.stem)
ORDER BY t.idx;"""
    )

    lines.append("")
    lines.append("-- Insert 4 PHUONG_AN rows per question obeying BR-02 (1 TRUE, 3 FALSE)")
    lines.append(
        """INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu)
SELECT c.MaCH, v.pa_text, (v.thu_tu = t.ans_order), v.thu_tu
FROM tmp_part5_import t
JOIN CAU_HOI c ON c.NoiDungCH = t.stem
CROSS JOIN LATERAL (
    VALUES (1, t.opt1), (2, t.opt2), (3, t.opt3), (4, t.opt4)
) AS v(thu_tu, pa_text)
ON CONFLICT (MaCH, ThuTu) DO NOTHING;"""
    )

    lines.append("")
    lines.append("-- Link curated & top Part 5 questions into the 10 BAI_KIEM_TRA exams")
    for _, title, _, _, mode, target, limit_n in EXAM_SPECS:
        if mode == "level":
            cond = f"t.cap_do = {esc(target)}"
        elif mode == "gkey":
            cond = f"t.gkey = {esc(target)}"
        else:
            keys_sql = ", ".join(esc(k.strip()) for k in target.split(","))
            cond = f"t.gkey IN ({keys_sql})"

        lines.append(
            f"""WITH bkt AS (SELECT MaBKT FROM BAI_KIEM_TRA WHERE TieuDe = {esc(title)} LIMIT 1),
picked AS (
    SELECT c.MaCH, ROW_NUMBER() OVER (ORDER BY t.idx) AS rn
    FROM tmp_part5_import t
    JOIN CAU_HOI c ON c.NoiDungCH = t.stem
    WHERE {cond}
    ORDER BY t.idx
    LIMIT {limit_n}
)
INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu)
SELECT bkt.MaBKT, picked.MaCH, picked.rn
FROM bkt CROSS JOIN picked
WHERE NOT EXISTS (SELECT 1 FROM BAI_KIEM_TRA_CAU_HOI ex WHERE ex.MaBKT = bkt.MaBKT AND ex.ThuTu = picked.rn)
ON CONFLICT (MaBKT, MaCH) DO NOTHING;"""
        )

    lines.append("")
    lines.append("COMMIT;")
    out_path = SEEDS_DIR / "004_seed_part5_bank.sql"
    out_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return out_path


def main():
    SEEDS_DIR.mkdir(parents=True, exist_ok=True)
    grammar_items = [
        json.loads(line)
        for line in (SILVER_DIR / "grammar_lessons_silver.jsonl").read_text(encoding="utf-8").splitlines()
        if line.strip()
    ]
    part5_items = [
        json.loads(line)
        for line in (SILVER_DIR / "part5_questions_silver.jsonl").read_text(encoding="utf-8").splitlines()
        if line.strip()
    ]

    p3 = build_003_grammar_sql(grammar_items)
    p4 = build_004_part5_sql(part5_items)
    print(f"[GOLD] Built {p3.name} ({p3.stat().st_size:,} bytes | {len(grammar_items)} grammar lessons)")
    print(f"[GOLD] Built {p4.name} ({p4.stat().st_size:,} bytes | {len(part5_items)} Part 5 questions)")


if __name__ == "__main__":
    main()
