// PostgreSQL Admin CMS Controller (UC-11, UC-12, UC-13, BR-06, NFR-07)
import { pgAdminRepository } from '../repositories/pgAdminRepository.js';
import { runStudyReminderSweep } from '../services/reminderScheduler.js';

function adminEmailOf(req) {
  return req.user?.email || 'admin@linguago.vn';
}

export const pgAdminController = {
  async stats(_req, res, next) {
    try {
      res.json(await pgAdminRepository.getStats());
    } catch (e) { next(e); }
  },

  async listCourses(_req, res, next) {
    try {
      res.json(await pgAdminRepository.listCourses());
    } catch (e) { next(e); }
  },

  async listLessons(req, res, next) {
    try {
      const { level, skill, status, q, page, limit } = req.query;
      res.json(await pgAdminRepository.listLessons({ level, skill, status, q, page, limit }));
    } catch (e) { next(e); }
  },

  async upsertLesson(req, res, next) {
    try {
      res.json(await pgAdminRepository.upsertLesson(req.body || {}, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async toggleLessonStatus(req, res, next) {
    try {
      res.json(await pgAdminRepository.toggleLessonStatus(req.params.id, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async softDeleteLesson(req, res, next) {
    try {
      res.json(await pgAdminRepository.softDeleteLesson(req.params.id, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async undoSoftDeleteLesson(req, res, next) {
    try {
      res.json(await pgAdminRepository.undoSoftDeleteLesson(req.params.id, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async listQuestions(req, res, next) {
    try {
      const { level, q, page, limit } = req.query;
      res.json(await pgAdminRepository.listQuestions({ level, q, page, limit }));
    } catch (e) { next(e); }
  },

  async upsertQuestion(req, res, next) {
    try {
      res.json(await pgAdminRepository.upsertQuestion(req.body || {}, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async softDeleteQuestion(req, res, next) {
    try {
      res.json(await pgAdminRepository.softDeleteQuestion(req.params.id, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async undoSoftDeleteQuestion(req, res, next) {
    try {
      res.json(await pgAdminRepository.undoSoftDeleteQuestion(req.params.id, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async listUsers(req, res, next) {
    try {
      const { q, role, page, limit } = req.query;
      res.json(await pgAdminRepository.listUsers({ q, role, page, limit }));
    } catch (e) { next(e); }
  },

  async toggleUserStatus(req, res, next) {
    try {
      res.json(await pgAdminRepository.toggleUserStatus(req.params.id, req.user?.maND, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async runReminderSweep(req, res, next) {
    try {
      const forceEmail = req.body?.email || null;
      const result = await runStudyReminderSweep({ forceEmail });
      res.json(result);
    } catch (e) { next(e); }
  },
};
