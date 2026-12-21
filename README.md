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
│       ├── components/layout/    # LearnerLayout + ReminderBell (UC-25 Global Timer)
│       ├── features/             # vocab-sm2, grammar, reading, writing, listen-speak, assessment, admin
│       ├── pages/                # Public, Learner (10 mục), Admin Portal độc lập
│       └── services/             # linguagoApi.ts, sttAdapter.ts (Web Speech + Whisper template)
├── backend/                      # Node.js + Express + pg.Pool (3-Tầng)
│   ├── src/db/pool.js            # Connection pool PostgreSQL
│   ├── src/repositories/         # pgRepository.js (22 bảng) + memoryRepository.js (legacy demo)
│   ├── src/controllers/          # toeicController.js, stateController.js, authController.js, ...
│   ├── src/services/             # translationEvaluator.js, pronunciationScorer.js (BR-04), sttProviderAdapter.js
│   └── postman/                  # Postman Collection v2.1 (40 requests · 86 assertions) + Environment
├── database/                     # Migrations SQL, Medallion ETL 3 tầng, Unit Test Gates & Seeds
│   ├── migrations/               # 001_init_22_tables.sql, 002_add_media_urls.sql
│   ├── etl/                      # Bronze -> Silver -> Gold -> PostgreSQL loader
│   ├── tests/                    # 7 bộ Unit Test Gates (Bronze/Silver/Gold/PostgreSQL & Idempotency)
│   └── seeds/                    # 001..005 SQL seeds (3.563 từ, 64 ngữ pháp, 2.258 Part 5, 176 bài đọc)
└── qa-visual/                    # Playwright Visual & E2E QA (verify_pg_flows.py — 17 luồng)
```

---

## 2. Các Học phần & Tính năng Hiện có

| Học phần | Quy mô Dữ liệu | Kiến trúc Giao diện Hiện tại |
| --- | --- | --- |
| **Từ vựng TOEIC (SM-2)** | **81 bài · 3.563 từ** (31–55 từ/bài · `A1–B2`) | Hub 4 bìa Sổ tay Từ vựng (`/app/vocab`) → Trang từng cấp (`/app/vocab/pg-level/:lv`) → **Flashcard 3D SM-2** (`/app/vocab/review/pg-:id`) |
| **Ngữ pháp TOEIC** | **64 chuyên đề** (**16 bài/cấp** A1–B2 · 5 nhóm/cấp) | Hub 4 bìa Sổ tay (`/app/grammar`) → Trang Overview sạch (`/app/grammar/pg-level/:lv`) → **Chi tiết công thức, 4 ô Bento ⇄ Mindmap ⇄ Thẻ 3D + 8 câu Part 5** (`/app/grammar/pg/:id`) |
| **Đọc hiểu TOEIC & CEFR** | **176 bài · 436 câu hỏi** (`51 Part 6` + `65 Part 7` + `60 CEFR A1–B2`, Glossary & IPA) | Kệ ngang phân tầng CEFR có nút trượt `<` `>` & bìa minh họa (`/app/reading`) → Trình đọc **Sky Blue Audio Player** + Câu hỏi (`/app/reading/pg-:id`) |
| **Luyện viết 2 chế độ** | **8 kịch bản dịch song ngữ** (4 Hội thoại + 4 Đoạn văn + Tự dán văn bản) & Đề viết Essay/Email (`BAI_VIET`, `GOI_Y_SUA_LOI`) | **Translation Studio 2 cột** (chấm thang 10, Mic STT, gợi ý từ vựng & câu cải thiện) + **Essay Studio** tự lưu 30s (`NFR-05`), kiểm tra ≥ 50 từ (`BR-03`) (`/app/writing`) |
| **Nghe & Nói theo Ngữ cảnh** | **176 đoạn văn Shadowing** (từ kho bài đọc) · **8 kịch bản Roleplay A1–B2** · Bài nghe Unit & Dictation | **Paragraph Shadowing** chấm **`BR-04` 3 màu** (`matched / wrong / missing`, bấm từ lỗi nghe `0.7x`) + **Roleplay Studio** + **STT Adapter** (Web Speech mặc định, sẵn khung Groq/HF Whisper) + **Global Bell Timer (`UC-25`)** (`/app/listen-speak`) |
| **Trung tâm Kiểm tra** | **15 đề TOEIC hợp lệ + 4 đề CEFR + 2.258 câu Part 5** (0 đề rỗng) | **Overview Hub 2×2 Bento** + **5 trang con** (`/app/assessment/:section`) + **Pre-Exam Briefing Modal** + **Phòng thi Toàn màn hình** (`/exam/:source/:id`, thoát khỏi Sidebar/Topbar, đồng hồ đếm ngược, cắm cờ, đổi vị trí Rail Phải/Trái/Ẩn) |
| **Admin Portal (`NFR-04`)** | CRUD 3.563 từ TOEIC PG · Xóa tạm 6s hoàn tác (`BR-06`) · Nhật ký `NHAT_KY_NOI_DUNG` (`NFR-07`) | Cổng cô lập tại `/#/admin/login` → `/#/admin` |

