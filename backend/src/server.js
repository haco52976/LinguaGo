import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cookieParser from 'cookie-parser';
import apiRoutes from './routes/apiRoutes.js';
import { checkDbHealth } from './db/pool.js';
import { memoryRepository } from './repositories/memoryRepository.js';
import { pgRepository } from './repositories/pgRepository.js';
import { runStudyReminderSweep } from './services/reminderScheduler.js';
import { corsMiddleware, helmetMiddleware } from './middleware/securityMiddleware.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MEDIA_DIR = path.resolve(__dirname, '../..', 'database/media');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(cookieParser());
app.use(express.json({ limit: '5mb' }));

// Dual-Storage Local Media Server (Dev: /media/* -> database/media; Prod: swap via MEDIA_BASE_URL -> Cloudflare R2)
app.use(
  '/media',
  (_req, res, next) => {
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    next();
  },
  express.static(MEDIA_DIR, { maxAge: '30d', fallthrough: false }),
  (err, _req, res, next) => {
    if (err && (err.status === 404 || err.code === 'ENOENT')) {
      return res.status(404).json({ error: 'Không tìm thấy tệp media.' });
    }
    return next(err);
  }
);

app.use('/api', apiRoutes);

// Central error handler (never leaks raw SQL internals in production)
app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  const isProd = process.env.NODE_ENV === 'production';
  const message = status >= 500 && isProd ? 'Lỗi hệ thống, vui lòng thử lại sau.' : (err.message || 'Internal Server Error');
  res.status(status).json({ error: message });
});

// Background scheduler: reconcile 6s soft-delete queue in both Memory & PostgreSQL (BR-06)
setInterval(() => {
  memoryRepository.reconcileExpiredDeletes();
  pgRepository.purgeExpiredSoftDeletes().catch(() => {});
}, 2000);

// Background scheduler: UC-25 Study Reminder Timer (checks GioNhac vs HOAT_DONG_NGAY every 60s, max 2/day)
setInterval(() => {
  runStudyReminderSweep().catch(() => {});
}, 60_000);

app.listen(PORT, async () => {
  try {
    const db = await checkDbHealth();
    console.log(`LinguaGo Backend running on http://localhost:${PORT} | PostgreSQL connected (${db.tableCount} tables)`);
  } catch (err) {
    console.log(`LinguaGo Backend running on http://localhost:${PORT} | PostgreSQL unavailable: ${err.message}`);
  }
});
