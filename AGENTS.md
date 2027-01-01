# AGENTS.md — LinguaGo Engineering & Architecture Guide

> **Mục đích:** Tài liệu chuẩn mực cho cả **AI Coding Agent** và **Lập trình viên** khi làm việc trên repository **LinguaGo** (`linguago-web`). Đọc tệp này trước khi sửa mã nguồn, tạo migration, thêm API hoặc chạy kiểm thử để nắm trọn kiến trúc, luồng dữ liệu, quy tắc nghiệp vụ (`BR-01`..`BR-06`) và các bẫy kỹ thuật cần tránh.

---

## 1. Tổng Quan Hệ Thống & Nguyên Tắc Bất Biến

**LinguaGo** là nền tảng web tự học Tiếng Anh (**TOEIC / CEFR A1–B2**) tích hợp **Cổng Quản trị Nội dung (Admin CMS)** độc lập, xây dựng theo kiến trúc **3-Tầng (Presentation — Business — Data)** trên **PostgreSQL 16**.

### Các bất biến kiến trúc (KHÔNG ĐƯỢC VI PHẠM)
1. **Chuẩn 22 bảng SRS trong schema `public`:** Tuyệt đối không thêm bảng tùy tiện vào `public`. Bảng bảo mật đặt trong schema `auth` (3 bảng); bảng chặng lộ trình và nội dung cá nhân đặt trong schema `lotrinh` (5 bảng).
2. **Cách ly đa người dùng (Multi-Tenant Isolation):** Mọi endpoint học tập (`/api/toeic/*`, `/api/grammar/*`, `/api/reading/*`, `/api/pg-writing/*`, `/api/sync/*`, `/api/features/*`) bắt buộc đi qua `requireAuth` và lọc dữ liệu theo `req.user.email` / `req.user.maND`. Không đọc/ghi trạng thái chung trên RAM giữa các user.
3. **Cổng Quản trị tách biệt (`NFR-04`):** Đường dẫn `/admin/login` và `/admin/*` tách hoàn toàn khỏi `/login` và `/app/*`; mọi API `/api/admin/*` bắt buộc đi qua `requireAuth` + `requireAdmin` (`VaiTro = 'QuanTriNoiDung'`). Admin không đăng nhập qua Google OAuth.
4. **Không lộ chi tiết kỹ thuật lên giao diện người học:** UI người học không hiển thị các chuỗi nội bộ kiểu *"PostgreSQL"*, *"22 bảng"*, *"In-Memory"*, mã seed nội bộ hay `devResetToken` ở môi trường Production.
5. **Bảo mật AI & Media:**
   - Mọi API key (Hugging Face, Groq, Google OAuth, JWT Secret) chỉ nằm ở Backend `.env`, tuyệt đối không đẩy vào Frontend (`VITE_*` chỉ chứa public config).
   - Âm thanh luyện nói (STT) chỉ xử lý trên **RAM** (`Buffer` / `io.BytesIO`), **không** lưu file ghi âm xuống ổ đĩa hoặc CSDL.
   - CSDL chỉ lưu đường dẫn tương đối `/media/...` (không lưu `BYTEA`), có thể chuyển sang Cloudflare R2/S3 qua biến `MEDIA_BASE_URL`.
6. **Múi giờ CSDL đồng nhất (`Asia/Ho_Chi_Minh`):** Các cột `TIMESTAMP` (không có timezone) phải tạo và so sánh hạn dùng **100% bằng đồng hồ PostgreSQL** (`CURRENT_TIMESTAMP + INTERVAL '...'` và `HetHanLuc <= CURRENT_TIMESTAMP`), **không** truyền `new Date()` từ Node.js (UTC) vào cột `TIMESTAMP WITHOUT TIME ZONE`.

---

## 2. Kiến Trúc Tổng Thể (System Architecture)