---

## 3. Trạng thái Production Readiness (`27%`) — Danh mục Việc Còn Thiếu cho Collaborators

> Đánh giá theo chuẩn **Public Production Release** (đa người dùng, đồng bộ 100% DB, bảo mật, audio/AI thật và hạ tầng HTTPS). Nhóm có thể phân chia theo 7 mảng tồn đọng sau:

| Ưu tiên | Hạng mục còn thiếu | Chi tiết cần hoàn thiện |
| --- | --- | --- |
| 🔴 **P0** | **Auth thật & Multi-Tenant (`5%`)** | Thay phiên RAM dùng chung (`authService.js`) bằng **JWT + Refresh Token + `bcrypt` + Đăng ký/Quên mật khẩu**; xóa 22 chỗ hardcode `minhanh@gmail.com` / `admin@linguago.vn` trong `pgRepository.js`; gắn **RBAC Middleware** bảo vệ `/api/admin/*`; xóa mật khẩu demo `Admin@123` khỏi frontend; thêm `helmet`, `rate-limit`, CORS whitelist, `zod` validation. |
| 🔴 **P0** | **Xóa kiến trúc "Não đôi" Split-Brain & Đồng bộ Lộ trình (`25%`)** | Di chuyển toàn bộ state còn nằm trên RAM (`memoryRepository.js`) sang PostgreSQL; đồng bộ **`OverviewPage`, `PathPage` (S-Curve), `ProgressPage` (PDF), Streak/Phút học** và badge từ đến hạn với kho PG; nối 3 bảng đang trống (`LUOT_LUYEN_NOI`, `THONG_BAO_NHAC_NHO`, `NGON_NGU`) và tạo bảng `UNIT` nối Lộ trình với kho bài học thật. |
| 🔴 **P0** | **Media, Audio TTS bản xứ & AI (`15%`)** | Hiện 100% `AudioURL`/`HinhAnhURL` của `TU_VUNG` (3.563), `BO_TU_VUNG` (81), `CAU_HO` (2.258) đang `NULL` (2 file `.mp3` trong `BAI_HOC` bị 404). Cần tích hợp Object Storage (R2/S3/Supabase), sinh audio TTS bản xứ & dữ liệu **TOEIC Listening Part 1–4**; cắm **Groq Whisper / Hugging Face `faster-whisper`** vào `sttProviderAdapter.js`; nâng cấp chấm Writing sang LLM server-side. |
| 🔴 **P0** | **Vệ sinh UI & Lỗi tương phản (`30%`)** | Xóa sạch chuỗi kỹ thuật lộ ra UI người học (`PostgreSQL`, `PG`, `DB`, `BAI_VIET`, `LUOT_LAM_BAI`, `BR-02/03/04`, `FR-04`, `NFR-04`, `UC-25`, `Web Speech API`, `Backend mẫu`); sửa bug tương phản chữ đen trên nền navy `#1E2A45` ở `PgReadingReaderView.tsx` Light Mode; bổ sung form tạo đề viết cá nhân & xem lại lịch sử `BAI_VIET`. |
| 🔴 **P0** | **Cổng Admin PG đầy đủ & Báo cáo PDF thật (`28%`)** | Hiện 7/8 tab Admin vẫn sửa dữ liệu RAM. Cần nối PostgreSQL CRUD cho Ngữ pháp, Bài đọc, Đề thi/Câu hỏi, Tài khoản người dùng, Khóa học/Unit; nâng cấp `ProgressPage` & xuất PDF đọc từ dữ liệu thật (`HOAT_DONG_NGAY`, `LUOT_LAM_BAI`). |
| 🟠 **P1** | **Minh họa riêng, Dark Mode & Mobile UX (`42%–48%`)** | Thiết kế ảnh bìa/minh họa phân biệt chủ đề (thay 8 SVG lặp lại cho 176 bài đọc & 9 SVG cho 81 bộ từ; thêm minh họa cho Ngữ pháp, Roleplay, Landing); bổ sung override Dark Mode cho 47 màu hex sáng; thêm Loading Skeleton, `ErrorBoundary`, Placement Test, Sổ tay câu sai, tra/lưu từ trực tiếp trong bài đọc PG, và tối ưu thao tác vuốt/Mic trên mobile `< 768px`. |
| 🔴 **P0** | **Hạ tầng Production & HTTPS (`20%`)** | Bổ sung **HTTPS/TLS** cho `nginx.conf` *(bắt buộc để trình duyệt không chặn Micro/STT trên domain thật)*; tạo `docker-compose.prod.yml` đủ 4 service (tắt Adminer công khai); chia nhỏ bundle JS `751 KB` bằng `React.lazy`; chuyển `HashRouter` → `BrowserRouter`; thêm DB Migration Runner, Backup, Structured Logging, Graceful Shutdown và CI/CD GitHub Actions. |

