# LinguaGo — Hệ Thống Web Tự Học Ngoại Ngữ (Full-Stack)

Ứng dụng web tự học Tiếng Anh (**TOEIC / CEFR A1–B2**) kèm **Cổng Quản trị nội dung** độc lập, xây dựng theo kiến trúc **3-Tầng** (*Presentation — Business — Data*) trên **PostgreSQL 16** (22 bảng chuẩn trong schema `public`, schema `auth` cô lập phiên đăng nhập và schema `lotrinh` quản lý chặng lộ trình).

- **Nhóm 17 · ĐH KHTN TP.HCM:** Mai Khắc Hoàng Vũ · Trần Thanh Sơn · Hồ Sỹ Thi · Nguyễn Ngọc Trường
- **Repository:** https://github.com/haco52976/LinguaGo.git

---

## 1. Tech Stack

| Tầng | Công nghệ & Thư viện |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8 (Code-Splitting `React.lazy` + `manualChunks`), React Router v7, Axios (`apiClient` tự động gắn JWT & refresh token) |
| **Backend** | Node.js (ESM), Express 5, `pg` (`pg.Pool`), `jsonwebtoken`, `bcryptjs` (cost 12), `google-auth-library`, `helmet`, `cors`, `express-rate-limit`, `zod` |
| **Database** | PostgreSQL 16 (Docker, cổng `5433`) + Adminer (cổng `8080`), Medallion ETL (Bronze → Silver → Gold) |
| **AI & Audio Services** | Python **3.14** (`.venv`), FastAPI + Uvicorn, `faster-whisper` (`Systran/faster-whisper-small.en` INT8), `edge-tts` + `ffmpeg`; Adapter server-side hỗ trợ Hugging Face / Ollama / Groq |
| **Testing & QA** | Node.js `node:test`, `pytest`, Postman / Newman CLI, Playwright (Desktop & Mobile E2E) |

---

## 2. Kiến Trúc & Luồng Hệ Thống

```mermaid
flowchart LR
    Client["Frontend SPA\n(React 19 + Vite / Nginx)"] -->|"/api/* (JWT Bearer + HttpOnly Cookie)"| API["Backend Express\n(Auth · RBAC · Rate-Limit · Zod)"]
    Client -->|"/media/* (Audio MP3)"| Media["Dual Media Storage\n(Dev: Local /media · Prod: R2/S3)"]
    API --> PG[("PostgreSQL 16\npublic (22) · auth · lotrinh")]
    API -->|"STT (RAM-only)"| STT["STT Adapter\nlocal_hf (Whisper :8001) | hf_api | groq | browser"]
    API -->|"Writing/Translation"| LLM["LLM Adapter\nhuggingface | ollama | groq | local_rules"]
```

### Các luồng cốt lõi
1. **Xác thực, Phân quyền & Đa người dùng:**
   - Học viên đăng ký/đăng nhập bằng Email + Mật khẩu (`bcryptjs`) hoặc Google OAuth 2.0 (`/api/auth/*`), nhận JWT Access Token (15 phút) trong bộ nhớ và Refresh Token xoay vòng qua cookie `HttpOnly` lưu tại `auth.PHIEN_DANG_NHAP`.
   - Mọi API học tập, đồng bộ tiến độ (`/api/sync/*`) và tính năng mở rộng (`/api/features/*`) đều bắt buộc `requireAuth` và truy vấn cô lập theo `req.user.email`.
   - Cổng Quản trị (`/admin/login` → `/admin/*`) tách biệt hoàn toàn khỏi luồng học viên, bắt buộc `requireAuth` + `requireAdmin` (`VaiTro = 'QuanTriNoiDung'`).
2. **Luồng dữ liệu học tập & Media:**
   - Kho học liệu (3.563 từ TOEIC, 64 ngữ pháp, 176 bài đọc, 12 bài nghe Part 1–4, 2.258 câu Part 5) được chuẩn hóa qua Medallion ETL và nạp idempotent vào PostgreSQL; CSDL chỉ lưu đường dẫn `AudioURL` (`/media/...`), có thể đổi sang Object Storage (Cloudflare R2/S3) qua biến `MEDIA_BASE_URL`.
3. **Luồng AI & Xử lý Giọng nói:**
   - Toàn bộ khóa API và kết nối model AI nằm tập trung tại Backend (không lưu API key trên trình duyệt).
   - Âm thanh luyện nói chỉ xử lý trong RAM (`io.BytesIO` / `Buffer`), không ghi đĩa hay lưu DB; tự động fallback mượt về Web Speech API / bộ chấm cục bộ khi dịch vụ ngoài không khả dụng.

---

## 3. Cấu Trúc Thư Mục

