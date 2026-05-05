import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { loginSchema } from '../validators/auth.validator.js';
import { validate } from '../middleware/validate.js';
import { authenticate } from '../middleware/auth.js';
import { loginAdmin } from '../services/auth.service.js';
import { success, error } from '../utils/response.js';
import { config } from '../config/index.js';

const router = Router();
const loginLimiter = rateLimit(config.rateLimit.login);

router.post('/login', loginLimiter, validate(loginSchema), async (req, res, next) => {
  try {
    const result = await loginAdmin(req.validated.username, req.validated.password);
    success(res, result);
  } catch (err) {
    error(res, err.message, 401);
  }
});

router.post('/logout', authenticate, (req, res) => success(res, { message: 'Logged out' }));

router.get('/me', authenticate, (req, res) => success(res, req.admin));

export default router;
