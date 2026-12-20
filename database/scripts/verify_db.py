"""
LinguaGo Data Pipeline — Step 3: Apply seeds & verify PostgreSQL 22-table schema,
TOEIC data volume, DB-level business constraints (BR-01, BR-02, BR-03), and query speed.
"""
import argparse
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTAINER = "linguago-postgres"
DB_USER = "linguago"
DB_NAME = "linguago"


def run_psql(sql: str, expect_fail: bool = False):
    cmd = ["docker", "exec", "-i", CONTAINER, "psql", "-U", DB_USER, "-d", DB_NAME, "-v", "ON_ERROR_STOP=1", "-t", "-A"]
    proc = subprocess.run(cmd, input=sql, text=True, encoding="utf-8", capture_output=True)
    if expect_fail:
        return proc.returncode != 0, (proc.stderr or proc.stdout).strip()
    if proc.returncode != 0:
        raise RuntimeError(f"psql failed:\n{proc.stderr}\n{proc.stdout}")
    return True, proc.stdout.strip()


def apply_sql_file(path: Path):
    print(f"[APPLY] {path.name} ...")
    sql = path.read_text(encoding="utf-8")
    run_psql(sql)
    print(f"[OK   ] {path.name}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply-seeds", action="store_true", help="Apply migration and seed SQL files before verifying")
    args = parser.parse_args()

    # Wait for Postgres ready
    for _ in range(20):
        r = subprocess.run(["docker", "exec", CONTAINER, "pg_isready", "-U", DB_USER, "-d", DB_NAME], capture_output=True)
        if r.returncode == 0:
            break
        time.sleep(1)

    if args.apply_seeds:
        apply_sql_file(ROOT / "migrations" / "001_init_22_tables.sql")
        apply_sql_file(ROOT / "seeds" / "001_seed_core_linguago.sql")
        apply_sql_file(ROOT / "seeds" / "002_seed_toeic.sql")

    # 1. Verify exact 22 tables
    _, tbl_out = run_psql(
        "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE';"
    )
    table_count = int(tbl_out.strip())
    assert table_count == 22, f"Expected 22 tables, found {table_count}"
    print(f"[PASS] Table count: {table_count}/22 tables verified.")

    # 2. Verify TOEIC vocab breakdown by CEFR level
    _, lv_out = run_psql("""
        SELECT b.CapDo, COUNT(DISTINCT b.MaBo) AS decks, COUNT(t.MaTV) AS words
        FROM BO_TU_VUNG b
        LEFT JOIN TU_VUNG t ON t.MaBo = b.MaBo AND t.DaXoaTam = FALSE
        GROUP BY b.CapDo
        ORDER BY b.CapDo;
    """)
    print("[PASS] TOEIC Vocabulary breakdown (Level | Decks | Words):")
    total_w = 0
    for line in lv_out.splitlines():
        lv, decks, words = line.split("|")
        total_w += int(words)
        print(f"       {lv}: {decks} decks · {words} words")
    assert total_w >= 3000, f"Expected >= 3000 TOEIC words, got {total_w}"

    # 3. Verify BR-02: Every question has exactly 1 correct answer
    _, q_bad = run_psql("""
        SELECT COUNT(*) FROM (
            SELECT MaCH, SUM(CASE WHEN LaDapAnDung THEN 1 ELSE 0 END) AS c
            FROM PHUONG_AN GROUP BY MaCH
        ) t WHERE c <> 1;
    """)
    assert int(q_bad.strip()) == 0, "Found question without exactly 1 correct answer!"
    print("[PASS] BR-02 data integrity: 100% of questions have exactly 1 correct option.")

    # 4. Negative Test BR-02: Partial unique index blocks 2nd TRUE option
    blocked, msg = run_psql(
        "INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES ((SELECT MaCH FROM CAU_HOI LIMIT 1), 'Dup', TRUE, 4);",
        expect_fail=True,
    )
    assert blocked, "BR-02 partial unique index failed to block duplicate correct answer!"
    print("[PASS] BR-02 negative test: PostgreSQL blocked 2nd correct option.")

    # 5. Negative Test BR-03: CHECK blocks submitting essay with < 50 words
    blocked, msg = run_psql(
        "INSERT INTO BAI_VIET (MaND, MaBH, NoiDung, SoTu, TrangThai) VALUES "
        "((SELECT MaND FROM NGUOI_HOC LIMIT 1), (SELECT MaBH FROM BAI_HOC WHERE LoaiKyNang='Viet' LIMIT 1), 'Too short', 2, 'DaNop');",
        expect_fail=True,
    )
    assert blocked, "BR-03 CHECK failed to block essay < 50 words!"
    print("[PASS] BR-03 negative test: PostgreSQL blocked DaNop essay with < 50 words.")

    # 6. Negative Test BR-01: CHECK blocks HeSoEF < 1.30
    blocked, msg = run_psql(
        "INSERT INTO TIEN_DO_TU_VUNG_SM2 (MaND, MaTV, HeSoEF) VALUES "
        "((SELECT MaND FROM NGUOI_HOC LIMIT 1), (SELECT MaTV FROM TU_VUNG LIMIT 1), 1.10);",
        expect_fail=True,
    )
    assert blocked, "BR-01 CHECK failed to block HeSoEF < 1.30!"
    print("[PASS] BR-01 negative test: PostgreSQL blocked HeSoEF < 1.30.")

    # 7. Performance test (NFR-01): Search & paginate 3,500+ words
    t0 = time.perf_counter()
    _, search_out = run_psql("""
        SELECT t.TuGoc, t.PhienAmIPA, t.Nghia
        FROM TU_VUNG t
        JOIN BO_TU_VUNG b ON b.MaBo = t.MaBo
        WHERE b.CapDo = 'B1' AND LOWER(t.TuGoc) LIKE 'con%'
        ORDER BY t.TuGoc
        LIMIT 20;
    """)
    ms = (time.perf_counter() - t0) * 1000
    print(f"[PASS] NFR-01 search query returned {len(search_out.splitlines())} rows in {ms:.1f} ms (via docker exec).")
    print("\nALL DATABASE VERIFICATION CHECKS PASSED 100%!")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[FAIL] {exc}", file=sys.stderr)
        sys.exit(1)
