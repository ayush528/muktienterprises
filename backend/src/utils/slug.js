export const slugify = (text) =>
  text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');

export const uniqueSlug = async (db, table, text, excludeId = null) => {
  const base = slugify(text);
  let slug = base;
  let counter = 1;
  while (true) {
    const query = excludeId
      ? `SELECT id FROM ${table} WHERE slug = ? AND id != ?`
      : `SELECT id FROM ${table} WHERE slug = ?`;
    const args = excludeId ? [slug, excludeId] : [slug];
    const result = await db.execute({ sql: query, args });
    if (result.rows.length === 0) break;
    slug = `${base}-${counter++}`;
  }
  return slug;
};
