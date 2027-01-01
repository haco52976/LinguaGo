import { Router } from 'express';
import { z } from 'zod';
import { checkDbHealth } from '../db/pool.js';
import { authController } from '../controllers/authController.js';
import { stateController } from '../controllers/stateController.js';
import { learningController } from '../controllers/learningController.js';
import { adminController } from '../controllers/adminController.js';
import { pgAdminController } from '../controllers/pgAdminController.js';
import { toeicController } from '../controllers/toeicController.js';
import { syncController } from '../controllers/syncController.js';
import { featureController } from '../controllers/featureController.js';
import { optionalAuth, requireAdmin, requireAuth } from '../middleware/authMiddleware.js';
import { adminLoginRateLimiter, authRateLimiter, refreshRateLimiter, validateBody } from '../middleware/securityMiddleware.js';

const router = Router();

// Zod validation schemas
const registerSchema = z.object({
  name: z.string().trim().min(2, 'Họ tên phải có ít nhất 2 ký tự.').max(120),
  email: z.string().trim().email('Địa chỉ email không hợp lệ.').max(180),
  password: z.string().min(8, 'Mật khẩu phải có ít nhất 8 ký tự.').max(100),
  level: z.enum(['A1', 'A2', 'B1', 'B2']).optional(),
});

const loginSchema = z.object({
  email: z.string().trim().email('Địa chỉ email không hợp lệ.'),
  password: z.string().min(1, 'Vui lòng nhập mật khẩu.'),
});

const googleLoginSchema = z.object({
  idToken: z.string().min(10, 'Thiếu Google ID Token.'),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Vui lòng nhập mật khẩu hiện tại.'),
  newPassword: z.string().min(8, 'Mật khẩu mới phải có ít nhất 8 ký tự.').max(100),
});

const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Địa chỉ email không hợp lệ.'),
});

const resetPasswordSchema = z.object({
  token: z.string().trim().min(10, 'Mã đặt lại mật khẩu không hợp lệ.'),
  newPassword: z.string().min(8, 'Mật khẩu mới phải có ít nhất 8 ký tự.').max(100),
});

// Public Health & Auth Config
router.get('/health', async (_req, res) => {
  try {
    const db = await checkDbHealth();
    res.json({ status: 'ok', service: 'linguago-backend', database: db });
  } catch (err) {
    res.status(503).json({ status: 'degraded', error: err.message });
  }
});

router.get('/auth/config', authController.getConfig);

// Public Auth Routes (Rate-limited + Zod validated)
router.post('/auth/register', authRateLimiter, validateBody(registerSchema), authController.register);
router.post('/auth/login', authRateLimiter, validateBody(loginSchema), authController.loginLearner);
router.post('/auth/google', authRateLimiter, validateBody(googleLoginSchema), authController.loginWithGoogle);
router.post('/auth/admin/login', adminLoginRateLimiter, validateBody(loginSchema), authController.loginAdmin);
router.post('/auth/refresh', refreshRateLimiter, authController.refresh);
router.post('/auth/logout', authController.logout);
router.post('/auth/forgot-password', authRateLimiter, validateBody(forgotPasswordSchema), authController.forgotPassword);
router.post('/auth/reset-password', authRateLimiter, validateBody(resetPasswordSchema), authController.resetPassword);

// Authenticated User Profile & Bootstrap
router.get('/auth/me', requireAuth, authController.me);
router.post('/auth/change-password', requireAuth, validateBody(changePasswordSchema), authController.changePassword);
router.delete('/auth/account', requireAuth, authController.deleteAccount);
router.get('/state/bootstrap', optionalAuth, stateController.getBootstrap);
router.post('/state/reset', requireAuth, (req, res, next) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({ error: 'Không cho phép đặt lại dữ liệu ở môi trường Production.' });
  }
  return stateController.resetState(req, res, next);
});

router.patch('/profile', requireAuth, authController.updateProfile);
router.patch('/settings', requireAuth, authController.updateSettings);

