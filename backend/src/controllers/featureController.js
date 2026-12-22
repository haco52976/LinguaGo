// Controllers
import { randomUUID } from 'node:crypto';
import { pgFeatureRepository } from '../repositories/pgFeatureRepository.js';
import { memoryRepository } from '../repositories/memoryRepository.js';
import { analyzeWritingLocal } from '../strategies/gradingStrategy.js';

const LEVELS = ['ALL', 'A1', 'A2', 'B1', 'B2'];
const PLACEMENT_TTL_MS = 30 * 60 * 1000;
const PLACEMENT_MAX_SESSIONS = 500;
// Phiên làm bài xếp lớp: token -> { email, questionIds, expiresAt }. Dùng một lần.
const placementSessions = new Map();

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

// state phiên phía server (authService). Không nhận email từ client.
function currentEmail() {
  const { user } = memoryRepository.getState();
  if (!user?.loggedIn || !user.email) throw httpError(401, 'Bạn cần đăng nhập để dùng tính năng này.');
  return user.email;
}

function positiveInt(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= 2147483647 ? n : null;
}

function prunePlacementSessions() {
  const now = Date.now();
  for (const [token, session] of placementSessions) {
    if (session.expiresAt <= now) placementSessions.delete(token);
  }
  while (placementSessions.size >= PLACEMENT_MAX_SESSIONS) {
    placementSessions.delete(placementSessions.keys().next().value);
  }
}

export const featureController = {
  async getWritingDetail(req, res, next) {
    try {
      const id = positiveInt(req.params.id);
      if (!id) throw httpError(400, 'Mã bài viết không hợp lệ.');
      const item = await pgFeatureRepository.getWritingDetail(id, currentEmail());

      const rules = analyzeWritingLocal(item.content).suggestions;
      item.suggestions = item.suggestions.map((s) => ({
        ...s,
        explanation:
          rules.find((r) => r.original === s.original && r.fix === s.fix)?.note || null,
      }));
      res.json(item);
    } catch (e) { next(e); }
  },

  async listMistakes(req, res, next) {
    try {
      const level = String(req.query.level || 'ALL').toUpperCase();
      if (!LEVELS.includes(level)) throw httpError(400, 'level phải là ALL, A1, A2, B1 hoặc B2.');
      const email = currentEmail();
      const data = await pgFeatureRepository.listMistakes(email, { level });
      res.json({ ...data, owner: email });
    } catch (e) { next(e); }
  },

  async search(req, res, next) {
    try {
      const q = String(req.query.q || '').trim();
      if (q.length > 80) throw httpError(400, 'Từ khóa tối đa 80 ký tự.');
      if (q.length < 2) return res.json({ q, vocab: [], grammar: [], reading: [], exams: [] });
      res.json({ q, ...(await pgFeatureRepository.globalSearch(q, 5)) });
    } catch (e) { next(e); }
  },

  async getPlacement(_req, res, next) {
    try {
      const email = currentEmail();
      const items = await pgFeatureRepository.getPlacementQuestions(2);
      prunePlacementSessions();
      const token = randomUUID();
      placementSessions.set(token, {
        email,
        questionIds: items.map((q) => q.id),
        expiresAt: Date.now() + PLACEMENT_TTL_MS,
      });
      res.set('Cache-Control', 'no-store');
      res.json({ token, items });
    } catch (e) { next(e); }
  },

  async gradePlacement(req, res, next) {
    try {
      const { token, answers } = req.body || {};
      if (typeof token !== 'string' || !answers || typeof answers !== 'object') {
        throw httpError(400, 'Thiếu token hoặc answers.');
      }
      const email = currentEmail();
      const session = placementSessions.get(token);
      if (!session || session.email !== email || session.expiresAt <= Date.now()) {
        throw httpError(410, 'Phiên xếp lớp đã hết hạn hoặc đã được chấm. Hãy làm lại bài.');
      }
      if (session.questionIds.some((id) => !positiveInt(answers[id]))) {
        throw httpError(400, 'Hãy trả lời đủ 8 câu trước khi chấm.');
      }
      placementSessions.delete(token);
      res.json(await pgFeatureRepository.gradePlacement(session.questionIds, answers));
    } catch (e) { next(e); }
  },

  async bookmarkVocab(req, res, next) {
    try {
      const vocabId = req.body?.vocabId == null ? null : positiveInt(req.body.vocabId);
      const word = String(req.body?.word || '').trim();
      if (req.body?.vocabId != null && !vocabId) throw httpError(400, 'vocabId không hợp lệ.');
      if (!vocabId && !word) throw httpError(400, 'Cần vocabId hoặc word.');
      if (word.length > 120) throw httpError(400, 'word tối đa 120 ký tự.');
      res.json(await pgFeatureRepository.bookmarkVocab(currentEmail(), { vocabId, word }));
    } catch (e) { next(e); }
  },
};
