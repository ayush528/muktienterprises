import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db/client.js';
import { config } from '../config/index.js';

export const loginAdmin = async (username, password) => {
  const result = await db.execute({
    sql: 'SELECT * FROM admins WHERE username = ?',
    args: [username],
  });
  const admin = result.rows[0];
  if (!admin) throw new Error('Invalid credentials');
  const valid = await bcrypt.compare(password, admin.password_hash);
  if (!valid) throw new Error('Invalid credentials');
  const token = jwt.sign(
    { id: admin.id, username: admin.username },
    config.jwtSecret,
    { expiresIn: config.jwtExpiry }
  );
  return { token, admin: { id: admin.id, username: admin.username, email: admin.email } };
};