// Learner Learning & Progress Routes (Protected by requireAuth)
router.post('/progress/minutes', requireAuth, learningController.addStudyMinutes);
router.post('/progress/exercise', requireAuth, learningController.recordExercise);
router.post('/progress/lesson-skill', requireAuth, learningController.markLessonSkill);
router.patch('/progress/meta', requireAuth, learningController.updateProgressMeta);

router.post('/vocab/:id/rate', requireAuth, learningController.rateVocabSM2);
router.post('/vocab/save', requireAuth, learningController.toggleSaveWord);

router.post('/grammar/:id/toggle-mastered', requireAuth, learningController.toggleGrammarMastered);

router.post('/reading/custom', requireAuth, learningController.saveCustomReading);
router.delete('/reading/custom/:id', requireAuth, learningController.deleteCustomReading);

router.post('/writing/draft', requireAuth, learningController.saveWritingDraft);
router.post('/writing/submit', requireAuth, learningController.submitWriting);
router.post('/writing/custom', requireAuth, learningController.saveCustomWritingPrompt);
router.delete('/writing/custom/:id', requireAuth, learningController.deleteCustomWritingPrompt);

router.post('/speaking/score', requireAuth, learningController.scoreSpeaking);
router.post('/assessments/submit', requireAuth, learningController.submitAssessment);

router.post('/reminders/snooze', requireAuth, learningController.snoozeReminder);
router.post('/reminders/demo', requireAuth, learningController.triggerReminderDemo);

// Admin Portal Routes (Strict RBAC: requireAuth + requireAdmin -> NFR-04, BR-06, NFR-07)
router.post('/admin/vocab', requireAuth, requireAdmin, adminController.upsertVocab);
router.post('/admin/lessons', requireAuth, requireAdmin, adminController.upsertLesson);
router.post('/admin/questions', requireAuth, requireAdmin, adminController.upsertQuestion);
router.post('/admin/soft-delete', requireAuth, requireAdmin, adminController.softDelete);
router.post('/admin/soft-delete/:deleteId/undo', requireAuth, requireAdmin, adminController.undoSoftDelete);
router.post('/admin/soft-delete/:deleteId/commit', requireAuth, requireAdmin, adminController.commitSoftDelete);
router.post('/admin/toggle-status', requireAuth, requireAdmin, adminController.toggleStatus);

router.get('/admin/pg/vocab', requireAuth, requireAdmin, toeicController.adminListVocab);
router.post('/admin/pg/vocab', requireAuth, requireAdmin, toeicController.adminUpsertVocab);
router.delete('/admin/pg/vocab/:id', requireAuth, requireAdmin, toeicController.adminSoftDeleteVocab);
router.post('/admin/pg/vocab/:id/undo', requireAuth, requireAdmin, toeicController.adminUndoSoftDeleteVocab);
router.get('/admin/pg/audit', requireAuth, requireAdmin, toeicController.adminAuditLogs);

router.get('/admin/pg/stats', requireAuth, requireAdmin, pgAdminController.stats);
router.get('/admin/pg/courses', requireAuth, requireAdmin, pgAdminController.listCourses);
router.get('/admin/pg/lessons', requireAuth, requireAdmin, pgAdminController.listLessons);
router.post('/admin/pg/lessons', requireAuth, requireAdmin, pgAdminController.upsertLesson);
router.post('/admin/pg/lessons/:id/toggle-status', requireAuth, requireAdmin, pgAdminController.toggleLessonStatus);
router.delete('/admin/pg/lessons/:id', requireAuth, requireAdmin, pgAdminController.softDeleteLesson);
router.post('/admin/pg/lessons/:id/undo', requireAuth, requireAdmin, pgAdminController.undoSoftDeleteLesson);

router.get('/admin/pg/questions', requireAuth, requireAdmin, pgAdminController.listQuestions);
router.post('/admin/pg/questions', requireAuth, requireAdmin, pgAdminController.upsertQuestion);
router.delete('/admin/pg/questions/:id', requireAuth, requireAdmin, pgAdminController.softDeleteQuestion);
router.post('/admin/pg/questions/:id/undo', requireAuth, requireAdmin, pgAdminController.undoSoftDeleteQuestion);

