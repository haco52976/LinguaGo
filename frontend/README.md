# LinguaGo Frontend (Vite + React + TypeScript)

Ứng dụng giao diện người dùng (Presentation Layer) của **LinguaGo** với hệ thống thiết kế **Sky Notebook** (Light/Dark Mode, Responsive ≥ `360px`).

## Cấu trúc thư mục `src/`

```text
src/
├── app/                   # AppContext.tsx (state, toast, modal), AppRouter.tsx (HashRouter + Guards)
├── components/
│   ├── common/            # Icons.tsx, Illustrations.tsx (Topic/Grammar/Vocab SVG covers), AudioPlayer.tsx
│   └── layout/            # LearnerLayout.tsx (10-item Sidebar + Mobile 5-Tab + More Sheet)
├── features/
│   ├── vocab-sm2/         # ToeicBankPanel (4 cuốn), PgVocabLevelPage (81 bài), PgFlashcardRoom (3D SM-2)
│   ├── grammar/           # PgGrammarPanel (4 cuốn), PgGrammarLevelPage (16 bài + 5 nhóm), PgGrammarDetailView (4-Bento ⇄ Mindmap + 8 câu Part 5)
│   ├── reading/           # PgReadingPanel (176 bài Part 6–7 & CEFR), PgReadingReaderView (Audio Player + Glossary + Quiz)
│   ├── assessment/        # PgAssessmentPanel (16 đề thi + Kho 2.258 câu Part 5 phân trang)
│   └── admin/             # AdminPgToeicPanel (CRUD 3.563 từ PostgreSQL + Xóa tạm 6s + Audit Log)
├── pages/                 # public/, learner/, admin/
├── services/linguagoApi.ts # Axios client kết nối /api (Vite proxy -> http://localhost:3000)
├── styles/styles.css      # Sky Notebook Design System
├── types/linguago.ts      # TypeScript interfaces
└── utils/learningUtils.ts # SM-2 preview, Web Speech API (TTS), SFX, score grading
```

## Lệnh phát triển & build

```powershell
# Chạy Dev server (cổng 5173, tự proxy /api -> localhost:3000)
npm run dev -- --host 127.0.0.1 --port 5173

# Kiểm tra TypeScript & build production (dist/)
npm run build

# Đóng gói Docker production (Multi-stage Vite -> Nginx alpine)
docker build -t linguago-frontend .
```
