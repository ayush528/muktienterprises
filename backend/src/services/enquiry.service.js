import db from '../db/client.js';

export const createEnquiry = async (data) => {
  const result = await db.execute({
    sql: 'INSERT INTO enquiries (name, phone, email, subject, message) VALUES (?, ?, ?, ?, ?) RETURNING *',
    args: [data.name, data.phone, data.email || null, data.subject || null, data.message],
  });
  return result.rows[0];
};

export const getEnquiries = async ({ status, page = 1, limit = 20 } = {}) => {
  const where = status ? 'WHERE status = ?' : '';
  const args = status ? [status] : [];
  const countResult = await db.execute({ sql: `SELECT COUNT(*) as total FROM enquiries ${where}`, args });
  const total = countResult.rows[0].total;
  const result = await db.execute({
    sql: `SELECT * FROM enquiries ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    args: [...args, limit, (page - 1) * limit],
  });
  return { enquiries: result.rows, total, page, limit };
};

export const updateEnquiryStatus = async (id, status) => {
  const result = await db.execute({
    sql: `UPDATE enquiries SET status = ?, updated_at = datetime('now') WHERE id = ? RETURNING *`,
    args: [status, id],
  });
  return result.rows[0] || null;
};
