"""
Stage 3B — GOLD Layer Reading SQL Builder
Generates idempotent PostgreSQL seed:
  - database/seeds/005_seed_reading_bank.sql (176 Reading passages in BAI_HOC LoaiKyNang='DocHieu')
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SILVER_FILE = ROOT / "staging" / "silver" / "reading_lessons_silver.jsonl"
OUT_SQL = ROOT / "seeds" / "005_seed_reading_bank.sql"


def esc(val: str) -> str:
    return "'" + str(val).replace("'", "''").replace("\x00", "") + "'"


def main():
    readings = [
        json.loads(line)
        for line in SILVER_FILE.read_text(encoding="utf-8").splitlines()
        if line.strip()
    ]

    lines = [
        "-- ============================================================================",
        "-- GOLD Seed 005: 176 Reading Passages (51 Part 6 + 65 Part 7 + 60 CEFR A1-B2)",
        "-- Generated from database/staging/silver/reading_lessons_silver.jsonl",
        "-- ============================================================================",
        "BEGIN;",
        "",
        "-- Clean legacy plain-text DocHieu stub so all Reading rows use structured JSON",
        "DELETE FROM BAI_HOC WHERE LoaiKyNang = 'DocHieu' AND NoiDung NOT LIKE '{%';",
        "",
        "CREATE TEMP TABLE tmp_reading_import (",
        "    cap_do   VARCHAR(5) NOT NULL,",
        "    tieu_de  VARCHAR(180) NOT NULL,",
        "    noi_dung TEXT NOT NULL,",
        "    thu_tu   INT NOT NULL",
        ") ON COMMIT DROP;",
        "",
    ]

    BATCH = 40
    for start in range(0, len(readings), BATCH):
        chunk = readings[start : start + BATCH]
        vals = []
        for r in chunk:
            payload = json.dumps(
                {
                    "source": r["source"],
                    "category": r["category"],
                    "passageType": r["passageType"],
                    "wordCount": r["wordCount"],
                    "duration": r["duration"],
                    "passage": r["passage"],
                    "sentences": r["sentences"],
                    "glossary": r["glossary"],
                    "questions": r["questions"],
                },
                ensure_ascii=False,
            )
            vals.append(f"({esc(r['level'])}, {esc(r['title'])}, {esc(payload)}, {r['order']})")
        lines.append(
            "INSERT INTO tmp_reading_import (cap_do, tieu_de, noi_dung, thu_tu) VALUES\n  "
            + ",\n  ".join(vals)
            + ";"
        )

    lines.append("")
    lines.append(
        """INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT k.MaKH, t.tieu_de, 'DocHieu', t.noi_dung, t.thu_tu, 'DaXuatBan'
FROM tmp_reading_import t
JOIN LATERAL (
    SELECT MaKH FROM KHOA_HOC WHERE CapDo = t.cap_do ORDER BY MaKH LIMIT 1
) k ON TRUE
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';"""
    )

    lines.append("")
    lines.append("COMMIT;")
    OUT_SQL.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"[READING-GOLD] Built {OUT_SQL.name} ({OUT_SQL.stat().st_size:,} bytes | {len(readings)} readings)")


if __name__ == "__main__":
    main()
