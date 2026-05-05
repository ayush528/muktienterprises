import db from '../db/client.js';
import { uniqueSlug } from '../utils/slug.js';

export const getProducts = async ({ category, search, featured, active = true, page = 1, limit = 20 } = {}) => {
  const conditions = [];
  const args = [];
  if (active) { conditions.push('p.is_active = 1'); }
  if (category) { conditions.push('c.slug = ?'); args.push(category); }
  if (featured) { conditions.push('p.is_featured = 1'); }
  if (search) { conditions.push('(p.name LIKE ? OR p.description LIKE ? OR p.brand LIKE ?)'); args.push(`%${search}%`, `%${search}%`, `%${search}%`); }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const offset = (page - 1) * limit;

  const countResult = await db.execute({
    sql: `SELECT COUNT(*) as total FROM products p LEFT JOIN categories c ON p.category_id = c.id ${where}`,
    args,
  });
  const total = countResult.rows[0].total;

  const result = await db.execute({
    sql: `SELECT p.*, c.name as category_name, c.slug as category_slug
          FROM products p LEFT JOIN categories c ON p.category_id = c.id
          ${where} ORDER BY p.created_at DESC LIMIT ? OFFSET ?`,
    args: [...args, limit, offset],
  });
  return { products: result.rows, total, page, limit };
};

export const getProductBySlug = async (slug) => {
  const result = await db.execute({
    sql: `SELECT p.*, c.name as category_name, c.slug as category_slug
          FROM products p LEFT JOIN categories c ON p.category_id = c.id
          WHERE p.slug = ? AND p.is_active = 1`,
    args: [slug],
  });
  return result.rows[0] || null;
};

export const getProductById = async (id) => {
  const result = await db.execute({
    sql: `SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = ?`,
    args: [id],
  });
  return result.rows[0] || null;
};

export const createProduct = async (data) => {
  const slug = await uniqueSlug(db, 'products', data.name);
  const result = await db.execute({
    sql: `INSERT INTO products (name, slug, category_id, description, price, stock, unit, brand, sku, image_url, is_featured, is_active)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`,
    args: [data.name, slug, data.category_id || null, data.description || null, data.price, data.stock ?? 0,
      data.unit || 'piece', data.brand || null, data.sku || null, data.image_url || null,
      data.is_featured ? 1 : 0, data.is_active !== false ? 1 : 0],
  });
  return result.rows[0];
};

export const updateProduct = async (id, data) => {
  const existing = await getProductById(id);
  if (!existing) return null;
  const slug = data.name ? await uniqueSlug(db, 'products', data.name, id) : existing.slug;
  const result = await db.execute({
    sql: `UPDATE products SET name = COALESCE(?, name), slug = ?, category_id = COALESCE(?, category_id),
          description = COALESCE(?, description), price = COALESCE(?, price), stock = COALESCE(?, stock),
          unit = COALESCE(?, unit), brand = COALESCE(?, brand), sku = COALESCE(?, sku),
          image_url = COALESCE(?, image_url), is_featured = COALESCE(?, is_featured),
          is_active = COALESCE(?, is_active), updated_at = datetime('now')
          WHERE id = ? RETURNING *`,
    args: [data.name || null, slug, data.category_id !== undefined ? data.category_id : null,
      data.description || null, data.price !== undefined ? data.price : null,
      data.stock !== undefined ? data.stock : null, data.unit || null, data.brand || null,
      data.sku || null, data.image_url || null,
      data.is_featured !== undefined ? (data.is_featured ? 1 : 0) : null,
      data.is_active !== undefined ? (data.is_active ? 1 : 0) : null, id],
  });
  return result.rows[0];
};

export const deleteProduct = async (id) => {
  const result = await db.execute({ sql: 'DELETE FROM products WHERE id = ? RETURNING *', args: [id] });
  return result.rows[0] || null;
};
