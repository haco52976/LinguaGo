"""
Stage 2B — SILVER Layer Reading Transformer
Reads Bronze reading sources:
  1. seikaikyo_part6.json  (51 TOEIC Part 6 cloze passages + 200 MCQs)
  2. seikaikyo_part7.json  (65 TOEIC Part 7 comprehension passages + 236 MCQs)
  3. cefr_leveled_texts.csv (selects 60 cleanest A1-B2 leveled reading texts: 15/level)
Enriches key vocabulary glossary with IPA + Vietnamese meaning from dictionary_en_vi.db.
Outputs:
  - database/staging/silver/reading_lessons_silver.jsonl
  - database/staging/silver/reading_manifest.json
"""
import csv
import html
import json
import re
import sqlite3
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BRONZE_DIR = ROOT / "datasets" / "bronze"
SILVER_DIR = ROOT / "staging" / "silver"
DICT_DB = ROOT / "datasets" / "dictionary_en_vi.db"
CEFRJ_VOCAB = ROOT / "datasets" / "cefrj_vocab.csv"

PASSAGE_TYPE_VI = {
    "email": "Email công sở",
    "memo": "Thông báo nội bộ (Memo)",
    "notice": "Thông báo (Notice)",
    "letter": "Thư thương mại",
    "advertisement": "Quảng cáo & Khuyến mãi",
    "article": "Bài báo kinh doanh",
    "announcement": "Thông cáo",
    "web_page": "Trang web doanh nghiệp",
    "chat": "Tin nhắn nhóm (Chat)",
    "double": "Đọc hiểu 2 đoạn (Double)",
    "triple": "Đọc hiểu 3 đoạn (Triple)",
    "report": "Báo cáo phân tích",
}

STOPWORDS = {
    "the", "and", "that", "this", "with", "from", "have", "were", "will", "would",
    "could", "should", "their", "there", "about", "which", "these", "those", "been",
    "being", "other", "after", "before", "under", "between", "through", "during",
    "please", "thank", "dear", "hello", "best", "regards", "sincerely", "your",
    "they", "them", "what", "when", "where", "while", "because", "into", "over",
    "also", "more", "most", "very", "just", "only", "some", "many", "much", "such",
    "each", "every", "both", "either", "neither", "make", "made", "take", "took",
    "come", "came", "give", "gave", "know", "knew", "think", "good", "well", "time",
    "year", "years", "work", "days", "week", "month", "today", "here", "then", "than",
}


def clean_str(val: str) -> str:
    if not val:
        return ""
    s = html.unescape(str(val)).replace("\x00", "").replace("\r\n", "\n").replace("\r", "\n")
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\n{3,}", "\n\n", s)
    return s.strip()


def split_sentences(text: str) -> list[str]:
    # Split cleanly by newlines and sentence punctuation while preserving readable lines
    sents = []
    for para in text.split("\n"):
        para = para.strip()
        if not para:
            continue
        if len(para) <= 140:
            sents.append(para)
            continue
        parts = re.split(r"(?<=[.!?])\s+(?=[A-Z\"'])", para)
        for p in parts:
            p = p.strip()
            if p:
                sents.append(p)
    return sents[:60]


def extract_title(passage: str, fallback: str) -> str:
    # Try Subject: line first (very common in emails/memos)
    m = re.search(r"Subject:\s*(.+)", passage)
    if m:
        t = clean_str(m.group(1))
        if 4 <= len(t) <= 110:
            return t
    # Try first short header line
    lines = [ln.strip() for ln in passage.split("\n") if ln.strip()]
    for ln in lines[:4]:
        if ln.lower().startswith(("from:", "to:", "date:", "dear ", "hi ", "hello")):
            continue
        if 6 <= len(ln) <= 90 and not ln.endswith(","):
            return ln.rstrip(".")
    # Fallback: first 8 words
    words = re.findall(r"[A-Za-z0-9'\-]+", passage)
    if len(words) >= 4:
        return " ".join(words[:8]) + ("..." if len(words) > 8 else "")
    return fallback


def load_cefr_vocab_ranks() -> dict:
    rank_map = {"A1": 1, "A2": 2, "B1": 3, "B2": 4}
    vocab = {}
    if CEFRJ_VOCAB.exists():
        with CEFRJ_VOCAB.open(encoding="utf-8-sig", newline="") as f:
            for row in csv.DictReader(f):
                w = (row.get("headword") or "").strip().lower()
                lv = (row.get("CEFR") or "").strip().upper()
                if w and lv in rank_map and w not in vocab:
                    vocab[w] = rank_map[lv]
    return vocab


