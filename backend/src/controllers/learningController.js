import { learningService } from '../services/learningService.js';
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

export const learningController = {
  addStudyMinutes(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.addStudyMinutes(req.body?.mins));
  },

  recordExercise(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.recordExerciseResult(req.body || {}));
  },

  markLessonSkill(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.markLessonSkillDone(req.body || {}));
  },

  rateVocabSM2(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.rateVocabSM2({ vocabId: req.params.id, q: req.body?.q }));
  },

  toggleSaveWord(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.toggleSaveWord(req.body || {}));
  },

  toggleGrammarMastered(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.toggleGrammarMastered(req.params.id));
  },

  async saveCustomReading(req, res, next) {
    try {
      res.json(await authService.saveCustomUserContent(req.user?.maND, 'DocHieu', req.body));
    } catch (e) { next(e); }
  },

  async deleteCustomReading(req, res, next) {
    try {
      res.json(await authService.deleteCustomUserContent(req.user?.maND, 'DocHieu', req.params.id));
    } catch (e) { next(e); }
  },

  saveWritingDraft(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.saveWritingDraft(req.body || {}));
  },

  submitWriting(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.submitWriting(req.body || {}));
  },

  async saveCustomWritingPrompt(req, res, next) {
    try {
      res.json(await authService.saveCustomUserContent(req.user?.maND, 'DeViet', req.body));
    } catch (e) { next(e); }
  },

  async deleteCustomWritingPrompt(req, res, next) {
    try {
      res.json(await authService.deleteCustomUserContent(req.user?.maND, 'DeViet', req.params.id));
    } catch (e) { next(e); }
  },

  scoreSpeaking(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.scoreSpeaking(req.body || {}));
  },

  submitAssessment(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.submitAssessment(req.body || {}));
  },

  updateProgressMeta(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.updateProgressMeta(req.body || {}));
  },

  snoozeReminder(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.snoozeReminder30m());
  },

  triggerReminderDemo(req, res, next) {
    return sendHydrated(req, res, next, () => learningService.triggerReminderDemo());
  },
};
