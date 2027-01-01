import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://127.0.0.1:5173,http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

export const helmetMiddleware = helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
});

export const corsMiddleware = cors((req, callback) => {
  const origin = req.headers.origin;
  const host = req.headers.host;
  const proto = String(req.headers['x-forwarded-proto'] || req.protocol || 'http').split(',')[0].trim();
  const sameOrigin = Boolean(origin && host && (origin === `${proto}://${host}` || origin === `http://${host}` || origin === `https://${host}`));

  // Allow non-browser clients (Postman/curl), same-origin reverse-proxy requests, or whitelisted origins
  if (!origin || sameOrigin || allowedOrigins.includes(origin)) {
    return callback(null, { origin: true, credentials: true });
  }
  return callback(Object.assign(new Error('CORS origin not allowed.'), { status: 403 }));
});

const isProd = process.env.NODE_ENV === 'production';

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isProd ? 25 : 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Quá nhiều yêu cầu xác thực. Vui lòng thử lại sau 15 phút.' },
});

export const refreshRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isProd ? 240 : 600,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Quá nhiều yêu cầu làm mới phiên. Vui lòng thử lại sau ít phút.' },
});

export const adminLoginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isProd ? 5 : 40,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Tài khoản quản trị tạm khóa do nhập sai nhiều lần. Vui lòng thử lại sau 15 phút.' },
});

export function validateBody(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      return res.status(400).json({
        error: first?.message || 'Dữ liệu đầu vào không hợp lệ.',
        field: first?.path?.join('.') || undefined,
      });
    }
    req.body = parsed.data;
    return next();
  };
}
