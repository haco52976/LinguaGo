import { adminService } from '../services/adminService.js';

export const adminController = {
  upsertVocab(req, res, next) {
    try { res.json(adminService.upsertVocab(req.body || {})); } catch (e) { next(e); }
  },

  upsertLesson(req, res, next) {
    try { res.json(adminService.upsertLesson(req.body || {})); } catch (e) { next(e); }
  },

  upsertQuestion(req, res, next) {
    try { res.json(adminService.upsertQuestion(req.body || {})); } catch (e) { next(e); }
  },

  softDelete(req, res, next) {
    try { res.json(adminService.softDelete(req.body || {})); } catch (e) { next(e); }
  },

  undoSoftDelete(req, res, next) {
    try { res.json(adminService.undoSoftDelete(req.params.deleteId)); } catch (e) { next(e); }
  },

  commitSoftDelete(req, res, next) {
    try { res.json(adminService.commitSoftDelete(req.params.deleteId)); } catch (e) { next(e); }
  },

  toggleStatus(req, res, next) {
    try { res.json(adminService.toggleStatus(req.body || {})); } catch (e) { next(e); }
  },
};
