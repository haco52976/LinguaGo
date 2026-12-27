import { adminService } from '../services/adminService.js';
import { authService } from '../services/authService.js';

async function sendHydrated(req, res, next, fn) {
  try {
    const raw = await fn();
    const safe = await authService.hydrateResponsePayload(req.user?.maND, raw);
    res.json(safe);
  } catch (e) {
    next(e);
  }
}

export const adminController = {
  upsertVocab(req, res, next) {
    return sendHydrated(req, res, next, () => adminService.upsertVocab(req.body || {}));
  },

  upsertLesson(req, res, next) {
    return sendHydrated(req, res, next, () => adminService.upsertLesson(req.body || {}));
  },

  upsertQuestion(req, res, next) {
    return sendHydrated(req, res, next, () => adminService.upsertQuestion(req.body || {}));
  },

  softDelete(req, res, next) {
    return sendHydrated(req, res, next, () => adminService.softDelete(req.body || {}));
  },

  undoSoftDelete(req, res, next) {
    return sendHydrated(req, res, next, () => adminService.undoSoftDelete(req.params.deleteId));
  },

  commitSoftDelete(req, res, next) {
    return sendHydrated(req, res, next, () => adminService.commitSoftDelete(req.params.deleteId));
  },

  toggleStatus(req, res, next) {
    return sendHydrated(req, res, next, () => adminService.toggleStatus(req.body || {}));
  },
};
