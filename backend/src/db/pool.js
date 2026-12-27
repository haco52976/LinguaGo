import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import pg from 'pg';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load from linguago-web/.env first, fallback to backend/.env
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const { Pool } = pg;

// Tuned for NFR-06 (500 concurrent users behind Express async I/O)
export const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || 'postgresql://linguago:linguago123@127.0.0.1:5433/linguago',
  max: Number(process.env.PG_POOL_MAX) || 40,
  min: Number(process.env.PG_POOL_MIN) || 4,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
  statement_timeout: 15_000,
});

pool.on('error', (err) => {
  console.error(JSON.stringify({ ts: new Date().toISOString(), level: 'error', msg: 'pg_pool_idle_error', error: err.message }));
});

export async function checkDbHealth() {
  const { rows } = await pool.query(
    `SELECT COUNT(*)::int AS table_count
     FROM information_schema.tables
     WHERE table_schema = 'public' AND table_type = 'BASE TABLE'`
  );
  return {
    connected: true,
    tableCount: rows[0]?.table_count || 0,
    pool: {
      total: pool.totalCount,
      idle: pool.idleCount,
      waiting: pool.waitingCount,
    },
  };
}
