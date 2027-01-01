import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from './pool.js';
import { logger } from '../utils/logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIGRATIONS_DIR = process.env.MIGRATIONS_DIR
  ? path.resolve(process.env.MIGRATIONS_DIR)
  : path.resolve(__dirname, '../../..', 'database/migrations');

/**
 * Idempotent PostgreSQL startup migration runner.
 * Shares `auth.SCHEMA_MIGRATIONS` with `database/scripts/migrate.py`
 * (keeps `public` strictly at the 22 SRS tables).
 */
export async function runPendingMigrations() {
  let entries;
  try {
    entries = await fs.readdir(MIGRATIONS_DIR);
  } catch (err) {
    logger.warn('migrations_dir_unavailable', { dir: MIGRATIONS_DIR, error: err.message });
    return { applied: [] };
  }

  const sqlFiles = entries.filter((f) => f.endsWith('.sql')).sort();
  if (!sqlFiles.length) return { applied: [] };

  const client = await pool.connect();
  const newlyApplied = [];
  try {
    await client.query('CREATE SCHEMA IF NOT EXISTS auth;');
    await client.query(`
      CREATE TABLE IF NOT EXISTS auth.SCHEMA_MIGRATIONS (
        filename   VARCHAR(200) PRIMARY KEY,
        applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const { rows: existingRows } = await client.query(
      'SELECT filename FROM auth.SCHEMA_MIGRATIONS;'
    );
    const applied = new Set(existingRows.map((r) => r.filename));

    // Bootstrap tracking for pre-existing volumes that ran 001..004/006/007 via docker-entrypoint-initdb.d
    if (applied.size === 0) {
      const { rows: baseCheck } = await client.query(
        `SELECT
           EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema='public' AND table_name='nguoi_dung') AS has_001,
           EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='tu_vung' AND column_name='audiourl') AS has_002,
           EXISTS (SELECT 1 FROM information_schema.schemata WHERE schema_name='lotrinh') AS has_003,
           EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema='auth' AND table_name='phien_dang_nhap') AS has_004,
           EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='nguoi_hoc' AND column_name='tuychonui') AS has_006,
           (
             EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='bai_hoc' AND column_name='daxoatam')
             AND EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema='auth' AND table_name='dat_lai_mat_khau')
           ) AS has_007`
      );
      const flags = baseCheck[0] || {};
      const bootstrapMap = {
        '001_init_22_tables.sql': flags.has_001,
        '002_add_media_urls.sql': flags.has_002,
        '003_learning_path_units.sql': flags.has_003,
        '004_auth_security.sql': flags.has_004,
        '006_learner_ui_prefs.sql': flags.has_006,
        '007_p1_user_content_and_admin.sql': flags.has_007,
      };
      for (const file of sqlFiles) {
        if (bootstrapMap[file]) {
          await client.query(
            'INSERT INTO auth.SCHEMA_MIGRATIONS (filename) VALUES ($1) ON CONFLICT DO NOTHING;',
            [file]
          );
          applied.add(file);
        }
      }
    }

    for (const file of sqlFiles) {
      if (applied.has(file)) continue;

      // For data hygiene migrations (008, 010), only record once core courses exist
      if (file.startsWith('008_') || file.startsWith('010_')) {
        const { rows: khRows } = await client.query('SELECT COUNT(*)::int AS cnt FROM public.KHOA_HOC;');
        if (!khRows[0]?.cnt) {
          logger.info('migration_deferred_until_seeded', { file });
          continue;
        }
      }

      const fullPath = path.join(MIGRATIONS_DIR, file);
      const sql = await fs.readFile(fullPath, 'utf8');
      logger.info('migration_applying', { file });
      await client.query(sql);
      await client.query(
        'INSERT INTO auth.SCHEMA_MIGRATIONS (filename) VALUES ($1) ON CONFLICT DO NOTHING;',
        [file]
      );
      newlyApplied.push(file);
      logger.info('migration_applied', { file });
    }

    return { applied: newlyApplied };
  } catch (err) {
    logger.error('migration_failed', { error: err.message });
    throw err;
  } finally {
    client.release();
  }
}
