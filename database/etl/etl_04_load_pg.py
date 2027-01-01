"""
Stage 4 — PostgreSQL Gold Loader
Copies 003_seed_grammar_toeic.sql & 004_seed_part5_bank.sql into linguago-postgres
via `docker cp` (guaranteeing 100% UTF-8 integrity on Windows) and executes them via psql.
"""
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SEEDS_DIR = ROOT / "seeds"
CONTAINER = "linguago-postgres"
DB_USER = "linguago"
DB_NAME = "linguago"


def run_cmd(args: list[str]):
    res = subprocess.run(args, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if res.returncode != 0:
        print(f"COMMAND FAILED: {' '.join(args)}")
        print(res.stdout)
        print(res.stderr)
        sys.exit(res.returncode)
    return res.stdout


def load_seed(filename: str):
    local_path = SEEDS_DIR / filename
    remote_path = f"/tmp/{filename}"
    run_cmd(["docker", "cp", str(local_path), f"{CONTAINER}:{remote_path}"])
    out = run_cmd(
        [
            "docker", "exec", CONTAINER,
            "psql", "-U", DB_USER, "-d", DB_NAME,
            "-v", "ON_ERROR_STOP=1",
            "-f", remote_path,
        ]
    )
    print(f"[PG-LOAD] Applied {filename} cleanly.")
    return out


def main():
    # Ensure container is reachable
    run_cmd(["docker", "exec", CONTAINER, "pg_isready", "-U", DB_USER, "-d", DB_NAME])
    load_seed("003_seed_grammar_toeic.sql")
    load_seed("004_seed_part5_bank.sql")
    if (SEEDS_DIR / "005_seed_reading_bank.sql").exists():
        load_seed("005_seed_reading_bank.sql")
    # Preserve normalized editorial titles for 81 Vocab decks & 176 Reading passages idempotently
    norm_script = ROOT / "scripts" / "normalize_vocab_reading_titles.py"
    if norm_script.exists():
        run_cmd([sys.executable, str(norm_script)])
        print("[PG-LOAD] Applied normalize_vocab_reading_titles.py cleanly.")
    ipa_script = ROOT / "scripts" / "normalize_ipa_data.py"
    if ipa_script.exists():
        run_cmd([sys.executable, str(ipa_script)])
        print("[PG-LOAD] Applied normalize_ipa_data.py cleanly.")
    mig_008 = ROOT / "migrations" / "008_data_hygiene_and_media.sql"
    if mig_008.exists():
        remote_008 = "/tmp/008_data_hygiene_and_media.sql"
        run_cmd(["docker", "cp", str(mig_008), f"{CONTAINER}:{remote_008}"])
        run_cmd([
            "docker", "exec", CONTAINER,
            "psql", "-U", DB_USER, "-d", DB_NAME,
            "-v", "ON_ERROR_STOP=1",
            "-f", remote_008,
        ])
        print("[PG-LOAD] Applied 008_data_hygiene_and_media.sql cleanly.")
    print("[PG-LOAD] All Gold seeds applied cleanly.")


if __name__ == "__main__":
    main()
