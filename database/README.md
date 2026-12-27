# LinguaGo Database — PostgreSQL 22 Bảng, Medallion ETL & Media TTS Pipeline

Tài liệu quản trị CSDL, pipeline ETL (Bronze → Silver → Gold → PostgreSQL), pipeline sinh Audio TTS bản xứ và các bộ Unit Test Quality Gates của dự án **LinguaGo**.

---

## 1. Khởi chạy PostgreSQL 16 + Adminer (Docker)

Từ thư mục `linguago-web/`:
```powershell
docker compose up -d
```
- **PostgreSQL 16:** `127.0.0.1:5433` · DB: `linguago` · User: `linguago` · Pass: `linguago123` *(cổng host `5433` tránh đụng PostgreSQL local `5432`)*.
- **Adminer Web UI:** `http://localhost:8080` (System: `PostgreSQL`, Server: `postgres`, User: `linguago`, Pass: `linguago123`, DB: `linguago`).

---

## 2. Cấu trúc Migrations, Media Pipeline & Seeds

```text
database/
├── migrations/
│   ├── 001_init_22_tables.sql        # Lược đồ chuẩn 22 bảng theo nhóm/design_pattern.html + 7 index + BR-01..06
│   ├── 002_add_media_urls.sql        # Bổ sung cột AudioURL / HinhAnhURL / AnhBiaURL (không lưu BYTEA)
│   └── 004_auth_security.sql         # Bổ sung AuthProvider/GoogleSub & tạo schema auth.PHIEN_DANG_NHAP
├── datasets/                         # [BRONZE - gitignored] Dữ liệu thô tải từ GitHub/Open Datasets
├── staging/silver/                   # [SILVER - gitignored] JSONL đã chuẩn hóa + silver_rejected.jsonl + manifest
├── media/                            # [MEDIA - gitignored] File .mp3 sinh từ Edge-TTS (/vocab, /reading, /listening, /audio)
├── media_pipeline/
│   ├── seed_toeic_listening.py       # Seed 12 bài TOEIC Listening Part 1–4 (A1–B2, 33 câu hỏi) idempotent
│   └── generate_audio_batch.py       # Sinh hàng loạt MP3 bản xứ (Edge-TTS + ffmpeg ghép hội thoại Nam/Nữ) & UPDATE AudioURL
├── seeds/                            # [GOLD - tracked in git] File SQL idempotent sạch UTF-8
│   ├── 001_seed_core_linguago.sql    # Ngôn ngữ, Tài khoản demo, 4 Khóa học A1–B2, Nhật ký & Hoạt động ngày
│   ├── 002_seed_toeic.sql            # 81 bộ từ vựng TOEIC cân đối (31–55 từ/bài · tổng 3.563 từ)
│   ├── 003_seed_grammar_toeic.sql    # 64 chuyên đề Ngữ pháp CEFR A1–B2 (16 bài/cấp) + 10 Đề thi
│   ├── 004_seed_part5_bank.sql       # 2.248 câu hỏi TOEIC Part 5 + 8.992 phương án + ánh xạ đề thi
│   └── 005_seed_reading_bank.sql     # 176 bài Đọc hiểu (51 Part 6 + 65 Part 7 + 60 CEFR A1–B2) + Glossary
├── scripts/                          # Pipeline Từ vựng ban đầu (fetch_datasets.py, build_toeic_seed.py, verify_db.py)
├── etl/                              # Pipeline Medallion 3 tầng cho Ngữ pháp, Part 5 & Đọc hiểu
└── tests/                            # 8 bộ Unit Test Quality Gates (Bronze, Silver, Gold, PostgreSQL, Media URLs 0×404)
```

---

## 3. Chạy lại toàn bộ Pipeline ETL, Auth Migration & Media TTS

> **Lưu ý trên Windows PowerShell 5.1:** Luôn nạp file `.sql` qua `docker cp` + `psql -f` (đã tích hợp sẵn trong `etl_04_load_pg.py`) để bảo toàn 100% mã hóa UTF-8 tiếng Việt; không pipe trực tiếp bằng `Get-Content | docker exec -i`.

