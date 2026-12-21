# LinguaGo — Ứng Dụng Web Tự Học Ngoại Ngữ (Full-Stack)

Hệ thống web tự học Tiếng Anh **TOEIC / CEFR A1–B2** (Desktop Web + Mobile Web responsive ≥ `360px`) cùng **Cổng Quản trị nội dung** độc lập (`NFR-04`), xây dựng theo kiến trúc **3-Tầng** (*Presentation — Business — Data*) trên **PostgreSQL 22 bảng**.

- **Nhóm 17 · ĐH KHTN TP.HCM:** Mai Khắc Hoàng Vũ · Trần Thanh Sơn · Hồ Sỹ Thi · Nguyễn Ngọc Trường
- **GitHub Repository:** `https://github.com/haco52976/LinguaGo.git`

---

## 1. Cấu trúc dự án

```text
linguago-web/
├── docker-compose.yml            # PostgreSQL 16 (cổng 5433) + Adminer Web UI (cổng 8080)
├── .env.example                  # Cấu hình DATABASE_URL (mặc định 127.0.0.1:5433/linguago)
├── frontend/                     # Vite 8 + React 19 + TypeScript (Sky Notebook UI)
│   ├── Dockerfile                # Multi-stage build: Node/Vite -> Nginx alpine
│   ├── nginx.conf                # SPA fallback + reverse proxy /api -> backend
│   └── src/
│       ├── features/             # Module nghiệp vụ PostgreSQL: vocab-sm2, grammar, reading, assessment, admin
│       ├── pages/                # Public, Learner (10 mục), Admin Portal độc lập
│       └── services/linguagoApi.ts
├── backend/                      # Node.js + Express + pg.Pool (3-Tầng)
│   ├── src/db/pool.js            # Connection pool PostgreSQL
│   ├── src/repositories/         # pgRepository.js (22 bảng) + inMemoryRepository.js (fallback demo)
│   ├── src/controllers/          # toeicController.js, stateController.js, ...
│   ├── src/services/             # SM-2, Assessment, Writing, Pronunciation strategies
│   └── postman/                  # Postman Collection v2.1 (32 requests · 71 assertions) + Environment
├── database/                     # Migrations SQL, Medallion ETL 3 tầng, Unit Test Gates & Seeds
│   ├── migrations/               # 001_init_22_tables.sql, 002_add_media_urls.sql
│   ├── etl/                      # Bronze -> Silver -> Gold -> PostgreSQL loader
│   ├── tests/                    # 7 bộ Unit Test Gates (Bronze/Silver/Gold/PostgreSQL & Idempotency)
│   └── seeds/                    # 001..005 SQL seeds (3.563 từ, 64 ngữ pháp, 2.258 Part 5, 176 bài đọc)
└── qa-visual/                    # Playwright Visual QA (46 màn hình v6) & PostgreSQL E2E (verify_pg_flows.py)
```

---

## 2. Dữ liệu thật đã nạp vào PostgreSQL (22 bảng)

