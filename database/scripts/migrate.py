#!/usr/bin/env python3
"""
Idempotent PostgreSQL Migration Runner for LinguaGo.
Tracks applied SQL files in `auth.SCHEMA_MIGRATIONS` (keeps `public` strictly at 22 SRS tables).
Usage:
  python database/scripts/migrate.py
  python database/scripts/migrate.py --status
"""
from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path

import psycopg2
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[2]
MIGRATIONS_DIR = ROOT / "database" / "migrations"
load_dotenv(ROOT / ".env")

DSN = os.environ.get("DATABASE_URL", "postgresql://linguago:linguago123@127.0.0.1:5433/linguago")


def ensure_tracking_table(cur):
    cur.execute("CREATE SCHEMA IF NOT EXISTS auth;")
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS auth.SCHEMA_MIGRATIONS (
            filename   VARCHAR(200) PRIMARY KEY,
            applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        """
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="LinguaGo PostgreSQL Migration Runner")
    parser.add_argument("--status", action="store_true", help="Show migration status without applying")
    args = parser.parse_args()

    sql_files = sorted(MIGRATIONS_DIR.glob("*.sql"))
    conn = psycopg2.connect(DSN)
    conn.autocommit = False

    try:
        with conn.cursor() as cur:
            ensure_tracking_table(cur)
            conn.commit()

            cur.execute("SELECT filename, TO_CHAR(applied_at, 'YYYY-MM-DD HH24:MI:SS') FROM auth.SCHEMA_MIGRATIONS;")
            applied = dict(cur.fetchall())

            # Bootstrap existing DB if 001..007 were applied before runner existed
            if not applied:
                cur.execute(
                    "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='public' AND table_name='nguoi_dung';"
                )
                has_base = cur.fetchone()[0] > 0
                if has_base:
                    for f in sql_files:
                        if f.name <= "007_p1_user_content_and_admin.sql":
                            cur.execute(
                                "INSERT INTO auth.SCHEMA_MIGRATIONS (filename) VALUES (%s) ON CONFLICT DO NOTHING;",
                                (f.name,),
                            )
                            applied[f.name] = "bootstrapped"
                    conn.commit()

            pending = [f for f in sql_files if f.name not in applied]
            print(f"[MIGRATE] Total files: {len(sql_files)} | Applied: {len(applied)} | Pending: {len(pending)}")
            for f in sql_files:
                state = f"APPLIED ({applied[f.name]})" if f.name in applied else "PENDING"
                print(f"  - {f.name}: {state}")

            if args.status or not pending:
                return 0

            for f in pending:
                print(f"[MIGRATE] Applying {f.name}...")
                sql = f.read_text(encoding="utf-8")
                cur.execute(sql)
                cur.execute("INSERT INTO auth.SCHEMA_MIGRATIONS (filename) VALUES (%s);", (f.name,))
                conn.commit()
                print(f"[MIGRATE] Applied {f.name} OK.")
        return 0
    except Exception as exc:
        conn.rollback()
        print(f"[MIGRATE] FAILED: {exc}", file=sys.stderr)
        return 1
    finally:
        conn.close()


if __name__ == "__main__":
    sys.exit(main())
