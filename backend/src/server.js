import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/apiRoutes.js';
import { memoryRepository } from './repositories/memoryRepository.js';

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

// Background scheduler: reconcile 6s soft-delete queue every 2 seconds (BR-06)
setInterval(() => {
  memoryRepository.reconcileExpiredDeletes();
}, 2000);

app.listen(PORT, () => {
  console.log(`LinguaGo Mock Backend (3-Tier In-Memory) running on http://localhost:${PORT}`);
});
