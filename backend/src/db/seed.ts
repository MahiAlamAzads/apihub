import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { getPool, closePool } from './pool.js';
import { runMigrations } from './migrate.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);

export async function seedDefaultData(): Promise<boolean> {
  const pool = getPool();
  const { rows } = await pool.query<{ count: string }>('SELECT COUNT(*)::text AS count FROM users');
  if (Number(rows[0]?.count ?? 0) > 0) {
    return false;
  }

  const userId = crypto.randomUUID();
  const keyId = crypto.randomUUID();
  const passwordHash = await bcrypt.hash('password123', 10);
  const defaultKey = 'aph_live_demo_apihub_free_key_2026';

  await pool.query(
    `INSERT INTO users (id, name, email, password_hash, plan)
     VALUES ($1, $2, $3, $4, 'free')
     ON CONFLICT (email) DO NOTHING`,
    [userId, 'Demo Developer', 'demo@apihub.dev', passwordHash]
  );

  await pool.query(
    `INSERT INTO api_keys (id, user_id, name, key, prefix, active, request_count)
     VALUES ($1, $2, $3, $4, $5, TRUE, 0)
     ON CONFLICT (key) DO NOTHING`,
    [keyId, userId, 'Default Free Key', defaultKey, defaultKey.slice(0, 15)]
  );

  return true;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  runMigrations()
    .then(() => seedDefaultData())
    .then((seeded) => {
      console.log(
        seeded
          ? 'Seeded default user (demo@apihub.dev / password123) and API key (aph_live_demo_apihub_free_key_2026).'
          : 'Database already has users. Skipping seed.'
      );
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exitCode = 1;
    })
    .finally(() => closePool());
}
