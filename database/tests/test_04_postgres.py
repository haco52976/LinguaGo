"""
Unit Test Gate 4 — PostgreSQL Database & Idempotency Verification
Verifies live PostgreSQL 22 tables after loading Gold 003 & 004:
  - Exactly 22 tables intact
  - Exactly 64 Grammar lessons (16 per A1-B2), valid JSON, clean Vietnamese UTF-8
  - >= 2,200 Part 5 questions, PHUONG_AN == CAU_HOI * 4, strict BR-02 (1 TRUE per question)
  - Idempotency: re-running loader produces identical row counts
"""
import json
import re
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTAINER = "linguago-postgres"
MOJIBAKE_RE = re.compile(r"Ã|á»|Ä‘|â€")


def psql_scalar(sql: str) -> str:
    res = subprocess.run(
        ["docker", "exec", CONTAINER, "psql", "-U", "linguago", "-d", "linguago", "-t", "-A", "-c", sql],
        capture_output=True, text=True, encoding="utf-8", check=True,
    )
    return res.stdout.strip()


def psql_json(sql: str):
    raw = psql_scalar(f"SELECT COALESCE(json_agg(t), '[]'::json) FROM ({sql}) t;")
    return json.loads(raw)


class TestPostgresGate4(unittest.TestCase):
    def test_01_22_tables_intact(self):
        cnt = int(
            psql_scalar(
                "SELECT COUNT(*) FROM information_schema.tables "
                "WHERE table_schema='public' AND table_type='BASE TABLE';"
            )
        )
        self.assertEqual(cnt, 22, f"Expected 22 tables, got {cnt}")

    def test_02_64_grammar_lessons_json_and_utf8_clean(self):
        rows = psql_json(
            "SELECT b.MaBH, k.CapDo, b.TieuDe, b.NoiDung "
            "FROM BAI_HOC b JOIN KHOA_HOC k ON k.MaKH = b.MaKH "
            "WHERE b.LoaiKyNang = 'NguPhap' AND b.TrangThai = 'DaXuatBan'"
        )
        self.assertEqual(len(rows), 64, f"Expected 64 grammar lessons in PG, got {len(rows)}")
        by_lv = {}
        for r in rows:
            lv = r["capdo"]
            by_lv[lv] = by_lv.get(lv, 0) + 1
            self.assertIsNone(MOJIBAKE_RE.search(r["tieude"]), f"Mojibake in title: {r['tieude']}")
            parsed = json.loads(r["noidung"])
            for field in ("category", "grammarKey", "formula", "summary", "examples", "miniQuiz"):
                self.assertIn(field, parsed, f"Missing {field} in MaBH={r['mabh']}")
        self.assertEqual(by_lv, {"A1": 16, "A2": 16, "B1": 16, "B2": 16})

    def test_03_part5_bank_and_br02_strict_integrity(self):
        q_cnt = int(psql_scalar("SELECT COUNT(*) FROM CAU_HOI;"))
        pa_cnt = int(psql_scalar("SELECT COUNT(*) FROM PHUONG_AN;"))
        self.assertGreaterEqual(q_cnt, 2200, f"Expected >=2200 CAU_HOI, got {q_cnt}")
        self.assertEqual(pa_cnt, q_cnt * 4, f"Every question must have 4 options: {pa_cnt} != {q_cnt*4}")

        # Verify BR-02: 0 questions have != 1 correct option
        bad_br02 = int(
            psql_scalar(
                "SELECT COUNT(*) FROM ("
                "  SELECT MaCH, COUNT(*) FILTER (WHERE LaDapAnDung) AS c "
                "  FROM PHUONG_AN GROUP BY MaCH HAVING COUNT(*) FILTER (WHERE LaDapAnDung) <> 1"
                ") x;"
            )
        )
        self.assertEqual(bad_br02, 0, f"BR-02 violation on {bad_br02} questions!")

    def test_04_assessments_populated(self):
        rows = psql_json(
            "SELECT b.MaBKT, b.TieuDe, COUNT(bc.MaCH)::int AS qcnt "
            "FROM BAI_KIEM_TRA b LEFT JOIN BAI_KIEM_TRA_CAU_HOI bc ON bc.MaBKT = b.MaBKT "
            "WHERE b.TrangThai = 'DaXuatBan' GROUP BY b.MaBKT, b.TieuDe"
        )
        self.assertGreaterEqual(len(rows), 10, f"Expected >=10 published assessments, got {len(rows)}")
        populated = [r for r in rows if r["qcnt"] >= 10]
        self.assertGreaterEqual(len(populated), 10, f"Expected >=10 exams with >=10 questions, got {len(populated)}")

    def test_05_idempotency_rerun_preserves_exact_counts(self):
        before_bh = int(psql_scalar("SELECT COUNT(*) FROM BAI_HOC WHERE LoaiKyNang='NguPhap';"))
        before_ch = int(psql_scalar("SELECT COUNT(*) FROM CAU_HOI;"))
        before_pa = int(psql_scalar("SELECT COUNT(*) FROM PHUONG_AN;"))

        res = subprocess.run(
            [sys.executable, str(ROOT / "etl" / "etl_04_load_pg.py")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(res.returncode, 0, f"Idempotent re-run failed: {res.stdout}\n{res.stderr}")

        after_bh = int(psql_scalar("SELECT COUNT(*) FROM BAI_HOC WHERE LoaiKyNang='NguPhap';"))
        after_ch = int(psql_scalar("SELECT COUNT(*) FROM CAU_HOI;"))
        after_pa = int(psql_scalar("SELECT COUNT(*) FROM PHUONG_AN;"))

        self.assertEqual((before_bh, before_ch, before_pa), (after_bh, after_ch, after_pa))


if __name__ == "__main__":
    unittest.main(verbosity=2)
