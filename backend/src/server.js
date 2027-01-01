import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cookieParser from 'cookie-parser';
import apiRoutes from './routes/apiRoutes.js';
import { checkDbHealth, pool } from './db/pool.js';
import { runPendingMigrations } from './db/runMigrations.js';
import { memoryRepository } from './repositories/memoryRepository.js';
import { pgRepository } from './repositories/pgRepository.js';
import { runStudyReminderSweep } from './services/reminderScheduler.js';
import { corsMiddleware, helmetMiddleware } from './middleware/securityMiddleware.js';
import { logger, requestLoggerMiddleware } from './utils/logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MEDIA_DIR = process.env.MEDIA_DIR
  ? path.resolve(process.env.MEDIA_DIR)
  : path.resolve(__dirname, '../..', 'database/media');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Behind Nginx / Caddy / Cloudflare reverse proxy (preserves real client IP & X-Forwarded-Proto)
app.set('trust proxy', 1);

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(cookieParser());
app.use(express.json({ limit: '5mb' }));
app.use(requestLoggerMiddleware);

// Dual-Storage Local Media Server (Dev/Self-host: /media/* -> database/media; Cloud Prod: MEDIA_BASE_URL -> Cloudflare R2)
app.use(
  '/media',
  (_req, res, next) => {
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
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
  if (status >= 500) {
    logger.error('unhandled_api_error', { status, message: err.message });
  }
  const message = status >= 500 && isProd ? 'Lỗi hệ thống, vui lòng thử lại sau.' : (err.message || 'Internal Server Error');
  res.status(status).json({ error: message });
});

// Background scheduler 1: reconcile 6s soft-delete queue in both Memory & PostgreSQL (BR-06)
const purgeTimer = setInterval(() => {
  memoryRepository.reconcileExpiredDeletes();
  pgRepository.purgeExpiredSoftDeletes().catch((err) => {
    logger.warn('purge_expired_soft_deletes_error', { error: err?.message || String(err) });
  });
}, 2000);
purgeTimer.unref?.();

// Background scheduler 2: UC-25 Study Reminder Timer (checks GioNhac vs HOAT_DONG_NGAY every 60s, max 2/day)
const reminderTimer = setInterval(() => {
  runStudyReminderSweep().catch(() => {});
}, 60_000);
reminderTimer.unref?.();

const server = app.listen(PORT, async () => {
  try {
    const mig = await runPendingMigrations();
    const db = await checkDbHealth();
    logger.info('server_started', {
      port: PORT,
      mediaDir: MEDIA_DIR,
      pgTables: db.tableCount,
      migrationsApplied: mig.applied,
    });
  } catch (err) {
    logger.warn('server_started_without_db', { port: PORT, error: err.message });
  }
});

// Graceful Shutdown (SIGTERM / SIGINT) — drains HTTP connections, clears timers, closes PG pool cleanly
let shuttingDown = false;
async function gracefulShutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info('shutdown_initiated', { signal });
  clearInterval(purgeTimer);
  clearInterval(reminderTimer);

  const forceExit = setTimeout(() => {
    logger.error('shutdown_forced_timeout');
    process.exit(1);
  }, 10_000);
  forceExit.unref?.();

  server.close(async () => {
    try {
      await pool.end();
      logger.info('shutdown_complete');
      process.exit(0);
    } catch (err) {
      logger.error('shutdown_pg_pool_error', { error: err.message });
      process.exit(1);
    }
  });
}

process.on('SIGTERM', () => void gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => void gracefulShutdown('SIGINT'));
