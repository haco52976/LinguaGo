import { pgSyncRepository as repo, resolveLearnerEmail } from '../repositories/pgSyncRepository.js';
import { pgRepository } from '../repositories/pgRepository.js';

const handle = (fn) => async (req, res, next) => {
  try {
    res.json(await fn(resolveLearnerEmail(req), req));
  } catch (e) {
    next(e);
  }
};

export const syncController = {
  overview: handle((email) => repo.getOverview(email)),
  path: handle((email) => repo.getPath(email)),
  progress: handle((email) => repo.getProgress(email)),
  speakingLog: handle((email, req) => repo.logSpeaking(email, req.body)),
  reminders: handle((email) => repo.getReminders(email)),
  snooze: handle((email, req) => repo.snoozeReminder(email, req.body?.minutes)),

  // Chạy trước authController.updateProfile để lưu bền vững, không phải sửa file của Lead
  async persistProfile(req, _res, next) {
    try {
      await pgRepository.updateLearnerProfile(resolveLearnerEmail(req), req.body || {});
    } catch (e) {
      console.warn('Không lưu được hồ sơ vào PostgreSQL:', e.message);
    }
    next();
  },
};