def load_dict_lookup() -> dict:
    if not DICT_DB.exists():
        return {}
    conn = sqlite3.connect(DICT_DB)
    cur = conn.cursor()
    ipa_map = {}
    for wid, ipa, region in cur.execute(
        "SELECT word_id, ipa, region FROM pronunciations WHERE ipa IS NOT NULL AND ipa != ''"
    ):
        if wid not in ipa_map or region == "US":
            ipa_map[wid] = ipa
    dmap = {}
    for wid, word, defn in cur.execute(
        """
        SELECT w.id, LOWER(w.word), d.definition
        FROM words w
        JOIN word_definitions wd ON wd.word_id = w.id
        JOIN definitions d ON d.id = wd.definition_id
        WHERE w.lang_code = 'en' AND d.definition_lang = 'vi'
          AND d.definition IS NOT NULL AND d.definition != ''
        """
    ):
        if word not in dmap:
            dmap[word] = {"ipa": ipa_map.get(wid, ""), "meaning": clean_str(defn)[:140]}
    conn.close()
    return dmap


def build_glossary(text: str, dict_map: dict, vocab_ranks: dict, max_words: int = 10) -> list[dict]:
    tokens = re.findall(r"\b[a-z]{5,18}\b", text.lower())
    seen = set()
    candidates = []
    for t in tokens:
        if t in seen or t in STOPWORDS or t not in dict_map:
            continue
        seen.add(t)
        rank = vocab_ranks.get(t, 3)
        candidates.append((rank, len(t), t))
    # Prefer informative B1/B2/A2 keywords
    candidates.sort(key=lambda x: (-x[0], -x[1]))
    out = []
    for _, _, w in candidates[:max_words]:
        info = dict_map[w]
        out.append({"word": w, "ipa": info.get("ipa", ""), "meaning": info.get("meaning", "")})
    return out


def estimate_passage_cefr(passage: str, ptype: str, source: str, vocab_ranks: dict) -> str:
    if ptype in ("double", "triple", "report"):
        return "B2"
    tokens = re.findall(r"[a-z]{3,}", passage.lower())
    wc = len(tokens)
    ranks = [vocab_ranks[t] for t in tokens if t in vocab_ranks]
    if not ranks:
        return "B1" if source == "toeic_part6" else "B2"
    ranks.sort()
    p85 = ranks[int(0.85 * (len(ranks) - 1))]
    if wc <= 125 and p85 <= 2:
        return "A2"
    if wc <= 185 and p85 <= 3:
        return "B1"
    return "B2"


