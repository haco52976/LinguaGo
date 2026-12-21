"""
Unit Test Gate 3B — GOLD Reading SQL Static Validation
"""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "staging" / "silver" / "reading_manifest.json"
SQL_005 = ROOT / "seeds" / "005_seed_reading_bank.sql"


class TestReadingGoldLayer(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
        cls.sql = SQL_005.read_text(encoding="utf-8")

    def test_01_utf8_and_balanced_transaction(self):
        self.assertNotIn("\x00", self.sql)
        self.assertEqual(self.sql.count("BEGIN;"), 1)
        self.assertEqual(self.sql.count("COMMIT;"), 1)

    def test_02_row_count_matches_silver_176(self):
        expected = self.manifest["total_readings"]
        rows = re.findall(r"^\s*\('(A1|A2|B1|B2)',\s*'", self.sql, flags=re.MULTILINE)
        self.assertEqual(len(rows), expected, f"Expected {expected} rows in 005, got {len(rows)}")

    def test_03_idempotent_upsert_present(self):
        self.assertIn("ON CONFLICT (MaKH, ThuTu) DO UPDATE", self.sql)


if __name__ == "__main__":
    unittest.main(verbosity=2)
