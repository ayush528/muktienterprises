import db from '../db/client.js';

export const getAllContent = async () => {
  const result = await db.execute('SELECT * FROM site_content ORDER BY key');
  const map = {};
  for (const row of result.rows) {
    map[row.key] = row.type === 'json' ? JSON.parse(row.value || '{}') : row.value;
  }
  return map;
};

export const getContentByKey = async (key) => {
  const result = await db.execute({ sql: 'SELECT * FROM site_content WHERE key = ?', args: [key] });
  return result.rows[0] || null;
};

export const upsertContent = async (key, value, type = 'text', label = null) => {
  const val = typeof value === 'object' ? JSON.stringify(value) : value;
  const result = await db.execute({
    sql: `INSERT INTO site_content (key, value, type, label) VALUES (?, ?, ?, ?)
          ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now') RETURNING *`,
    args: [key, val, type, label],
  });
  return result.rows[0];
};

export const bulkUpsertContent = async (entries) => {
  const results = [];
  for (const [key, value] of Object.entries(entries)) {
    results.push(await upsertContent(key, value));
  }
  return results;
};
