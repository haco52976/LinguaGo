import type {
  AppSettings,
  AppState,
  Course,
  LanguageSpace,
  LearningUnit,
  LessonNode,
  SpaceProgress,
  VocabCard,
} from '@/types/linguago';

export function getSpace(state: AppState, lang = state.activeLang): LanguageSpace {
  return state.spaces[lang] || state.spaces.en;
}

export function getPublishedSpace(state: AppState, lang = state.activeLang): LanguageSpace {
  const sp = getSpace(state, lang);
  const isPub = <T extends { status?: string }>(x: T) => x && x.status !== 'Bản nháp';
  const units = sp.units.filter(isPub).map(u => ({
    ...u,
    lessons: (u.lessons || []).filter(isPub),
  }));
  return {
    ...sp,
    courses: sp.courses.filter(isPub),
    units,
    vocab: sp.vocab.filter(isPub),
    grammarPatterns: sp.grammarPatterns.filter(isPub),
    readings: sp.readings.filter(isPub),
    customReadings: sp.customReadings || [],
    writingPrompts: sp.writingPrompts.filter(isPub),
    customWritingPrompts: sp.customWritingPrompts || [],
    listeningUnits: (sp.listeningUnits || []).filter(isPub),
    questions: sp.questions.filter(isPub),
  };
}

export interface SkillMetric {
  label: string;
  tone: string;
  pct: number;
  done: number;
  total: number;
  avg: number | null;
  detail: string;
}

export function computeSkillMetrics(pub: LanguageSpace): Record<'listening' | 'speaking' | 'reading' | 'writing', SkillMetric> {
  const results = pub.progress.exerciseResults || {};
  const calc = (keys: string[], unitWord = 'bài', avgFmt = (avg: number) => `TB ${avg}%`) => {
    const total = keys.length;
    if (!total) return { pct: 0, done: 0, total: 0, avg: null, detail: 'Chưa có bài chuẩn' };
    let sum = 0;
    let done = 0;
    keys.forEach(k => {
      const rec = results[k];
      if (rec && typeof rec.scorePct === 'number') {
        done++;
        sum += Math.max(0, Math.min(100, rec.scorePct));
      }
    });
    const pct = Math.min(100, Math.round(sum / total));
    const avg = done ? Math.round(sum / done) : null;
    const detail = done && avg !== null
      ? `${done}/${total} ${unitWord} chuẩn · ${avgFmt(avg)}`
      : `0/${total} ${unitWord} chuẩn · Chưa có bài hoàn thành`;
    return { pct, done, total, avg, detail };
  };

  const listenKeys = [
    ...(pub.listeningUnits || []).map(u => `lu-${u.id}`),
    ...(pub.dictationItems || []).map(d => `dict-${d.id}`),
  ];
  const speakKeys = [
    ...(pub.speakingSentences || []).map(x => `stt-${x.id}`),
    ...(pub.roleplayScenarios || []).map(r => `rp-${r.id}`),
  ];
  const readKeys = (pub.readings || []).map(r => `read-${r.id}`);
  const writeKeys = (pub.writingPrompts || []).map(w => `write-${w.id}`);

  return {
    listening: { label: 'Nghe hiểu & Dictation', tone: 'primary', ...calc(listenKeys, 'bài') },
    speaking: { label: 'Luyện nói & Phát âm', tone: 'accent', ...calc(speakKeys, 'mục', avg => `TB ${avg}/100`) },
    reading: { label: 'Đọc hiểu Read-Along', tone: 'success', ...calc(readKeys, 'bài') },
    writing: { label: 'Luyện viết', tone: 'purple', ...calc(writeKeys, 'đề') },
  };
}

export function getUnitProgress(unit: LearningUnit, progress: SpaceProgress): number {
  const pubLessons = (unit.lessons || []).filter(l => l.status !== 'Bản nháp');
  const totalNodes = pubLessons.length + (unit.checkpoint ? 1 : 0);
  if (!totalNodes) return 0;
  let done = 0;
  pubLessons.forEach(l => {
    const st = progress.lessons[l.id];
    if (st?.status === 'completed') done += 1;
    else if (st?.status === 'current') done += Math.min(0.7, (st.completedSkills?.length || 1) * 0.25);
  });
  if (unit.checkpoint && progress.checkpoints[unit.checkpoint.id]?.passed) done += 1;
  return Math.min(100, Math.round((done / totalNodes) * 100));
}

export function getCourseProgress(pub: LanguageSpace, course: Course): number {
  const cUnits = pub.units.filter(u => u.courseId === course.id || u.level === course.level);
  if (!cUnits.length) return 0;
  const sum = cUnits.reduce((acc, u) => acc + getUnitProgress(u, pub.progress), 0);
  return Math.round(sum / cUnits.length);
}

export function getAverageTestScore(sp: LanguageSpace): number | null {
  const tests = sp.progress.history.filter(
    h => h.type === 'Kiểm tra' && h.examCategory !== 'ai_practice' && typeof h.scoreNum === 'number'
  );
  if (!tests.length) return null;
  return +(tests.reduce((a, b) => a + (b.scoreNum || 0), 0) / tests.length).toFixed(1);
}

