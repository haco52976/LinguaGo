"""
Unit Test Gate 2B — SILVER Reading Layer Validation
Validates 176 normalized reading passages (51 Part 6 + 65 Part 7 + 60 CEFR A1-B2)
and 436 embedded comprehension questions obeying BR-02.
"""
import json
import re
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SILVER_DIR = ROOT / "staging" / "silver"
READING_FILE = SILVER_DIR / "reading_lessons_silver.jsonl"
MANIFEST_FILE = SILVER_DIR / "reading_manifest.json"

MOJIBAKE_RE = re.compile(r"Ã|á»|Ä‘|â€")


class TestReadingSilverLayer(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.readings = [
            json.loads(line)
            for line in READING_FILE.read_text(encoding="utf-8").splitlines()
            if line.strip()
        ]
        cls.manifest = json.loads(MANIFEST_FILE.read_text(encoding="utf-8"))

    def test_01_total_counts_and_sources(self):
        self.assertEqual(len(self.readings), 176, f"Expected 176 readings (51+65+60), got {len(self.readings)}")
        by_src = Counter(r["source"] for r in self.readings)
        self.assertEqual(by_src["toeic_part6"], 51)
        self.assertEqual(by_src["toeic_part7"], 65)
        self.assertEqual(by_src["cefr_leveled"], 60)

    def test_02_all_4_cefr_levels_covered_and_unique_orders(self):
        by_lv = Counter(r["level"] for r in self.readings)
        for lv in ("A1", "A2", "B1", "B2"):
            self.assertGreaterEqual(by_lv[lv], 15, f"Level {lv} under-represented: {by_lv[lv]}")

        seen_orders = set()
        for r in self.readings:
            self.assertGreaterEqual(r["order"], 201, "Reading ThuTu must be >=201 to avoid colliding with Grammar")
            key = (r["level"], r["order"])
            self.assertNotIn(key, seen_orders, f"Duplicate (level, order): {key}")
            seen_orders.add(key)

    def test_03_passage_quality_sentences_and_glossary(self):
        for r in self.readings:
            self.assertTrue(r["title"] and len(r["title"]) <= 180)
            self.assertIsNone(MOJIBAKE_RE.search(r["title"]), f"Mojibake in title: {r['title']}")
            self.assertGreaterEqual(r["wordCount"], 35)
            self.assertGreaterEqual(len(r["sentences"]), 2)
            self.assertGreaterEqual(len(r["glossary"]), 1, f"Missing glossary for {r['title']}")

    def test_04_embedded_part6_part7_questions_obey_br02(self):
        total_q = 0
        for r in self.readings:
            if r["source"] in ("toeic_part6", "toeic_part7"):
                self.assertGreaterEqual(len(r["questions"]), 2, f"Too few questions in {r['title']}")
            for q in r["questions"]:
                total_q += 1
                self.assertTrue(q["question"])
                self.assertEqual(len(q["options"]), 4)
                self.assertIn(q["answerIndex"], (0, 1, 2, 3))
                self.assertTrue(q["explanation"])
        self.assertGreaterEqual(total_q, 430, f"Expected >=430 Part 6-7 questions, got {total_q}")


if __name__ == "__main__":
    unittest.main(verbosity=2)