router.get('/admin/pg/users', requireAuth, requireAdmin, pgAdminController.listUsers);
router.post('/admin/pg/users/:id/toggle-status', requireAuth, requireAdmin, pgAdminController.toggleUserStatus);
router.post('/admin/pg/reminders/sweep', requireAuth, requireAdmin, pgAdminController.runReminderSweep);

// PostgreSQL 22-Table Multi-Tenant Learner Endpoints (Protected by requireAuth)
router.get('/toeic/summary', requireAuth, toeicController.getSummary);
router.get('/toeic/decks', requireAuth, toeicController.listDecks);
router.get('/toeic/vocab', requireAuth, toeicController.listVocab);
router.post('/toeic/vocab/:id/rate', requireAuth, toeicController.rateVocab);
router.post('/toeic/vocab/:id/save', requireAuth, toeicController.toggleSaveVocab);

router.get('/grammar/summary', requireAuth, toeicController.getGrammarSummary);
router.get('/grammar/lessons', requireAuth, toeicController.listGrammarLessons);
router.get('/grammar/lessons/:id/practice', requireAuth, toeicController.getGrammarPracticeQuestions);
router.post('/grammar/lessons/:id/complete', requireAuth, toeicController.toggleGrammarComplete);

router.get('/pg-questions', requireAuth, toeicController.listPgQuestions);
router.get('/pg-assessments', requireAuth, toeicController.listAssessments);
router.get('/pg-assessments/:id/questions', requireAuth, toeicController.getAssessmentQuestions);
router.post('/pg-assessments/:id/submit', requireAuth, toeicController.submitAssessmentAttempt);

router.get('/reading/summary', requireAuth, toeicController.getReadingSummary);
router.get('/reading/articles', requireAuth, toeicController.listReadingArticles);
router.get('/reading/articles/:id', requireAuth, toeicController.getReadingArticle);
router.post('/reading/articles/:id/complete', requireAuth, toeicController.completeReadingArticle);

router.post('/writing/evaluate-sentence', requireAuth, toeicController.evaluateTranslationSentence);
router.post('/writing/analyze', requireAuth, toeicController.analyzeWritingEssay);
router.post('/pg-writing/save', requireAuth, toeicController.savePgWriting);
router.get('/pg-writing/history', requireAuth, toeicController.listPgWritingHistory);
router.post('/pg-writing/suggestions/:id/apply', requireAuth, toeicController.applyWritingSuggestion);

router.get('/listening/lessons', requireAuth, toeicController.listListeningLessons);
router.get('/listening/lessons/:id', requireAuth, toeicController.getListeningLesson);

router.get('/ai/status', requireAuth, toeicController.getAiStatus);
router.get('/speech/provider', requireAuth, toeicController.getSpeechProvider);
router.post('/speech/score-pronunciation', requireAuth, toeicController.scorePronunciation);
router.post('/speech/transcribe', requireAuth, toeicController.transcribeSpeech);

// Data Sync (Part II — Protected by requireAuth for multi-tenant isolation)
router.get('/sync/overview', requireAuth, syncController.overview);
router.get('/sync/path', requireAuth, syncController.path);
router.get('/sync/progress', requireAuth, syncController.progress);
router.post('/sync/speaking-log', requireAuth, syncController.speakingLog);
router.get('/sync/reminders', requireAuth, syncController.reminders);
router.post('/sync/reminders/snooze', requireAuth, syncController.snooze);
router.post('/sync/reminders/click-study', requireAuth, syncController.clickStudy);

// EdTech Core Features (Part V — Protected by requireAuth for multi-tenant isolation)
router.get('/features/writing/:id', requireAuth, featureController.getWritingDetail);
router.get('/features/mistakes', requireAuth, featureController.listMistakes);
router.get('/features/search', requireAuth, featureController.search);
router.get('/features/placement', requireAuth, featureController.getPlacement);
router.post('/features/placement/grade', requireAuth, featureController.gradePlacement);
router.post('/features/vocab/bookmark', requireAuth, featureController.bookmarkVocab);

export default router;
