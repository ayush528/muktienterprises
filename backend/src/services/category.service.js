import db from '../db/client.js';
import { uniqueSlug } from '../utils/slug.js';

export const getAllCategories = async (includeInactive = false) => {
  const sql = includeInactive
    ? 'SELECT * FROM categories ORDER BY sort_order, name'
    : 'SELECT * FROM categories WHERE is_active = 1 ORDER BY sort_order, name';
  const result = await db.execute(sql);
  return result.rows;
};

export const getCategoryById = async (id) => {
  const result = await db.execute({ sql: 'SELECT * FROM categories WHERE id = ?', args: [id] });
  return result.rows[0] || null;
};

export const getCategoryBySlug = async (slug) => {
  const result = await db.execute({ sql: 'SELECT * FROM categories WHERE slug = ?', args: [slug] });
  return result.rows[0] || null;
};

export const createCategory = async (data) => {
  const slug = await uniqueSlug(db, 'categories', data.name);
  const result = await db.execute({
    sql: `INSERT INTO categories (name, slug, description, image_url, is_active, sort_order)
          VALUES (?, ?, ?, ?, ?, ?) RETURNING *`,
    args: [data.name, slug, data.description || null, data.image_url || null, data.is_active ? 1 : 0, data.sort_order || 0],
  });
  return result.rows[0];
};

export const updateCategory = async (id, data) => {
  const existing = await getCategoryById(id);
  if (!existing) return null;
  const slug = data.name ? await uniqueSlug(db, 'categories', data.name, id) : existing.slug;
  const result = await db.execute({
    sql: `UPDATE categories SET name = COALESCE(?, name), slug = ?, description = COALESCE(?, description),
          image_url = COALESCE(?, image_url), is_active = COALESCE(?, is_active),
          sort_order = COALESCE(?, sort_order), updated_at = datetime('now')
          WHERE id = ? RETURNING *`,
    args: [data.name || null, slug, data.description || null, data.image_url || null,
      data.is_active !== undefined ? (data.is_active ? 1 : 0) : null, data.sort_order ?? null, id],
  });
  return result.rows[0];
};

export const deleteCategory = async (id) => {
  const result = await db.execute({ sql: 'DELETE FROM categories WHERE id = ? RETURNING *', args: [id] });
  return result.rows[0] || null;
};
