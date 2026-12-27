# LinguaGo — Ứng Dụng Web Tự Học Ngoại Ngữ (Full-Stack)

Hệ thống web tự học Tiếng Anh **TOEIC / CEFR A1–B2** (Desktop Web + Mobile Web responsive ≥ `360px`) cùng **Cổng Quản trị nội dung** độc lập (`NFR-04`), xây dựng theo kiến trúc **3-Tầng** (*Presentation — Business — Data*) trên **PostgreSQL 22 bảng** (+ schema `auth` cô lập phiên đăng nhập), kết hợp **Pipeline Audio TTS bản xứ** và **Adapter AI đa nhà cung cấp (Hugging Face / Ollama / Groq)**.

- **Nhóm 17 · ĐH KHTN TP.HCM:** Mai Khắc Hoàng Vũ · Trần Thanh Sơn · Hồ Sỹ Thi · Nguyễn Ngọc Trường
- **GitHub Repository:** `https://github.com/haco52976/LinguaGo.git`

---

## 1. Cấu trúc dự án

```text
linguago-web/
├── docker-compose.yml            # PostgreSQL 16 (cổng 5433) + Adminer Web UI (cổng 8080)
├── .env.example                  # Cấu hình DB, JWT, Google OAuth, Media Storage & 3-API AI (STT/LLM)
├── .python-version               # Ghim Python 3.14 cho AI/ETL/Media Pipeline
├── requirements-ai.txt           # Môi trường ảo Python 3.14 (.venv): edge-tts, faster-whisper, fastapi, pytest
├── ai-services/
│   └── whisper-stt/              # Microservice Local Hugging Face faster-whisper (cổng 8001, RAM-only NFR-04)
│       ├── app.py                # FastAPI + PyAV 19+ in-memory decode + Systran/faster-whisper-small.en
│       ├── Dockerfile            # python:3.14-slim + ffmpeg
│       └── tests/                # pytest kiểm thử model HF thật, chặn MIME/2MB & 0 ghi đĩa
├── frontend/                     # Vite 8 + React 19 + TypeScript (Sky Notebook UI + Linh vật Origami Gogo)
│   ├── Dockerfile                # Multi-stage build: Node/Vite -> Nginx alpine
│   ├── nginx.conf                # SPA fallback + reverse proxy /api & /media -> backend
│   ├── public/assets/brand/      # Ảnh brand gốc Origami Owl Gogo (Auth Split-Screen)
│   └── src/
│       ├── components/           # LearnerLayout, UnifiedAudioPlayer (MP3 bản xứ + fallback), ReminderBell (UC-25)
│       ├── features/             # auth (Split-Screen + Google Sign-In), vocab-sm2, grammar, reading, writing, listen-speak, assessment, admin
│       ├── pages/                # Public (Login/Register), Learner (10 mục), Admin Portal cô lập (/admin/login)
│       └── services/             # apiClient.ts (JWT auto-refresh), linguagoApi.ts, sttAdapter.ts (Web Speech <-> Whisper)
├── backend/                      # Node.js + Express + pg.Pool (3-Tầng + Bảo mật Production)
│   ├── src/db/pool.js            # Connection pool PostgreSQL
│   ├── src/middleware/           # authMiddleware.js (JWT + RBAC), securityMiddleware.js (helmet, CORS, rate-limit, zod)
│   ├── src/repositories/         # pgRepository.js (22 bảng multi-tenant) + memoryRepository.js (legacy demo)
│   ├── src/controllers/          # authController.js, toeicController.js, stateController.js, adminController.js
│   ├── src/services/             # authService.js, sttProviderAdapter.js (3 APIs), llmWritingAdapter.js (3 APIs), pronunciationScorer.js (BR-04)
│   ├── src/utils/mediaUrl.js     # Dual Storage resolver: Local /media/* <-> Cloudflare R2 (MEDIA_BASE_URL)
│   ├── tests/aiAdapters.test.js  # Node unit test 3 API STT + 3 API LLM + cache + fallback + R2 URL
│   └── postman/                  # 3 bộ Postman/Newman: Core PG API, Auth Security Suite, AI & Media Suite (Group 13)
├── database/                     # Migrations SQL, Medallion ETL 3 tầng, Media TTS Pipeline & Unit Test Gates
│   ├── migrations/               # 001_init_22_tables.sql, 002_add_media_urls.sql, 004_auth_security.sql
│   ├── media_pipeline/           # seed_toeic_listening.py (12 bài Part 1-4) & generate_audio_batch.py (Edge-TTS + ffmpeg)
│   ├── etl/                      # Bronze -> Silver -> Gold -> PostgreSQL loader
│   ├── tests/                    # 8 bộ Unit Test Gates (Bronze/Silver/Gold/PostgreSQL & Media URL Audit 0×404)
│   └── seeds/                    # 001..005 SQL seeds (3.563 từ, 64 ngữ pháp, 2.258 Part 5, 176 bài đọc)
└── qa-visual/                    # Playwright E2E QA (verify_pg_flows.py — 17 luồng, verify_phan4_media_ai.py)
```