```mermaid
flowchart TB
    subgraph Client["Tầng Trình Bày — Presentation (Browser Desktop / Mobile 360px+)"]
        SPA["React 19 + TypeScript + Vite 8 SPA\n(BrowserRouter · React.lazy · Axios apiClient)"]
        WS["Web Speech API\n(Fallback TTS / STT)"]
    end

    subgraph Edge["Reverse Proxy & Static Gateway"]
        Caddy["Caddy HTTPS (Tùy chọn profile: https)\nLet's Encrypt TLS"]
        Nginx["Nginx Production (:8088)\nSPA Fallback · Security Headers · Gzip\nProxy /api/* & /media/*"]
    end

    subgraph Backend["Tầng Nghiệp Vụ — Business (Node.js 22 · Express 5 · :3001 prod / :3000 dev)"]
        MW["Middleware Chain\nHelmet · CORS · RateLimit · Zod · requireAuth · requireAdmin"]
        CTRL["Controllers\nauth · toeic · sync · feature · pgAdmin · learning · state"]
        SVC["Domain Services\nauthService · pronunciationScorer (BR-04)\ntranslationEvaluator · llmWritingAdapter · sttProviderAdapter"]
        JOBS["Background Jobs\nreminderScheduler (UC-25 · 60s)\npurgeExpiredSoftDeletes (BR-06 · 6s)"]
        REPO["Repositories (pg.Pool max=40)\npgRepository · pgSyncRepository\npgFeatureRepository · pgAdminRepository"]
    end

    subgraph Data["Tầng Dữ Liệu & Dịch Vụ Phụ Trợ"]
        PG[("PostgreSQL 16 (:5433)\npublic (22) · auth (3) · lotrinh (5)")]
        MEDIA["Dual Media Storage (/app/media)\nLocal Static | Cloudflare R2 / S3 (MEDIA_BASE_URL)"]
        STT["Whisper Local STT (:8001 · profile: ai)\nPython 3.14 · FastAPI · faster-whisper INT8 (RAM-only)"]
        EXT["External AI / OAuth (Tùy chọn)\nGoogle OAuth 2.0 · Hugging Face · Ollama · Groq"]
    end

    SPA -->|"HTTPS / HTTP"| Caddy --> Nginx
    SPA -->|"Dev (:5173) / Prod (:8088)"| Nginx
    SPA -.->|"Offline/Timeout Fallback"| WS
    Nginx -->|"/api/*"| MW
    Nginx -->|"/media/*"| MW
    MW --> CTRL --> SVC --> REPO --> PG
    CTRL --> REPO
    JOBS --> PG
    MW -->|"/media/* static"| MEDIA
    SVC -->|"STT Adapter (timeout <= 3s)"| STT
    SVC -->|"LLM / OAuth"| EXT
```

---

## 3. Các Luồng Dữ Liệu Cốt Lõi (Data Architecture & Flows)

### 3.1. Luồng Dữ Liệu Học Liệu (Medallion ETL & Media Pipeline)

```mermaid
flowchart LR
    subgraph Bronze["Bronze Layer (Raw Sources — gitignored)"]
        B1["Từ vựng TOEIC / NGSL / CEFR-J\n(CSV / JSON)"]
        B2["Ngữ pháp CEFR A1-B2 & Part 5\n(64 chủ đề · 2.258 câu)"]
        B3["Đọc hiểu CEFR & TOEIC Part 6-7\n(176 bài đọc)"]
        B4["Kịch bản Nghe TOEIC Part 1-4\n(12 bài hội thoại / thông báo)"]
    end

    subgraph Silver["Silver Layer (Normalize & QA Gates)"]
        S1["etl_01..03 + normalize_vocab_reading_titles.py\nKhử trùng · Gán CEFR · Chuẩn hóa tiêu đề"]
        S2["normalize_ipa_data.py\nLọc IPA bẩn (/A/, ɳ, khoảng trắng dư) · Font Noto Sans"]
        S3["Media Pipeline (Python 3.14)\nedge-tts + ffmpeg (MP3) · SDXL-Turbo (176 WebP covers)"]
        S4["Pytest Data Gates (test_01..test_07)\nKiểm định Schema · Media 0x404 · IPA 100% sạch"]
    end

    subgraph Gold["Gold Layer (PostgreSQL 16 + Static Media)"]
        G1[("Migrations 001..008 + Seeds 001..005\n3.563 từ · 81 bộ · 64 ngữ pháp\n176 đọc hiểu · 12 nghe · 2.291 câu hỏi")]
        G2["Media Volume (/media/*)\nlistening/ (12 MP3 · 2.82 MB)\nreading-covers/ (176 WebP · 7.85 MB)\nvocab/ & reading/ TTS (tùy chọn R2)"]
    end

    B1 & B2 & B3 & B4 --> S1 --> S2 --> S4 --> G1
    B3 & B4 --> S3 --> S4 --> G2
    G1 -.->|"Chỉ lưu đường dẫn /media/..."| G2
```

