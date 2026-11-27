import 'dotenv/config';
import { Pool } from 'pg';

let pool: Pool | null = null;

export function getDatabaseUrl(): string {
  return process.env.DATABASE_URL || 'postgresql://mahi:1234@localhost:5432/apihub';
}

export function getPool(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: getDatabaseUrl(),
    });
  }
  return pool;
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
