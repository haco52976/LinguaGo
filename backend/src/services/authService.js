import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { OAuth2Client } from 'google-auth-library';
import { pool } from '../db/pool.js';
import { memoryRepository } from '../repositories/memoryRepository.js';
import { signAccessToken } from '../middleware/authMiddleware.js';

const REFRESH_DAYS = 7;

function hashToken(raw) {
  return crypto.createHash('sha256').update(String(raw)).digest('hex');
}

function generateRefreshToken() {
  return crypto.randomBytes(48).toString('hex');
}

function mapUserRow(row) {
  const isAdmin = row.vaitro === 'QuanTriNoiDung';
  return {
    id: Number(row.mand),
    maND: Number(row.mand),
    loggedIn: true,
    role: isAdmin ? 'admin' : 'learner',
    dbRole: row.vaitro,
    name: row.hoten,
    email: row.email,
    level: row.trinhdo || 'A2',
    dailyGoalMin: row.muctieuphut || 15,
    streak: row.chuoingay || 0,
    authProvider: row.authprovider || 'local',
    avatarId: 'av1',
    interests: ['Công sở', 'Giao tiếp'],
  };
}

async function fetchUserById(maND) {
  const { rows } = await pool.query(
    `SELECT nd.MaND, nd.HoTen, nd.Email, nd.VaiTro, nd.TrangThai, nd.AuthProvider,
            nh.TrinhDo, nh.MucTieuPhut, nh.ChuoiNgay
     FROM public.NGUOI_DUNG nd
     LEFT JOIN public.NGUOI_HOC nh ON nh.MaND = nd.MaND
     WHERE nd.MaND = $1`,
    [Number(maND)]
  );
  return rows[0] || null;
}

async function createRefreshSession(maND, userAgent = '') {
  const rawToken = generateRefreshToken();
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + REFRESH_DAYS * 24 * 60 * 60 * 1000);
  await pool.query(
    `INSERT INTO auth.PHIEN_DANG_NHAP (MaND, TokenHash, UserAgent, HetHanLuc)
     VALUES ($1, $2, $3, $4)`,
    [Number(maND), tokenHash, String(userAgent || '').slice(0, 250), expiresAt]
  );
  return rawToken;
}

function buildHydratedState(userObj) {
  const base = memoryRepository.getState();
  return {
    ...base,
    user: {
      ...base.user,
      ...userObj,
      loggedIn: true,
    },
    settings: {
      ...base.settings,
      dailyGoalMin: userObj.dailyGoalMin || base.settings.dailyGoalMin,
      streak: userObj.streak ?? base.settings.streak,
    },
  };
}

