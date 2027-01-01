import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { OAuth2Client } from 'google-auth-library';
import { pool } from '../db/pool.js';
import { memoryRepository } from '../repositories/memoryRepository.js';
import { recomputeAndSyncStreak } from '../repositories/pgSyncRepository.js';
import { signAccessToken } from '../middleware/authMiddleware.js';

const REFRESH_DAYS = 7;

function hashToken(raw) {
  return crypto.createHash('sha256').update(String(raw)).digest('hex');
}

function generateRefreshToken() {
  return crypto.randomBytes(48).toString('hex');
}

function formatPgTime(val) {
  if (!val) return '20:00';
  const s = String(val);
  return s.length >= 5 ? s.slice(0, 5) : '20:00';
}

function mapUserRow(row) {
  const isAdmin = row.vaitro === 'QuanTriNoiDung';
  const prefs = (row.tuychonui && typeof row.tuychonui === 'object') ? row.tuychonui : {};
  return {
    id: Number(row.mand),
    maND: Number(row.mand),
    loggedIn: true,
    role: isAdmin ? 'admin' : 'learner',
    dbRole: row.vaitro,
    name: row.hoten,
    email: row.email,
    level: row.trinhdo || 'A1',
    dailyGoalMin: [5, 10, 15].includes(Number(row.muctieuphut)) ? Number(row.muctieuphut) : 15,
    streak: Number(row.chuoingay ?? 0),
    learnedMinToday: Number(row.learned_today ?? 0),
    reminderTime: formatPgTime(row.gionhac),
    reminderEnabled: row.batnhacnho !== undefined && row.batnhacnho !== null ? Boolean(row.batnhacnho) : true,
    authProvider: row.authprovider || 'local',
    avatarId: typeof prefs.avatarId === 'string' && prefs.avatarId ? prefs.avatarId : 'av1',
    interests: Array.isArray(prefs.interests) ? prefs.interests : ['Công việc văn phòng', 'Giao tiếp'],
    uiPrefs: prefs,
  };
}

async function fetchUserById(maND) {
  const { rows } = await pool.query(
    `SELECT nd.MaND, nd.HoTen, nd.Email, nd.VaiTro, nd.TrangThai, nd.AuthProvider,
            nh.TrinhDo, nh.MucTieuPhut, nh.ChuoiNgay, nh.GioNhac, nh.BatNhacNho,
            COALESCE(nh.TuyChonUI, qtv.TuyChonUI, '{}'::jsonb) AS tuychonui,
            COALESCE(hd.SoPhutHoc, 0)::int AS learned_today
     FROM public.NGUOI_DUNG nd
     LEFT JOIN public.NGUOI_HOC nh ON nh.MaND = nd.MaND
     LEFT JOIN public.QUAN_TRI_NOI_DUNG qtv ON qtv.MaND = nd.MaND
     LEFT JOIN public.HOAT_DONG_NGAY hd ON hd.MaND = nd.MaND AND hd.NgayHoc = CURRENT_DATE
     WHERE nd.MaND = $1`,
    [Number(maND)]
  );
  return rows[0] || null;
}

async function createRefreshSession(maND, userAgent = '') {
  const rawToken = generateRefreshToken();
  const tokenHash = hashToken(rawToken);
  await pool.query(
    `INSERT INTO auth.PHIEN_DANG_NHAP (MaND, TokenHash, UserAgent, HetHanLuc)
     VALUES ($1, $2, $3, CURRENT_TIMESTAMP + make_interval(days => $4))`,
    [Number(maND), tokenHash, String(userAgent || '').slice(0, 250), REFRESH_DAYS]
  );
  return rawToken;
}

const UI_SETTINGS_KEYS = [
  'theme',
  'sidebarCompact',
  'audioSpeed',
  'audioAccent',
  'soundEffects',
  'showIPA',
  'showVi',
  'readingFontPx',
  'reminderSnoozeUntil',
];