```text
linguago-web/
├── docker-compose.yml            # PostgreSQL 16 (5433) + Adminer (8080)
├── .env.example                  # Mẫu biến môi trường (DB, JWT, OAuth, Media, STT/LLM)
├── .python-version               # Python 3.14
├── requirements-ai.txt           # Thư viện Python cho AI/STT/TTS & ETL tests
├── frontend/                     # SPA React + TypeScript + Vite (Dockerfile -> Nginx)
│   └── src/
│       ├── app/                  # AppContext, AppRouter (lazy routes & guards)
│       ├── components/           # Layout, AudioPlayer, Common UI & A11y helpers
│       ├── features/             # auth, vocab-sm2, grammar, reading, writing, listen-speak, assessment, search, onboarding
│       ├── pages/                # public, learner, admin
│       └── services/             # apiClient.ts, linguagoApi.ts, sttAdapter.ts
├── backend/                      # Express API Server (3-Tầng)
│   ├── src/
│   │   ├── db/                   # pool.js
│   │   ├── middleware/           # authMiddleware.js, securityMiddleware.js
│   │   ├── routes/               # apiRoutes.js
│   │   ├── controllers/          # auth, toeic, sync, feature, state, learning, admin
│   │   ├── repositories/         # pgRepository.js, pgSyncRepository.js, pgFeatureRepository.js
│   │   ├── services/             # authService, sttProviderAdapter, llmWritingAdapter, pronunciationScorer, translationEvaluator
│   │   └── utils/                # mediaUrl.js
│   ├── tests/                    # Node unit tests (aiAdapters.test.js)
│   └── postman/                  # Postman/Newman collections (Auth, AI/Media, Core PG)
├── ai-services/whisper-stt/      # Microservice FastAPI + faster-whisper (cổng 8001) + Dockerfile + pytest
├── database/                     # Migrations (001..004), ETL, Media TTS Pipeline, Seeds & Test Gates
└── qa-visual/                    # Bộ kịch bản Playwright E2E (Desktop & Mobile)
```

---

## 4. Hướng Dẫn Cài Đặt & Khởi Chạy (Windows PowerShell)

### Yêu cầu môi trường
- **Node.js** `>= 20`, **Docker Desktop**, **Python 3.14** *(tùy chọn nếu chạy Whisper Local / Media Pipeline)*, **ffmpeg** *(tùy chọn cho ghép audio hội thoại)*.

### Bước 1 — Cấu hình biến môi trường & khởi chạy PostgreSQL
```powershell
Copy-Item .env.example .env
docker compose up -d
```
- PostgreSQL: `127.0.0.1:5433` · Database: `linguago` · Adminer: `http://localhost:8080`.
- Nếu khởi tạo CSDL trắng lần đầu, chạy migrations, ETL và seed theo [database/README.md](database/README.md).

### Bước 2 — Chạy Backend API (cổng `3000`)
```powershell
cd backend
npm ci
node src/server.js
```
Xác nhận log: `LinguaGo Backend running on http://localhost:3000 | PostgreSQL connected (22 tables)`.

### Bước 3 — Chạy Frontend Dev Server (cổng `5173`)
```powershell
cd frontend
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

### Bước 4 (Tùy chọn) — Bật Whisper Local STT (Python 3.14, cổng `8001`)
```powershell
py -3.14 -m venv .venv
.\.venv\Scripts\pip.exe install -r requirements-ai.txt
.\.venv\Scripts\uvicorn.exe app:app --app-dir ai-services/whisper-stt --host 127.0.0.1 --port 8001
```
Cập nhật `.env` rồi khởi động lại Backend:
```dotenv
STT_PROVIDER=local_hf
HF_WHISPER_URL=http://127.0.0.1:8001/transcribe
```
*(Có thể chuyển sang `ollama`, `groq` hoặc `huggingface` cho LLM/STT theo cấu hình mẫu trong `.env.example`.)*

### Địa chỉ truy cập & Tài khoản mẫu
- **Dev (Vite):** `http://localhost:5173/login` · Quản trị: `http://localhost:5173/admin/login`
- **Production Docker (Nginx):** `http://localhost:8088/login` · Quản trị: `http://localhost:8088/admin/login`
- **Tài khoản mẫu:** Học viên (`minhanh@gmail.com` / `Learner@123`) · Quản trị (`admin@linguago.vn` / `Admin@123`)

### Triển khai Production Full-Stack (Docker + Nginx + HTTPS)
```powershell
# Chạy trọn bộ PostgreSQL + Backend Node 22 + Frontend Nginx (cổng 8088, proxy /api & /media)
docker compose -f docker-compose.prod.yml up -d --build

# Tùy chọn bật thêm Whisper STT container hoặc Caddy Automatic HTTPS (NFR-04)
docker compose -f docker-compose.prod.yml --profile ai up -d --build
docker compose -f docker-compose.prod.yml --profile https up -d

# Quản lý Migration & Backup PostgreSQL
.\.venv\Scripts\python.exe database/scripts/migrate.py --status
powershell -ExecutionPolicy Bypass -File database/scripts/backup_pg.ps1
```

---

## 5. Kiểm Thử Tự Động

```powershell
# 1. Frontend Lint & Production Build (TypeScript + Vite)
cd frontend; npx oxlint --quiet; npm run build

# 2. Backend Unit & Full-Stack API Integration Tests (29 tests: Auth, RBAC, Multi-Tenant, BR-01..BR-06, AI Adapters)
cd ..\backend; npm test

# 3. NFR-01 & NFR-06 Load Test (500 concurrent requests, p95 <= 2000ms)
node tests/loadTestNfr06.mjs http://127.0.0.1:8088 500

# 4. Python 3.14 Pytest (44 tests: DB ETL Bronze/Silver/Gold, Media 0x404, Whisper Local)
cd ..; .\.venv\Scripts\pytest.exe -q database/tests/ ai-services/whisper-stt/tests/

# 5. Playwright E2E Regression Suite (10 gates: Desktop + Mobile 360px/390px + Admin PG CMS)
$env:TEST_FRONTEND_URL="http://127.0.0.1:8088"; $env:TEST_API_BASE="http://127.0.0.1:8088/api"; python frontend/e2e/regression_p0_p1.py
```
