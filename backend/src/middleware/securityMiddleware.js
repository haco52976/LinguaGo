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

export const corsMiddleware = cors({
  origin(origin, callback) {
    // Allow non-browser clients (Postman/Newman/curl) or whitelisted browser origins
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(Object.assign(new Error('CORS origin not allowed.'), { status: 403 }));
  },
  credentials: true,
});

const isProd = process.env.NODE_ENV === 'production';

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isProd ? 20 : 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Quá nhiều yêu cầu xác thực. Vui lòng thử lại sau 15 phút.' },
});

export const adminLoginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isProd ? 5 : 40,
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
