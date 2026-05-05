export const success = (res, data, statusCode = 200) =>
  res.status(statusCode).json({ success: true, data });

export const error = (res, message, statusCode = 400, errors = null) =>
  res.status(statusCode).json({ success: false, message, ...(errors && { errors }) });

export const paginated = (res, data, total, page, limit) =>
  res.json({ success: true, data, pagination: { total, page, limit, pages: Math.ceil(total / limit) } });
