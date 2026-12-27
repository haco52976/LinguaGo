export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2';

export interface AvatarOption {
  id: string;
  name: string;
  emoji: string;
  bg: string;
  fg: string;
}

export interface UserProfile {
  loggedIn: boolean;
  role: 'learner' | 'admin';
  name: string;
  email: string;
  level: CEFRLevel;
  avatarId: string;
  interests: string[];
  authProvider?: 'local' | 'google' | string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  sidebarCompact: boolean;
  dailyGoalMin: 5 | 10 | 15;
  learnedMinToday: number;
  streak: number;
  lastActiveDate: string;
  lastStreakDate: string;
  reminderEnabled: boolean;
  reminderTime: string;
  reminderSnoozeUntil: number | null;
  reminderCountToday: number;
  reminderDemoTriggered: boolean;
  audioSpeed: number;
  audioAccent: string;
  soundEffects: boolean;
  showIPA: boolean;
  showVi: boolean;
  readingFontPx: number;
}

export interface LanguageSpaceMeta {
  code: string;
  flag: string;
  name: string;
  levels: string;
  active: boolean;
  desc: string;
}

export interface Course {
  id: string;
  level: CEFRLevel;
  name: string;
  topic?: string;
  hours?: number;
  desc: string;
  status?: string;
}

export interface LessonRefs {
  vocabDeckId?: string;
  grammarLessonId?: string;
  grammarIds?: string[];
  readingId?: string;
  writingPromptId?: string;
  listeningUnitId?: string;
  dictationIds?: string[];
  speakingIds?: string[];
  roleplayId?: string;
  quizIds?: string[];
}

export interface LessonNode {
  id: string;
  order?: number;
  title: string;
  shortTitle?: string;
  objective?: string;
  primarySkill?: string;
  type?: string;
  duration?: string;
  desc?: string;
  status?: string;
  refs?: LessonRefs;
}

export interface UnitCheckpoint {
  id: string;
  title: string;
  questionIds: string[];
  passScore: number;
  level?: CEFRLevel;
}

export interface LearningUnit {
  id: string;
  courseId: string;
  code: string;
  level: CEFRLevel;
  order: number;
  title: string;
  objective?: string;
  subtitle?: string;
  desc?: string;
  status?: string;
  lessons: LessonNode[];
  checkpoint?: UnitCheckpoint;
}

export interface VocabDeck {
  id: string;
  level: CEFRLevel;
  title: string;
  topic?: string;
  desc?: string;
  art?: string;
  order?: number;
  lessonNo?: number;
  unitCode?: string;
}

export interface VocabCard {
  id: string;
  deckId: string;
  level: CEFRLevel;
  word: string;
  ipa: string;
  pos: string;
  meaning: string;
  collocation?: string;
  exampleEn: string;
  exampleVi?: string;
  ef: number;
  n: number;
  iv: number;
  nextReviewAt: string | null;
  due: boolean;
  mastered: boolean;
  saved: boolean;
  status?: string;
}

export interface GrammarLesson {
  id: string;
  level: CEFRLevel;
  order: number;
  title: string;
  unit?: string;
  category?: string;
  summary?: string;
}

export interface GrammarPattern {
  id: string;
  lessonId: string;
  level: CEFRLevel;
  title: string;
  formula: string;
  chips: Array<[string, string, string]>;
  meaning: string[];
  scope: string[];
  notes: string[];
  related?: string[];
  examples: Array<{ en: string; vi: string }>;
  miniQuiz: { q: string; opts: string[]; ans: number; exp?: string };
  mastered?: boolean;
  status?: string;
}

export interface ReadingWord {
  word: string;
  ipa?: string;
  pos?: string;
  meaning: string;
  example?: string;
}

export interface ReadingArticle {
  id: string;
  level: CEFRLevel;
  title: string;
  viTitle: string;
  topic?: string;
  unitCode?: string;
  duration?: string;
  wordCount: number;
  sentences: Array<{ en: string; vi: string }>;
  glossary?: Record<string, ReadingWord>;
  grammarIds?: string[];
  keyVocabIds?: string[];
  questions: Array<{ q: string; opts: string[]; ans: number; exp?: string; evidenceSentenceIdx?: number }>;
  isCustom?: boolean;
  source?: string;
  status?: string;
}

