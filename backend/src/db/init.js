import { createClient } from '@libsql/client';
import dotenv from 'dotenv';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const schemaPath = path.join(__dirname, 'schema.sql');
const seedPath = path.join(__dirname, 'seed.sql');
const shouldSeed = process.argv.includes('--seed');

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || !authToken) {
  console.error('Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN in environment.');
  process.exit(1);
}

const client = createClient({ url, authToken });

try {
  const schemaSql = await readFile(schemaPath, 'utf8');
  await client.executeMultiple(schemaSql);
  console.log('Schema initialized successfully.');

  if (shouldSeed) {
    const seedSql = await readFile(seedPath, 'utf8');
    await client.executeMultiple(seedSql);
    console.log('Seed data inserted successfully.');
  }

  console.log('Database initialization complete.');
} catch (error) {
  console.error('Database initialization failed.');
  console.error(error);
  process.exit(1);
} finally {
  await client.close();
}
