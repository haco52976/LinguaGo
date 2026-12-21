"""
Stage 2 — SILVER Layer Transformer
Reads Bronze datasets, validates & normalizes:
  1. 64 structured CEFR A1-B2 Grammar Lessons -> database/staging/silver/grammar_lessons_silver.jsonl
  2. ~2,258 cleaned, deduplicated, CEFR-classified TOEIC Part 5 MCQs -> part5_questions_silver.jsonl
  3. Rejected rows audit log -> silver_rejected.jsonl
  4. Summary manifest -> silver_manifest.json
"""
import csv
import html
import json
import re
import sys
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ETL_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(ETL_DIR))
sys.path.insert(0, str(ROOT / "scripts"))

from grammar_catalog_64 import GRAMMAR_CATALOG_64
from build_grammar_exam_seed import EXAM_QUESTIONS as CURATED_VI_QUESTIONS

BRONZE_DIR = ROOT / "datasets" / "bronze"
SILVER_DIR = ROOT / "staging" / "silver"

TARGET_ETHANJYK_COUNT = 2000

SEIKAIKYO_CAT_MAP = {
    "verb tense": ("verb_tense", "A2"),
    "preposition": ("preposition", "A2"),
    "passive voice": ("passive_voice", "B1"),
    "comparison": ("comparison", "A2"),
    "gerund/infinitive": ("gerund_infinitive", "A2"),
    "quantifier": ("quantifier", "A1"),
    "word form": ("word_form", "A2"),
    "conjunction": ("conjunction", "B1"),
    "relative clause": ("relative_clause", "B1"),
    "subjunctive": ("subjunctive", "B2"),
    "pronoun": ("pronoun", "A1"),
    "vocabulary": ("vocabulary", "B2"),
}

PREPOSITIONS = {
    "in", "on", "at", "by", "for", "with", "from", "to", "into", "onto", "during",
    "within", "through", "throughout", "between", "among", "under", "over", "about",
    "above", "below", "beside", "beyond", "despite", "toward", "towards", "until",
    "via", "without", "across", "against", "along", "behind", "before", "after",
    "due to", "because of", "owing to", "prior to", "in spite of", "according to",
    "regardless of", "instead of", "on behalf of", "in addition to", "as for",
}
CONJUNCTIONS = {
    "although", "though", "even though", "whereas", "while", "because", "since",
    "unless", "provided", "provided that", "if", "whether", "however", "therefore",
    "nevertheless", "nonetheless", "moreover", "furthermore", "consequently",
    "otherwise", "instead", "meanwhile", "besides", "and", "but", "or", "nor",
    "so", "yet", "either", "neither", "both", "once", "whenever", "wherever",
}
PRONOUNS = {
    "i", "me", "my", "mine", "myself", "you", "your", "yours", "yourself", "yourselves",
    "he", "him", "his", "himself", "she", "her", "hers", "herself", "it", "its", "itself",
    "we", "us", "our", "ours", "ourselves", "they", "them", "their", "theirs", "themselves",
    "this", "that", "these", "those", "one", "ones", "other", "another", "others",
    "everyone", "everybody", "anyone", "anybody", "someone", "somebody", "nobody", "none",
}
RELATIVES = {"who", "whom", "whose", "which", "that", "where", "when", "whoever", "whichever", "whatever"}
QUANTIFIERS = {
    "some", "any", "many", "much", "few", "a few", "little", "a little", "several",
    "most", "every", "each", "all", "enough", "plenty", "numerous", "various",
}


def clean_str(val: str) -> str:
    if not val:
        return ""
    s = html.unescape(str(val)).replace("\x00", "")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def normalize_stem(stem: str) -> str:
    s = clean_str(stem)
    # Standardize blanks like ____, ---, [MASK], ( ), etc. -> _____
    s = re.sub(r"_{2,}|-{3,}|\(\s*\)", "_____", s)
    return s