### 3.2. Luồng Xác Thực, Phân Quyền & Làm Mới Phiên (`Auth Lifecycle`)

```mermaid
sequenceDiagram
    autonumber
    participant U as Frontend SPA (apiClient.ts)
    participant N as Nginx (:8088)
    participant A as authController & authService
    participant DB as PostgreSQL (public + auth)

    Note over U,DB: 1. Đăng nhập Học viên (/login) hoặc Quản trị (/admin/login)
    U->>N: POST /api/auth/login (hoặc /api/auth/admin/login | /api/auth/google)
    N->>A: RateLimit (skipSuccessfulRequests) + Zod validateBody
    A->>DB: Kiểm tra NGUOI_DUNG (bcryptjs cost 12, VaiTro, TrangThai)
    A->>DB: INSERT auth.PHIEN_DANG_NHAP (TokenHash SHA-256, CURRENT_TIMESTAMP + 7 days)
    A-->>U: 200 { accessToken (JWT 15m), user, state } + Set-Cookie: lg_refresh (HttpOnly, Lax)

    Note over U,DB: 2. Tự động xoay vòng phiên khi Access Token hết hạn / F5
    U->>A: POST /api/auth/refresh (kèm cookie lg_refresh)
    alt Không có cookie + ?silent=1 (khách vãng lai)
        A-->>U: 200 { authenticated: false, accessToken: null }
    else Có cookie nhưng đã thu hồi / hết hạn (Replay Attack)
        A-->>U: Clear-Cookie + 401 Unauthorized
    else Cookie hợp lệ (DaThuHoi=FALSE AND HetHanLuc > CURRENT_TIMESTAMP)
        A->>DB: Thu hồi phiên cũ (DaThuHoi=TRUE) & tạo phiên mới (Rotation)
        A-->>U: 200 { authenticated: true, accessToken, user, state } + Set-Cookie mới
    end

    Note over U,DB: 3. Gọi API nghiệp vụ đa người dùng
    U->>A: GET /api/sync/overview (Authorization: Bearer <JWT>)
    A->>DB: requireAuth giải mã maND/email -> truy vấn cô lập theo MaND
    A-->>U: 200 JSON (chỉ dữ liệu của user hiện tại)
```

### 3.3. Luồng Nghiệp Vụ Học Tập & 6 Quy Tắc Cốt Lõi (`BR-01` → `BR-06`)

