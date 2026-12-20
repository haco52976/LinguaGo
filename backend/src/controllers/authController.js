import { authService } from '../services/authService.js';

export const authController = {
  loginLearner(req, res, next) {
    try {
      res.json(authService.loginLearner(req.body || {}));
    } catch (e) { next(e); }
  },

  loginAdmin(req, res, next) {
    try {
      res.json(authService.loginAdmin(req.body || {}));
    } catch (e) { next(e); }
  },

  logout(_req, res, next) {
    try {
      res.json(authService.logout());
    } catch (e) { next(e); }
  },

  updateProfile(req, res, next) {
    try {
      res.json(authService.updateProfile(req.body || {}));
    } catch (e) { next(e); }
  },

  updateSettings(req, res, next) {
    try {
      res.json(authService.updateSettings(req.body || {}));
    } catch (e) { next(e); }
  },
};
