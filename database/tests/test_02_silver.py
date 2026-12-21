"""
Unit Test Gate 2 — SILVER Layer Validation
Strictly validates 64 balanced Grammar topics + >=2,200 deduplicated Part 5 MCQs
obeying BR-02, UTF-8 cleanliness, level & grammarKey coverage before Gold SQL generation.
"""
import json
import re
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SILVER_DIR = ROOT / "staging" / "silver"
GRAMMAR_FILE = SILVER_DIR / "grammar_lessons_silver.jsonl"
PART5_FILE = SILVER_DIR / "part5_questions_silver.jsonl"
MANIFEST_FILE = SILVER_DIR / "silver_manifest.json"

MOJIBAKE_RE = re.compile(r"Ã|á»|Ä‘|â€")


class TestSilverLayer(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.grammar = [json.loads(line) for line in GRAMMAR_FILE.read_text(encoding="utf-8").splitlines() if line.strip()]
        cls.questions = [json.loads(line) for line in PART5_FILE.read_text(encoding="utf-8").splitlines() if line.strip()]
        cls.manifest = json.loads(MANIFEST_FILE.read_text(encoding="utf-8"))

    def test_01_grammar_64_balanced_across_a1_b2(self):
        self.assertEqual(len(self.grammar), 64, f"Expected 64 grammar lessons, got {len(self.grammar)}")
        by_lv = Counter(g["level"] for g in self.grammar)
        for lv in ("A1", "A2", "B1", "B2"):
            self.assertEqual(by_lv[lv], 16, f"Level {lv} must have exactly 16 grammar lessons, got {by_lv[lv]}")
            cats = {g["category"] for g in self.grammar if g["level"] == lv}
            self.assertGreaterEqual(len(cats), 4, f"Level {lv} must have >=4 topic categories")

    def test_02_grammar_schema_and_vietnamese_clean(self):
        seen_keys = set()
        for g in self.grammar:
            key = (g["level"], g["order"])
            self.assertNotIn(key, seen_keys, f"Duplicate (level, order): {key}")
            seen_keys.add(key)

            for field in ("title", "category", "grammarKey", "cefrjRef", "formula", "summary", "commonMistake"):
                self.assertTrue(g.get(field), f"Missing {field} in {g.get('title')}")
                self.assertIsNone(MOJIBAKE_RE.search(str(g[field])), f"Mojibake detected in {field}: {g[field]}")

            self.assertGreaterEqual(len(g.get("usage", [])), 2)
            self.assertGreaterEqual(len(g.get("signalWords", [])), 3)
            self.assertGreaterEqual(len(g.get("examples", [])), 2)

            mq = g.get("miniQuiz", {})
            self.assertEqual(len(mq.get("opts", [])), 4)
            self.assertIn(mq.get("ans"), (0, 1, 2, 3))
            self.assertTrue(mq.get("exp"))

    def test_03_part5_count_and_zero_duplicates(self):
        self.assertGreaterEqual(len(self.questions), 2200, f"Expected >=2200 Part 5 MCQs, got {len(self.questions)}")
        fps = set()
        for q in self.questions:
            fp = re.sub(r"[^a-z0-9]+", "", q["stem"].lower())
            self.assertNotIn(fp, fps, f"Duplicate stem found in Silver: {q['stem'][:80]}")
            fps.add(fp)

    def test_04_part5_strict_br02_and_varchar_limits(self):
        for idx, q in enumerate(self.questions):
            self.assertIn("_____", q["stem"], f"Row {idx} missing blank marker _____")
            opts = q["options"]
            self.assertEqual(len(opts), 4, f"Row {idx} must have exactly 4 options")
            self.assertEqual(len(set(o.lower() for o in opts)), 4, f"Row {idx} has duplicate options: {opts}")
            for o in opts:
                self.assertTrue(1 <= len(o) <= 280, f"Row {idx} option out of VARCHAR(300) safe bounds: {o}")
            self.assertIn(q["answerIndex"], (0, 1, 2, 3), f"Row {idx} invalid answerIndex")
            self.assertTrue(q.get("explanation"), f"Row {idx} missing explanation")
            self.assertNotIn("\x00", q["stem"])

    def test_05_part5_level_and_category_coverage(self):
        by_lv = Counter(q["level"] for q in self.questions)
        for lv in ("A1", "A2", "B1", "B2"):
            self.assertGreaterEqual(by_lv[lv], 150, f"Level {lv} has too few Part 5 questions: {by_lv[lv]}")

        by_key = Counter(q["grammarKey"] for q in self.questions)
        for req_key in ("word_form", "verb_tense", "preposition", "conjunction", "pronoun", "passive_voice", "relative_clause", "comparison"):
            self.assertGreaterEqual(by_key[req_key], 10, f"Grammar key {req_key} under-represented: {by_key[req_key]}")


if __name__ == "__main__":
    unittest.main(verbosity=2)
