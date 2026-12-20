# LinguaGo — Ứng Dụng Web Tự Học Ngoại Ngữ (Nhóm 17 · ĐH KHTN TP.HCM)

Hệ thống web tự học Tiếng Anh **CEFR A1–B2** (Desktop Web + Mobile Web responsive ≥ 360px) cùng **Cổng Quản trị nội dung** độc lập, xây dựng theo kiến trúc **3-Tầng** (*Presentation — Business — Data*).

## Cấu trúc dự án

```text
linguago-web/
├── frontend/          # Vite + React + TypeScript (Sky Notebook UI, Light/Dark, 3D Flip, Audio Player)
│   ├── Dockerfile     # Multi-stage: Node/Vite build -> Nginx production
│   └── nginx.conf     # SPA fallback + reverse proxy /api -> backend
├── backend/           # Node.js + Express (3-Tầng: routes -> controllers -> services/strategies -> repositories)
└── qa-visual/         # Script Playwright đối chiếu trực quan 46 màn hình (Desktop, Dark, Mobile, Admin)
```

## Chạy nhanh môi trường phát triển (Local Dev)

1. **Chạy Backend (cổng `3000`):**
   ```powershell
   cd backend
   npm install
   npm run dev
   ```
2. **Chạy Frontend (cổng `5173`):**
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```
3. Mở trình duyệt:
   - **Người học:** `http://localhost:5173/#/app`
   - **Quản trị nội dung:** `http://localhost:5173/#/admin/login`
