"""
Unit Test Gate 1 — BRONZE Layer Validation
Verifies raw files exist, decode cleanly as UTF-8, match expected schemas, and meet minimum row counts.
"""
import csv
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BRONZE_DIR = ROOT / "datasets" / "bronze"
MANIFEST_PATH = BRONZE_DIR / "bronze_manifest.json"


class TestBronzeLayer(unittest.TestCase):
    def test_01_manifest_and_all_files_exist(self):
        self.assertTrue(MANIFEST_PATH.exists(), "bronze_manifest.json missing")
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        expected = [
            "cefrj_grammar_profile.csv",
            "seikaikyo_part5.json",
            "seikaikyo_part6.json",
            "seikaikyo_part7.json",
            "ethanjyk_part5.csv",
            "cefr_leveled_texts.csv",
        ]
        for fname in expected:
            fpath = BRONZE_DIR / fname
            self.assertTrue(fpath.exists(), f"Missing Bronze file: {fname}")
            self.assertGreater(fpath.stat().st_size, 10_000, f"Bronze file too small: {fname}")
        self.assertEqual(len(manifest.get("files", {})), len(expected))

    def test_02_cefrj_grammar_profile_schema_and_count(self):
        fpath = BRONZE_DIR / "cefrj_grammar_profile.csv"
        with fpath.open(encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            cols = set(reader.fieldnames or [])
            for req_col in ("ID", "Shorthand Code", "Grammatical Item", "CEFR-J Level", "Core Inventory", "EGP"):
                self.assertIn(req_col, cols, f"Missing column {req_col} in cefrj_grammar_profile.csv")
            rows = list(reader)
        self.assertGreaterEqual(len(rows), 500, f"Expected >=500 CEFR-J grammar rows, got {len(rows)}")

    def test_03_seikaikyo_part5_schema_and_count(self):
        fpath = BRONZE_DIR / "seikaikyo_part5.json"
        items = json.loads(fpath.read_text(encoding="utf-8"))
        self.assertIsInstance(items, list)
        self.assertEqual(len(items), 200, f"Expected 200 seikaikyo Part 5 items, got {len(items)}")
        for idx, item in enumerate(items):
            for key in ("sentence", "options", "answer", "explanation", "grammar_category"):
                self.assertIn(key, item, f"Row {idx} missing key {key}")
            self.assertEqual(len(item["options"]), 4, f"Row {idx} must have 4 options")

    def test_04_seikaikyo_part6_and_part7_reserved_for_stage2(self):
        p6 = json.loads((BRONZE_DIR / "seikaikyo_part6.json").read_text(encoding="utf-8"))
        p7 = json.loads((BRONZE_DIR / "seikaikyo_part7.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(p6), 40)
        self.assertGreaterEqual(len(p7), 50)

    def test_05_ethanjyk_part5_schema_and_count(self):
        fpath = BRONZE_DIR / "ethanjyk_part5.csv"
        with fpath.open(encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            cols = set(reader.fieldnames or [])
            for req_col in ("questions", "answers", "A", "B", "C", "D", "full_sentence"):
                self.assertIn(req_col, cols, f"Missing column {req_col} in ethanjyk_part5.csv")
            count = sum(1 for _ in reader)
        self.assertGreaterEqual(count, 10_000, f"Expected >=10,000 EthanJYK rows, got {count}")

    def test_06_cefr_leveled_texts_utf8_clean(self):
        fpath = BRONZE_DIR / "cefr_leveled_texts.csv"
        with fpath.open(encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            count = sum(1 for _ in reader)
        self.assertGreaterEqual(count, 100, f"Expected >=100 leveled texts, got {count}")


if __name__ == "__main__":
    unittest.main(verbosity=2)
