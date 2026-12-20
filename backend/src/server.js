import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/apiRoutes.js';
import { checkDbHealth } from './db/pool.js';
import { memoryRepository } from './repositories/memoryRepository.js';
import { pgRepository } from './repositories/pgRepository.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.use('/api', apiRoutes);

// Central error handler
app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error' });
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
