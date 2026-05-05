import db from '../db/client.js';

const resolveContentType = (value, type) => {
  if (type) return type;
  return value !== null && typeof value === 'object' ? 'json' : 'text';
};

const deserializeValue = (row) => {
  if (row.type !== 'json') return row.value;
  try {
    return JSON.parse(row.value || '{}');
  } catch {
    return {};
  }
};

export const getAllContent = async () => {
  const result = await db.execute('SELECT * FROM site_content ORDER BY key');
  const map = {};
  for (const row of result.rows) {
    map[row.key] = deserializeValue(row);
  }
  return map;
};

export const getContentByKey = async (key) => {
  const result = await db.execute({ sql: 'SELECT * FROM site_content WHERE key = ?', args: [key] });
  const row = result.rows[0];
  return row ? { ...row, parsed_value: deserializeValue(row) } : null;
};

export const upsertContent = async (key, value, type = null, label = null) => {
  const resolvedType = resolveContentType(value, type);
  const val = resolvedType === 'json' ? JSON.stringify(value ?? {}) : value;
  const result = await db.execute({
    sql: `INSERT INTO site_content (key, value, type, label) VALUES (?, ?, ?, ?)
          ON CONFLICT(key) DO UPDATE SET value = excluded.value, type = excluded.type,
          label = COALESCE(excluded.label, site_content.label), updated_at = datetime('now') RETURNING *`,
    args: [key, val, resolvedType, label],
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
