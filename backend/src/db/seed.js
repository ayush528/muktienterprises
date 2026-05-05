import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import db from './client.js';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));

async function seed() {
  console.log('Running seed...');
  const sql = readFileSync(join(__dirname, 'seed.sql'), 'utf8');
  const statements = sql.split(';').map((s) => s.trim()).filter(Boolean);

  for (const stmt of statements) {
    try {
      await db.execute(stmt);
    } catch (err) {
      console.warn('Seed skip:', err.message?.slice(0, 80));
    }
  }

  console.log('Seed complete.');
}

seed().catch(console.error);