```mermaid
flowchart TD
    Learner["Học viên đã đăng nhập (MaND)"]

    Learner -->|"Lật thẻ 3D · q = 1,3,4,5"| V["Từ vựng SM-2 (BR-01)\nPOST /api/toeic/vocab/:id/rate\nCập nhật EF, SoLanLap, NgayOnTiepTheo"]
    Learner -->|"Hoàn thành Ngữ pháp / Đọc hiểu"| L["Tiến độ bài học\nTIEN_DO_BAI_HOC (HoanThanh, DiemCaoNhat)"]
    Learner -->|"Tự lưu 30s (NFR-05) · Nộp >= 50 từ"| W["Luyện viết (BR-03)\nBAI_VIET (BanNhap -> DaNop)\nGOI_Y_SUA_LOI (DaApDung=TRUE)\n*Dừng auto-save sau khi DaNop*"]
    Learner -->|"Shadowing / Roleplay / STT"| S["Chấm phát âm (BR-04)\nscorePronunciationBR04 (3 trạng thái)\nRAM-only STT -> LUOT_LUYEN_NOI"]
    Learner -->|"Thi Full-Screen / Quick Quiz 5 câu"| E["Kiểm tra & Sổ lỗi sai\nLUOT_LAM_BAI + CHI_TIET_TRA_LOI\n(Cảnh báo câu chưa làm trước khi nộp)"]

    V & L & W & S & E -->|"Cộng phút học & thẻ ôn"| DAY["HOAT_DONG_NGAY (BR-05)\nDatMucTieu = (SoPhutHoc >= MucTieuPhut)\nsyncLearnerStreak() -> NGUOI_HOC.ChuoiNgay"]
    DAY --> SYNC["Tầng Đồng Bộ Thực (pgSyncRepository)\n/api/sync/overview · /path · /progress · /reminders"]

    Admin["Quản trị nội dung (/admin)"] -->|"CRUD Từ vựng · Bài học · Câu hỏi"| CMS["Admin CMS (BR-02 & BR-06)\nKiểm tra 4 phương án / 1 đáp án đúng\nXóa tạm 6s (Hoàn tác) -> Xóa hẳn\nTự ghi NHAT_KY_NOI_DUNG (NFR-07)"]
```

---

## 4. Mô Hình Dữ Liệu PostgreSQL 16 (30 Bảng / 3 Schema)

```mermaid
erDiagram
    NGUOI_DUNG ||--o| NGUOI_HOC : "1-1 learner"
    NGUOI_DUNG ||--o| QUAN_TRI_NOI_DUNG : "1-1 admin"
    NGUOI_DUNG ||--o{ PHIEN_DANG_NHAP : "auth sessions"
    NGUOI_DUNG ||--o{ DAT_LAI_MAT_KHAU : "auth reset tokens"
    NGUOI_DUNG ||--o{ NOI_DUNG_CA_NHAN : "lotrinh custom items"

    NGON_NGU ||--o{ KHOA_HOC : "has courses"
    NGON_NGU ||--o{ BO_TU_VUNG : "has decks"
    KHOA_HOC ||--o{ BAI_HOC : "has lessons"
    BO_TU_VUNG ||--o{ TU_VUNG : "contains words"

    NGUOI_DUNG ||--o{ TIEN_DO_TU_VUNG_SM2 : "BR-01"
    TU_VUNG ||--o{ TIEN_DO_TU_VUNG_SM2 : "tracked"
    NGUOI_DUNG ||--o{ TIEN_DO_BAI_HOC : "lesson progress"
    BAI_HOC ||--o{ TIEN_DO_BAI_HOC : "tracked"

    NGUOI_DUNG ||--o{ BAI_VIET : "BR-03 essays"
    BAI_VIET ||--o{ GOI_Y_SUA_LOI : "AI suggestions"
    NGUOI_DUNG ||--o{ LUOT_LUYEN_NOI : "BR-04 speaking"

    BAI_KIEM_TRA ||--o{ BAI_KIEM_TRA_CAU_HOI : "maps"
    CAU_HOI ||--o{ BAI_KIEM_TRA_CAU_HOI : "included in"
    CAU_HOI ||--o{ PHUONG_AN : "BR-02 (4 opts, 1 right)"
    NGUOI_DUNG ||--o{ LUOT_LAM_BAI : "exam attempts"
    BAI_KIEM_TRA ||--o{ LUOT_LAM_BAI : "taken"
    LUOT_LAM_BAI ||--o{ CHI_TIET_TRA_LOI : "answers"

    NGUOI_DUNG ||--o{ HOAT_DONG_NGAY : "BR-05 streak"
    NGUOI_DUNG ||--o{ THONG_BAO_NHAC_NHO : "UC-25 reminders"
    NGUOI_DUNG ||--o{ NHAT_KY_NOI_DUNG : "NFR-07 audit"

    CHANG_LO_TRINH ||--o{ CHANG_BO_TU : "lotrinh"
    CHANG_LO_TRINH ||--o{ CHANG_BAI_HOC : "lotrinh"
    CHANG_LO_TRINH ||--o{ CHANG_KIEM_TRA : "lotrinh"
```

