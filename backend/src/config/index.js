export const config = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET || 'fallback-secret-change-in-prod',
  jwtExpiry: '7d',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  nodeEnv: process.env.NODE_ENV || 'development',
  rateLimit: {
    login: { windowMs: 15 * 60 * 1000, max: 20 },
    publicForms: { windowMs: 60 * 1000, max: 10 },
  },
};
