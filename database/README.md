# LinguaGo Database — PostgreSQL 22 Bảng & Medallion ETL 3 Tầng

Tài liệu quản trị CSDL, pipeline ETL (Bronze → Silver → Gold → PostgreSQL) và các bộ Unit Test Quality Gates của dự án **LinguaGo**.

---

## 1. Khởi chạy PostgreSQL 16 + Adminer (Docker)

Từ thư mục `linguago-web/`:
```powershell
docker compose up -d
```
- **PostgreSQL 16:** `127.0.0.1:5433` · DB: `linguago` · User: `linguago` · Pass: `linguago123` *(cổng host `5433` tránh đụng PostgreSQL local `5432`)*.
- **Adminer Web UI:** `http://localhost:8080` (System: `PostgreSQL`, Server: `postgres`, User: `linguago`, Pass: `linguago123`, DB: `linguago`).

---

## 2. Cấu trúc Migrations & Seeds

```text
database/
├── migrations/
│   ├── 001_init_22_tables.sql        # Lược đồ chuẩn 22 bảng theo nhóm/design_pattern.html + 7 index + BR-01..06
│   ├── 002_add_media_urls.sql        # Bổ sung cột AudioURL / HinhAnhURL / AnhBiaURL (nullable, không lưu BYTEA)
│   └── 003_learning_path_units.sql   # Schema `lotrinh`: 8 chặng A1–B2 ánh xạ tới bộ từ, bài học, đề thi (public vẫn đúng 22 bảng)
├── datasets/                         # [BRONZE - gitignored] Dữ liệu thô tải từ GitHub/Open Datasets
├── staging/silver/                   # [SILVER - gitignored] JSONL đã chuẩn hóa + silver_rejected.jsonl + manifest
├── seeds/                            # [GOLD - tracked in git] File SQL idempotent sạch UTF-8
│   ├── 001_seed_core_linguago.sql    # Ngôn ngữ, Tài khoản demo, 4 Khóa học A1–B2, Nhật ký & Hoạt động ngày
│   ├── 002_seed_toeic.sql            # 81 bộ từ vựng TOEIC cân đối (31–55 từ/bài · tổng 3.563 từ)
│   ├── 003_seed_grammar_toeic.sql    # 64 chuyên đề Ngữ pháp CEFR A1–B2 (16 bài/cấp) + 10 Đề thi
│   ├── 004_seed_part5_bank.sql       # 2.248 câu hỏi TOEIC Part 5 + 8.992 phương án + ánh xạ đề thi
│   └── 005_seed_reading_bank.sql     # 176 bài Đọc hiểu (51 Part 6 + 65 Part 7 + 60 CEFR A1–B2) + Glossary
├── scripts/                          # Pipeline Từ vựng ban đầu (fetch_datasets.py, build_toeic_seed.py, verify_db.py)
├── etl/                              # Pipeline Medallion 3 tầng cho Ngữ pháp, Part 5 & Đọc hiểu
└── tests/                            # Unit Test Quality Gates cho từng tầng (Bronze, Silver, Gold, PostgreSQL)
```

---

## 3. Chạy lại toàn bộ Pipeline ETL & Unit Test Gates

> **Lưu ý trên Windows PowerShell 5.1:** Luôn nạp file `.sql` qua `docker cp` + `psql -f` (đã tích hợp sẵn trong `etl_04_load_pg.py`) để bảo toàn 100% mã hóa UTF-8 tiếng Việt; không pipe trực tiếp bằng `Get-Content | docker exec -i`.

### A. Pipeline Từ vựng (81 bài · 3.563 từ TOEIC)
```powershell
python database/scripts/fetch_datasets.py
python database/scripts/build_toeic_seed.py
docker cp database/migrations/002_add_media_urls.sql linguago-postgres:/tmp/002_add_media_urls.sql
docker exec linguago-postgres psql -U linguago -d linguago -v ON_ERROR_STOP=1 -f /tmp/002_add_media_urls.sql
docker cp database/seeds/001_seed_core_linguago.sql linguago-postgres:/tmp/001_seed_core_linguago.sql
docker exec linguago-postgres psql -U linguago -d linguago -v ON_ERROR_STOP=1 -f /tmp/001_seed_core_linguago.sql
docker cp database/seeds/002_seed_toeic.sql linguago-postgres:/tmp/002_seed_toeic.sql
docker exec linguago-postgres psql -U linguago -d linguago -v ON_ERROR_STOP=1 -f /tmp/002_seed_toeic.sql
```

### A2. Nạp chặng Lộ trình (BẮT BUỘC chạy SAU khi đã nạp seed)
> Docker tự chạy `migrations/*.sql` lúc tạo database mới, khi đó chưa có seed nên chưa tạo được chặng nào (`/api/sync/path` trả `units: []`). Sau khi nạp seed, chạy lại file này (idempotent, chạy bao nhiêu lần cũng được).
```powershell
docker cp database/migrations/003_learning_path_units.sql linguago-postgres:/tmp/003_learning_path_units.sql
docker exec linguago-postgres psql -U linguago -d linguago -v ON_ERROR_STOP=1 -f /tmp/003_learning_path_units.sql
```
Kiểm tra: `/api/sync/path` phải trả 4 cấp, mỗi cấp 2 chặng (8 chặng · 81 bộ từ · 240 bài học · 6 đề).

### B. Pipeline Medallion — Ngữ pháp (64 bài), Part 5 (2.258 câu) & Đọc hiểu (176 bài)
```powershell
# Stage 1 — BRONZE + Gate 1
python database/etl/etl_01_bronze_fetch.py
python database/tests/test_01_bronze.py

# Stage 2 — SILVER (Ngữ pháp + Part 5 & Đọc hiểu) + Gates 2 & 2B
python database/etl/etl_02_silver_transform.py
python database/tests/test_02_silver.py
python database/etl/etl_02b_reading_silver.py
python database/tests/test_02b_reading_silver.py

# Stage 3 — GOLD SQL + Gates 3 & 3B
python database/etl/etl_03_gold_build_sql.py
python database/tests/test_03_gold.py
python database/etl/etl_03b_reading_gold_sql.py
python database/tests/test_03b_reading_gold.py

# Stage 4 — LOAD POSTGRESQL + Gates 4 & 4B (bao gồm kiểm thử Idempotency)
python database/etl/etl_04_load_pg.py
python database/tests/test_04_postgres.py
python database/tests/test_04b_reading_postgres.py
```

---

## 4. Nguồn dữ liệu mở đã tích hợp
- **Từ điển & Từ vựng:** `skypediacode/english-vietnamese-dictionary` (106k mục từ Anh–Việt + IPA, CC BY-SA 4.0), `openlanguageprofiles/olp-en-cefrj` (`cefrj-vocabulary-profile-1.5.csv`), `tranngocminhhieu/toeic-600-words-dataset`, `oxford_cefr_vi.json`, `toeic_1500_raw.json`.
- **Ngữ pháp & Bài tập Part 5–6–7:** `openlanguageprofiles/olp-en-cefrj` (`cefrj-grammar-profile-20180315.csv`), `seikaikyo/toeic-practice` (`part5/6/7.json`), `EthanJYK/Q-project` (`(v2)toeic_part5_question_data.csv`), `dominikglandorf/LLM-grammar` (`cefr_leveled_texts.csv`).
