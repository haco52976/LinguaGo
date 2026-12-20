import { Router } from 'express';
import { authController } from '../controllers/authController.js';
import { stateController } from '../controllers/stateController.js';
import { learningController } from '../controllers/learningController.js';
import { adminController } from '../controllers/adminController.js';

const router = Router();

// Health & Bootstrap
router.get('/health', (_req, res) => res.json({ status: 'ok', service: 'linguago-backend-mock' }));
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

export default router;
