"""
LinguaGo Data Pipeline — Step 1: Fetch verified open datasets into database/datasets/
(datasets/ is gitignored to keep the GitHub repository lightweight).
"""
import urllib.request
from pathlib import Path

DATASETS_DIR = Path(__file__).resolve().parent.parent / "datasets"

SOURCES = [
    (
        "dictionary_en_vi.db",
        "https://raw.githubusercontent.com/skypediacode/english-vietnamese-dictionary/main/dictionary_en_vi.db",
        "EN-VI SQLite Dictionary (106k entries, 100% IPA + VI + examples, CC BY-SA 4.0)",
    ),
    (
        "cefrj_vocab.csv",
        "https://raw.githubusercontent.com/openlanguageprofiles/olp-en-cefrj/master/cefrj-vocabulary-profile-1.5.csv",
        "CEFR-J Vocabulary Profile A1-B2 (Open academic license)",
    ),
    (
        "toeic_600_words.csv",
        "https://raw.githubusercontent.com/tranngocminhhieu/toeic-600-words-dataset/main/data/toeic_600_words.csv",
        "600 Essential TOEIC Words across 50 topics (EN + VI + IPA + Examples)",
    ),
    (
        "oxford_cefr_vi.json",
        "https://raw.githubusercontent.com/dnizfor/vocabulary-flashcard-dataset/main/data/data.json",
        "3,357 CEFR A1-C1 Vocabulary Flashcards with Vietnamese (MIT License)",
    ),
    (
        "toeic_1500_raw.json",
        "https://raw.githubusercontent.com/zawy2004/lexi990/main/tools/src/1500_raw.json",
        "1,500 TOEIC Words grouped by Part 1-7 (EN + VI + IPA + Examples)",
    ),
    (
        "toeic_score_table.json",
        "https://raw.githubusercontent.com/alice51849/lumi-open-data/main/toeic-raw-to-scaled.json",
        "TOEIC Raw-to-Scaled Score Conversion Table",
    ),
]


def download(filename: str, url: str, desc: str):
    dest = DATASETS_DIR / filename
    if dest.exists() and dest.stat().st_size > 1000:
        print(f"[SKIP] {filename} already exists ({dest.stat().st_size / 1024:.1f} KB)")
        return True
    print(f"[GET ] {filename} — {desc}")
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "LinguaGo-ETL/1.0"})
        with urllib.request.urlopen(req, timeout=60) as resp, open(dest, "wb") as out:
            while True:
                chunk = resp.read(65536)
                if not chunk:
                    break
                out.write(chunk)
        print(f"[OK  ] {filename} ({dest.stat().st_size / 1024:.1f} KB)")
        return True
    except Exception as e:
        print(f"[WARN] Failed {filename}: {e}")
        if dest.exists():
            dest.unlink(missing_ok=True)
        return False


def main():
    DATASETS_DIR.mkdir(parents=True, exist_ok=True)
    ok_count = 0
    for fname, url, desc in SOURCES:
        if download(fname, url, desc):
            ok_count += 1
    print(f"\nFetched {ok_count}/{len(SOURCES)} dataset files into {DATASETS_DIR}")


if __name__ == "__main__":
    main()
