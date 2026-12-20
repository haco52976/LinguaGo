// DataLib / In-Memory Repository (Placeholder for 22-table PostgreSQL Repository)
import { INITIAL_SPACES, AVATARS, INTEREST_TOPICS, LANGUAGE_SPACES, SCHEMA_VERSION } from '../seed/initialData.js';

export function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function formatDateTime(d = new Date()) {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}

function createDefaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    activeLang: 'en',
    user: {
      loggedIn: true,
      role: 'learner',
      name: 'Nguyễn Minh Anh',
      email: 'minhanh@gmail.com',
      level: 'A2',
      avatarId: 'av1',
      interests: ['Công việc văn phòng', 'Công nghệ & IT'],
    },
    settings: {
      theme: 'light',
      sidebarCompact: false,
      dailyGoalMin: 15,
      learnedMinToday: 10,
      streak: 12,
      lastActiveDate: todayISO(),
      lastStreakDate: '',
      reminderEnabled: true,
      reminderTime: '20:00',
      reminderSnoozeUntil: null,
      reminderCountToday: 0,
      reminderDemoTriggered: false,
      audioSpeed: 1.0,
      audioAccent: 'en-US',
      soundEffects: true,
      showIPA: true,
      showVi: true,
      readingFontPx: 16,
    },
    pendingDeletes: [],
    spaces: structuredClone(INITIAL_SPACES),
  };
}

let dbState = createDefaultState();

export const memoryRepository = {
  getState() {
    this.syncDailyRollover();
    this.reconcileExpiredDeletes();
    return dbState;
  },

  getSpace(lang = dbState.activeLang) {
    return dbState.spaces[lang] || dbState.spaces.en;
  },

  getMeta() {
    return { avatars: AVATARS, interestTopics: INTEREST_TOPICS, languageSpaces: LANGUAGE_SPACES, schemaVersion: SCHEMA_VERSION };
  },

  reset({ keepCustom = false } = {}) {
    const prevCustomR = keepCustom ? structuredClone(this.getSpace().customReadings || []) : [];
    const prevCustomW = keepCustom ? structuredClone(this.getSpace().customWritingPrompts || []) : [];
    dbState = createDefaultState();
    if (keepCustom) {
      dbState.spaces.en.customReadings = prevCustomR;
      dbState.spaces.en.customWritingPrompts = prevCustomW;
    }
    return dbState;
  },

  syncDailyRollover() {
    const today = todayISO();
    if (dbState.settings.lastActiveDate !== today) {
      dbState.settings.lastActiveDate = today;
      dbState.settings.learnedMinToday = 0;
      dbState.settings.reminderSnoozeUntil = null;
      dbState.settings.reminderCountToday = 0;
      dbState.settings.reminderDemoTriggered = false;
      const sp = this.getSpace();
      sp.progress.weeklyMin = [...sp.progress.weeklyMin.slice(1), 0];
    }
  },

  reconcileExpiredDeletes() {
    const now = Date.now();
    const expired = dbState.pendingDeletes.filter(p => now >= p.expiresAt);
    expired.forEach(p => {
      const idx = dbState.pendingDeletes.findIndex(x => x.deleteId === p.deleteId);
      if (idx !== -1) {
        const [rec] = dbState.pendingDeletes.splice(idx, 1);
        this.logAdminAction(`Xóa vĩnh viễn ${rec.label}`, rec.traceCode || 'BR-06');
      }
    });
  },

  logAdminAction(action, traceCode = 'NFR-07') {
    const sp = this.getSpace();
    sp.auditLog.unshift({
      id: 'log-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      actor: 'admin@linguago.vn',
      action,
      time: formatDateTime(),
      traceCode,
    });
  },
};