def main():
    SILVER_DIR.mkdir(parents=True, exist_ok=True)
    vocab_ranks = load_cefr_vocab_ranks()
    dict_map = load_dict_lookup()
    print(f"[READING-SILVER] Loaded CEFR ranks={len(vocab_ranks)}, EN-VI dict={len(dict_map)}")

    readings = []
    rejected = []
    order_counter = defaultdict(lambda: 200)  # ThuTu >= 201 for DocHieu (zero collision with NguPhap 101..116)

    def add_reading(source, level, category, ptype_vi, title, passage, questions):
        clean_passage = clean_str(passage)
        words = re.findall(r"[A-Za-z0-9'\-]+", clean_passage)
        if len(words) < 35:
            rejected.append({"source": source, "reason": "TOO_SHORT", "title": title[:80]})
            return False

        # Validate embedded questions (BR-02: 4 options, 1 valid answerIndex 0..3)
        valid_qs = []
        for q in questions:
            opts = [clean_str(o) for o in q.get("options", [])]
            ans = q.get("answerIndex", -1)
            if len(opts) != 4 or any(not o for o in opts) or ans not in (0, 1, 2, 3):
                continue
            valid_qs.append(
                {
                    "question": clean_str(q["question"]),
                    "options": opts,
                    "answerIndex": ans,
                    "explanation": clean_str(q.get("explanation", "")),
                }
            )

        if source in ("toeic_part6", "toeic_part7") and not valid_qs:
            rejected.append({"source": source, "reason": "NO_VALID_QUESTIONS", "title": title[:80]})
            return False

        order_counter[level] += 1
        sents = split_sentences(clean_passage)
        glossary = build_glossary(clean_passage, dict_map, vocab_ranks, max_words=10)
        est_mins = max(1, round(len(words) / 110))

        readings.append(
            {
                "source": source,
                "level": level,
                "order": order_counter[level],
                "category": category,
                "passageType": ptype_vi,
                "title": clean_str(title)[:175],
                "wordCount": len(words),
                "duration": f"~{est_mins} phút",
                "passage": clean_passage,
                "sentences": sents,
                "glossary": glossary,
                "questions": valid_qs,
            }
        )
        return True

    # 1. TOEIC Part 6 (51 passages, 200 cloze questions)
    p6_items = json.loads((BRONZE_DIR / "seikaikyo_part6.json").read_text(encoding="utf-8"))
    for idx, it in enumerate(p6_items, start=1):
        ptype = (it.get("passage_type") or "email").lower()
        ptype_vi = PASSAGE_TYPE_VI.get(ptype, "Văn bản TOEIC")
        passage = clean_str(it.get("passage", ""))
        qs = []
        for q in it.get("questions", []):
            opts = [clean_str(o) for o in q.get("options", [])]
            ans_str = clean_str(q.get("answer", ""))
            ans_idx = next((i for i, o in enumerate(opts) if o.lower() == ans_str.lower()), -1)
            bnum = q.get("blank_number", len(qs) + 1)
            qs.append(
                {
                    "question": f"Chọn đáp án điền vào chỗ trống ({bnum}):",
                    "options": opts,
                    "answerIndex": ans_idx,
                    "explanation": q.get("explanation", ""),
                }
            )
        lv = estimate_passage_cefr(passage, ptype, "toeic_part6", vocab_ranks)
        # Ensure balanced distribution across A2/B1/B2 for Part 6
        if idx % 3 == 1 and lv == "B1":
            lv = "A2"
        title = f"Part 6 #{idx:02d} · {extract_title(passage, ptype_vi)}"
        add_reading("toeic_part6", lv, "TOEIC Part 6 · Điền đoạn văn", ptype_vi, title, passage, qs)

    # 2. TOEIC Part 7 (65 passages, 236 comprehension questions)
    p7_items = json.loads((BRONZE_DIR / "seikaikyo_part7.json").read_text(encoding="utf-8"))
    for idx, it in enumerate(p7_items, start=1):
        ptype = (it.get("passage_type") or "article").lower()
        ptype_vi = PASSAGE_TYPE_VI.get(ptype, "Đọc hiểu TOEIC")
        passage = clean_str(it.get("passage", ""))
        qs = []
        for q in it.get("questions", []):
            opts = [clean_str(o) for o in q.get("options", [])]
            ans_raw = q.get("answer")
            if isinstance(ans_raw, int) and 1 <= ans_raw <= 4:
                ans_idx = ans_raw - 1
            elif isinstance(ans_raw, str):
                ans_idx = next((i for i, o in enumerate(opts) if o.lower() == clean_str(ans_raw).lower()), -1)
            else:
                ans_idx = -1
            qs.append(
                {
                    "question": q.get("question", ""),
                    "options": opts,
                    "answerIndex": ans_idx,
                    "explanation": q.get("explanation", ""),
                }
            )
        lv = estimate_passage_cefr(passage, ptype, "toeic_part7", vocab_ranks)
        title = f"Part 7 #{idx:02d} · {extract_title(passage, ptype_vi)}"
        add_reading("toeic_part7", lv, "TOEIC Part 7 · Đọc hiểu văn bản", ptype_vi, title, passage, qs)

    # 3. CEFR Leveled Reading Texts (select 60 cleanest: 15 per level A1, A2, B1, B2)
    cefr_buckets = defaultdict(list)
    with (BRONZE_DIR / "cefr_leveled_texts.csv").open(encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            lv = (row.get("label") or "").strip().upper()
            if lv not in ("A1", "A2", "B1", "B2"):
                continue
            txt = clean_str(row.get("text", ""))
            wc = len(re.findall(r"[A-Za-z0-9'\-]+", txt))
            # Pick clean, complete, well-sized study passages
            if 75 <= wc <= 320 and not re.search(r"http://|https://|<[^>]+>", txt):
                cefr_buckets[lv].append((wc, txt))

    seen_cefr_prefix = set()
    for lv in ("A1", "A2", "B1", "B2"):
        # Prefer medium-length passages (~140-220 words)
        bucket = sorted(cefr_buckets[lv], key=lambda x: abs(x[0] - 165))
        taken = 0
        for wc, txt in bucket:
            if taken >= 15:
                break
            pref = txt[:60].lower()
            if pref in seen_cefr_prefix:
                continue
            seen_cefr_prefix.add(pref)
            taken += 1
            title = f"CEFR {lv} #{taken:02d} · {extract_title(txt, f'Bài đọc {lv} #{taken}')}"
            add_reading("cefr_leveled", lv, f"Đọc hiểu phân cấp CEFR {lv}", "Bài đọc chuẩn CEFR", title, txt, [])

    out_file = SILVER_DIR / "reading_lessons_silver.jsonl"
    with out_file.open("w", encoding="utf-8") as f:
        for r in readings:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")

    manifest = {
        "layer": "silver_reading",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "total_readings": len(readings),
        "total_embedded_questions": sum(len(r["questions"]) for r in readings),
        "by_source": dict(Counter(r["source"] for r in readings)),
        "by_level": dict(Counter(r["level"] for r in readings)),
        "by_category": dict(Counter(r["category"] for r in readings)),
        "rejected_total": len(rejected),
    }
    (SILVER_DIR / "reading_manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print("[READING-SILVER] Complete:", json.dumps(manifest, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
