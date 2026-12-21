"""
Stage 1 — BRONZE Layer Fetcher
Downloads unmodified raw datasets from GitHub into database/datasets/bronze/
and records checksums & metadata in bronze_manifest.json.
"""
import hashlib
import json
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BRONZE_DIR = ROOT / "datasets" / "bronze"
MANIFEST_PATH = BRONZE_DIR / "bronze_manifest.json"

SOURCES = [
    {
        "key": "cefrj_grammar_profile",
        "filename": "cefrj_grammar_profile.csv",
        "url": "https://raw.githubusercontent.com/openlanguageprofiles/olp-en-cefrj/master/cefrj-grammar-profile-20180315.csv",
        "repo": "openlanguageprofiles/olp-en-cefrj",
        "min_bytes": 50_000,
    },
    {
        "key": "seikaikyo_part5",
        "filename": "seikaikyo_part5.json",
        "url": "https://raw.githubusercontent.com/seikaikyo/toeic-practice/main/backend/data/question_bank/part5.json",
        "repo": "seikaikyo/toeic-practice",
        "min_bytes": 80_000,
    },
    {
        "key": "seikaikyo_part6",
        "filename": "seikaikyo_part6.json",
        "url": "https://raw.githubusercontent.com/seikaikyo/toeic-practice/main/backend/data/question_bank/part6.json",
        "repo": "seikaikyo/toeic-practice",
        "min_bytes": 80_000,
    },
    {
        "key": "seikaikyo_part7",
        "filename": "seikaikyo_part7.json",
        "url": "https://raw.githubusercontent.com/seikaikyo/toeic-practice/main/backend/data/question_bank/part7.json",
        "repo": "seikaikyo/toeic-practice",
        "min_bytes": 150_000,
    },
    {
        "key": "ethanjyk_part5",
        "filename": "ethanjyk_part5.csv",
        "url": "https://raw.githubusercontent.com/EthanJYK/Q-project/master/"
        + urllib.parse.quote("(v2)toeic_part5_question_data.csv"),
        "repo": "EthanJYK/Q-project",
        "min_bytes": 2_000_000,
    },
    {
        "key": "cefr_leveled_texts",
        "filename": "cefr_leveled_texts.csv",
        "url": "https://raw.githubusercontent.com/dominikglandorf/LLM-grammar/main/dat/cefr_leveled_texts.csv",
        "repo": "dominikglandorf/LLM-grammar",
        "min_bytes": 1_000_000,
    },
]


def download_file(url: str, dest: Path) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "LinguaGo-ETL/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
    dest.write_bytes(data)
    return data


def main():
    BRONZE_DIR.mkdir(parents=True, exist_ok=True)
    manifest = {
        "layer": "bronze",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "files": {},
    }

    for src in SOURCES:
        dest = BRONZE_DIR / src["filename"]
        if dest.exists() and dest.stat().st_size >= src["min_bytes"]:
            raw = dest.read_bytes()
            status = "cached"
        else:
            raw = download_file(src["url"], dest)
            status = "downloaded"

        sha256 = hashlib.sha256(raw).hexdigest()
        manifest["files"][src["key"]] = {
            "filename": src["filename"],
            "repo": src["repo"],
            "url": src["url"],
            "bytes": len(raw),
            "sha256": sha256,
            "status": status,
        }
        print(f"[BRONZE:{status}] {src['filename']} ({len(raw):,} bytes | sha256={sha256[:12]}...)")

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[BRONZE] Manifest saved -> {MANIFEST_PATH}")


if __name__ == "__main__":
    main()
