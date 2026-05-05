import db from '../db/client.js';

export const createServiceRequest = async (data) => {
  const result = await db.execute({
    sql: `INSERT INTO service_requests (name, phone, service_type, address, message, preferred_time)
          VALUES (?, ?, ?, ?, ?, ?) RETURNING *`,
    args: [data.name, data.phone, data.service_type, data.address || null, data.message || null, data.preferred_time || null],
  });
  return result.rows[0];
};

export const getServiceRequests = async ({ status, service_type, page = 1, limit = 20 } = {}) => {
  const conditions = [];
  const args = [];
  if (status) { conditions.push('status = ?'); args.push(status); }
  if (service_type) { conditions.push('service_type = ?'); args.push(service_type); }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const countResult = await db.execute({ sql: `SELECT COUNT(*) as total FROM service_requests ${where}`, args });
  const total = countResult.rows[0].total;
  const result = await db.execute({
    sql: `SELECT * FROM service_requests ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    args: [...args, limit, (page - 1) * limit],
  });
  return { requests: result.rows, total, page, limit };
};

export const updateServiceRequestStatus = async (id, status) => {
  const result = await db.execute({
    sql: `UPDATE service_requests SET status = ?, updated_at = datetime('now') WHERE id = ? RETURNING *`,
    args: [status, id],
  });
  return result.rows[0] || null;
};
