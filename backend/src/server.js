import express from 'express';
import cookieParser from 'cookie-parser';
import apiRoutes from './routes/apiRoutes.js';
import { checkDbHealth } from './db/pool.js';
import { memoryRepository } from './repositories/memoryRepository.js';
import { pgRepository } from './repositories/pgRepository.js';
import { corsMiddleware, helmetMiddleware } from './middleware/securityMiddleware.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(cookieParser());
app.use(express.json({ limit: '5mb' }));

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

app.listen(PORT, async () => {
  try {
    const db = await checkDbHealth();
    console.log(`LinguaGo Backend running on http://localhost:${PORT} | PostgreSQL connected (${db.tableCount} tables)`);
  } catch (err) {
    console.log(`LinguaGo Backend running on http://localhost:${PORT} | PostgreSQL unavailable: ${err.message}`);
  }
});
