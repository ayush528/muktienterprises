import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import db from './client.js';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));

async function migrate() {
  console.log('Running schema migration...');
  const schema = readFileSync(join(__dirname, 'schema.sql'), 'utf8');
  const statements = schema.split(';').map((s) => s.trim()).filter(Boolean);

  for (const sql of statements) {
    try {
      await db.execute(sql);
    } catch (err) {
      if (!err.message?.includes('already exists')) {
        console.error('Migration error:', err.message, '\nSQL:', sql.slice(0, 100));
      }
    }
  }

  console.log('Migration complete.');
}

migrate().catch(console.error);
