import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import { error } from '../utils/response.js';

export const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return error(res, 'Unauthorized', 401);
  const token = authHeader.split(' ')[1];
  try {
    req.admin = jwt.verify(token, config.jwtSecret);
    next();
  } catch {
    return error(res, 'Invalid or expired token', 401);
  }
};
