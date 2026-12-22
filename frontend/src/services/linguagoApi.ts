import { apiClient, clearAccessToken, setAccessToken, silentRefreshToken } from './apiClient';
import type {
  AppSettings,
  AppState,
  BootstrapResponse,
  LessonNode,
  PendingDelete,
  QuestionItem,
  ReadingArticle,
  UserProfile,
  VocabCard,
  WritingPrompt,
} from '@/types/linguago';

export const linguagoApi = {
  async bootstrap(): Promise<BootstrapResponse> {
    const { data } = await apiClient.get<BootstrapResponse>('/state/bootstrap');
    return data;
  },

  async resetState(keepCustom = false): Promise<{ state: AppState }> {
    const { data } = await apiClient.post('/state/reset', { keepCustom });
    return data;
  },

  // Auth & Profile (JWT Access Token in RAM + HttpOnly Refresh Cookie)
  async getAuthConfig(): Promise<{ googleEnabled: boolean; googleClientId: string | null }> {
    const { data } = await apiClient.get('/auth/config');
    return data;
  },

  async registerLearner(payload: {
    name: string;
    email: string;
    password: string;
    level?: 'A1' | 'A2' | 'B1' | 'B2';
  }): Promise<{ accessToken: string; user: UserProfile; state: AppState }> {
    const { data } = await apiClient.post('/auth/register', payload);
    if (data?.accessToken) setAccessToken(data.accessToken);
    return data;
  },

  async loginLearner(payload: {
    email: string;
    password: string;
  }): Promise<{ accessToken: string; user: UserProfile; state: AppState }> {
    const { data } = await apiClient.post('/auth/login', payload);
    if (data?.accessToken) setAccessToken(data.accessToken);
    return data;
  },

  async loginWithGoogle(payload: {
    idToken: string;
  }): Promise<{ accessToken: string; user: UserProfile; state: AppState }> {
    const { data } = await apiClient.post('/auth/google', payload);
    if (data?.accessToken) setAccessToken(data.accessToken);
    return data;
  },

  async loginAdmin(payload: {
    email: string;
    password: string;
  }): Promise<{ accessToken: string; user: UserProfile; state: AppState }> {
    const { data } = await apiClient.post('/auth/admin/login', payload);
    if (data?.accessToken) setAccessToken(data.accessToken);
    return data;
  },

  async refreshAuth(): Promise<string | null> {
    return silentRefreshToken(true);
  },

  async logout(): Promise<{ ok: boolean; state?: AppState }> {
    try {
      const { data } = await apiClient.post('/auth/logout');
      return data;
    } finally {
      clearAccessToken();
    }
  },

  async updateProfile(payload: Partial<UserProfile>): Promise<{ user: UserProfile; state: AppState }> {
    const { data } = await apiClient.patch('/profile', payload);
    return data;
  },

  async updateSettings(payload: Partial<AppSettings>): Promise<{ settings: AppSettings; state: AppState }> {
    const { data } = await apiClient.patch('/settings', payload);
    return data;
  },

  // Learning & Progress
  async addStudyMinutes(mins: number): Promise<{ state: AppState; streakToast: string | null }> {
    const { data } = await apiClient.post('/progress/minutes', { mins });
    return data;
  },

  async recordExercise(payload: { exKey: string; scorePct: number; mins?: number }): Promise<{ isFirst: boolean; state: AppState; streakToast: string | null }> {
    const { data } = await apiClient.post('/progress/exercise', payload);
    return data;
  },

  async markLessonSkill(payload: { lessonId: string; skillKey: string }): Promise<{ state: AppState }> {
    const { data } = await apiClient.post('/progress/lesson-skill', payload);
    return data;
  },

  async updateProgressMeta(patch: Record<string, unknown>): Promise<{ state: AppState }> {
    const { data } = await apiClient.patch('/progress/meta', patch);
    return data;
  },

  async rateVocabSM2(vocabId: string, q: 1 | 3 | 4 | 5): Promise<{ vocab: VocabCard; state: AppState }> {
    const { data } = await apiClient.post(`/vocab/${encodeURIComponent(vocabId)}/rate`, { q });
    return data;
  },

  async toggleSaveWord(wordObj: { word: string; ipa?: string; pos?: string; meaning: string; example?: string; level?: string }): Promise<{ saved: boolean; state: AppState }> {
    const { data } = await apiClient.post('/vocab/save', wordObj);
    return data;
  },

  async toggleGrammarMastered(patternId: string): Promise<{ state: AppState }> {
    const { data } = await apiClient.post(`/grammar/${encodeURIComponent(patternId)}/toggle-mastered`);
    return data;
  },

  async saveCustomReading(article: ReadingArticle): Promise<{ ok: boolean; state: AppState }> {
    const { data } = await apiClient.post('/reading/custom', article);
    return data;
  },

  async deleteCustomReading(id: string): Promise<{ ok: boolean; state: AppState }> {
    const { data } = await apiClient.delete(`/reading/custom/${encodeURIComponent(id)}`);
    return data;
  },

  async saveWritingDraft(payload: { promptId: string; content: string }): Promise<{ ok: boolean; updatedAt: string; state: AppState }> {
    const { data } = await apiClient.post('/writing/draft', payload);
    return data;
  },

  async submitWriting(payload: { promptId: string; content: string; keywords?: string[] }): Promise<{
    analysis: {
      words: number;
      matchedKeywords: string[];
      suggestions: Array<{ type: string; original: string; fix: string; note: string }>;
      scorePct: number;
    };
    state: AppState;
  }> {
    const { data } = await apiClient.post('/writing/submit', payload);
    return data;
  },

  async saveCustomWritingPrompt(prompt: WritingPrompt): Promise<{ ok: boolean; state: AppState }> {
    const { data } = await apiClient.post('/writing/custom', prompt);
    return data;
  },

  async deleteCustomWritingPrompt(id: string): Promise<{ ok: boolean; state: AppState }> {
    const { data } = await apiClient.delete(`/writing/custom/${encodeURIComponent(id)}`);
    return data;
  },

  async scoreSpeaking(payload: { sentenceId: string; targetSentence: string; spokenText: string }): Promise<{
    result: { score: number; matched: number; total: number; words: Array<{ word: string; ok: boolean }> };
    state: AppState;
  }> {
    const { data } = await apiClient.post('/speaking/score', payload);
    return data;
  },

  async submitAssessment(payload: {
    testId?: string;
    title: string;
    examCategory?: string;
    checkpointId?: string | null;
    correctCount: number;
    totalCount: number;
    mins?: number;
  }): Promise<{ score10: number; grade: { label: string; tone: string }; state: AppState; streakToast: string | null }> {
    const { data } = await apiClient.post('/assessments/submit', payload);
    return data;
  },

  async snoozeReminder(): Promise<{ state: AppState }> {
    const { data } = await apiClient.post('/reminders/snooze');
    return data;
  },

  async triggerReminderDemo(): Promise<{ state: AppState }> {
    const { data } = await apiClient.post('/reminders/demo');
    return data;
  },

  // Admin Portal (NFR-04, BR-06, NFR-07)
  async adminUpsertVocab(item: Partial<VocabCard>): Promise<{ state: AppState }> {
    const { data } = await apiClient.post('/admin/vocab', item);
    return data;
  },

  async adminUpsertLesson(payload: { unitId: string; lesson: Partial<LessonNode> }): Promise<{ state: AppState }> {
    const { data } = await apiClient.post('/admin/lessons', payload);
    return data;
  },

  async adminUpsertQuestion(item: Partial<QuestionItem>): Promise<{ state: AppState }> {
    const { data } = await apiClient.post('/admin/questions', item);
    return data;
  },

  async adminSoftDelete(payload: { collection: string; id: string; unitId?: string | null; label: string; traceCode?: string }): Promise<{ pending: PendingDelete; state: AppState }> {
    const { data } = await apiClient.post('/admin/soft-delete', payload);
    return data;
  },

  async adminUndoSoftDelete(deleteId: string): Promise<{ restored: boolean; label?: string; state: AppState }> {
    const { data } = await apiClient.post(`/admin/soft-delete/${encodeURIComponent(deleteId)}/undo`);
    return data;
  },

  async adminCommitSoftDelete(deleteId: string): Promise<{ committed: boolean; state: AppState }> {
    const { data } = await apiClient.post(`/admin/soft-delete/${encodeURIComponent(deleteId)}/commit`);
    return data;
  },

  async adminToggleStatus(payload: { collection: string; id: string }): Promise<{ state: AppState }> {
    const { data } = await apiClient.post('/admin/toggle-status', payload);
    return data;
  },

  // PostgreSQL 22-Table Paginated TOEIC Bank APIs
  async getToeicSummary(): Promise<{
    totals: { decks: number; words: number; mastered: number; saved: number; due: number };
    byLevel: Array<{ level: string; decks: number; words: number; mastered: number; saved: number; due: number }>;
  }> {
    const { data } = await apiClient.get('/toeic/summary');
    return data;
  },

  async listToeicDecks(params: { level?: string; q?: string; page?: number; limit?: number }): Promise<{
    items: Array<{
      id: number;
      title: string;
      level: string;
      topic: string;
      word_count: number;
      mastered_count: number;
      due_count: number;
    }>;
    pagination: { page: number; limit: number; total: number; totalPages: number };
  }> {
    const { data } = await apiClient.get('/toeic/decks', { params });
    return data;
  },

  async listToeicVocab(params: {
    level?: string;
    deckId?: number | null;
    q?: string;
    filter?: string;
    page?: number;
    limit?: number;
  }): Promise<{
    items: Array<{
      id: number;
      deck_id: number;
      deck_title: string;
      level: string;
      topic: string;
      word: string;
      ipa: string;
      meaning: string;
      example: string;
      ef: number;
      n: number;
      iv: number;
      saved: boolean;
      due: boolean;
      mastered: boolean;
    }>;
    pagination: { page: number; limit: number; total: number; totalPages: number };
  }> {
    const { data } = await apiClient.get('/toeic/vocab', { params });
    return data;
  },

  async rateToeicVocab(id: number, q: 1 | 3 | 4 | 5) {
    const { data } = await apiClient.post(`/toeic/vocab/${id}/rate`, { q });
    return data;
  },

  async toggleSaveToeicVocab(id: number): Promise<{ id: number; saved: boolean }> {
    const { data } = await apiClient.post(`/toeic/vocab/${id}/save`);
    return data;
  },

  // Admin PostgreSQL 22-Table CRUD & Audit Log
  async adminPgListVocab(params: { level?: string; q?: string; page?: number; limit?: number }) {
    const { data } = await apiClient.get('/admin/pg/vocab', { params });
    return data as {
      items: Array<{
        id: number;
        deck_id: number;
        deck_title: string;
        level: string;
        word: string;
        ipa: string;
        meaning: string;
        example: string;
      }>;
      pagination: { page: number; limit: number; total: number; totalPages: number };
    };
  },

  async adminPgUpsertVocab(payload: {
    id?: number;
    deckId?: number;
    word: string;
    ipa?: string;
    meaning: string;
    example?: string;
  }) {
    const { data } = await apiClient.post('/admin/pg/vocab', payload);
    return data;
  },

  async adminPgSoftDeleteVocab(id: number) {
    const { data } = await apiClient.delete(`/admin/pg/vocab/${id}`);
    return data as { id: number; word: string };
  },

  async adminPgUndoSoftDeleteVocab(id: number) {
    const { data } = await apiClient.post(`/admin/pg/vocab/${id}/undo`);
    return data as { restored: boolean; item?: { id: number; word: string } };
  },

  async adminPgAuditLogs(limit = 30) {
    const { data } = await apiClient.get('/admin/pg/audit', { params: { limit } });
    return data as {
      items: Array<{
        id: number;
        actor: string;
        target_type: string;
        target_id: number;
        action_type: string;
        action: string;
        time: string;
      }>;
    };
  },

  // PostgreSQL Grammar Bank (BAI_HOC NguPhap + TIEN_DO_BAI_HOC)
  async getGrammarSummary() {
    const { data } = await apiClient.get('/grammar/summary');
    return data as {
      totals: { lessons: number; completed: number };
      byLevel: Array<{ level: string; course_title: string; lessons: number; completed: number }>;
    };
  },

  async listGrammarLessons(params: { level?: string; category?: string; q?: string } = {}) {
    const { data } = await apiClient.get('/grammar/lessons', { params });
    return data as {
      items: Array<{
        id: number;
        level: string;
        course_title: string;
        title: string;
        category: string;
        grammar_key: string;
        sort_order: number;
        audio_url: string | null;
        image_url: string | null;
        completed: boolean;
        content: {
          category?: string;
          grammarKey?: string;
          cefrjRef?: string;
          formula?: string;
          summary?: string;
          usage?: string[];
          signalWords?: string[];
          commonMistake?: string;
          examples?: Array<{ en: string; vi: string }>;
          miniQuiz?: { q: string; opts: string[]; ans: number; exp: string };
        };
      }>;
      total: number;
      totalInLevel?: number;
      categories?: string[];
    };
  },

  async getGrammarPracticeQuestions(id: number, limit = 8) {
    const { data } = await apiClient.get(`/grammar/lessons/${id}/practice`, { params: { limit } });
    return data as {
      lesson_id: number;
      level: string;
      grammar_key: string;
      items: Array<{
        id: number;
        level: string;
        stem: string;
        explanation: string | null;
        options: Array<{ id: number; order: number; text: string; is_correct: boolean }>;
      }>;
    };
  },

  async listPgQuestions(params: { level?: string; q?: string; page?: number; limit?: number } = {}) {
    const { data } = await apiClient.get('/pg-questions', { params });
    return data as {
      items: Array<{
        id: number;
        level: string;
        stem: string;
        explanation: string;
        audio_url: string | null;
        image_url: string | null;
        options: Array<{ id: number; order: number; text: string; is_correct: boolean }>;
      }>;
      pagination: { page: number; limit: number; total: number; totalPages: number };
    };
  },

  async toggleGrammarComplete(id: number) {
    const { data } = await apiClient.post(`/grammar/lessons/${id}/complete`);
    return data as { id: number; completed: boolean; status: string };
  },

  // PostgreSQL Assessments (BAI_KIEM_TRA, CAU_HOI, PHUONG_AN, LUOT_LAM_BAI)
  async listPgAssessments() {
    const { data } = await apiClient.get('/pg-assessments');
    return data as {
      items: Array<{
        id: number;
        title: string;
        level: string;
        test_type: string;
        duration_mins: number;
        question_count: number;
        attempts_count: number;
        best_score: number | null;
      }>;
      history: Array<{
        attempt_id: number;
        test_id: number;
        test_title: string;
        level: string;
        correct_count: number;
        score10: number;
        grade: string;
        submitted_at: string;
      }>;
    };
  },

  async getPgAssessmentQuestions(id: number) {
    const { data } = await apiClient.get(`/pg-assessments/${id}/questions`);
    return data as {
      test: { id: number; title: string; level: string; test_type: string; duration_mins: number };
      questions: Array<{
        id: number;
        sort_order: number;
        level: string;
        stem: string;
        explanation: string | null;
        audio_url: string | null;
        image_url: string | null;
        options: Array<{ id: number; order: number; text: string }>;
      }>;
    };
  },

  async submitPgAssessment(id: number, answers: Record<number, number>) {
    const { data } = await apiClient.post(`/pg-assessments/${id}/submit`, { answers });
    return data as {
      attempt_id: number;
      test: { id: number; title: string; level: string };
      total: number;
      correct_count: number;
      score10: number;
      grade: string;
      details: Array<{
        question_id: number;
        picked_option_id: number | null;
        correct_option_id: number;
        correct_text: string;
        explanation: string | null;
        is_correct: boolean;
      }>;
    };
  },

  // PostgreSQL Reading Bank (51 Part 6 + 65 Part 7 + 60 CEFR A1-B2)
  async getReadingSummary() {
    const { data } = await apiClient.get('/reading/summary');
    return data as {
      totals: { articles: number; completed: number };
      bySource: Array<{ source: string; count: number; completed: number }>;
      byLevel: Array<{ level: string; count: number; completed: number }>;
    };
  },

  async listReadingArticles(params: {
    source?: string;
    level?: string;
    q?: string;
    page?: number;
    limit?: number;
  } = {}) {
    const { data } = await apiClient.get('/reading/articles', { params });
    return data as {
      items: Array<{
        id: number;
        level: string;
        title: string;
        sort_order: number;
        source: string;
        category: string;
        passage_type: string;
        word_count: number;
        duration: string;
        question_count: number;
        glossary_count: number;
        completed: boolean;
        best_score: number | null;
      }>;
      pagination: { page: number; limit: number; total: number; totalPages: number };
    };
  },

  async getReadingArticle(id: number) {
    const { data } = await apiClient.get(`/reading/articles/${id}`);
    return data as {
      id: number;
      level: string;
      title: string;
      audio_url: string | null;
      image_url: string | null;
      completed: boolean;
      best_score: number | null;
      content: {
        source: string;
        category: string;
        passageType: string;
        wordCount: number;
        duration: string;
        passage: string;
        sentences: string[];
        glossary: Array<{ word: string; ipa: string; meaning: string }>;
        questions: Array<{
          question: string;
          options: string[];
          answerIndex: number;
          explanation: string;
        }>;
      };
    };
  },

  async completeReadingArticle(id: number, scorePct = 100) {
    const { data } = await apiClient.post(`/reading/articles/${id}/complete`, { scorePct });
    return data as { id: number; completed: boolean; best_score: number };
  },

  // Writing Translation Evaluator & PostgreSQL BAI_VIET Persistence
  async evaluateTranslationSentence(payload: {
    userText: string;
    refEn?: string;
    structureHint?: string;
    vocabHints?: Array<{ en: string; vi: string }>;
    speakerEn?: string;
  }) {
    const { data } = await apiClient.post('/writing/evaluate-sentence', payload);
    return data as {
      score10: number;
      status: 'excellent' | 'good' | 'needs_work';
      statusLabel: string;
      overview: string;
      structureHint: string;
      improvements: string[];
      improvedSentence: string;
    };
  },

  async savePgWriting(payload: {
    title: string;
    content: string;
    status: 'BanNhap' | 'DaNop';
    suggestions?: Array<{ type?: string; pos?: number; original: string; fix: string }>;
  }) {
    const { data } = await apiClient.post('/pg-writing/save', payload);
    return data as {
      id: number;
      word_count: number;
      status: 'BanNhap' | 'DaNop';
      updated_at: string;
    };
  },

  async listPgWritingHistory(limit = 12) {
    const { data } = await apiClient.get('/pg-writing/history', { params: { limit } });
    return data as {
      items: Array<{
        id: number;
        word_count: number;
        status: 'BanNhap' | 'DaNop';
        preview: string;
        updated_at: string;
        suggestion_count: number;
      }>;
    };
  },

  // Speech BR-04 Pronunciation Scorer & Pluggable STT Adapter Frame (UC-21)
  async getSpeechProvider() {
    const { data } = await apiClient.get('/speech/provider');
    return data as {
      provider: string;
      label: string;
      mode: 'browser_native' | 'server_adapter';
      ready: boolean;
      privacyNote: string;
    };
  },

  async scorePronunciationBR04(payload: { targetText: string; spokenText: string }) {
    const { data } = await apiClient.post('/speech/score-pronunciation', payload);
    return data as {
      score: number;
      matched: number;
      total: number;
      wrongCount: number;
      missingCount: number;
      words: Array<{
        word: string;
        spoken: string | null;
        status: 'matched' | 'wrong' | 'missing';
        ok: boolean;
      }>;
    };
  },

  async transcribeSpeechAudio(payload: { audioBase64: string; mimeType?: string; lang?: string }) {
    const { data } = await apiClient.post('/speech/transcribe', payload);
    return data as {
      provider: string;
      model?: string;
      fallbackToBrowser: boolean;
      degraded?: boolean;
      transcript: string;
      message?: string;
    };
  },

  async analyzeWritingEssay(payload: { title?: string; content: string; level?: string }) {
    const { data } = await apiClient.post('/writing/analyze', payload);
    return data as {
      score10: number;
      wordCount: number;
      status: 'excellent' | 'good' | 'needs_work';
      statusLabel: string;
      overview: string;
      rubric: { grammar: number; vocabulary: number; coherence: number; taskResponse: number };
      suggestions: Array<{ type: string; original: string; fix: string; explanation: string }>;
      provider: string;
      fallbackUsed: boolean;
      cached: boolean;
    };
  },

  async getAiStatus() {
    const { data } = await apiClient.get('/ai/status');
    return data as {
      status: string;
      llm: {
        provider: string;
        label: string;
        model: string;
        mode: string;
        ready: boolean;
        availableProviders: Array<{ id: string; label: string; configured: boolean }>;
      };
      stt: {
        provider: string;
        label: string;
        model: string;
        mode: 'browser_native' | 'server_adapter';
        ready: boolean;
        privacyNote: string;
        availableProviders: Array<{ id: string; label: string; configured: boolean }>;
      };
      media: {
        mode: string;
        label: string;
        baseUrl: string;
        ready: boolean;
      };
      cacheEntries: number;
    };
  },

  async listListeningLessons(params?: { level?: string; part?: string }) {
    const { data } = await apiClient.get('/listening/lessons', { params });
    return data as {
      items: Array<{
        id: number;
        level: string;
        part: string;
        topic: string;
        title: string;
        instruction: string;
        audio_url: string | null;
        segment_count: number;
        question_count: number;
      }>;
      total: number;
    };
  },

  async getListeningLesson(id: number) {
    const { data } = await apiClient.get(`/listening/lessons/${id}`);
    return data as {
      id: number;
      level: string;
      part: string;
      topic: string;
      title: string;
      instruction: string;
      audio_url: string | null;
      dialogue: string;
      segments: Array<{ speaker: string; en: string; vi?: string }>;
      questions: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
    };
  },
};
