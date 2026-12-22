import { Router } from 'express';
import { checkDbHealth } from '../db/pool.js';
import { authController } from '../controllers/authController.js';
import { stateController } from '../controllers/stateController.js';
import { learningController } from '../controllers/learningController.js';
import { adminController } from '../controllers/adminController.js';
import { toeicController } from '../controllers/toeicController.js';
import { featureController } from '../controllers/featureController.js';

const router = Router();

// Health & Bootstrap
router.get('/health', async (_req, res) => {
  try {
    const db = await checkDbHealth();
    res.json({ status: 'ok', service: 'linguago-backend', database: db });
  } catch (err) {
    res.status(503).json({ status: 'degraded', error: err.message });
  }
});
router.get('/state/bootstrap', stateController.getBootstrap);
router.post('/state/reset', stateController.resetState);

// Auth & Profile/Settings
router.post('/auth/login', authController.loginLearner);
router.post('/auth/admin/login', authController.loginAdmin);
router.post('/auth/logout', authController.logout);
router.patch('/profile', authController.updateProfile);
router.patch('/settings', authController.updateSettings);

// Learning & Progress (HocLieu, TuVungSM2, LuyenKyNang, KiemTra, TienDoNhac)
router.post('/progress/minutes', learningController.addStudyMinutes);
router.post('/progress/exercise', learningController.recordExercise);
router.post('/progress/lesson-skill', learningController.markLessonSkill);
router.patch('/progress/meta', learningController.updateProgressMeta);

router.post('/vocab/:id/rate', learningController.rateVocabSM2);
router.post('/vocab/save', learningController.toggleSaveWord);

router.post('/grammar/:id/toggle-mastered', learningController.toggleGrammarMastered);

router.post('/reading/custom', learningController.saveCustomReading);
router.delete('/reading/custom/:id', learningController.deleteCustomReading);

router.post('/writing/draft', learningController.saveWritingDraft);
router.post('/writing/submit', learningController.submitWriting);
router.post('/writing/custom', learningController.saveCustomWritingPrompt);
router.delete('/writing/custom/:id', learningController.deleteCustomWritingPrompt);

router.post('/speaking/score', learningController.scoreSpeaking);
router.post('/assessments/submit', learningController.submitAssessment);

router.post('/reminders/snooze', learningController.snoozeReminder);
router.post('/reminders/demo', learningController.triggerReminderDemo);

// Admin Portal (QuanTri — NFR-04, BR-06, NFR-07)
router.post('/admin/vocab', adminController.upsertVocab);
router.post('/admin/lessons', adminController.upsertLesson);
router.post('/admin/questions', adminController.upsertQuestion);
router.post('/admin/soft-delete', adminController.softDelete);
router.post('/admin/soft-delete/:deleteId/undo', adminController.undoSoftDelete);
router.post('/admin/soft-delete/:deleteId/commit', adminController.commitSoftDelete);
router.post('/admin/toggle-status', adminController.toggleStatus);

// PostgreSQL 22-Table Paginated TOEIC & Admin Endpoints
router.get('/toeic/summary', toeicController.getSummary);
router.get('/toeic/decks', toeicController.listDecks);
router.get('/toeic/vocab', toeicController.listVocab);
router.post('/toeic/vocab/:id/rate', toeicController.rateVocab);
router.post('/toeic/vocab/:id/save', toeicController.toggleSaveVocab);

router.get('/admin/pg/vocab', toeicController.adminListVocab);
router.post('/admin/pg/vocab', toeicController.adminUpsertVocab);
router.delete('/admin/pg/vocab/:id', toeicController.adminSoftDeleteVocab);
router.post('/admin/pg/vocab/:id/undo', toeicController.adminUndoSoftDeleteVocab);
router.get('/admin/pg/audit', toeicController.adminAuditLogs);

// PostgreSQL Grammar & Assessment Bank (BAI_HOC NguPhap, BAI_KIEM_TRA, CAU_HOI, PHUONG_AN, LUOT_LAM_BAI)
router.get('/grammar/summary', toeicController.getGrammarSummary);
router.get('/grammar/lessons', toeicController.listGrammarLessons);
router.get('/grammar/lessons/:id/practice', toeicController.getGrammarPracticeQuestions);
router.post('/grammar/lessons/:id/complete', toeicController.toggleGrammarComplete);

router.get('/pg-questions', toeicController.listPgQuestions);
router.get('/pg-assessments', toeicController.listAssessments);
router.get('/pg-assessments/:id/questions', toeicController.getAssessmentQuestions);
router.post('/pg-assessments/:id/submit', toeicController.submitAssessmentAttempt);

// PostgreSQL Reading Bank (BAI_HOC DocHieu: 51 Part 6 + 65 Part 7 + 60 CEFR A1-B2)
router.get('/reading/summary', toeicController.getReadingSummary);
router.get('/reading/articles', toeicController.listReadingArticles);
router.get('/reading/articles/:id', toeicController.getReadingArticle);
router.post('/reading/articles/:id/complete', toeicController.completeReadingArticle);

// PostgreSQL Writing Studio (Sentence Translation Evaluator + BAI_VIET / GOI_Y_SUA_LOI)
router.post('/writing/evaluate-sentence', toeicController.evaluateTranslationSentence);
router.post('/pg-writing/save', toeicController.savePgWriting);
router.get('/pg-writing/history', toeicController.listPgWritingHistory);

// Speech BR-04 Pronunciation Scorer & Pluggable STT Adapter Frame (UC-21)
router.get('/speech/provider', toeicController.getSpeechProvider);
router.post('/speech/score-pronunciation', toeicController.scorePronunciation);
router.post('/speech/transcribe', toeicController.transcribeSpeech);

export default router;

// EdTech Core Features =====
router.get('/features/writing/:id', featureController.getWritingDetail);
router.get('/features/mistakes', featureController.listMistakes);
router.get('/features/search', featureController.search);
router.get('/features/placement', featureController.getPlacement);
router.post('/features/placement/grade', featureController.gradePlacement);
router.post('/features/vocab/bookmark', featureController.bookmarkVocab);
