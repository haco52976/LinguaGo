import { memoryRepository, todayISO, formatDateTime } from '../repositories/memoryRepository.js';
import { calcSM2Next } from '../strategies/sm2Strategy.js';
import { classifyScore, countWords, analyzeWritingLocal, scorePronunciation } from '../strategies/gradingStrategy.js';

function checkDailyGoalStreak(state) {
  const today = todayISO();
  let streakToast = null;
  if (state.settings.learnedMinToday >= state.settings.dailyGoalMin && state.settings.lastStreakDate !== today) {
    state.settings.streak += 1;
    state.settings.lastStreakDate = today;
    streakToast = `Chúc mừng! Đạt mục tiêu ${state.settings.dailyGoalMin} phút/ngày · Chuỗi tăng lên ${state.settings.streak} ngày!`;
  }
  return streakToast;
}

export const learningService = {
  addStudyMinutes(mins) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    state.settings.learnedMinToday += Number(mins) || 0;
    sp.progress.weeklyMin[sp.progress.weeklyMin.length - 1] = state.settings.learnedMinToday;
    const streakToast = checkDailyGoalStreak(state);
    return { state, streakToast };
  },

  recordExerciseResult({ exKey, scorePct = 100, mins = 0 }) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    if (!sp.progress.exerciseResults) sp.progress.exerciseResults = {};
    if (!sp.progress.completedExercises) sp.progress.completedExercises = {};
    const clamped = Math.max(0, Math.min(100, Math.round(scorePct)));
    const prev = sp.progress.exerciseResults[exKey];
    const isFirst = !sp.progress.completedExercises[exKey];
    sp.progress.completedExercises[exKey] = true;
    sp.progress.exerciseResults[exKey] = {
      scorePct: prev ? Math.max(prev.scorePct, clamped) : clamped,
      lastScorePct: clamped,
      updatedAt: formatDateTime(),
    };
    let streakToast = null;
    if (isFirst && mins > 0) {
      const res = this.addStudyMinutes(mins);
      streakToast = res.streakToast;
    }
    return { isFirst, state, streakToast };
  },

  markLessonSkillDone({ lessonId, skillKey }) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    const cur = sp.progress.lessons[lessonId] || { status: 'current', completedSkills: [] };
    if (!cur.completedSkills.includes(skillKey)) cur.completedSkills.push(skillKey);
    if (cur.completedSkills.length >= 2 || skillKey === 'primary') {
      cur.status = 'completed';
      const allLessons = sp.units.flatMap(u => (u.lessons || []).filter(l => l.status !== 'Bản nháp'));
      const idx = allLessons.findIndex(l => l.id === lessonId);
      if (idx >= 0 && allLessons[idx + 1] && !sp.progress.lessons[allLessons[idx + 1].id]) {
        sp.progress.lessons[allLessons[idx + 1].id] = { status: 'current', completedSkills: [] };
      }
    }
    sp.progress.lessons[lessonId] = cur;
    return { state };
  },

  rateVocabSM2({ vocabId, q }) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    const v = sp.vocab.find(x => x.id === vocabId);
    if (!v) {
      const err = new Error('Không tìm thấy từ vựng.');
      err.status = 404;
      throw err;
    }
    const next = calcSM2Next(v, Number(q));
    v.ef = next.ef;
    v.n = next.n;
    v.iv = next.iv;
    if (q < 3) {
      v.due = true;
      v.mastered = false;
      v.nextReviewAt = new Date().toISOString();
    } else {
      v.due = false;
      v.mastered = v.iv >= 3;
      const d = new Date();
      d.setDate(d.getDate() + v.iv);
      v.nextReviewAt = d.toISOString();
    }
    return { vocab: v, next, state };
  },

  toggleSaveWord(wordObj) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    const existing = sp.vocab.find(v => v.word.toLowerCase() === String(wordObj.word).toLowerCase());
    if (existing) {
      existing.saved = !existing.saved;
      if (existing.saved) existing.due = true;
      return { saved: existing.saved, state };
    }
    sp.vocab.unshift({
      id: 'v-' + Date.now() + '-' + Math.floor(Math.random() * 100),
      deckId: 'deck-saved',
      level: wordObj.level || state.user.level,
      word: wordObj.word,
      ipa: wordObj.ipa || '',
      pos: wordObj.pos || 'word',
      meaning: wordObj.meaning,
      collocation: '',
      exampleEn: wordObj.example || '',
      exampleVi: '',
      ef: 2.5,
      n: 0,
      iv: 0,
      nextReviewAt: null,
      due: true,
      mastered: false,
      saved: true,
      status: 'Đã xuất bản',
    });
    return { saved: true, state };
  },

  toggleGrammarMastered(patternId) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    const pat = sp.grammarPatterns.find(p => p.id === patternId);
    if (pat) pat.mastered = !pat.mastered;
    return { pattern: pat, state };
  },

  saveCustomReading(article) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    if (!sp.customReadings) sp.customReadings = [];
    if (sp.customReadings.length >= 20) {
      const err = new Error('Bạn đã đạt tối đa 20 bài đọc tự tạo. Hãy xóa bớt bài cũ trước khi tạo thêm.');
      err.status = 400;
      throw err;
    }
    sp.customReadings.unshift(article);
    return { ok: true, state };
  },

  deleteCustomReading(id) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    sp.customReadings = (sp.customReadings || []).filter(r => r.id !== id);
    return { ok: true, state };
  },

  saveWritingDraft({ promptId, content }) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    if (!sp.progress.writingDrafts) sp.progress.writingDrafts = {};
    sp.progress.writingDrafts[promptId] = { content, updatedAt: formatDateTime() };
    return { ok: true, updatedAt: sp.progress.writingDrafts[promptId].updatedAt, state };
  },

  submitWriting({ promptId, content, keywords = [] }) {
    const words = countWords(content);
    if (words < 50) {
      const err = new Error(`Bài viết cần tối thiểu 50 từ (hiện có ${words} từ) theo quy tắc BR-03.`);
      err.status = 400;
      throw err;
    }
    const analysis = analyzeWritingLocal(content, keywords);
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    if (!sp.progress.writingDrafts) sp.progress.writingDrafts = {};
    sp.progress.writingDrafts[promptId] = { content, updatedAt: formatDateTime() };
    this.recordExerciseResult({ exKey: `write-${promptId}`, scorePct: analysis.scorePct, mins: 4 });
    return { analysis, state };
  },

  saveCustomWritingPrompt(prompt) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    if (!sp.customWritingPrompts) sp.customWritingPrompts = [];
    if (sp.customWritingPrompts.length >= 15) {
      const err = new Error('Bạn đã đạt tối đa 15 đề viết tự tạo. Hãy xóa bớt đề cũ trước khi tạo thêm.');
      err.status = 400;
      throw err;
    }
    sp.customWritingPrompts.unshift(prompt);
    return { ok: true, state };
  },

  deleteCustomWritingPrompt(id) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    sp.customWritingPrompts = (sp.customWritingPrompts || []).filter(p => p.id !== id);
    return { ok: true, state };
  },

  scoreSpeaking({ sentenceId, targetSentence, spokenText }) {
    // NFR-04: Never store audio recordings; only score text and keep score
    const result = scorePronunciation(targetSentence, spokenText);
    const { state } = this.recordExerciseResult({ exKey: `stt-${sentenceId}`, scorePct: result.score, mins: 2 });
    return { result, state };
  },

  submitAssessment({ testId, title, examCategory = 'standard', checkpointId = null, passScore = 6.5, correctCount, totalCount, mins = 4 }) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    const score10 = totalCount ? +((correctCount / totalCount) * 10).toFixed(1) : 0;
    const grade = classifyScore(score10);

    sp.progress.history.unshift({
      id: 'h-' + Date.now(),
      date: formatDateTime(),
      type: 'Kiểm tra',
      examCategory,
      testId,
      title,
      scoreNum: score10,
      score: `${score10} / 10`,
      scoreText: `${score10}/10 (${correctCount}/${totalCount})`,
      grade: grade.label,
      tone: grade.tone,
    });

    if (checkpointId && score10 >= passScore) {
      const prev = sp.progress.checkpoints[checkpointId]?.bestScore || 0;
      sp.progress.checkpoints[checkpointId] = { passed: true, bestScore: Math.max(prev, score10), date: formatDateTime() };
    }

    const { streakToast } = this.addStudyMinutes(mins);
    return { score10, grade, state, streakToast };
  },

  updateProgressMeta(patch) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    Object.assign(sp.progress, patch);
    return { state };
  },

  snoozeReminder30m() {
    const state = memoryRepository.getState();
    state.settings.reminderSnoozeUntil = Date.now() + 30 * 60 * 1000;
    state.settings.reminderCountToday = (state.settings.reminderCountToday || 0) + 1;
    state.settings.reminderDemoTriggered = false;
    return { state };
  },

  triggerReminderDemo() {
    const state = memoryRepository.getState();
    state.settings.reminderEnabled = true;
    state.settings.reminderSnoozeUntil = null;
    state.settings.reminderDemoTriggered = true;
    return { state };
  },
};
