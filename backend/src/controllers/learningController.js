import { learningService } from '../services/learningService.js';

export const learningController = {
  addStudyMinutes(req, res, next) {
    try { res.json(learningService.addStudyMinutes(req.body?.mins)); } catch (e) { next(e); }
  },

  recordExercise(req, res, next) {
    try { res.json(learningService.recordExerciseResult(req.body || {})); } catch (e) { next(e); }
  },

  markLessonSkill(req, res, next) {
    try { res.json(learningService.markLessonSkillDone(req.body || {})); } catch (e) { next(e); }
  },

  rateVocabSM2(req, res, next) {
    try { res.json(learningService.rateVocabSM2({ vocabId: req.params.id, q: req.body?.q })); } catch (e) { next(e); }
  },

  toggleSaveWord(req, res, next) {
    try { res.json(learningService.toggleSaveWord(req.body || {})); } catch (e) { next(e); }
  },

  toggleGrammarMastered(req, res, next) {
    try { res.json(learningService.toggleGrammarMastered(req.params.id)); } catch (e) { next(e); }
  },

  saveCustomReading(req, res, next) {
    try { res.json(learningService.saveCustomReading(req.body)); } catch (e) { next(e); }
  },

  deleteCustomReading(req, res, next) {
    try { res.json(learningService.deleteCustomReading(req.params.id)); } catch (e) { next(e); }
  },

  saveWritingDraft(req, res, next) {
    try { res.json(learningService.saveWritingDraft(req.body || {})); } catch (e) { next(e); }
  },

  submitWriting(req, res, next) {
    try { res.json(learningService.submitWriting(req.body || {})); } catch (e) { next(e); }
  },

  saveCustomWritingPrompt(req, res, next) {
    try { res.json(learningService.saveCustomWritingPrompt(req.body)); } catch (e) { next(e); }
  },

  deleteCustomWritingPrompt(req, res, next) {
    try { res.json(learningService.deleteCustomWritingPrompt(req.params.id)); } catch (e) { next(e); }
  },

  scoreSpeaking(req, res, next) {
    try { res.json(learningService.scoreSpeaking(req.body || {})); } catch (e) { next(e); }
  },

  submitAssessment(req, res, next) {
    try { res.json(learningService.submitAssessment(req.body || {})); } catch (e) { next(e); }
  },

  updateProgressMeta(req, res, next) {
    try { res.json(learningService.updateProgressMeta(req.body || {})); } catch (e) { next(e); }
  },

  snoozeReminder(_req, res, next) {
    try { res.json(learningService.snoozeReminder30m()); } catch (e) { next(e); }
  },

  triggerReminderDemo(_req, res, next) {
    try { res.json(learningService.triggerReminderDemo()); } catch (e) { next(e); }
  },
};