async function fetchUserCustomContent(maND) {
  if (!maND) return { customReadings: [], customWritingPrompts: [] };
  try {
    const { rows } = await pool.query(
      `SELECT MaItem, Loai, TieuDe, CapDo, DuLieuJSON
       FROM lotrinh.NOI_DUNG_CA_NHAN
       WHERE MaND = $1
       ORDER BY MaItem DESC`,
      [Number(maND)]
    );
    const customReadings = [];
    const customWritingPrompts = [];
    for (const r of rows) {
      const data = r.dulieujson && typeof r.dulieujson === 'object' ? r.dulieujson : {};
      const item = { ...data, id: data.id || `pg-custom-${r.maitem}`, pgItemId: Number(r.maitem), isCustom: true };
      if (r.loai === 'DocHieu') customReadings.push(item);
      else if (r.loai === 'DeViet') customWritingPrompts.push(item);
    }
    return { customReadings, customWritingPrompts };
  } catch {
    return { customReadings: [], customWritingPrompts: [] };
  }
}

function buildHydratedState(userObj, customContent = null) {
  const base = memoryRepository.getState();
  const prefs = userObj.uiPrefs || {};
  const settingsFromPrefs = {};
  for (const k of UI_SETTINGS_KEYS) {
    if (prefs[k] !== undefined) settingsFromPrefs[k] = prefs[k];
  }

  const isLegacyDemoUser = String(userObj.email || '').toLowerCase() === 'minhanh@gmail.com';
  const cleanEnSpace = base.spaces?.en
    ? {
        ...base.spaces.en,
        customReadings: customContent ? customContent.customReadings : [],
        customWritingPrompts: customContent ? customContent.customWritingPrompts : [],
        progress: isLegacyDemoUser
          ? base.spaces.en.progress
          : {
              ...base.spaces.en.progress,
              checkpoints: {},
              history: [],
              writingDrafts: {},
              exerciseResults: {},
              lessonSkills: {},
            },
      }
    : undefined;

  return {
    ...base,
    spaces: cleanEnSpace ? { ...base.spaces, en: cleanEnSpace } : base.spaces,
    user: {
      ...base.user,
      id: userObj.id,
      maND: userObj.maND,
      loggedIn: true,
      role: userObj.role,
      dbRole: userObj.dbRole,
      name: userObj.name,
      email: userObj.email,
      level: userObj.level,
      avatarId: userObj.avatarId,
      interests: userObj.interests,
      authProvider: userObj.authProvider,
    },
    settings: {
      ...base.settings,
      ...settingsFromPrefs,
      dailyGoalMin: userObj.dailyGoalMin,
      learnedMinToday: userObj.learnedMinToday ?? 0,
      streak: userObj.streak ?? 0,
      reminderTime: userObj.reminderTime || '20:00',
      reminderEnabled: userObj.reminderEnabled ?? true,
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
         VALUES ($1, 'en', $2, 15, 0)`,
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
    const custom = await fetchUserCustomContent(maND);
    const user = mapUserRow(row);
    const accessToken = signAccessToken({ maND: user.maND, email: user.email, role: row.vaitro });
    const refreshToken = await createRefreshSession(user.maND, userAgent);
    return { accessToken, refreshToken, user, state: buildHydratedState(user, custom) };
  },

  async loginLearner({ email, password }, userAgent = '') {
    const cleanEmail = email.trim().toLowerCase();
    const { rows } = await pool.query(
      `SELECT nd.MaND, nd.MatKhauHash, nd.VaiTro, nd.TrangThai
       FROM public.NGUOI_DUNG nd
       WHERE LOWER(nd.Email) = $1`,
      [cleanEmail]
    );
    if (!rows.length) {
      throw Object.assign(new Error('Sai email hoặc mật khẩu.'), { status: 401 });
    }
    const authRow = rows[0];
    if (authRow.trangthai !== 'HoatDong') {
      throw Object.assign(new Error('Tài khoản đang bị tạm khóa.'), { status: 403 });
    }
    if (authRow.vaitro !== 'NguoiHoc') {
      throw Object.assign(new Error('Tài khoản Quản trị vui lòng đăng nhập tại cổng riêng (/admin/login).'), { status: 403 });
    }
    const valid = await bcrypt.compare(password, authRow.matkhauhash || '');
    if (!valid) {
      throw Object.assign(new Error('Sai email hoặc mật khẩu.'), { status: 401 });
    }

    const row = await fetchUserById(authRow.mand);
    const custom = await fetchUserCustomContent(authRow.mand);
    const user = mapUserRow(row);
    const accessToken = signAccessToken({ maND: user.maND, email: user.email, role: row.vaitro });
    const refreshToken = await createRefreshSession(user.maND, userAgent);
    return { accessToken, refreshToken, user, state: buildHydratedState(user, custom) };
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
           VALUES ($1, 'en', 'A1', 15, 0)`,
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
    const custom = await fetchUserCustomContent(maND);
    const user = mapUserRow(row);
    const accessToken = signAccessToken({ maND: user.maND, email: user.email, role: row.vaitro });
    const refreshToken = await createRefreshSession(user.maND, userAgent);
    return { accessToken, refreshToken, user, state: buildHydratedState(user, custom) };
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

    const fullRow = await fetchUserById(row.mand);
    const user = mapUserRow(fullRow || row);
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
      `SELECT MaPhien, MaND, HetHanLuc, DaThuHoi,
              (HetHanLuc <= CURRENT_TIMESTAMP) AS expired
       FROM auth.PHIEN_DANG_NHAP
       WHERE TokenHash = $1`,
      [tokenHash]
    );
    if (!rows.length || rows[0].dathuhoi || rows[0].expired) {
      throw Object.assign(new Error('Phiên đăng nhập đã hết hạn hoặc đã đăng xuất.'), { status: 401 });
    }
    const session = rows[0];
    // Rotate refresh token: revoke old, issue new
    await pool.query(`UPDATE auth.PHIEN_DANG_NHAP SET DaThuHoi = TRUE WHERE MaPhien = $1`, [session.maphien]);
    const row = await fetchUserById(session.mand);
    if (!row || row.trangthai !== 'HoatDong') {
      throw Object.assign(new Error('Tài khoản không còn hoạt động.'), { status: 403 });
    }
    const custom = await fetchUserCustomContent(session.mand);

    const user = mapUserRow(row);
    const accessToken = signAccessToken({ maND: user.maND, email: user.email, role: row.vaitro });
    const refreshToken = await createRefreshSession(user.maND, userAgent);
    return { accessToken, refreshToken, user, state: buildHydratedState(user, custom) };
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
    const custom = await fetchUserCustomContent(maND);
    const user = mapUserRow(row);
    return { user, state: buildHydratedState(user, custom) };
  },

  async hydrateResponsePayload(maND, payload) {
    if (!maND || !payload || typeof payload !== 'object' || !payload.state) return payload;
    const row = await fetchUserById(maND);
    if (!row) return payload;
    const custom = await fetchUserCustomContent(maND);
    const user = mapUserRow(row);
    const hydrated = buildHydratedState(user, custom);
    return {
      ...payload,
      state: {
        ...payload.state,
        spaces: hydrated.spaces,
        user: hydrated.user,
        settings: hydrated.settings,
      },
    };
  },

  async updateProfile(maND, payload) {
    if (!maND) {
      throw Object.assign(new Error('Vui lòng đăng nhập để cập nhật hồ sơ.'), { status: 401 });
    }
    const uid = Number(maND);
    if (payload.name && String(payload.name).trim()) {
      await pool.query(`UPDATE public.NGUOI_DUNG SET HoTen = $1 WHERE MaND = $2`, [
        String(payload.name).trim().slice(0, 120),
        uid,
      ]);
    }

    const nhSets = [];
    const nhParams = [];
    if (payload.level && ['A1', 'A2', 'B1', 'B2'].includes(payload.level)) {
      nhParams.push(payload.level);
      nhSets.push(`TrinhDo = $${nhParams.length}`);
    }
    if (payload.dailyGoalMin !== undefined && [5, 10, 15].includes(Number(payload.dailyGoalMin))) {
      nhParams.push(Number(payload.dailyGoalMin));
      nhSets.push(`MucTieuPhut = $${nhParams.length}`);
    }
    if (payload.reminderTime && /^\d{2}:\d{2}(:\d{2})?$/.test(String(payload.reminderTime))) {
      nhParams.push(String(payload.reminderTime).slice(0, 5));
      nhSets.push(`GioNhac = $${nhParams.length}::time`);
    }
    if (payload.reminderEnabled !== undefined) {
      nhParams.push(Boolean(payload.reminderEnabled));
      nhSets.push(`BatNhacNho = $${nhParams.length}`);
    }

    const uiPatch = {};
    if (typeof payload.avatarId === 'string' && payload.avatarId.trim()) {
      uiPatch.avatarId = payload.avatarId.trim().slice(0, 24);
    }
    if (Array.isArray(payload.interests)) {
      uiPatch.interests = payload.interests.map((x) => String(x).trim()).filter(Boolean).slice(0, 12);
    }
    if (Object.keys(uiPatch).length) {
      nhParams.push(JSON.stringify(uiPatch));
      nhSets.push(`TuyChonUI = COALESCE(TuyChonUI, '{}'::jsonb) || $${nhParams.length}::jsonb`);
    }

    if (nhSets.length) {
      nhParams.push(uid);
      await pool.query(`UPDATE public.NGUOI_HOC SET ${nhSets.join(', ')} WHERE MaND = $${nhParams.length}`, nhParams);
      if (payload.dailyGoalMin !== undefined) {
        await recomputeAndSyncStreak(uid, pool);
      }
    }

    if (Object.keys(uiPatch).length) {
      await pool.query(
        `UPDATE public.QUAN_TRI_NOI_DUNG
         SET TuyChonUI = COALESCE(TuyChonUI, '{}'::jsonb) || $1::jsonb
         WHERE MaND = $2`,
        [JSON.stringify(uiPatch), uid]
      );
    }

    const row = await fetchUserById(uid);
    const custom = await fetchUserCustomContent(uid);
    const user = mapUserRow(row);
    const state = buildHydratedState(user, custom);
    return { user: state.user, settings: state.settings, state };
  },

  async updateSettings(maND, payload) {
    if (!maND) {
      throw Object.assign(new Error('Vui lòng đăng nhập để lưu cài đặt.'), { status: 401 });
    }
    const uid = Number(maND);
    const nhSets = [];
    const nhParams = [];

    if (payload.dailyGoalMin !== undefined && [5, 10, 15].includes(Number(payload.dailyGoalMin))) {
      nhParams.push(Number(payload.dailyGoalMin));
      nhSets.push(`MucTieuPhut = $${nhParams.length}`);
    }
    if (payload.reminderTime && /^\d{2}:\d{2}(:\d{2})?$/.test(String(payload.reminderTime))) {
      nhParams.push(String(payload.reminderTime).slice(0, 5));
      nhSets.push(`GioNhac = $${nhParams.length}::time`);
    }
    if (payload.reminderEnabled !== undefined) {
      nhParams.push(Boolean(payload.reminderEnabled));
      nhSets.push(`BatNhacNho = $${nhParams.length}`);
    }

    const uiPatch = {};
    for (const k of UI_SETTINGS_KEYS) {
      if (payload[k] !== undefined) uiPatch[k] = payload[k];
    }
    if (Object.keys(uiPatch).length) {
      nhParams.push(JSON.stringify(uiPatch));
      nhSets.push(`TuyChonUI = COALESCE(TuyChonUI, '{}'::jsonb) || $${nhParams.length}::jsonb`);
    }

    if (nhSets.length) {
      nhParams.push(uid);
      await pool.query(`UPDATE public.NGUOI_HOC SET ${nhSets.join(', ')} WHERE MaND = $${nhParams.length}`, nhParams);
      if (payload.dailyGoalMin !== undefined) {
        await recomputeAndSyncStreak(uid, pool);
      }
    }

    if (Object.keys(uiPatch).length) {
      await pool.query(
        `UPDATE public.QUAN_TRI_NOI_DUNG
         SET TuyChonUI = COALESCE(TuyChonUI, '{}'::jsonb) || $1::jsonb
         WHERE MaND = $2`,
        [JSON.stringify(uiPatch), uid]
      );
    }

    const row = await fetchUserById(uid);
    const custom = await fetchUserCustomContent(uid);
    const user = mapUserRow(row);
    const state = buildHydratedState(user, custom);
    return { settings: state.settings, user: state.user, state };
  },

  async saveCustomUserContent(maND, loai, item) {
    if (!maND) throw Object.assign(new Error('Chưa đăng nhập.'), { status: 401 });
    const uid = Number(maND);
    const cleanTitle = String(item?.title || 'Nội dung cá nhân').trim().slice(0, 195);
    const safeLevel = ['A1', 'A2', 'B1', 'B2'].includes(item?.level) ? item.level : 'A2';
    const itemId = String(item?.id || `${loai === 'DocHieu' ? 'custom-read' : 'wp-custom'}-${Date.now()}`);
    const payload = { ...item, id: itemId, title: cleanTitle, level: safeLevel, isCustom: true };

    const { rows: existing } = await pool.query(
      `SELECT MaItem FROM lotrinh.NOI_DUNG_CA_NHAN
       WHERE MaND = $1 AND Loai = $2 AND DuLieuJSON->>'id' = $3
       LIMIT 1`,
      [uid, loai, itemId]
    );
    if (existing.length) {
      await pool.query(
        `UPDATE lotrinh.NOI_DUNG_CA_NHAN
         SET TieuDe = $1, CapDo = $2, DuLieuJSON = $3::jsonb, CapNhatLuc = CURRENT_TIMESTAMP
         WHERE MaItem = $4 AND MaND = $5`,
        [cleanTitle, safeLevel, JSON.stringify(payload), existing[0].maitem, uid]
      );
    } else {
      await pool.query(
        `INSERT INTO lotrinh.NOI_DUNG_CA_NHAN (MaND, Loai, TieuDe, CapDo, DuLieuJSON)
         VALUES ($1, $2, $3, $4, $5::jsonb)`,
        [uid, loai, cleanTitle, safeLevel, JSON.stringify(payload)]
      );
    }
    const me = await this.getMe(uid);
    return { ok: true, item: payload, state: me.state };
  },

  async deleteCustomUserContent(maND, loai, itemId) {
    if (!maND) throw Object.assign(new Error('Chưa đăng nhập.'), { status: 401 });
    const uid = Number(maND);
    await pool.query(
      `DELETE FROM lotrinh.NOI_DUNG_CA_NHAN
       WHERE MaND = $1 AND Loai = $2 AND (DuLieuJSON->>'id' = $3 OR MaItem::text = $3)`,
      [uid, loai, String(itemId)]
    );
    const me = await this.getMe(uid);
    return { ok: true, state: me.state };
  },

  // =========================================================================
  // AUTH LIFECYCLE: Change Password, Forgot/Reset Password, Delete Account
  // =========================================================================
  async changePassword(maND, { currentPassword, newPassword }) {
    const uid = Number(maND);
    const { rows } = await pool.query(
      `SELECT MaND, MatKhauHash, AuthProvider FROM public.NGUOI_DUNG WHERE MaND = $1`,
      [uid]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy tài khoản.'), { status: 404 });
    const row = rows[0];
    if (row.authprovider === 'google') {
      throw Object.assign(new Error('Tài khoản Google OAuth quản lý mật khẩu trực tiếp qua Google.'), { status: 400 });
    }
    const valid = await bcrypt.compare(String(currentPassword || ''), row.matkhauhash || '');
    if (!valid) {
      throw Object.assign(new Error('Mật khẩu hiện tại không chính xác.'), { status: 400 });
    }
    if (String(currentPassword) === String(newPassword)) {
      throw Object.assign(new Error('Mật khẩu mới phải khác mật khẩu hiện tại.'), { status: 400 });
    }
    const newHash = await bcrypt.hash(newPassword, 12);
    await pool.query(`UPDATE public.NGUOI_DUNG SET MatKhauHash = $1 WHERE MaND = $2`, [newHash, uid]);
    // Revoke existing refresh sessions on password change
    await pool.query(`UPDATE auth.PHIEN_DANG_NHAP SET DaThuHoi = TRUE WHERE MaND = $1`, [uid]);
    return { ok: true, message: 'Đã đổi mật khẩu thành công.' };
  },

  async forgotPassword({ email }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const genericMsg = 'Nếu email tồn tại trong hệ thống, mã đặt lại mật khẩu (hiệu lực 15 phút) đã được khởi tạo.';
    const { rows } = await pool.query(
      `SELECT MaND, VaiTro, AuthProvider, TrangThai FROM public.NGUOI_DUNG WHERE LOWER(Email) = $1`,
      [cleanEmail]
    );
    if (!rows.length || rows[0].trangthai !== 'HoatDong' || rows[0].vaitro === 'QuanTriNoiDung' || rows[0].authprovider === 'google') {
      return { ok: true, message: genericMsg };
    }
    const uid = Number(rows[0].mand);
    const rawToken = crypto.randomBytes(24).toString('hex');
    const tokenHash = hashToken(rawToken);
    await pool.query(`UPDATE auth.DAT_LAI_MAT_KHAU SET DaSuDung = TRUE WHERE MaND = $1 AND DaSuDung = FALSE`, [uid]);
    await pool.query(
      `INSERT INTO auth.DAT_LAI_MAT_KHAU (MaND, TokenHash, HetHanLuc)
       VALUES ($1, $2, CURRENT_TIMESTAMP + INTERVAL '15 minutes')`,
      [uid, tokenHash]
    );
    const isProd = process.env.NODE_ENV === 'production';
    return {
      ok: true,
      message: genericMsg,
      ...(isProd ? {} : { devResetToken: rawToken }),
    };
  },

  async resetPassword({ token, newPassword }) {
    const tokenHash = hashToken(String(token || '').trim());
    const { rows } = await pool.query(
      `SELECT MaToken, MaND, HetHanLuc, DaSuDung,
              (HetHanLuc <= CURRENT_TIMESTAMP) AS expired
       FROM auth.DAT_LAI_MAT_KHAU
       WHERE TokenHash = $1`,
      [tokenHash]
    );
    if (!rows.length || rows[0].dasudung || rows[0].expired) {
      throw Object.assign(new Error('Mã đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.'), { status: 400 });
    }
    const rec = rows[0];
    const newHash = await bcrypt.hash(newPassword, 12);
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(`UPDATE public.NGUOI_DUNG SET MatKhauHash = $1 WHERE MaND = $2`, [newHash, rec.mand]);
      await client.query(`UPDATE auth.DAT_LAI_MAT_KHAU SET DaSuDung = TRUE WHERE MaToken = $1`, [rec.matoken]);
      await client.query(`UPDATE auth.PHIEN_DANG_NHAP SET DaThuHoi = TRUE WHERE MaND = $1`, [rec.mand]);
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
    return { ok: true, message: 'Đặt lại mật khẩu thành công. Bạn có thể đăng nhập bằng mật khẩu mới.' };
  },

  async deleteAccount(maND, { password = '' } = {}) {
    const uid = Number(maND);
    const { rows } = await pool.query(
      `SELECT MaND, VaiTro, AuthProvider, MatKhauHash FROM public.NGUOI_DUNG WHERE MaND = $1`,
      [uid]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy tài khoản.'), { status: 404 });
    const row = rows[0];
    if (row.vaitro === 'QuanTriNoiDung') {
      throw Object.assign(new Error('Không thể tự xóa tài khoản Quản trị nội dung.'), { status: 403 });
    }
    if (row.authprovider === 'local') {
      const valid = await bcrypt.compare(String(password || ''), row.matkhauhash || '');
      if (!valid) {
        throw Object.assign(new Error('Mật khẩu xác nhận không đúng.'), { status: 400 });
      }
    }
    await pool.query(`DELETE FROM public.NGUOI_DUNG WHERE MaND = $1`, [uid]);
    return { ok: true, message: 'Tài khoản và toàn bộ dữ liệu học tập đã được xóa vĩnh viễn.' };
  },
};
