import { authService } from '../services/authService.js';

const REFRESH_COOKIE = 'lg_refresh';

function setRefreshCookie(res, token) {
  res.cookie(REFRESH_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/api/auth',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function clearRefreshCookie(res) {
  res.clearCookie(REFRESH_COOKIE, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/api/auth',
  });
}

export const authController = {
  getConfig(_req, res) {
    res.json(authService.getAuthConfig());
  },

  async register(req, res, next) {
    try {
      const { accessToken, refreshToken, user, state } = await authService.registerLearner(
        req.body,
        req.headers['user-agent']
      );
      setRefreshCookie(res, refreshToken);
      res.status(201).json({ accessToken, user, state });
    } catch (e) { next(e); }
  },

  async loginLearner(req, res, next) {
    try {
      const { accessToken, refreshToken, user, state } = await authService.loginLearner(
        req.body,
        req.headers['user-agent']
      );
      setRefreshCookie(res, refreshToken);
      res.json({ accessToken, user, state });
    } catch (e) { next(e); }
  },

  async loginWithGoogle(req, res, next) {
    try {
      const { accessToken, refreshToken, user, state } = await authService.loginWithGoogle(
        req.body,
        req.headers['user-agent']
      );
      setRefreshCookie(res, refreshToken);
      res.json({ accessToken, user, state });
    } catch (e) { next(e); }
  },

  async loginAdmin(req, res, next) {
    try {
      const { accessToken, refreshToken, user, state } = await authService.loginAdmin(
        req.body,
        req.headers['user-agent']
      );
      setRefreshCookie(res, refreshToken);
      res.json({ accessToken, user, state });
    } catch (e) { next(e); }
  },

  async refresh(req, res, next) {
    try {
      const rawToken = req.cookies?.[REFRESH_COOKIE];
      if (!rawToken && req.query?.silent === '1') {
        return res.json({ authenticated: false, accessToken: null });
      }
      const { accessToken, refreshToken, user, state } = await authService.refreshSession(
        rawToken,
        req.headers['user-agent']
      );
      setRefreshCookie(res, refreshToken);
      res.json({ authenticated: true, accessToken, user, state });
    } catch (e) {
      clearRefreshCookie(res);
      if (req.query?.silent === '1') {
        return res.json({ authenticated: false, accessToken: null });
      }
      next(e);
    }
  },

  async logout(req, res, next) {
    try {
      const rawToken = req.cookies?.[REFRESH_COOKIE];
      await authService.logoutSession(rawToken);
      clearRefreshCookie(res);
      res.json({ ok: true });
    } catch (e) { next(e); }
  },

  async me(req, res, next) {
    try {
      res.json(await authService.getMe(req.user.maND));
    } catch (e) { next(e); }
  },

  async updateProfile(req, res, next) {
    try {
      res.json(await authService.updateProfile(req.user?.maND, req.body || {}));
    } catch (e) { next(e); }
  },

  async updateSettings(req, res, next) {
    try {
      res.json(await authService.updateSettings(req.user?.maND, req.body || {}));
    } catch (e) { next(e); }
  },

  async changePassword(req, res, next) {
    try {
      res.json(await authService.changePassword(req.user?.maND, req.body || {}));
    } catch (e) { next(e); }
  },

  async forgotPassword(req, res, next) {
    try {
      res.json(await authService.forgotPassword(req.body || {}));
    } catch (e) { next(e); }
  },

  async resetPassword(req, res, next) {
    try {
      res.json(await authService.resetPassword(req.body || {}));
    } catch (e) { next(e); }
  },

  async deleteAccount(req, res, next) {
    try {
      const result = await authService.deleteAccount(req.user?.maND, req.body || {});
      clearRefreshCookie(res);
      res.json(result);
    } catch (e) { next(e); }
  },
};