| Học phần | Quy mô trong PostgreSQL | Kiến trúc UI 3 tầng |
| --- | --- | --- |
| **Từ vựng TOEIC (SM-2)** | **81 bài · 3.563 từ** (31–55 từ/bài · `A1: 11`, `A2: 18`, `B1: 25`, `B2: 27`) | Hub 4 bìa Sổ tay Từ vựng riêng biệt (`/app/vocab`) → Trang từng cuốn (`/app/vocab/pg-level/:lv`) → **Flashcard 3D SM-2** (`/app/vocab/review/pg-:id`) |
| **Ngữ pháp TOEIC** | **64 chuyên đề** (**16 bài/cấp** A1–B2 · 5 nhóm chủ điểm/cấp) | Hub 4 bìa Sổ tay Ngữ pháp (`/app/grammar`) → Trang từng cuốn có lọc nhóm & thẻ lật 3D (`/app/grammar/pg-level/:lv`) → **4 ô Bento ⇄ Mindmap + 8 câu Part 5** (`/app/grammar/pg/:id`) |
| **Đọc hiểu TOEIC & CEFR** | **176 bài · 436 câu hỏi** (`51 Part 6` + `65 Part 7` + `60 CEFR A1–B2` · kèm Glossary Anh–Việt & IPA) | Thư viện lọc 3 dòng bài + phân trang (`/app/reading`) → Trình đọc **Sky Blue Audio Player** + Câu hỏi & Glossary (`/app/reading/pg-:id`) |
| **Trung tâm Kiểm tra** | **16 đề thi · 2.258 câu Part 5 · 9.032 phương án** (0 vi phạm `BR-02`) | Bộ đề CEFR & Chuyên đề (chấm thang 10 lưu `LUOT_LAM_BAI`) + Tab **Kho 2.258 câu Part 5 phân trang** (`/app/assessment`) |
| **Admin Portal (`NFR-04`)** | CRUD trực tiếp 3.563 từ PostgreSQL · Xóa tạm 6s có Hoàn tác (`BR-06`) · Nhật ký `NHAT_KY_NOI_DUNG` (`NFR-07`) | Cổng cô lập tại `/#/admin/login` → `/#/admin` (tab **Kho TOEIC DB**) |

---

## 3. Hướng dẫn chạy Local Dev (Windows PowerShell)

### Bước 1: Khởi chạy PostgreSQL 16 + Adminer bằng Docker
```powershell
Copy-Item .env.example .env -ErrorAction SilentlyContinue
docker compose up -d
```
- **PostgreSQL:** `127.0.0.1:5433` · DB: `linguago` · User: `linguago` · Pass: `linguago123` *(dùng cổng `5433` để tránh xung đột PostgreSQL local cổng `5432`)*.
- **Adminer Web UI:** `http://localhost:8080` (System: `PostgreSQL`, Server: `postgres`, User: `linguago`, Pass: `linguago123`, DB: `linguago`).

*(Nếu khởi tạo DB trắng lần đầu, chạy thêm bộ ETL & nạp seed theo hướng dẫn trong [database/README.md](database/README.md).)*

### Bước 2: Chạy Backend Node.js (cổng `3000`)
```powershell
cd backend
npm install
node src/server.js
```
Xác nhận log hiện: `LinguaGo Backend running on http://localhost:3000 | PostgreSQL connected (22 tables)`.

### Bước 3: Chạy Frontend Vite (cổng `5173`)
```powershell
cd frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

### Bước 4: Mở trình duyệt
- **Người học:** `http://127.0.0.1:5173/#/app`
- **Quản trị nội dung:** `http://127.0.0.1:5173/#/admin/login`

---

## 4. Kiểm thử tự động (Unit Tests · Postman · Playwright)

### A. Kiểm thử toàn bộ REST API bằng Postman (Newman CLI — 32 requests · 71 assertions)
```powershell
cd backend
npx --yes newman run "postman/LinguaGo_PostgreSQL_API.postman_collection.json" -e "postman/LinguaGo_Local.postman_environment.json"
```
Hoặc import trực tiếp 2 file trong `backend/postman/` vào ứng dụng **Postman Desktop**.

### B. Kiểm thử ETL & Dữ liệu PostgreSQL (4 Unit Test Quality Gates)
```powershell
python database/tests/test_01_bronze.py
python database/tests/test_02_silver.py
python database/tests/test_03_gold.py
python database/tests/test_04_postgres.py
python database/tests/test_02b_reading_silver.py
python database/tests/test_03b_reading_gold.py
python database/tests/test_04b_reading_postgres.py
```

### C. Kiểm thử giao diện & luồng E2E bằng Playwright + Build TypeScript
```powershell
cd frontend; npm run build
cd ..\qa-visual; python verify_pg_flows.py
```