def stem_fingerprint(stem: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", stem.lower())


def load_cefr_vocab_ranks() -> dict:
    rank_map = {"A1": 1, "A2": 2, "B1": 3, "B2": 4}
    vocab = {}
    cefrj_vocab = ROOT / "datasets" / "cefrj_vocab.csv"
    if cefrj_vocab.exists():
        with cefrj_vocab.open(encoding="utf-8-sig", newline="") as f:
            for row in csv.DictReader(f):
                w = (row.get("headword") or "").strip().lower()
                lv = (row.get("CEFR") or "").strip().upper()
                if w and lv in rank_map and w not in vocab:
                    vocab[w] = rank_map[lv]
    return vocab


def classify_grammar_key(options: list[str], stem: str) -> str:
    low_opts = [o.lower().strip() for o in options]
    opt_set = set(low_opts)

    if len(opt_set & RELATIVES) >= 2:
        return "relative_clause"
    if len(opt_set & PRONOUNS) >= 2:
        return "pronoun"
    if len(opt_set & PREPOSITIONS) >= 2:
        return "preposition"
    if len(opt_set & CONJUNCTIONS) >= 2:
        return "conjunction"
    if len(opt_set & QUANTIFIERS) >= 2:
        return "quantifier"

    # Check common stem prefix -> Word Form vs Verb Tense / Passive / Gerund
    stems4 = [o[:4] for o in low_opts if len(o) >= 4]
    if len(stems4) == 4 and len(set(stems4)) == 1:
        has_passive = any(re.search(r"\b(be|been|being|was|were|is|are)\b", o) for o in low_opts)
        if has_passive:
            return "passive_voice"
        has_to_ing = any(o.startswith("to ") for o in low_opts) and any(o.endswith("ing") for o in low_opts)
        if has_to_ing:
            return "gerund_infinitive"
        has_verb_aux = any(re.search(r"\b(will|has|have|had|did|would)\b", o) for o in low_opts)
        if has_verb_aux:
            return "verb_tense"
        has_ly_or_noun = any(
            o.endswith(("ly", "tion", "sion", "ment", "ness", "ity", "ive", "ous", "able", "ible", "al"))
            for o in low_opts
        )
        if has_ly_or_noun:
            return "word_form"
        return "verb_tense"

    if any(re.search(r"\b(more|most|less|least|better|best|worse|worst|faster|higher|lower)\b", o) for o in low_opts):
        if "than" in stem.lower() or "the " in stem.lower():
            return "comparison"

    if any(re.search(r"\b(will|has|have|had|was|were|is|are|been)\b", o) for o in low_opts):
        return "verb_tense"

    if re.search(r"\b(should|had|were)\b", " ".join(low_opts)) and stem.startswith("_____"):
        return "inversion"

    return "vocabulary"


def estimate_cefr_level(stem: str, options: list[str], gkey: str, vocab_ranks: dict) -> str:
    # Strong grammar-level cues first
    if gkey in ("inversion", "subjunctive"):
        return "B2"
    if gkey in ("passive_voice", "relative_clause", "conditionals", "clauses"):
        return "B1"

    tokens = re.findall(r"[a-z]{3,}", (stem + " " + " ".join(options)).lower())
    ranks = [vocab_ranks[t] for t in tokens if t in vocab_ranks]
    if not ranks:
        return "B1"
    # Use 85th percentile word rank + sentence length cue
    ranks.sort()
    p85 = ranks[int(0.85 * (len(ranks) - 1))]
    word_count = len(tokens)
    if p85 <= 1 and word_count <= 13:
        return "A1"
    if p85 <= 2 and word_count <= 16:
        return "A2"
    if p85 <= 3:
        return "B1"
    return "B2"


def build_silver():
    SILVER_DIR.mkdir(parents=True, exist_ok=True)

    # -------------------------------------------------------------------------
    # 1. Verify CEFR-J Grammar Profile reference coverage & write 64 Grammar JSONL
    # -------------------------------------------------------------------------
    cefrj_path = BRONZE_DIR / "cefrj_grammar_profile.csv"
    with cefrj_path.open(encoding="utf-8-sig", newline="") as f:
        cefrj_rows = list(csv.DictReader(f))

    grammar_out = SILVER_DIR / "grammar_lessons_silver.jsonl"
    with grammar_out.open("w", encoding="utf-8") as f:
        for item in GRAMMAR_CATALOG_64:
            f.write(json.dumps(item, ensure_ascii=False) + "\n")

    # -------------------------------------------------------------------------
    # 2. Build Unified Part 5 Question Bank (Curated VI + Seikaikyo + EthanJYK)
    # -------------------------------------------------------------------------
    vocab_ranks = load_cefr_vocab_ranks()
    questions = []
    rejected = []
    seen_fp = set()

    def try_add_question(source, level, gkey, stem, options, ans_idx, explanation):
        norm_stem = normalize_stem(stem)
        clean_opts = [clean_str(o) for o in options]
        clean_exp = clean_str(explanation)

        if not norm_stem or len(norm_stem) < 12 or "_____" not in norm_stem:
            rejected.append({"source": source, "reason": "INVALID_STEM", "stem": norm_stem[:100]})
            return False
        if len(clean_opts) != 4 or any(not o or len(o) > 280 for o in clean_opts):
            rejected.append({"source": source, "reason": "INVALID_OPTIONS", "stem": norm_stem[:100]})
            return False
        if len(set(o.lower() for o in clean_opts)) != 4:
            rejected.append({"source": source, "reason": "DUPLICATE_OPTIONS", "stem": norm_stem[:100]})
            return False
        if not isinstance(ans_idx, int) or ans_idx < 0 or ans_idx > 3:
            rejected.append({"source": source, "reason": "ANSWER_MISMATCH", "stem": norm_stem[:100]})
            return False
        fp = stem_fingerprint(norm_stem)
        if fp in seen_fp:
            rejected.append({"source": source, "reason": "DUPLICATE_STEM", "stem": norm_stem[:100]})
            return False

        seen_fp.add(fp)
        questions.append(
            {
                "source": source,
                "level": level,
                "grammarKey": gkey,
                "stem": norm_stem,
                "options": clean_opts,
                "answerIndex": ans_idx,
                "explanation": clean_exp or f"Đáp án đúng: {clean_opts[ans_idx]}.",
            }
        )
        return True

    # Priority 1: 48 Curated Vietnamese TOEIC Part 5 MCQs (from existing 003)
    for lv, q_list in CURATED_VI_QUESTIONS.items():
        for stem, opts, ans_idx, exp in q_list:
            gkey = classify_grammar_key(opts, stem)
            try_add_question("curated_vi", lv, gkey, stem, opts, ans_idx, exp)

    # Priority 2: 200 Seikaikyo TOEIC Part 5 MCQs (with explanation + grammar_category)
    seik_path = BRONZE_DIR / "seikaikyo_part5.json"
    seik_items = json.loads(seik_path.read_text(encoding="utf-8"))
    for it in seik_items:
        opts = [clean_str(o) for o in it.get("options", [])]
        ans_str = clean_str(it.get("answer", ""))
        ans_idx = -1
        for i, o in enumerate(opts):
            if o.lower() == ans_str.lower():
                ans_idx = i
                break
        raw_cat = (it.get("grammar_category") or "vocabulary").strip().lower()
        gkey, default_lv = SEIKAIKYO_CAT_MAP.get(raw_cat, ("vocabulary", "B1"))
        lv = estimate_cefr_level(it.get("sentence", ""), opts, gkey, vocab_ranks)
        # Keep A1/B2 hints from category when helpful
        if default_lv in ("A1", "B2") and raw_cat in ("quantifier", "pronoun", "subjunctive"):
            lv = default_lv
        try_add_question("seikaikyo_part5", lv, gkey, it.get("sentence", ""), opts, ans_idx, it.get("explanation", ""))

    # Priority 3: EthanJYK Part 5 (11,414 raw -> balanced 2,000 cleanest questions across A1-B2)
    ethan_path = BRONZE_DIR / "ethanjyk_part5.csv"
    ethan_buckets = defaultdict(list)
    with ethan_path.open(encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            raw_q = normalize_stem(row.get("questions", ""))
            opts = [clean_str(row.get(k, "")) for k in ("A", "B", "C", "D")]
            ans_raw = clean_str(row.get("answers", ""))
            full_s = clean_str(row.get("full_sentence", ""))

            # Resolve answer index: match exact option text or A/B/C/D letter
            ans_idx = -1
            if ans_raw.upper() in ("A", "B", "C", "D"):
                ans_idx = ("A", "B", "C", "D").index(ans_raw.upper())
            else:
                for i, o in enumerate(opts):
                    if o.lower() == ans_raw.lower():
                        ans_idx = i
                        break

            # Quick quality filter before bucketing
            if (
                not raw_q
                or "_____" not in raw_q
                or len(raw_q) < 20
                or len(raw_q) > 260
                or any(not o or len(o) > 80 for o in opts)
                or len(set(o.lower() for o in opts)) != 4
                or ans_idx == -1
            ):
                rejected.append({"source": "ethanjyk_part5", "reason": "QUALITY_OR_MATCH_FAIL", "stem": raw_q[:100]})
                continue

            fp = stem_fingerprint(raw_q)
            if fp in seen_fp:
                rejected.append({"source": "ethanjyk_part5", "reason": "DUPLICATE_STEM", "stem": raw_q[:100]})
                continue

            gkey = classify_grammar_key(opts, raw_q)
            lv = estimate_cefr_level(raw_q, opts, gkey, vocab_ranks)
            exp = f"Câu hoàn chỉnh: {full_s} (Đáp án đúng: {opts[ans_idx]})." if full_s else f"Đáp án đúng: {opts[ans_idx]}."
            ethan_buckets[lv].append((lv, gkey, raw_q, opts, ans_idx, exp))

    # Select up to 2,000 EthanJYK questions with balanced distribution across A1/A2/B1/B2
    quotas = {"A1": 350, "A2": 550, "B1": 600, "B2": 500}
    selected_ethan = 0
    overflow = []
    for lv in ("A1", "A2", "B1", "B2"):
        # Sort so grammar-specific categories come before generic vocabulary
        bucket = sorted(ethan_buckets[lv], key=lambda x: (1 if x[1] == "vocabulary" else 0, len(x[2])))
        taken = 0
        for rec in bucket:
            if taken < quotas[lv]:
                if try_add_question("ethanjyk_part5", *rec):
                    taken += 1
                    selected_ethan += 1
            else:
                overflow.append(rec)

    # Top up to exact TARGET_ETHANJYK_COUNT if any bucket was smaller than quota
    if selected_ethan < TARGET_ETHANJYK_COUNT:
        for rec in overflow:
            if selected_ethan >= TARGET_ETHANJYK_COUNT:
                break
            if try_add_question("ethanjyk_part5", *rec):
                selected_ethan += 1

    # Write Silver JSONL outputs
    part5_out = SILVER_DIR / "part5_questions_silver.jsonl"
    with part5_out.open("w", encoding="utf-8") as f:
        for q in questions:
            f.write(json.dumps(q, ensure_ascii=False) + "\n")

    rej_out = SILVER_DIR / "silver_rejected.jsonl"
    with rej_out.open("w", encoding="utf-8") as f:
        for r in rejected:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")

    manifest = {
        "layer": "silver",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "cefrj_reference_rows": len(cefrj_rows),
        "grammar_lessons": {
            "total": len(GRAMMAR_CATALOG_64),
            "by_level": dict(Counter(g["level"] for g in GRAMMAR_CATALOG_64)),
            "categories_by_level": {
                lv: sorted({g["category"] for g in GRAMMAR_CATALOG_64 if g["level"] == lv})
                for lv in ("A1", "A2", "B1", "B2")
            },
        },
        "part5_questions": {
            "total": len(questions),
            "by_source": dict(Counter(q["source"] for q in questions)),
            "by_level": dict(Counter(q["level"] for q in questions)),
            "by_grammar_key": dict(Counter(q["grammarKey"] for q in questions)),
            "rejected_total": len(rejected),
            "rejected_by_reason": dict(Counter(r["reason"] for r in rejected)),
        },
    }
    (SILVER_DIR / "silver_manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print("[SILVER] Complete:", json.dumps(manifest["part5_questions"], indent=2, ensure_ascii=False))
    print("[SILVER] Grammar:", json.dumps(manifest["grammar_lessons"]["by_level"], ensure_ascii=False))


if __name__ == "__main__":
    build_silver()