### Danh mục chính xác 30 bảng theo Schema
- **`public` (22 bảng chuẩn SRS):**
  - *Danh tính:* `NGUOI_DUNG`, `NGUOI_HOC`, `QUAN_TRI_NOI_DUNG`, `NGON_NGU`
  - *Học liệu:* `KHOA_HOC`, `BAI_HOC`, `BO_TU_VUNG`, `TU_VUNG`, `CAU_HOI`, `PHUONG_AN`, `BAI_KIEM_TRA`, `BAI_KIEM_TRA_CAU_HOI`
  - *Tiến độ & Tương tác:* `TIEN_DO_TU_VUNG_SM2`, `TIEN_DO_BAI_HOC`, `BAI_VIET`, `GOI_Y_SUA_LOI`, `LUOT_LUYEN_NOI`, `LUOT_LAM_BAI`, `CHI_TIET_TRA_LOI`, `HOAT_DONG_NGAY`
  - *Vận hành:* `THONG_BAO_NHAC_NHO`, `NHAT_KY_NOI_DUNG`
- **`auth` (3 bảng bảo mật & migration):** `PHIEN_DANG_NHAP`, `DAT_LAI_MAT_KHAU`, `SCHEMA_MIGRATIONS`
- **`lotrinh` (5 bảng lộ trình & nội dung cá nhân):** `CHANG_LO_TRINH`, `CHANG_BO_TU`, `CHANG_BAI_HOC`, `CHANG_KIEM_TRA`, `NOI_DUNG_CA_NHAN`

---

## 5. Bản Đồ Mã Nguồn & Routing (Codebase Map)

### 5.1. Frontend SPA (`frontend/src/`)
| Đường dẫn | Mục đích & Guard | Tệp chính |
|---|---|---|
| `/`, `/login`, `/register` | Công khai (Landing, Đăng nhập/Google OAuth, Quên mật khẩu) | `pages/public/*` |
| `/admin/login`, `/admin/*` | Cổng Quản trị (`AdminGuard`: chỉ `role === 'admin'`) | `pages/admin/AdminLoginPage.tsx`, `AdminPortalPage.tsx`, `features/admin/AdminPgPanels.tsx`, `AdminPgToeicPanel.tsx` |
| `/app`, `/app/path/:level?` | Tổng quan & Lộ trình A1–B2 (`LearnerGuard`) | `pages/learner/OverviewPage.tsx`, `PathPage.tsx` |
| `/app/vocab/:mode?/:id?` | Sổ tay Từ vựng 4 cuốn A1–B2, Flashcard 3D SM-2, IPA `Noto Sans` | `pages/learner/VocabPage.tsx`, `features/vocab-sm2/*` |
| `/app/grammar/:mode?/:id?` | Sổ tay Ngữ pháp 64 chuyên đề, 4-Bento, Mindmap, Sơ đồ SVG | `pages/learner/GrammarPage.tsx`, `features/grammar/*`, `components/common/GrammarTimelineSvg.tsx` |
| `/app/reading/:articleId?` | 176 bài đọc hiểu + Read-Along + Glossary tra nhanh + Bài cá nhân | `pages/learner/ReadingPage.tsx`, `features/reading/*` |
| `/app/writing/:promptId?` | Luyện dịch câu AI + Essay Studio (`>= 50 từ`, auto-save 30s) + Lịch sử | `pages/learner/WritingPage.tsx`, `features/writing/TranslationStudio.tsx` |
| `/app/listen-speak/:mode?/:id?` | Nghe TOEIC Part 1–4 (`unit`), Shadowing (`stt`), Roleplay (`roleplay`), Dictation | `pages/learner/ListenSpeakPage.tsx`, `features/listen-speak/*`, `services/sttAdapter.ts` |
| `/app/assessment/*`, `/exam/:source/:testId` | Trung tâm Kiểm tra, Sổ lỗi sai, Phòng thi toàn màn hình (`ExamGuard`) | `pages/learner/AssessmentPage.tsx`, `features/assessment/FullScreenExamRoom.tsx`, `MistakeNotebook.tsx` |
| `/app/progress`, `/app/profile` | Thống kê 30 ngày, Xuất báo cáo PDF, Hồ sơ, Đổi mật khẩu, Xóa tài khoản | `pages/learner/ProgressPage.tsx`, `ProfilePage.tsx` |