export function findLessonById(pub: LanguageSpace, lessonId?: string): { unit: LearningUnit; lesson: LessonNode } | null {
  if (!lessonId) return null;
  for (const u of pub.units) {
    const ls = u.lessons.find(l => l.id === lessonId);
    if (ls) return { unit: u, lesson: ls };
  }
  return null;
}

export function getCurrentActiveLesson(state: AppState): { unit: LearningUnit; lesson: LessonNode } | null {
  const pub = getPublishedSpace(state);
  for (const u of pub.units) {
    for (const l of u.lessons) {
      if (pub.progress.lessons[l.id]?.status === 'current') return { unit: u, lesson: l };
    }
  }
  const byLv = pub.units.find(u => u.level === state.user.level) || pub.units[0];
  if (!byLv || !byLv.lessons[0]) return null;
  return { unit: byLv, lesson: byLv.lessons[0] };
}

export function previewSM2Labels(v: Pick<VocabCard, 'ef' | 'n' | 'iv'>): Record<1 | 3 | 4 | 5, string> {
  const calc = (q: number) => {
    const efNew = Math.max(1.3, +(v.ef + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)).toFixed(2));
    if (q < 3) return '< 1 phút';
    const nNew = v.n + 1;
    const ivNew = nNew === 1 ? (q === 3 ? 1 : q === 4 ? 3 : 6) : Math.max(1, Math.round(Math.max(1, v.iv) * efNew));
    return `${ivNew} ngày`;
  };
  return { 1: calc(1), 3: calc(3), 4: calc(4), 5: calc(5) };
}

export function classifyScore(score10: number): { label: string; tone: string } {
  if (score10 >= 8.0) return { label: 'Giỏi', tone: 'success' };
  if (score10 >= 6.5) return { label: 'Khá', tone: 'primary' };
  if (score10 >= 5.0) return { label: 'Trung bình', tone: 'warning' };
  return { label: 'Cần ôn', tone: 'danger' };
}

export function shouldShowReminderBanner(settings: AppSettings, now = Date.now()): boolean {
  if (!settings.reminderEnabled) return false;
  if (settings.learnedMinToday >= settings.dailyGoalMin) return false;
  if (settings.reminderCountToday >= 2 && !settings.reminderDemoTriggered) return false;
  if (settings.reminderSnoozeUntil && now < settings.reminderSnoozeUntil) return false;
  if (settings.reminderDemoTriggered) return true;
  const d = new Date(now);
  const nowHHMM = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  return nowHHMM >= (settings.reminderTime || '20:00');
}

let sharedAudioCtx: AudioContext | null = null;
export function playSfx(type: 'ok' | 'err' = 'ok', enabled = true): void {
  if (!enabled) return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!sharedAudioCtx) sharedAudioCtx = new AC();
    if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
    const osc = sharedAudioCtx.createOscillator();
    const gain = sharedAudioCtx.createGain();
    osc.connect(gain);
    gain.connect(sharedAudioCtx.destination);
    osc.type = type === 'ok' ? 'sine' : 'triangle';
    osc.frequency.value = type === 'ok' ? 660 : 240;
    gain.gain.setValueAtTime(0.08, sharedAudioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, sharedAudioCtx.currentTime + 0.16);
    osc.start();
    osc.stop(sharedAudioCtx.currentTime + 0.16);
  } catch {
    // ignore audio errors
  }
}

let activeHtmlAudio: HTMLAudioElement | null = null;

export function speakText(text: string, settings?: Partial<AppSettings>, customRate?: number, onEnd?: () => void): void {
  try {
    stopAllSpeech();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = settings?.audioAccent || 'en-US';
    u.rate = customRate || settings?.audioSpeed || 1.0;
    if (onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore speech errors
  }
}

/**
 * Play real native MP3/Opus audio from `audioUrl` (Local `/media/*` or Cloudflare R2 CDN)
 * with playbackRate synced, seamlessly falling back to Web Speech API if missing or offline.
 */
export function playAudioOrSpeak(
  audioUrl: string | null | undefined,
  fallbackText: string,
  settings?: Partial<AppSettings>,
  customRate?: number,
  onEnd?: () => void
): void {
  stopAllSpeech();
  const rate = customRate || settings?.audioSpeed || 1.0;
  if (audioUrl) {
    try {
      const audio = new Audio(audioUrl);
      audio.playbackRate = rate;
      if (onEnd) audio.onended = () => onEnd();
      activeHtmlAudio = audio;
      audio.play().catch(() => {
        if (activeHtmlAudio === audio) activeHtmlAudio = null;
        speakText(fallbackText, settings, rate, onEnd);
      });
      return;
    } catch {
      // fall through to Web Speech API
    }
  }
  speakText(fallbackText, settings, rate, onEnd);
}

export function stopAllSpeech(): void {
  try {
    if (activeHtmlAudio) {
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
      activeHtmlAudio = null;
    }
    window.speechSynthesis?.cancel();
  } catch {
    // ignore
  }
}
