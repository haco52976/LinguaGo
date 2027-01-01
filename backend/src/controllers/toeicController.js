import { pgRepository } from '../repositories/pgRepository.js';
import { scorePronunciationBR04 } from '../services/pronunciationScorer.js';
import { getSttProviderInfo, transcribeAudioAdapter } from '../services/sttProviderAdapter.js';
import {
  analyzeEssayWithLLM,
  evaluateSentenceWithLLM,
  getFullAiSystemStatus,
} from '../services/llmWritingAdapter.js';

function learnerEmailOf(req) {
  return req.user?.email;
}

function adminEmailOf(req) {
  return req.user?.email;
}

export const toeicController = {
  async getSummary(req, res, next) {
    try {
      res.json(await pgRepository.getToeicSummary(learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  async listDecks(req, res, next) {
    try {
      const { level, q, page, limit } = req.query;
      res.json(await pgRepository.listToeicDecks({ level, q, page, limit, learnerEmail: learnerEmailOf(req) }));
    } catch (e) { next(e); }
  },

  async listVocab(req, res, next) {
    try {
      const { level, deckId, q, filter, page, limit } = req.query;
      res.json(
        await pgRepository.listToeicVocab({
          level,
          deckId,
          q,
          filter,
          page,
          limit,
          learnerEmail: learnerEmailOf(req),
        })
      );
    } catch (e) { next(e); }
  },

  async rateVocab(req, res, next) {
    try {
      const q = Number(req.body?.q);
      if (![1, 3, 4, 5].includes(q)) {
        return res.status(400).json({ error: 'Giá trị đánh giá SM-2 (q) phải là 1, 3, 4 hoặc 5.' });
      }
      res.json(await pgRepository.rateVocabSM2(req.params.id, q, learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  async toggleSaveVocab(req, res, next) {
    try {
      res.json(await pgRepository.toggleSaveVocab(req.params.id, learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  // Admin PostgreSQL CRUD + 6s Soft-Delete + Audit Log (Protected by requireAuth + requireAdmin)
  async adminListVocab(req, res, next) {
    try {
      const { level, deckId, q, page, limit } = req.query;
      res.json(
        await pgRepository.listToeicVocab({
          level,
          deckId,
          q,
          page,
          limit: limit || 25,
          includeDrafts: true,
          learnerEmail: adminEmailOf(req),
        })
      );
    } catch (e) { next(e); }
  },

  async adminUpsertVocab(req, res, next) {
    try {
      res.json(await pgRepository.adminUpsertVocab(req.body || {}, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async adminSoftDeleteVocab(req, res, next) {
    try {
      res.json(await pgRepository.adminSoftDeleteVocab(req.params.id, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async adminUndoSoftDeleteVocab(req, res, next) {
    try {
      res.json(await pgRepository.adminUndoSoftDeleteVocab(req.params.id, adminEmailOf(req)));
    } catch (e) { next(e); }
  },

  async adminAuditLogs(req, res, next) {
    try {
      res.json({ items: await pgRepository.listAuditLogs(req.query.limit) });
    } catch (e) { next(e); }
  },

  // Grammar PostgreSQL APIs
  async getGrammarSummary(req, res, next) {
    try {
      res.json(await pgRepository.getGrammarSummary(learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  async listGrammarLessons(req, res, next) {
    try {
      const { level, category, q } = req.query;
      res.json(await pgRepository.listGrammarLessons({ level, category, q, learnerEmail: learnerEmailOf(req) }));
    } catch (e) { next(e); }
  },

  async getGrammarPracticeQuestions(req, res, next) {
    try {
      res.json(await pgRepository.getGrammarPracticeQuestions(req.params.id, req.query.limit));
    } catch (e) { next(e); }
  },

  async listPgQuestions(req, res, next) {
    try {
      const { level, q, page, limit } = req.query;
      res.json(await pgRepository.listPgQuestions({ level, q, page, limit }));
    } catch (e) { next(e); }
  },

  async toggleGrammarComplete(req, res, next) {
    try {
      res.json(await pgRepository.toggleGrammarComplete(req.params.id, learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  // Assessment PostgreSQL APIs
  async listAssessments(req, res, next) {
    try {
      res.json(await pgRepository.listAssessments(learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  async getAssessmentQuestions(req, res, next) {
    try {
      const includeAnswers = String(req.query.mode || '').toLowerCase() === 'practice';
      res.json(await pgRepository.getAssessmentQuestions(req.params.id, { includeAnswers }));
    } catch (e) { next(e); }
  },

  async submitAssessmentAttempt(req, res, next) {
    try {
      res.json(
        await pgRepository.submitAssessmentAttempt(
          req.params.id,
          req.body?.answers || {},
          learnerEmailOf(req)
        )
      );
    } catch (e) { next(e); }
  },

  // Reading Bank PostgreSQL APIs
  async getReadingSummary(req, res, next) {
    try {
      res.json(await pgRepository.getReadingSummary(learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  async listReadingArticles(req, res, next) {
    try {
      const { source, level, q, page, limit } = req.query;
      res.json(
        await pgRepository.listReadingArticles({
          source,
          level,
          q,
          page,
          limit,
          learnerEmail: learnerEmailOf(req),
        })
      );
    } catch (e) { next(e); }
  },

  async getReadingArticle(req, res, next) {
    try {
      res.json(await pgRepository.getReadingArticle(req.params.id, learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  async completeReadingArticle(req, res, next) {
    try {
      res.json(await pgRepository.completeReadingArticle(req.params.id, req.body?.scorePct, learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  // Writing Translation Evaluator (LLM 3-API Adapter + 0ms fallback) & PostgreSQL BAI_VIET persistence
  async evaluateTranslationSentence(req, res, next) {
    try {
      res.json(await evaluateSentenceWithLLM(req.body || {}));
    } catch (e) { next(e); }
  },

  async analyzeWritingEssay(req, res, next) {
    try {
      res.json(await analyzeEssayWithLLM(req.body || {}));
    } catch (e) { next(e); }
  },

  async savePgWriting(req, res, next) {
    try {
      const body = req.body || {};
      let suggestions = Array.isArray(body.suggestions) ? body.suggestions : [];
      let analysis = null;
      const isSubmit = body.status === 'DaNop';
      if (isSubmit && body.content && suggestions.length === 0) {
        analysis = await analyzeEssayWithLLM({
          title: body.title,
          content: body.content,
          level: body.level || 'A2',
        });
        suggestions = (analysis.suggestions || []).map((s, idx) => ({
          pos: idx,
          original: s.original || '',
          fix: s.fix || '',
          type: ['ChinhTa', 'NguPhap', 'TuVung'].includes(s.type) ? s.type : 'NguPhap',
        }));
      }
      const saved = await pgRepository.savePgWriting({
        draftId: body.draftId || null,
        title: body.title,
        content: body.content,
        status: body.status,
        suggestions,
        learnerEmail: learnerEmailOf(req),
      });
      res.json({ ...saved, analysis });
    } catch (e) { next(e); }
  },

  async listPgWritingHistory(req, res, next) {
    try {
      res.json(await pgRepository.listPgWritingHistory(req.query.limit, learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  async applyWritingSuggestion(req, res, next) {
    try {
      res.json(await pgRepository.markWritingSuggestionApplied(req.params.id, learnerEmailOf(req)));
    } catch (e) { next(e); }
  },

  // TOEIC Listening Part 1-4 PostgreSQL Bank APIs
  async listListeningLessons(req, res, next) {
    try {
      const { level, part } = req.query;
      res.json(await pgRepository.listListeningLessons({ level, part }));
    } catch (e) { next(e); }
  },

  async getListeningLesson(req, res, next) {
    try {
      res.json(await pgRepository.getListeningLesson(req.params.id));
    } catch (e) { next(e); }
  },

  // Unified AI, STT & Media Storage Status (Server-side — replaces insecure client localStorage config)
  async getAiStatus(_req, res) {
    res.json(getFullAiSystemStatus());
  },

  // Speech / BR-04 Pronunciation Scorer & Pluggable STT Adapter Frame (UC-21)
  async getSpeechProvider(_req, res) {
    res.json(getSttProviderInfo());
  },

  async scorePronunciation(req, res, next) {
    try {
      res.json(scorePronunciationBR04(req.body || {}));
    } catch (e) { next(e); }
  },

  async transcribeSpeech(req, res, next) {
    try {
      res.json(await transcribeAudioAdapter(req.body || {}));
    } catch (e) { next(e); }
  },
};