---

## 2. Các Học phần & Tính năng Hiện có

| Học phần | Quy mô Dữ liệu | Kiến trúc Giao diện & Công nghệ |
| --- | --- | --- |
| **Xác thực, Bảo mật & Đa người dùng** | JWT Access (15m) + HttpOnly Refresh Rotation (`auth.PHIEN_DANG_NHAP`) · `bcryptjs` cost 12 · Google OAuth 2.0 | Giao diện **Split-Screen 48/52** kèm linh vật **Origami Gogo**, nút Google đặt đầu form, cô lập dữ liệu 100% theo `req.user.email`, RBAC chặt `requireAdmin` + `helmet`, `rate-limit`, `zod`. |
| **Từ vựng TOEIC (SM-2)** | **81 bài · 3.563 từ** (`A1–B2`, **100% có Audio MP3 bản xứ** `/media/vocab/{id}.mp3`) | Hub 4 bìa Sổ tay (`/app/vocab`) → Trang từng cấp (`/app/vocab/pg-level/:lv`) → **Flashcard 3D SM-2** phát MP3 thật (fallback Web Speech mượt). |
| **Ngữ pháp TOEIC** | **64 chuyên đề** (**16 bài/cấp** A1–B2 · 5 nhóm/cấp) | Hub 4 bìa Sổ tay (`/app/grammar`) → Overview (`/app/grammar/pg-level/:lv`) → **Chi tiết công thức, 4 ô Bento ⇄ Mindmap ⇄ Thẻ 3D + 8 câu Part 5**. |
| **Đọc hiểu TOEIC & CEFR** | **176 bài · 436 câu hỏi** (`51 Part 6` + `65 Part 7` + `60 CEFR A1–B2`, **100% có Audio MP3 bản xứ**) | Kệ ngang phân tầng CEFR có nút trượt `<` `>` (`/app/reading`) → Trình đọc **Sky Blue Audio Player** phát MP3 bản xứ thật đồng bộ tốc độ `0.75×–1.25×` (`/app/reading/pg-:id`). |
| **Luyện viết 2 chế độ + LLM 3-API** | **8 kịch bản dịch song ngữ** & Essay/Email (`BAI_VIET`, `GOI_Y_SUA_LOI`) | **Translation Studio 2 cột** + **Essay Studio** (`BR-03` ≥ 50 từ, tự lưu 30s `NFR-05`), chấm qua **LLM Adapter 3 API** (`huggingface` / `ollama` / `groq`) + LRU Cache + fallback 0ms `local_rules`. |
| **Nghe & Nói + Whisper HF Local** | **12 bài TOEIC Listening Part 1–4** (đa giọng Nam/Nữ, 33 câu hỏi) · **176 đoạn Shadowing** · **8 Roleplay A1–B2** | **Paragraph Shadowing** chấm **`BR-04` 3 màu** (`matched/wrong/missing`), **Roleplay Studio**, **STT Adapter 3 API** (`local_hf` Whisper / `hf_api` / `groq` + Web Speech fallback) xử lý RAM-only (`NFR-04`), **Global Bell Timer (`UC-25`)**. |
| **Trung tâm Kiểm tra** | **15 đề TOEIC + 4 đề CEFR + 2.258 câu Part 5** | **Hub 2×2 Bento** + **5 trang con** + **Pre-Exam Briefing Modal** + **Phòng thi Toàn màn hình** (`/exam/:source/:id`). |
| **Admin Portal (`NFR-04`)** | CRUD 3.563 từ TOEIC PG · Xóa tạm 6s hoàn tác (`BR-06`) · Nhật ký `NHAT_KY_NOI_DUNG` (`NFR-07`) | Cổng cô lập hoàn toàn tại `/#/admin/login` (không dùng Google OAuth, không link chéo với trang học viên). |

