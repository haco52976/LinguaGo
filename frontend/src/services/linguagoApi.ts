import { apiClient } from './apiClient';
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

  // Auth & Profile
  async loginLearner(payload: { email?: string; name?: string }): Promise<{ user: UserProfile; state: AppState }> {
    const { data } = await apiClient.post('/auth/login', payload);
    return data;
  },

  async loginAdmin(payload: { email: string; password: string }): Promise<{ user: UserProfile; state: AppState }> {
    const { data } = await apiClient.post('/auth/admin/login', payload);
    return data;
  },

  async logout(): Promise<{ ok: boolean; state: AppState }> {
    const { data } = await apiClient.post('/auth/logout');
    return data;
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
};