### A. Migrations & Pipeline Từ vựng (81 bài · 3.563 từ TOEIC)
```powershell
docker cp database/migrations/002_add_media_urls.sql linguago-postgres:/tmp/002_add_media_urls.sql
docker exec linguago-postgres psql -U linguago -d linguago -v ON_ERROR_STOP=1 -f /tmp/002_add_media_urls.sql
docker cp database/migrations/004_auth_security.sql linguago-postgres:/tmp/004_auth_security.sql
docker exec linguago-postgres psql -U linguago -d linguago -v ON_ERROR_STOP=1 -f /tmp/004_auth_security.sql
docker cp database/seeds/001_seed_core_linguago.sql linguago-postgres:/tmp/001_seed_core_linguago.sql
docker exec linguago-postgres psql -U linguago -d linguago -v ON_ERROR_STOP=1 -f /tmp/001_seed_core_linguago.sql
docker cp database/seeds/002_seed_toeic.sql linguago-postgres:/tmp/002_seed_toeic.sql
docker exec linguago-postgres psql -U linguago -d linguago -v ON_ERROR_STOP=1 -f /tmp/002_seed_toeic.sql

# Hash mật khẩu demo bằng bcryptjs cost 12
node backend/scripts/hash_demo_passwords.js
```

### B. Pipeline Medallion — Ngữ pháp (64 bài), Part 5 (2.258 câu) & Đọc hiểu (176 bài)
```powershell
# Stage 1 — BRONZE + Gate 1
.\.venv\Scripts\python.exe database/etl/etl_01_bronze_fetch.py
.\.venv\Scripts\python.exe database/tests/test_01_bronze.py

# Stage 2 — SILVER + Gates 2 & 2B
.\.venv\Scripts\python.exe database/etl/etl_02_silver_transform.py
.\.venv\Scripts\python.exe database/tests/test_02_silver.py
.\.venv\Scripts\python.exe database/etl/etl_02b_reading_silver.py
.\.venv\Scripts\python.exe database/tests/test_02b_reading_silver.py

# Stage 3 — GOLD SQL + Gates 3 & 3B
.\.venv\Scripts\python.exe database/etl/etl_03_gold_build_sql.py
.\.venv\Scripts\python.exe database/tests/test_03_gold.py
.\.venv\Scripts\python.exe database/etl/etl_03b_reading_gold_sql.py
.\.venv\Scripts\python.exe database/tests/test_03b_reading_gold_sql.py

# Stage 4 — LOAD POSTGRESQL + Gates 4 & 4B (Idempotency)
.\.venv\Scripts\python.exe database/etl/etl_04_load_pg.py
.\.venv\Scripts\python.exe database/tests/test_04_postgres.py
.\.venv\Scripts\python.exe database/tests/test_04b_reading_postgres.py
```

### C. Pipeline Audio TTS Bản xứ & 12 Bài TOEIC Listening Part 1–4 (Idempotent)
```powershell
# 1. Seed 12 bài TOEIC Listening Part 1-4 (33 câu hỏi, 132 phương án)
.\.venv\Scripts\python.exe database/media_pipeline/seed_toeic_listening.py

# 2. Sinh toàn bộ MP3 (2 legacy fixes + 12 Listening đa giọng + 176 Reading + 3.563 Vocab) & UPDATE AudioURL
.\.venv\Scripts\python.exe database/media_pipeline/generate_audio_batch.py --only all --concurrency 20

# 3. Gate 5 — Kiểm toán 100% AudioURL trong DB & kiểm tra HTTP 200 OK (0×404) trên /media/*
.\.venv\Scripts\pytest.exe -v database/tests/test_05_media_urls.py
```

---

## 4. Nguồn dữ liệu mở đã tích hợp
- **Từ điển & Từ vựng:** `skypediacode/english-vietnamese-dictionary` (106k mục từ Anh–Việt + IPA, CC BY-SA 4.0), `openlanguageprofiles/olp-en-cefrj` (`cefrj-vocabulary-profile-1.5.csv`), `tranngocminhhieu/toeic-600-words-dataset`, `oxford_cefr_vi.json`, `toeic_1500_raw.json`.
- **Ngữ pháp & Bài tập Part 5–6–7:** `openlanguageprofiles/olp-en-cefrj` (`cefrj-grammar-profile-20180315.csv`), `seikaikyo/toeic-practice` (`part5/6/7.json`), `EthanJYK/Q-project` (`(v2)toeic_part5_question_data.csv`), `dominikglandorf/LLM-grammar` (`cefr_leveled_texts.csv`).
- **Audio TTS & Speech Models:** Microsoft Edge Neural TTS (`edge-tts` — `en-US-AriaNeural`, `en-US-GuyNeural`, `en-GB-SoniaNeural`, `en-GB-RyanNeural`), Hugging Face **`Systran/faster-whisper-small.en`** (Local STT).
