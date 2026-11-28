import { getPort } from './config/env.js';
import { createApp } from './app.js';
import { runMigrations } from './db/migrate.js';
import { seedDefaultData } from './db/seed.js';
import { closePool } from './db/pool.js';

const PORT = getPort();

async function start() {
  await runMigrations();
  await seedDefaultData();
  const app = createApp();

  const server = app.listen(PORT, () => {
    console.log(`APIHub backend running on http://localhost:${PORT}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await closePool();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((err) => {
  console.error('Failed to start APIHub backend:', err);
  process.exit(1);
});