### 5.2. Backend Express (`backend/src/`)
| Tầng | Tệp | Trách nhiệm |
|---|---|---|
| **Routes & Middleware** | `routes/apiRoutes.js`, `middleware/authMiddleware.js`, `middleware/securityMiddleware.js` | Khai báo toàn bộ REST API, Zod validation, Rate-Limit, CORS, Helmet, JWT & RBAC |
| **Core PG Repository** | `repositories/pgRepository.js` | Từ vựng SM-2, Ngữ pháp, Đọc hiểu, Viết (`BAI_VIET` + `GOI_Y_SUA_LOI`), Nghe TOEIC, Kiểm tra, Xóa tạm từ vựng + `purgeExpiredSoftDeletes` |
| **Sync Repository** | `repositories/pgSyncRepository.js` | Đồng bộ thực `/api/sync/overview`, `/path`, `/progress`, `/speaking-log`, `/reminders` (`snooze`, `click-study`), `syncLearnerStreak` |
| **Feature Repository** | `repositories/pgFeatureRepository.js` | Chi tiết bài viết (kiểm tra sở hữu chống IDOR), Sổ lỗi sai, Tìm kiếm toàn cục, Placement Test, Bookmark từ |
| **Admin PG Repository** | `repositories/pgAdminRepository.js` | KPI `/api/admin/pg/stats`, CRUD Khóa học / Bài học / Câu hỏi (BR-02 & BR-06 6s), Quản lý User, Quét nhắc học thủ công |
| **Services** | `services/authService.js`, `pronunciationScorer.js`, `sttProviderAdapter.js`, `llmWritingAdapter.js`, `translationEvaluator.js`, `reminderScheduler.js` | Auth/OAuth/Reset Password, BR-04 Word Alignment, 3-API STT/LLM Adapters + fallback cục bộ, Cron nhắc học 60s |

### 5.3. Database Migrations & Seeds (`database/`)
- **Migrations (`database/migrations/`):**
  - `001_init_22_tables.sql` — Khởi tạo 22 bảng chuẩn SRS (`public`)
  - `002_add_media_urls.sql` — Bổ sung `AudioURL`, `HinhAnhURL`
  - `003_learning_path_units.sql` — Schema `lotrinh` (chặng học A1–B2)
  - `004_auth_security.sql` — Schema `auth` (`PHIEN_DANG_NHAP`, `AuthProvider`, `GoogleSub`)
  - `006_learner_ui_prefs.sql` — `NGUOI_HOC.TuyChonUI` (JSONB cho Dark mode, tốc độ đọc, cỡ chữ)
  - `007_p1_user_content_and_admin.sql` — `DaXoaTam` cho `BAI_HOC`/`CAU_HOI`, seed Quiz 5 câu, `auth.DAT_LAI_MAT_KHAU`, `lotrinh.NOI_DUNG_CA_NHAN`
  - *(Đang triển khai)* `008_data_hygiene_and_media.sql` — Ẩn stub Nghe `MaBH = 4`, chèn idempotent 12 bài Nghe TOEIC, chuẩn hóa IPA, backfill `HinhAnhURL` 176 bài đọc, sửa nghĩa `"supplies"`
- **Seeds (`database/seeds/`):** `001_seed_core_linguago.sql` → `005_seed_reading_bank.sql`
- **Media (`database/media/`):** Mount read-only vào Backend container tại `/app/media` và serve qua Nginx `/media/*` với header `X-Content-Type-Options: nosniff`.

