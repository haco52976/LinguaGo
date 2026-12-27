import jwt from 'jsonwebtoken';

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'linguago-dev-access-secret-key-2026-change-in-prod';
const ACCESS_TTL = process.env.JWT_ACCESS_TTL || '15m';

export function signAccessToken({ maND, email, role }) {
  return jwt.sign(
    { sub: Number(maND), email, role },
    ACCESS_SECRET,
    { expiresIn: ACCESS_TTL }
  );
}

export function verifyAccessToken(token) {
  return jwt.verify(token, ACCESS_SECRET);
}

function extractBearer(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  return header.slice(7).trim() || null;
}

export function optionalAuth(req, _res, next) {
  const token = extractBearer(req);
  if (token) {
    try {
      const payload = verifyAccessToken(token);
      req.user = {
        maND: Number(payload.sub),
        email: payload.email,
        role: payload.role,
      };
    } catch {
      // ignore invalid optional token
    }
  }
  next();
}

export function requireAuth(req, res, next) {
  const token = extractBearer(req);
  if (!token) {
    return res.status(401).json({ error: 'Vui lòng đăng nhập để tiếp tục.' });
  }
  try {
    const payload = verifyAccessToken(token);
    req.user = {
      maND: Number(payload.sub),
      email: payload.email,
      role: payload.role,
    };
    return next();
  } catch {
    return res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ.' });
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Vui lòng đăng nhập Quản trị viên.' });
  }
  if (req.user.role !== 'QuanTriNoiDung') {
    return res.status(403).json({ error: 'Bạn không có quyền truy cập khu vực Quản trị nội dung.' });
  }
  return next();
}
