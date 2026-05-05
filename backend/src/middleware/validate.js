import { error } from '../utils/response.js';

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return error(res, 'Validation failed', 422, result.error.flatten().fieldErrors);
  }
  req.validated = result.data;
  next();
};
