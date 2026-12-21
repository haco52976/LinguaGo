"""
Unit Test Gate 4B — PostgreSQL Reading Bank & Idempotency Verification
"""
import json
import re
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTAINER = "linguago-postgres"
MOJIBAKE_RE = re.compile(r"Ã|á»|Ä‘|â€")


def psql_scalar(sql: str) -> str:
    res = subprocess.run(
        ["docker", "exec", CONTAINER, "psql", "-U", "linguago", "-d", "linguago", "-t", "-A", "-c", sql],
        capture_output=True, text=True, encoding="utf-8", check=True,
    )
    return res.stdout.strip()


def psql_json(sql: str):
    raw = psql_scalar(f"SELECT COALESCE(json_agg(t), '[]'::json) FROM ({sql}) t;")
    return json.loads(raw)


class TestReadingPostgresGate4B(unittest.TestCase):
    def test_01_176_readings_in_pg_valid_json(self):
        rows = psql_json(
            "SELECT b.MaBH, k.CapDo, b.TieuDe, b.NoiDung "
            "FROM BAI_HOC b JOIN KHOA_HOC k ON k.MaKH = b.MaKH "
            "WHERE b.LoaiKyNang = 'DocHieu' AND b.TrangThai = 'DaXuatBan'"
        )
        self.assertEqual(len(rows), 176, f"Expected 176 DocHieu rows in PG, got {len(rows)}")
        total_q = 0
        sources = {}
        for r in rows:
            self.assertIsNone(MOJIBAKE_RE.search(r["tieude"]), f"Mojibake in title: {r['tieude']}")
            parsed = json.loads(r["noidung"])
            src = parsed.get("source")
            sources[src] = sources.get(src, 0) + 1
            self.assertGreaterEqual(len(parsed.get("sentences", [])), 2)
            total_q += len(parsed.get("questions", []))
        self.assertEqual(sources, {"toeic_part6": 51, "toeic_part7": 65, "cefr_leveled": 60})
        self.assertGreaterEqual(total_q, 430)

    def test_02_grammar_64_untouched(self):
        g_cnt = int(psql_scalar("SELECT COUNT(*) FROM BAI_HOC WHERE LoaiKyNang = 'NguPhap';"))
        self.assertEqual(g_cnt, 64, f"Grammar count altered! Expected 64, got {g_cnt}")

    def test_03_idempotent_rerun(self):
        before = int(psql_scalar("SELECT COUNT(*) FROM BAI_HOC WHERE LoaiKyNang = 'DocHieu';"))
        res = subprocess.run(
            [sys.executable, str(ROOT / "etl" / "etl_04_load_pg.py")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(res.returncode, 0, res.stdout + res.stderr)
        after = int(psql_scalar("SELECT COUNT(*) FROM BAI_HOC WHERE LoaiKyNang = 'DocHieu';"))
        self.assertEqual(before, after)


if __name__ == "__main__":
    unittest.main(verbosity=2)
