import { pgSyncRepository as repo, resolveLearnerEmail } from '../repositories/pgSyncRepository.js';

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
  clickStudy: handle((email, req) => repo.markReminderStudyClicked(email, req.body?.notificationId)),
};
