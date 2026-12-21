"""
Unit Test Gate 3 — GOLD SQL Static Validation
Validates generated SQL seed files before touching PostgreSQL:
  - Clean UTF-8, zero NUL bytes, balanced BEGIN/COMMIT
  - Exact grammar & Part 5 counts matching Silver manifest
  - Static BR-02 check on ans_order in (1, 2, 3, 4)
"""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SILVER_MANIFEST = ROOT / "staging" / "silver" / "silver_manifest.json"
SQL_003 = ROOT / "seeds" / "003_seed_grammar_toeic.sql"
SQL_004 = ROOT / "seeds" / "004_seed_part5_bank.sql"


class TestGoldLayer(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.manifest = json.loads(SILVER_MANIFEST.read_text(encoding="utf-8"))
        cls.sql003 = SQL_003.read_text(encoding="utf-8")
        cls.sql004 = SQL_004.read_text(encoding="utf-8")

    def test_01_sql_files_utf8_clean_and_transactions_balanced(self):
        for name, txt in (("003", self.sql003), ("004", self.sql004)):
            self.assertNotIn("\x00", txt, f"{name} contains NUL byte")
            self.assertIn("BEGIN;", txt, f"{name} missing BEGIN;")
            self.assertIn("COMMIT;", txt, f"{name} missing COMMIT;")
            self.assertEqual(txt.count("BEGIN;"), txt.count("COMMIT;"), f"{name} unbalanced transaction")

    def test_02_grammar_insert_count_matches_silver_64(self):
        expected = self.manifest["grammar_lessons"]["total"]
        actual = self.sql003.count("INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)")
        self.assertEqual(actual, expected, f"Expected {expected} BAI_HOC inserts in 003, found {actual}")
        exam_inserts = self.sql003.count("INSERT INTO BAI_KIEM_TRA (")
        self.assertEqual(exam_inserts, 10, f"Expected 10 BAI_KIEM_TRA exams in 003, found {exam_inserts}")

    def test_03_part5_row_count_and_static_br02_in_004(self):
        expected = self.manifest["part5_questions"]["total"]
        # Count tuple rows beginning with (1, ... through (N, ...
        row_matches = re.findall(r"^\s*\((\d+),\s*'(A1|A2|B1|B2)',", self.sql004, flags=re.MULTILINE)
        self.assertEqual(len(row_matches), expected, f"Expected {expected} Part 5 rows in 004, found {len(row_matches)}")

        # Verify every row ends with valid ans_order in (1, 2, 3, 4) -> guarantees BR-02 single TRUE
        ans_matches = re.findall(r",\s*([1-4])\)[,;]\s*$", self.sql004, flags=re.MULTILINE)
        self.assertEqual(len(ans_matches), expected, f"Expected {expected} valid BR-02 ans_order values, found {len(ans_matches)}")

    def test_04_idempotent_clauses_present(self):
        self.assertIn("ON CONFLICT (MaKH, ThuTu) DO UPDATE", self.sql003)
        self.assertIn("WHERE NOT EXISTS (SELECT 1 FROM CAU_HOI c WHERE c.NoiDungCH = t.stem)", self.sql004)
        self.assertIn("ON CONFLICT (MaCH, ThuTu) DO NOTHING", self.sql004)


if __name__ == "__main__":
    unittest.main(verbosity=2)