---

## 4. Hướng dẫn chạy Local Dev (Windows PowerShell)

### Bước 1: Khởi chạy PostgreSQL 16 + Adminer bằng Docker
```powershell
Copy-Item .env.example .env -ErrorAction SilentlyContinue
docker compose up -d
```
- **PostgreSQL:** `127.0.0.1:5433` · DB: `linguago` · User: `linguago` · Pass: `linguago123` *(cổng `5433` để tránh xung đột PostgreSQL local `5432`)*.
- **Adminer Web UI:** `http://localhost:8080`.
*(Nếu khởi tạo DB trắng lần đầu, chạy thêm bộ ETL & nạp seed trong [database/README.md](database/README.md).)*

### Bước 2: Chạy Backend Node.js (cổng `3000`)
```powershell
cd backend
npm install
node src/server.js
```
Xác nhận log: `LinguaGo Backend running on http://localhost:3000 | PostgreSQL connected (22 tables)`.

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

## 5. Kiểm thử tự động (Unit Tests · Postman · Playwright)

### A. Kiểm thử toàn bộ REST API bằng Postman (Newman CLI — 40 requests · 86 assertions)
```powershell
cd backend
npx --yes newman run "postman/LinguaGo_PostgreSQL_API.postman_collection.json" -e "postman/LinguaGo_Local.postman_environment.json"
```

### B. Kiểm thử ETL & Dữ liệu PostgreSQL (7 Unit Test Quality Gates)
```powershell
python database/tests/test_01_bronze.py
python database/tests/test_02_silver.py
python database/tests/test_03_gold.py
python database/tests/test_04_postgres.py
python database/tests/test_02b_reading_silver.py
python database/tests/test_03b_reading_gold.py
python database/tests/test_04b_reading_postgres.py
```

### C. Kiểm thử Build TypeScript & 17 luồng E2E bằng Playwright
```powershell
cd frontend; npm run build
cd ..\qa-visual; python verify_pg_flows.py
```