export const authService = {
  getAuthConfig() {
    const googleClientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
    return {
      googleEnabled: Boolean(googleClientId),
      googleClientId: googleClientId || null,
    };
  },

  async registerLearner({ name, email, password, level = 'A1' }, userAgent = '') {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const safeLevel = ['A1', 'A2', 'B1', 'B2'].includes(level) ? level : 'A1';

    const { rows: existing } = await pool.query(
      `SELECT MaND FROM public.NGUOI_DUNG WHERE LOWER(Email) = $1`,
      [cleanEmail]
    );
    if (existing.length) {
      throw Object.assign(new Error('Email này đã được đăng ký. Vui lòng đăng nhập hoặc dùng email khác.'), { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const client = await pool.connect();
    let maND;
    try {
      await client.query('BEGIN');
      const { rows: uRows } = await client.query(
        `INSERT INTO public.NGUOI_DUNG (HoTen, Email, MatKhauHash, VaiTro, TrangThai, AuthProvider)
         VALUES ($1, $2, $3, 'NguoiHoc', 'HoatDong', 'local')
         RETURNING MaND`,
        [cleanName, cleanEmail, passwordHash]
      );
      maND = uRows[0].mand;
      await client.query(
        `INSERT INTO public.NGUOI_HOC (MaND, MaNN, TrinhDo, MucTieuPhut, ChuoiNgay)
         VALUES ($1, 'en', $2, 15, 1)`,
        [maND, safeLevel]
      );
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }

    const row = await fetchUserById(maND);
    const user = mapUserRow(row);
    const accessToken = signAccessToken({ maND: user.maND, email: user.email, role: row.vaitro });
    const refreshToken = await createRefreshSession(user.maND, userAgent);
    return { accessToken, refreshToken, user, state: buildHydratedState(user) };
  },

  async loginLearner({ email, password }, userAgent = '') {
    const cleanEmail = email.trim().toLowerCase();
    const { rows } = await pool.query(
      `SELECT nd.MaND, nd.HoTen, nd.Email, nd.MatKhauHash, nd.VaiTro, nd.TrangThai, nd.AuthProvider,
              nh.TrinhDo, nh.MucTieuPhut, nh.ChuoiNgay
       FROM public.NGUOI_DUNG nd
       LEFT JOIN public.NGUOI_HOC nh ON nh.MaND = nd.MaND
       WHERE LOWER(nd.Email) = $1`,
      [cleanEmail]
    );
    if (!rows.length) {
      throw Object.assign(new Error('Sai email hoặc mật khẩu.'), { status: 401 });
    }
    const row = rows[0];
    if (row.trangthai !== 'HoatDong') {
      throw Object.assign(new Error('Tài khoản đang bị tạm khóa.'), { status: 403 });
    }
    if (row.vaitro !== 'NguoiHoc') {
      throw Object.assign(new Error('Tài khoản Quản trị vui lòng đăng nhập tại cổng riêng (/admin/login).'), { status: 403 });
    }
    const valid = await bcrypt.compare(password, row.matkhauhash || '');
    if (!valid) {
      throw Object.assign(new Error('Sai email hoặc mật khẩu.'), { status: 401 });
    }

    const user = mapUserRow(row);
    const accessToken = signAccessToken({ maND: user.maND, email: user.email, role: row.vaitro });
    const refreshToken = await createRefreshSession(user.maND, userAgent);
    return { accessToken, refreshToken, user, state: buildHydratedState(user) };
  },

  async loginWithGoogle({ idToken }, userAgent = '') {
    const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
    if (!clientId) {
      throw Object.assign(new Error('Đăng nhập Google chưa được cấu hình (thiếu GOOGLE_CLIENT_ID).'), { status: 503 });
    }
    const oauthClient = new OAuth2Client(clientId);
    let ticket;
    try {
      ticket = await oauthClient.verifyIdToken({ idToken, audience: clientId });
    } catch {
      throw Object.assign(new Error('Google ID Token không hợp lệ hoặc đã hết hạn.'), { status: 401 });
    }
    const payload = ticket.getPayload();
    if (!payload?.email || !payload.email_verified) {
      throw Object.assign(new Error('Tài khoản Google chưa xác thực email.'), { status: 401 });
    }

    const cleanEmail = payload.email.trim().toLowerCase();
    const googleSub = payload.sub;
    const displayName = payload.name || cleanEmail.split('@')[0];

    const { rows: existing } = await pool.query(
      `SELECT MaND, VaiTro, TrangThai FROM public.NGUOI_DUNG WHERE GoogleSub = $1 OR LOWER(Email) = $2 LIMIT 1`,
      [googleSub, cleanEmail]
    );

    let maND;
    if (existing.length) {
      if (existing[0].vaitro === 'QuanTriNoiDung') {
        throw Object.assign(new Error('Tài khoản Quản trị không được phép đăng nhập qua Google OAuth (NFR-04).'), { status: 403 });
      }
      if (existing[0].trangthai !== 'HoatDong') {
        throw Object.assign(new Error('Tài khoản đang bị tạm khóa.'), { status: 403 });
      }
      maND = existing[0].mand;
      await pool.query(
        `UPDATE public.NGUOI_DUNG SET GoogleSub = COALESCE(GoogleSub, $1), AuthProvider = 'google' WHERE MaND = $2`,
        [googleSub, maND]
      );
    } else {
      const dummyHash = await bcrypt.hash(crypto.randomBytes(24).toString('hex'), 10);
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const { rows: uRows } = await client.query(
          `INSERT INTO public.NGUOI_DUNG (HoTen, Email, MatKhauHash, VaiTro, TrangThai, AuthProvider, GoogleSub)
           VALUES ($1, $2, $3, 'NguoiHoc', 'HoatDong', 'google', $4)
           RETURNING MaND`,
          [displayName, cleanEmail, dummyHash, googleSub]
        );
        maND = uRows[0].mand;
        await client.query(
          `INSERT INTO public.NGUOI_HOC (MaND, MaNN, TrinhDo, MucTieuPhut, ChuoiNgay)
           VALUES ($1, 'en', 'A1', 15, 1)`,
          [maND]
        );
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    }

    const row = await fetchUserById(maND);
    const user = mapUserRow(row);
    const accessToken = signAccessToken({ maND: user.maND, email: user.email, role: row.vaitro });
    const refreshToken = await createRefreshSession(user.maND, userAgent);
    return { accessToken, refreshToken, user, state: buildHydratedState(user) };
  },

  async loginAdmin({ email, password }, userAgent = '') {
    const cleanEmail = email.trim().toLowerCase();
    const { rows } = await pool.query(
      `SELECT MaND, HoTen, Email, MatKhauHash, VaiTro, TrangThai, AuthProvider
       FROM public.NGUOI_DUNG
       WHERE LOWER(Email) = $1`,
      [cleanEmail]
    );
    if (!rows.length) {
      throw Object.assign(new Error('Sai email hoặc mật khẩu Quản trị nội dung.'), { status: 401 });
    }
    const row = rows[0];
    if (row.vaitro !== 'QuanTriNoiDung') {
      throw Object.assign(new Error('Tài khoản này không có quyền Quản trị nội dung.'), { status: 403 });
    }
    if (row.trangthai !== 'HoatDong') {
      throw Object.assign(new Error('Tài khoản Quản trị đang bị khóa.'), { status: 403 });
    }
    const valid = await bcrypt.compare(password, row.matkhauhash || '');
    if (!valid) {
      throw Object.assign(new Error('Sai email hoặc mật khẩu Quản trị nội dung.'), { status: 401 });
    }

    const user = mapUserRow(row);
    const accessToken = signAccessToken({ maND: user.maND, email: user.email, role: row.vaitro });
    const refreshToken = await createRefreshSession(user.maND, userAgent);
    return { accessToken, refreshToken, user, state: buildHydratedState(user) };
  },

  async refreshSession(rawRefreshToken, userAgent = '') {
    if (!rawRefreshToken) {
      throw Object.assign(new Error('Thiếu phiên làm mới (refresh cookie).'), { status: 401 });
    }
    const tokenHash = hashToken(rawRefreshToken);
    const { rows } = await pool.query(
      `SELECT MaPhien, MaND, HetHanLuc, DaThuHoi
       FROM auth.PHIEN_DANG_NHAP
       WHERE TokenHash = $1`,
      [tokenHash]
    );
    if (!rows.length || rows[0].dathuhoi || new Date(rows[0].hethanluc) <= new Date()) {
      throw Object.assign(new Error('Phiên đăng nhập đã hết hạn hoặc đã đăng xuất.'), { status: 401 });
    }
    const session = rows[0];
    // Rotate refresh token: revoke old, issue new
    await pool.query(`UPDATE auth.PHIEN_DANG_NHAP SET DaThuHoi = TRUE WHERE MaPhien = $1`, [session.maphien]);
    const row = await fetchUserById(session.mand);
    if (!row || row.trangthai !== 'HoatDong') {
      throw Object.assign(new Error('Tài khoản không còn hoạt động.'), { status: 403 });
    }

    const user = mapUserRow(row);
    const accessToken = signAccessToken({ maND: user.maND, email: user.email, role: row.vaitro });
    const refreshToken = await createRefreshSession(user.maND, userAgent);
    return { accessToken, refreshToken, user, state: buildHydratedState(user) };
  },

  async logoutSession(rawRefreshToken) {
    if (rawRefreshToken) {
      const tokenHash = hashToken(rawRefreshToken);
      await pool.query(`UPDATE auth.PHIEN_DANG_NHAP SET DaThuHoi = TRUE WHERE TokenHash = $1`, [tokenHash]);
    }
    return { ok: true };
  },

  async getMe(maND) {
    const row = await fetchUserById(maND);
    if (!row) throw Object.assign(new Error('Không tìm thấy tài khoản.'), { status: 404 });
    const user = mapUserRow(row);
    return { user, state: buildHydratedState(user) };
  },

  async updateProfile(maND, payload) {
    if (maND) {
      const updates = [];
      const params = [];
      if (payload.name) {
        params.push(payload.name.trim());
        updates.push(`HoTen = $${params.length}`);
      }
      if (updates.length) {
        params.push(Number(maND));
        await pool.query(`UPDATE public.NGUOI_DUNG SET ${updates.join(', ')} WHERE MaND = $${params.length}`, params);
      }
      if (payload.level && ['A1', 'A2', 'B1', 'B2'].includes(payload.level)) {
        await pool.query(`UPDATE public.NGUOI_HOC SET TrinhDo = $1 WHERE MaND = $2`, [payload.level, Number(maND)]);
      }
    }
    const state = memoryRepository.getState();
    const allowed = ['name', 'email', 'level', 'avatarId', 'interests'];
    allowed.forEach((k) => {
      if (payload[k] !== undefined) state.user[k] = payload[k];
    });
    return { user: state.user, state };
  },

  updateSettings(payload) {
    const state = memoryRepository.getState();
    Object.assign(state.settings, payload);
    return { settings: state.settings, state };
  },
};
