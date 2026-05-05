import { parse } from 'csv-parse/sync';
import db from '../db/client.js';
import { uniqueSlug } from '../utils/slug.js';

export const importProducts = async (csvBuffer, adminId) => {
  const records = parse(csvBuffer, { columns: true, skip_empty_lines: true, trim: true });
  const results = { total: records.length, success: 0, failed: 0, errors: [] };

  for (let i = 0; i < records.length; i++) {
    const row = records[i];
    const rowNum = i + 2;
    try {
      if (!row.name || !row.price) throw new Error('name and price are required');
      const price = Number.parseFloat(row.price);
      if (Number.isNaN(price) || price < 0) throw new Error('price must be a valid non-negative number');
      const stock = row.stock ? Number.parseInt(row.stock, 10) : 0;
      if (Number.isNaN(stock) || stock < 0) throw new Error('stock must be a valid non-negative integer');

      let categoryId = null;
      if (row.category) {
        const catResult = await db.execute({
          sql: 'SELECT id FROM categories WHERE name = ? OR slug = ?',
          args: [row.category, row.category.toLowerCase()],
        });
        if (catResult.rows[0]) categoryId = catResult.rows[0].id;
      }

      if (row.sku) {
        const existing = await db.execute({ sql: 'SELECT id FROM products WHERE sku = ?', args: [row.sku] });
        if (existing.rows[0]) throw new Error(`SKU "${row.sku}" already exists`);
      }

      const slug = await uniqueSlug(db, 'products', row.name);
      await db.execute({
        sql: `INSERT INTO products (name, slug, category_id, description, price, stock, unit, brand, sku, image_url, is_featured, is_active)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [row.name, slug, categoryId, row.description || null, price,
          stock, row.unit || 'piece', row.brand || null,
          row.sku || null, row.image_url || null,
          row.is_featured === 'true' || row.is_featured === '1' ? 1 : 0,
          row.is_active === 'false' || row.is_active === '0' ? 0 : 1],
      });
      results.success++;
    } catch (err) {
      results.failed++;
      results.errors.push({ row: rowNum, error: err.message });
    }
  }

  await db.execute({
    sql: 'INSERT INTO import_logs (filename, total_rows, success_rows, failed_rows, errors, imported_by) VALUES (?, ?, ?, ?, ?, ?)',
    args: ['import', results.total, results.success, results.failed, JSON.stringify(results.errors), adminId || null],
  });

  return results;
};