---

## 3. Hướng dẫn chạy Local Dev (Windows PowerShell)

### Bước 1: Khởi chạy PostgreSQL 16 + Adminer bằng Docker
```powershell
Copy-Item .env.example .env -ErrorAction SilentlyContinue
docker compose up -d
```
- **PostgreSQL:** `127.0.0.1:5433` · DB: `linguago` · User: `linguago` · Pass: `linguago123`.
- **Adminer Web UI:** `http://localhost:8080`.
*(Nếu khởi tạo DB trắng lần đầu, nạp migrations, ETL & audio TTS theo hướng dẫn trong [database/README.md](database/README.md).)*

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

### Bước 4 (Tùy chọn — 0đ, không giới hạn quota): Bật Whisper Local (Hugging Face · Python 3.14)
```powershell
# Tạo môi trường ảo Python 3.14 (chỉ chạy 1 lần)
py -3.14 -m venv .venv
.\.venv\Scripts\pip.exe install -r requirements-ai.txt

# Khởi chạy microservice Whisper Local (cổng 8001)
.\.venv\Scripts\uvicorn.exe app:app --app-dir ai-services/whisper-stt --host 127.0.0.1 --port 8001
```
Sau đó đặt trong `.env` rồi khởi động lại Backend:
```dotenv
STT_PROVIDER=local_hf
HF_WHISPER_URL=http://127.0.0.1:8001/transcribe
```
*(Tương tự, có thể bật LLM/STT qua **Ollama Local**, **Groq Free Tier** hoặc **Hugging Face Inference API** chỉ bằng biến trong `.env.example` — mọi API key chỉ nằm ở Backend, không lưu ở trình duyệt.)*

### Bước 5: Mở trình duyệt
- **Đăng nhập / Đăng ký học viên:** `http://localhost:5173/#/login` · `http://localhost:5173/#/register`
- **Học viên:** `http://localhost:5173/#/app` *(tài khoản demo: `minhanh@gmail.com` / `Learner@123`)*
- **Quản trị nội dung:** `http://localhost:5173/#/admin/login` *(tài khoản demo: `admin@linguago.vn` / `Admin@123`)*

---

## 4. Kiểm thử tự động (Unit Tests · Postman/Newman · Playwright)

### A. Unit Test Backend (3 API STT/LLM, LRU Cache, Fallback & Dual Storage R2)
```powershell
cd backend
node --test tests/aiAdapters.test.js
```

### B. Unit Test Python 3.14 (Hugging Face Whisper STT & Kiểm toán 100% Audio URL 0×404)
```powershell
.\.venv\Scripts\pytest.exe -v ai-services/whisper-stt/tests/test_whisper_service.py database/tests/test_05_media_urls.py
```

### C. Kiểm thử REST API, Bảo mật RBAC & AI/Media bằng Postman (Newman CLI)
```powershell
cd backend
npx --yes newman run "postman/LinguaGo_Auth_Security_Suite.postman_collection.json"
npx --yes newman run "postman/LinguaGo_AI_Media_Suite.postman_collection.json"
npx --yes newman run "postman/LinguaGo_PostgreSQL_API.postman_collection.json" -e "postman/LinguaGo_Local.postman_environment.json"
```

### D. Kiểm thử Build TypeScript & Playwright E2E
```powershell
cd frontend; npm run build
cd ..\qa-visual; python verify_pg_flows.py; python verify_phan4_media_ai.py
```
