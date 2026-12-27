import bcrypt from 'bcryptjs';
import { pool } from '../src/db/pool.js';

async function main() {
  const accounts = [
    { email: 'minhanh@gmail.com', password: process.env.SEED_LEARNER_PASSWORD || 'Learner@123' },
    { email: 'admin@linguago.vn', password: process.env.SEED_ADMIN_PASSWORD || 'Admin@123' },
  ];

  for (const acc of accounts) {
    const { rows } = await pool.query(
      `SELECT MaND, Email, MatKhauHash FROM public.NGUOI_DUNG WHERE LOWER(Email) = LOWER($1)`,
      [acc.email]
    );
    if (!rows.length) {
      console.log(`[SKIP] Account not found: ${acc.email}`);
      continue;
    }
    const currentHash = String(rows[0].matkhauhash || '');
    if (currentHash.startsWith('$2a$') || currentHash.startsWith('$2b$')) {
      console.log(`[OK] Already bcrypt-hashed: ${acc.email}`);
      continue;
    }
    const hash = await bcrypt.hash(acc.password, 12);
    await pool.query(
      `UPDATE public.NGUOI_DUNG SET MatKhauHash = $1 WHERE MaND = $2`,
      [hash, rows[0].mand]
    );
    console.log(`[UPDATED] Hashed password with bcrypt (cost 12) for: ${acc.email}`);
  }
  await pool.end();
}

main().catch((err) => {
  console.error('Failed to hash demo passwords:', err);
  process.exit(1);
});