export interface WritingPrompt {
  id: string;
  level: CEFRLevel;
  title: string;
  genre?: string;
  instruction: string;
  grammarTips: Array<{ label: string; sample: string }>;
  vocabTips: Array<string | { w: string; vi: string }>;
  isCustom?: boolean;
  status?: string;
}

export interface ListeningUnit {
  id: string;
  level: CEFRLevel;
  partNo: number;
  title: string;
  instruction: string;
  segments: Array<{ speaker?: string; en: string; vi: string }>;
  questions: Array<{ q: string; id: string; opts: string[]; ans: number; exp?: string; evidenceSegIdx?: number }>;
  status?: string;
}

export interface DictationItem {
  id: string;
  level: CEFRLevel;
  topic?: string;
  text: string;
  vi?: string;
}

export interface SpeakingSentence {
  id: string;
  level: CEFRLevel;
  topic?: string;
  text: string;
  ipa?: string;
  vi?: string;
}

export interface RoleplayScenario {
  id: string;
  level: CEFRLevel;
  title: string;
  partnerRole: string;
  userRole: string;
  goal: string;
  turns: Array<{ partner: string; ipa?: string; vi?: string; suggestions: string[] }>;
}

export interface QuestionItem {
  id: string;
  level: CEFRLevel;
  skill: string;
  unitId?: string;
  q: string;
  opts: string[];
  ans: number;
  exp?: string;
  audioText?: string;
  status?: string;
}

export interface HistoryRecord {
  id: string;
  date: string;
  type: string;
  examCategory?: string;
  testId?: string;
  title: string;
  scoreNum?: number;
  score: string;
  scoreText?: string;
  grade: string;
  tone: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  time: string;
  traceCode: string;
}

export interface SpaceProgress {
  weeklyMin: number[];
  monthlyWeeks?: number[];
  lessons: Record<string, { status: 'completed' | 'current' | 'locked'; completedSkills: string[] }>;
  checkpoints: Record<string, { passed: boolean; bestScore?: number; score?: number; date?: string }>;
  exerciseResults: Record<string, { scorePct: number; lastScorePct?: number; updatedAt: string }>;
  completedExercises: Record<string, boolean>;
  writingDrafts: Record<string, { text?: string; content?: string; savedAt?: string | null; updatedAt?: string; dirty?: boolean }>;
  quizDrafts?: Record<string, Record<string, number>>;
  history: HistoryRecord[];
  lastListenMode?: string;
  lastGrammarLessonId?: string;
}

export interface LanguageSpace {
  courses: Course[];
  units: LearningUnit[];
  vocabDecks: VocabDeck[];
  vocab: VocabCard[];
  grammarLessons: GrammarLesson[];
  grammarPatterns: GrammarPattern[];
  readings: ReadingArticle[];
  customReadings: ReadingArticle[];
  writingPrompts: WritingPrompt[];
  customWritingPrompts: WritingPrompt[];
  dictationItems: DictationItem[];
  listeningUnits: ListeningUnit[];
  speakingSentences: SpeakingSentence[];
  roleplayScenarios: RoleplayScenario[];
  questions: QuestionItem[];
  progress: SpaceProgress;
  auditLog: AuditLogEntry[];
}

export interface PendingDelete {
  deleteId: string;
  collection: string;
  unitId: string | null;
  origIdx: number;
  item: unknown;
  label: string;
  traceCode: string;
  expiresAt: number;
}

export interface AppState {
  schemaVersion: number;
  activeLang: string;
  user: UserProfile;
  settings: AppSettings;
  pendingDeletes: PendingDelete[];
  spaces: Record<string, LanguageSpace>;
}

export interface BootstrapResponse {
  state: AppState;
  meta: {
    avatars: AvatarOption[];
    interestTopics: string[];
    languageSpaces: LanguageSpaceMeta[];
    schemaVersion: number;
  };
}