---

## 6. Bẫy Kỹ Thuật Đã Gặp & Quy Ước Bắt Buộc Cho Agent

1. **PowerShell 5.1 trên Windows:** Luôn dùng `;` và kiểm tra `$LASTEXITCODE` (không dùng `&&` hoặc `||` của bash; không dùng `head`, `tail`, `rm -rf`, `grep`).
2. **Môi trường kiểm thử chuẩn là Docker Production (`http://localhost:8088`):**
   - Không kết luận PASS chỉ dựa trên Vite Dev (`:5173`), vì Production có `NODE_ENV=production`, `BrowserRouter` qua Nginx fallback, `/media/*` proxy, `rateLimit` chặt hơn (`admin: 5`, `auth: 25`), và ẩn `devResetToken`.
3. **Không trộn múi giờ Node UTC với PostgreSQL `TIMESTAMP`:** Mọi câu SQL lưu/kiểm tra `HetHanLuc` trong `auth.*` phải dùng `CURRENT_TIMESTAMP` của PostgreSQL.
4. **Auto-Save & Regex trong `WritingPage.tsx`:**
   - Timer 30s phải kiểm tra trạng thái đã nộp (`isSubmitted`) + kiểm tra thay đổi thực (`dirty`), không bao giờ gửi `BanNhap` cho bài đã `DaNop`.
   - Khi áp dụng gợi ý sửa lỗi, luôn dùng ranh giới từ `\b` có điều kiện và callback `() => fix` để không biến `"this"` thành `"thIs"` khi sửa `"i" -> "I"`.
5. **Không nuốt lỗi ngầm bằng `catch {}` trên trang dữ liệu:** Ví dụ `AdminPortalPage` phải hiện banner lỗi + nút *"Thử lại"* thay vì hiển thị giả số `0`.
6. **Responsive Mobile (`360×800`, `NFR-02`):** Mọi container card/bento/hero phải có `min-width: 0; max-width: 100%`; trên màn hình `<= 640px`, `.btn` và `.badge` phải cho phép xuống dòng (`white-space: normal`) để không cắt tràn ngang.
7. **Đồng bộ DB khi thay đổi Migration/Seed:** `docker-entrypoint-initdb.d` chỉ chạy khi volume PostgreSQL trống. Vì vậy mọi migration mới phải **idempotent** và chạy tự động qua trình chạy migration phía Backend (`runMigrations.js` / `migrate.py`) để không làm lệch DB giữa các thành viên.

---

## 7. Cổng Kiểm Định Bắt Buộc Sau Khi Sửa Mã Nguồn (Verification Gates)

Chạy đầy đủ các lệnh phù hợp với phạm vi thay đổi (Windows PowerShell):

```powershell
# 1. Frontend Lint & Build
cd d:\Project\Software_Final\linguago-web\frontend; npx oxlint --quiet; npm run build

# 2. Backend Unit & API Integration Tests
cd d:\Project\Software_Final\linguago-web\backend; npm test

# 3. Database, Media & IPA Pytest Gates
cd d:\Project\Software_Final\linguago-web; .\.venv\Scripts\pytest.exe -q database/tests/ ai-services/whisper-stt/tests/

# 4. Rebuild & Verify Production Docker Stack (:8088)
cd d:\Project\Software_Final\linguago-web; docker compose -f docker-compose.prod.yml up -d --build
Invoke-RestMethod http://127.0.0.1:8088/api/health

# 5. Playwright E2E Regression trên :8088
$env:TEST_FRONTEND_URL="http://127.0.0.1:8088"; $env:TEST_API_BASE="http://127.0.0.1:8088/api"; python frontend/e2e/regression_p0_p1.py

# 6. NFR-01 & NFR-06 Load Test (500 concurrent requests, p95 <= 2000ms)
node backend/tests/loadTestNfr06.mjs http://127.0.0.1:8088 500
```
