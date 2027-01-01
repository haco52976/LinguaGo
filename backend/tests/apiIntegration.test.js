import { describe, it, after } from 'node:test';
import assert from 'node:assert/strict';

const BASE = process.env.TEST_API_BASE || 'http://127.0.0.1:3000/api';
const ADMIN_EMAIL = process.env.TEST_ADMIN_EMAIL || 'admin@linguago.vn';
const ADMIN_PASSWORD = process.env.TEST_ADMIN_PASSWORD || 'Admin@123';

async function api(path, { method = 'GET', token = null, cookie = null, body = null } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (cookie) headers.Cookie = cookie;
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const setCookie = res.headers.get('set-cookie') || '';
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  return { status: res.status, data, setCookie };
}

function extractRefreshCookie(setCookieHeader) {
  const m = /lg_refresh=([^;]+)/.exec(setCookieHeader || '');
  return m ? `lg_refresh=${m[1]}` : null;
}

describe('LinguaGo P0/P1 Full-Stack API Integration Tests (Auth, RBAC, Multi-Tenant, BR-01..BR-06, UC-22/25)', () => {
  const stamp = Date.now();
  const emailA = `qa_a_${stamp}@linguago.test`;
  const emailB = `qa_b_${stamp}@linguago.test`;
  const passInit = 'TestPass@2026';
  const passChanged = 'NewPass@2026';
  const passReset = 'ResetPass@2026';

  let tokenA = '';
  let cookieA = '';
  let tokenB = '';
  let adminToken = '';

  const createdVocabIds = [];
  const createdLessonIds = [];
  const createdQuestionIds = [];

  after(async () => {
    // Cleanup test accounts (self-delete cleans cascade rows)
    if (tokenA) {
      await api('/auth/account', { method: 'DELETE', token: tokenA, body: { password: passReset } }).catch(() => {});
      await api('/auth/account', { method: 'DELETE', token: tokenA, body: { password: passChanged } }).catch(() => {});
      await api('/auth/account', { method: 'DELETE', token: tokenA, body: { password: passInit } }).catch(() => {});
    }
    if (tokenB) {
      await api('/auth/account', { method: 'DELETE', token: tokenB, body: { password: passInit } }).catch(() => {});
    }
  });

  it('1. Health endpoint reports PostgreSQL connected with >= 22 public tables', async () => {
    const res = await api('/health');
    assert.equal(res.status, 200);
    assert.equal(res.data.status, 'ok');
    assert.ok(res.data.database.tableCount >= 22);
  });

  it('2. Auth register, duplicate rejection (409), wrong password (401), refresh rotation & replay block', async () => {
    const regA = await api('/auth/register', {
      method: 'POST',
      body: { name: 'QA Learner A', email: emailA, password: passInit, level: 'A1' },
    });
    assert.equal(regA.status, 201);
    assert.ok(regA.data.accessToken);
    assert.equal(regA.data.user.email, emailA);
    assert.equal(regA.data.user.streak, 0, 'New user starts with 0 streak');
    tokenA = regA.data.accessToken;
    cookieA = extractRefreshCookie(regA.setCookie);
    assert.ok(cookieA, 'HttpOnly lg_refresh cookie must be issued');

    // Duplicate email -> 409
    const dup = await api('/auth/register', {
      method: 'POST',
      body: { name: 'Dup User', email: emailA, password: passInit },
    });
    assert.equal(dup.status, 409);

    // Wrong password -> 401
    const bad = await api('/auth/login', {
      method: 'POST',
      body: { email: emailA, password: 'WrongPassword!' },
    });
    assert.equal(bad.status, 401);

    // Refresh rotation: old cookie works once, rotated cookie works, old cookie rejected on replay
    const oldCookie = cookieA;
    const ref1 = await api('/auth/refresh', { method: 'POST', cookie: oldCookie });
    assert.equal(ref1.status, 200);
    assert.ok(ref1.data.accessToken);
    cookieA = extractRefreshCookie(ref1.setCookie);
    tokenA = ref1.data.accessToken;

    const replay = await api('/auth/refresh', { method: 'POST', cookie: oldCookie });
    assert.equal(replay.status, 401, 'Replaying revoked refresh cookie must fail with 401');
  });

  it('3. Multi-tenant isolation: User A settings & custom PG content do not leak to User B', async () => {
    const regB = await api('/auth/register', {
      method: 'POST',
      body: { name: 'QA Learner B', email: emailB, password: passInit, level: 'B1' },
    });
    assert.equal(regB.status, 201);
    tokenB = regB.data.accessToken;

    // User A switches daily goal to 5 min and creates custom Reading + Writing prompt in PostgreSQL
    const setA = await api('/settings', { method: 'PATCH', token: tokenA, body: { dailyGoalMin: 5 } });
    assert.equal(setA.status, 200);
    assert.equal(setA.data.settings.dailyGoalMin, 5);

    const crRead = await api('/reading/custom', {
      method: 'POST',
      token: tokenA,
      body: {
        id: `custom-r-${stamp}`,
        title: `Private Reading A ${stamp}`,
        level: 'A1',
        sentences: [{ en: 'This is a private article for Learner A.', vi: '' }],
      },
    });
    assert.equal(crRead.status, 200);
    assert.ok(crRead.data.state.spaces.en.customReadings.some((x) => x.title.includes(`Private Reading A ${stamp}`)));

    // User B fetches /auth/me -> must NOT see User A's goal or User A's custom reading
    const meB = await api('/auth/me', { token: tokenB });
    assert.equal(meB.status, 200);
    assert.equal(meB.data.user.email, emailB);
    assert.equal(meB.data.state.settings.dailyGoalMin, 15);
    assert.equal(meB.data.state.spaces.en.customReadings.length, 0);
  });

  it('4. RBAC (NFR-04): Learner is blocked (403) from all /admin/pg/* endpoints', async () => {
    const res = await api('/admin/pg/stats', { token: tokenA });
    assert.equal(res.status, 403);
  });

  it('5. UC-22 Quick 5-Question Quiz (#2) returns 5 real questions and grades accurately (BR-02)', async () => {
    const qRes = await api('/pg-assessments/2/questions', { token: tokenA });
    assert.equal(qRes.status, 200);
    assert.equal(qRes.data.questions.length, 5, 'BAI_KIEM_TRA #2 must have exactly 5 questions (UC-22)');

    const answers = {};
    for (const q of qRes.data.questions) {
      answers[q.id] = q.options[0].id;
    }
    const sub = await api('/pg-assessments/2/submit', {
      method: 'POST',
      token: tokenA,
      body: { answers },
    });
    assert.equal(sub.status, 200);
    assert.equal(sub.data.total, 5);
    assert.ok(sub.data.score10 >= 0 && sub.data.score10 <= 10);
  });

  it('6. BR-05 Streak Rule: reaches streak = 1 ONLY when SoPhutHoc >= MucTieuPhut (5/5 min)', async () => {
    // Learner A has dailyGoalMin = 5 and just completed exam #2 (+5 min) -> DatMucTieu = TRUE -> streak >= 1
    const ovA = await api('/sync/overview', { token: tokenA });
    assert.equal(ovA.status, 200);
    assert.ok(ovA.data.learnedMinToday >= 5);
    assert.equal(ovA.data.streak, 1, 'Streak must increment to 1 once daily goal is met');

    // Learner B has dailyGoalMin = 15, logs only 1 min speaking -> must remain streak = 0!
    const spkB = await api('/sync/speaking-log', {
      method: 'POST',
      token: tokenB,
      body: { transcript: 'Hello world from integration test', score: 85, missedWords: [] },
    });
    assert.equal(spkB.status, 200);
    const ovB = await api('/sync/overview', { token: tokenB });
    assert.equal(ovB.status, 200);
    assert.equal(ovB.data.learnedMinToday, 1);
    assert.equal(ovB.data.streak, 0, 'BR-05: 1 min < 15 min goal must NOT increment streak');
  });

  it('7. BR-03 & NFR-05 Writing: PG BanNhap upsert (<50w allowed), DaNop <50w rejected (400), DaNop >=50w saved', async () => {
    // Save BanNhap (<50 words) -> allowed
    const d1 = await api('/pg-writing/save', {
      method: 'POST',
      token: tokenA,
      body: { title: 'A1 · AutoSave Test', content: 'Short draft only ten words right here for test.', status: 'BanNhap' },
    });
    assert.equal(d1.status, 200);
    assert.equal(d1.data.status, 'BanNhap');
    const draftId = d1.data.id;

    // Upsert SAME draft via draftId (simulating 30s auto-save)
    const d2 = await api('/pg-writing/save', {
      method: 'POST',
      token: tokenA,
      body: { draftId, title: 'A1 · AutoSave Test', content: 'Updated draft text with a few more words.', status: 'BanNhap' },
    });
    assert.equal(d2.status, 200);
    assert.equal(d2.data.id, draftId, '30s auto-save must update existing BanNhap row without creating duplicates');

    // Submit <50 words -> 400 (BR-03)
    const badSubmit = await api('/pg-writing/save', {
      method: 'POST',
      token: tokenA,
      body: { draftId, title: 'A1 · Too Short', content: 'Too short to submit.', status: 'DaNop' },
    });
    assert.equal(badSubmit.status, 400);

    // Submit >=50 words with suggestion -> 200, upgrades draft to DaNop, and persists DaApDung=TRUE (TC-04)
    const longEssay = 'I am agree that ' + Array.from({ length: 52 }, (_, i) => `word${i + 1}`).join(' ');
    const goodSubmit = await api('/pg-writing/save', {
      method: 'POST',
      token: tokenA,
      body: {
        draftId,
        title: 'A1 · Valid Essay',
        content: longEssay,
        status: 'DaNop',
        suggestions: [{ pos: 0, type: 'NguPhap', original: 'I am agree', fix: 'I agree' }],
      },
    });
    assert.equal(goodSubmit.status, 200);
    assert.equal(goodSubmit.data.id, draftId);
    assert.equal(goodSubmit.data.status, 'DaNop');
    assert.ok(goodSubmit.data.savedSuggestions?.length >= 1);

    const sugId = goodSubmit.data.savedSuggestions[0].id;
    const applyRes = await api(`/pg-writing/suggestions/${sugId}/apply`, { method: 'POST', token: tokenA });
    assert.equal(applyRes.status, 200);
    assert.equal(applyRes.data.applied, true, 'TC-04: GOI_Y_SUA_LOI.DaApDung must persist as TRUE');

    // Ownership guard: Learner B cannot apply Learner A's suggestion
    const hijackedApply = await api(`/pg-writing/suggestions/${sugId}/apply`, { method: 'POST', token: tokenB });
    assert.equal(hijackedApply.status, 404);
  });

  it('8. Admin PG CMS (UC-11/12/13, BR-02, BR-06 6s Undo, NFR-07 Audit) & UC-25 Reminder Cap (<= 2/day)', async () => {
    const adm = await api('/auth/admin/login', {
      method: 'POST',
      body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD },
    });
    assert.equal(adm.status, 200, 'Admin login must succeed');
    adminToken = adm.data.accessToken;

    // Stats endpoint
    const st = await api('/admin/pg/stats', { token: adminToken });
    assert.equal(st.status, 200);
    assert.ok(st.data.vocabCount >= 3500);
    assert.ok(st.data.questionCount >= 2200);

    // UC-11: Create Lesson -> Soft-delete (BR-06) -> Undo -> Soft-delete again for cleanup
    const lCreate = await api('/admin/pg/lessons', {
      method: 'POST',
      token: adminToken,
      body: { level: 'A1', title: `QA Test Lesson ${stamp}`, skill: 'NguPhap', content: 'Temporary test lesson', status: 'Nhap' },
    });
    assert.equal(lCreate.status, 200);
    const lessonId = lCreate.data.id;
    createdLessonIds.push(lessonId);

    const lDel = await api(`/admin/pg/lessons/${lessonId}`, { method: 'DELETE', token: adminToken });
    assert.equal(lDel.status, 200);
    const lUndo = await api(`/admin/pg/lessons/${lessonId}/undo`, { method: 'POST', token: adminToken });
    assert.equal(lUndo.status, 200);
    assert.equal(lUndo.data.restored, true);
    // Leave soft-deleted so 6s purge removes it cleanly
    await api(`/admin/pg/lessons/${lessonId}`, { method: 'DELETE', token: adminToken });

    // UC-13 + BR-02: Question with 2 correct answers MUST fail with 400
    const badQ = await api('/admin/pg/questions', {
      method: 'POST',
      token: adminToken,
      body: {
        level: 'A2',
        stem: `Invalid BR-02 Question ${stamp}`,
        options: [
          { text: 'opt1', isCorrect: true },
          { text: 'opt2', isCorrect: true },
          { text: 'opt3', isCorrect: false },
          { text: 'opt4', isCorrect: false },
        ],
      },
    });
    assert.equal(badQ.status, 400, 'BR-02: Must reject question with >1 correct answer');

    // Valid Question -> Soft-delete -> Undo -> Soft-delete for purge
    const goodQ = await api('/admin/pg/questions', {
      method: 'POST',
      token: adminToken,
      body: {
        level: 'A2',
        stem: `QA Valid Question ${stamp}: She ____ to work.`,
        explanation: 'Present simple third person',
        options: [
          { text: 'go', isCorrect: false },
          { text: 'goes', isCorrect: true },
          { text: 'going', isCorrect: false },
          { text: 'gone', isCorrect: false },
        ],
      },
    });
    assert.equal(goodQ.status, 200);
    const qId = goodQ.data.id;
    createdQuestionIds.push(qId);
    await api(`/admin/pg/questions/${qId}`, { method: 'DELETE', token: adminToken });
    const qUndo = await api(`/admin/pg/questions/${qId}/undo`, { method: 'POST', token: adminToken });
    assert.equal(qUndo.data.restored, true);
    await api(`/admin/pg/questions/${qId}`, { method: 'DELETE', token: adminToken });

    // NFR-07: Audit log contains our BaiHoc & CauHoi actions
    const audit = await api('/admin/pg/audit?limit=15', { token: adminToken });
    assert.equal(audit.status, 200);
    assert.ok(audit.data.items.some((a) => a.target_type === 'BaiHoc' && a.target_id === lessonId));
    assert.ok(audit.data.items.some((a) => a.target_type === 'CauHoi' && a.target_id === qId));

    // UC-25 Reminder Scheduler: Learner B has missingMinutes > 0 -> sweep creates #1, snooze creates #2, 3rd is capped!
    const sweep1 = await api('/admin/pg/reminders/sweep', {
      method: 'POST',
      token: adminToken,
      body: { email: emailB },
    });
    assert.equal(sweep1.status, 200);
    assert.equal(sweep1.data.created, 1);

    const sn1 = await api('/sync/reminders/snooze', { method: 'POST', token: tokenB, body: { minutes: 30 } });
    assert.equal(sn1.status, 200);
    assert.equal(sn1.data.snoozed, true);

    // 3rd reminder same day -> MUST be blocked by UC-25 max 2/day cap!
    const sn2 = await api('/sync/reminders/snooze', { method: 'POST', token: tokenB, body: { minutes: 30 } });
    assert.equal(sn2.status, 200);
    assert.equal(sn2.data.snoozed, false);
    assert.equal(sn2.data.limitReached, true);

    // TC-17: Click "Học ngay" marks THONG_BAO_NHAC_NHO.DaBamHocNgay = TRUE
    const clickStudy = await api('/sync/reminders/click-study', { method: 'POST', token: tokenB });
    assert.equal(clickStudy.status, 200);
    assert.equal(clickStudy.data.updated?.clicked, true, 'TC-17: THONG_BAO_NHAC_NHO.DaBamHocNgay must persist as TRUE');
  });

  it('9. Auth Lifecycle: Change Password -> Forgot/Reset Password -> Login with reset password', async () => {
    const chg = await api('/auth/change-password', {
      method: 'POST',
      token: tokenA,
      body: { currentPassword: passInit, newPassword: passChanged },
    });
    assert.equal(chg.status, 200);

    // Old password fails, new password works
    const oldLogin = await api('/auth/login', { method: 'POST', body: { email: emailA, password: passInit } });
    assert.equal(oldLogin.status, 401);
    const newLogin = await api('/auth/login', { method: 'POST', body: { email: emailA, password: passChanged } });
    assert.equal(newLogin.status, 200);
    tokenA = newLogin.data.accessToken;

    // Forgot password -> Reset password (dev returns devResetToken; prod hides token for security)
    const fg = await api('/auth/forgot-password', { method: 'POST', body: { email: emailA } });
    assert.equal(fg.status, 200);
    if (fg.data.devResetToken) {
      const rst = await api('/auth/reset-password', {
        method: 'POST',
        body: { token: fg.data.devResetToken, newPassword: passReset },
      });
      assert.equal(rst.status, 200);

      // Login with reset password succeeds
      const afterReset = await api('/auth/login', { method: 'POST', body: { email: emailA, password: passReset } });
      assert.equal(afterReset.status, 200);
      tokenA = afterReset.data.accessToken;
    }
  });

  it('10. QA Bugfix Regressions: BUG-T1-001 (No post-submit BanNhap), BUG-T1-004 (Replay 401), BUG-T2-002 (12 Listening)', async () => {
    // BUG-T1-001: Saving BanNhap with an already-submitted DaNop draftId must NOT create a duplicate BanNhap row
    const longText = Array.from({ length: 58 }, (_, i) => `word${i}`).join(' ');
    const sub = await api('/pg-writing/save', {
      method: 'POST',
      token: tokenA,
      body: { title: 'QA Bug T1-001 Essay', content: longText, status: 'DaNop' },
    });
    assert.equal(sub.status, 200);
    const submittedId = sub.data.id;
    assert.equal(sub.data.status, 'DaNop');

    const strayAutoSave = await api('/pg-writing/save', {
      method: 'POST',
      token: tokenA,
      body: { draftId: submittedId, title: 'QA Bug T1-001 Essay', content: longText, status: 'BanNhap' },
    });
    assert.equal(strayAutoSave.status, 200);
    assert.equal(strayAutoSave.data.id, submittedId, 'BUG-T1-001: must not insert duplicate BanNhap row');
    assert.equal(strayAutoSave.data.status, 'DaNop');
    assert.equal(strayAutoSave.data.skipped, true);

    // BUG-T1-004: Silent refresh without cookie -> 200; silent refresh WITH invalid/revoked cookie -> 401
    const anonSilent = await fetch(`${BASE}/auth/refresh?silent=1`, { method: 'POST' });
    assert.equal(anonSilent.status, 200);
    const anonBody = await anonSilent.json();
    assert.equal(anonBody.authenticated, false);

    const replaySilent = await fetch(`${BASE}/auth/refresh?silent=1`, {
      method: 'POST',
      headers: { Cookie: 'lg_refresh=revoked_or_forged_cookie_value_12345' },
    });
    assert.equal(replaySilent.status, 401, 'BUG-T1-004: invalid/revoked cookie with ?silent=1 must return 401');

    // BUG-T2-002: Listening API returns exactly 12 valid units with questions & never returns legacy stub id=4
    const ls = await api('/listening/lessons', { token: tokenA });
    assert.equal(ls.status, 200);
    assert.equal(ls.data.items.length, 12);
    assert.ok(ls.data.items.every((u) => u.id !== 4 && u.question_count > 0 && u.audio_url.includes('/media/listening/')));
  });

  it('11. Admin Analytics (7d/30d/8w + excludeTest), CSV Export (UTF-8 BOM) & System Diagnostics', async () => {
    const a7 = await api('/admin/pg/analytics?range=7d&excludeTest=false', { token: adminToken });
    assert.equal(a7.status, 200);
    assert.equal(a7.data.timeSeries.length, 7);
    assert.equal(a7.data.contentMatrix.length, 4);

    const a30 = await api('/admin/pg/analytics?range=30d&excludeTest=false', { token: adminToken });
    assert.equal(a30.status, 200);
    assert.equal(a30.data.timeSeries.length, 30);

    const a8wReal = await api('/admin/pg/analytics?range=8w&excludeTest=true', { token: adminToken });
    assert.equal(a8wReal.status, 200);
    assert.equal(a8wReal.data.timeSeries.length, 8);
    assert.equal(a8wReal.data.excludeTest, true);
    // Regression guard: 8w rolling buckets must end on today (same end label as 7d), never in the future
    const todayLabel = a7.data.timeSeries[a7.data.timeSeries.length - 1].label;
    const lastWeekLabel = a8wReal.data.timeSeries[a8wReal.data.timeSeries.length - 1].label;
    assert.ok(
      lastWeekLabel.endsWith(todayLabel),
      `8w last bucket (${lastWeekLabel}) must end on today (${todayLabel}), not in the future`
    );
    assert.ok(
      a8wReal.data.kpis.activeLearners.scopedLearners < a30.data.kpis.activeLearners.scopedLearners,
      'excludeTest=true must filter out QA/test accounts'
    );

    // CSV Export with UTF-8 BOM (verify raw EF BB BF bytes because fetch().text() strips BOM per spec)
    for (const csvType of ['overview', 'content', 'users', 'exams', 'audit']) {
      const csvRes = await fetch(`${BASE}/admin/pg/reports/export?type=${csvType}&range=7d&excludeTest=true`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      assert.equal(csvRes.status, 200, `CSV export ${csvType} must return 200`);
      assert.ok((csvRes.headers.get('content-type') || '').includes('text/csv'));
      const csvBytes = new Uint8Array(await csvRes.arrayBuffer());
      assert.equal(csvBytes[0], 0xef, `CSV ${csvType} must start with UTF-8 BOM byte 0xEF`);
      assert.equal(csvBytes[1], 0xbb, `CSV ${csvType} must start with UTF-8 BOM byte 0xBB`);
      assert.equal(csvBytes[2], 0xbf, `CSV ${csvType} must start with UTF-8 BOM byte 0xBF`);
      if (csvType === 'overview') {
        const csvText = new TextDecoder('utf-8').decode(csvBytes);
        assert.ok(csvText.includes('Phút học'));
      }
    }

    // System diagnostics
    const sys = await api('/admin/pg/system', { token: adminToken });
    assert.equal(sys.status, 200);
    assert.equal(sys.data.database.publicTables, 22, 'public schema must remain strictly 22 tables');
  });

  it('12. Admin P0/P1 Fixes: Courses 5-skill sum, toggleUserStatus + NguoiDung audit, in-place Question edit, Vocab 409, Dark Mode, Learner DaXoaTam', async () => {
    // Courses 5-skill arithmetic matches lesson_count exactly
    const courses = await api('/admin/pg/courses', { token: adminToken });
    assert.equal(courses.status, 200);
    assert.equal(courses.data.items.length, 4);
    for (const c of courses.data.items) {
      const sum5 = c.grammar_count + c.reading_count + c.listening_count + c.writing_count + c.speaking_count;
      assert.equal(sum5, c.lesson_count, `Course ${c.level} 5-skill sum (${sum5}) must equal lesson_count (${c.lesson_count})`);
      assert.equal(c.published_count + c.draft_count, c.lesson_count);
    }

    // Users list: live streak + lock/unlock with transaction & NguoiDung audit
    const uList = await api(`/admin/pg/users?q=${encodeURIComponent(emailB)}`, { token: adminToken });
    assert.equal(uList.status, 200);
    const userB = uList.data.items.find((u) => u.email === emailB);
    assert.ok(userB, 'User B must appear in admin user search');
    assert.equal(userB.streak, 0, 'Live streak for Learner B (1m < 15m goal) must be 0');

    const lockRes = await api(`/admin/pg/users/${userB.id}/toggle-status`, { method: 'POST', token: adminToken });
    assert.equal(lockRes.status, 200, 'toggleUserStatus must return 200 with NguoiDung audit constraint');
    assert.equal(lockRes.data.status, 'DaKhoa');
    const unlockRes = await api(`/admin/pg/users/${userB.id}/toggle-status`, { method: 'POST', token: adminToken });
    assert.equal(unlockRes.status, 200);
    assert.equal(unlockRes.data.status, 'HoatDong');

    const auditUser = await api('/admin/pg/audit?targetType=NguoiDung&limit=5', { token: adminToken });
    assert.equal(auditUser.status, 200);
    assert.ok(auditUser.data.items.some((a) => a.target_type === 'NguoiDung' && a.target_id === userB.id));

    // Learner Summary drawer endpoint
    const sumB = await api(`/admin/pg/users/${userB.id}/summary`, { token: adminToken });
    assert.equal(sumB.status, 200);
    assert.equal(sumB.data.recent14Days.length, 14);

    // Edit an ALREADY-ANSWERED question from Exam #2 in-place (must NOT crash 500 FK 23503!)
    const exam2Qs = await api('/pg-assessments/2/questions?mode=practice', { token: tokenA });
    const answeredQ = exam2Qs.data.questions[0];
    const editAnswered = await api('/admin/pg/questions', {
      method: 'POST',
      token: adminToken,
      body: {
        id: answeredQ.id,
        level: answeredQ.level,
        stem: answeredQ.stem,
        explanation: answeredQ.explanation || '',
        options: answeredQ.options.map((o) => ({
          text: o.text,
          isCorrect: o.id === answeredQ.correct_option_id,
        })),
      },
    });
    assert.equal(editAnswered.status, 200, 'Editing an answered question must succeed in-place without FK 23503 crash');

    // Deleting a question belonging to an exam must return 409 Conflict (not silently stall purge queue)
    const delRefQ = await api(`/admin/pg/questions/${answeredQ.id}`, { method: 'DELETE', token: adminToken });
    assert.equal(delRefQ.status, 409);

    // Exams management list (16 exams)
    const exList = await api('/admin/pg/exams', { token: adminToken });
    assert.equal(exList.status, 200);
    assert.ok(exList.data.items.length >= 16);

    // Vocab decks + create + duplicate 409 + soft-delete
    const decksRes = await api('/admin/pg/decks', { token: adminToken });
    assert.equal(decksRes.status, 200);
    assert.ok(decksRes.data.items.length >= 80);
    const firstDeckId = decksRes.data.items[0].id;
    const qaWord = `qaword${stamp}`;

    const vCreate = await api('/admin/pg/vocab', {
      method: 'POST',
      token: adminToken,
      body: { deckId: firstDeckId, word: qaWord, ipa: '/test/', meaning: 'từ kiểm thử', example: 'Test example.' },
    });
    assert.equal(vCreate.status, 200);
    const vDup = await api('/admin/pg/vocab', {
      method: 'POST',
      token: adminToken,
      body: { deckId: firstDeckId, word: qaWord, meaning: 'trùng từ' },
    });
    assert.equal(vDup.status, 409, 'Duplicate (MaBo, TuGoc) must return 409 Conflict');
    const vDel = await api(`/admin/pg/vocab/${vCreate.data.id}`, { method: 'DELETE', token: adminToken });
    assert.equal(vDel.status, 200);

    // Admin Dark Mode persistence in QUAN_TRI_NOI_DUNG.TuyChonUI
    const darkOn = await api('/settings', { method: 'PATCH', token: adminToken, body: { theme: 'dark' } });
    assert.equal(darkOn.status, 200);
    assert.equal(darkOn.data.settings.theme, 'dark');
    const admMe = await api('/auth/me', { token: adminToken });
    assert.equal(admMe.status, 200);
    assert.equal(admMe.data.state.settings.theme, 'dark', 'Admin Dark Mode must persist across /auth/me reload');
    await api('/settings', { method: 'PATCH', token: adminToken, body: { theme: 'light' } });

    // Reading lesson created from Admin -> auto-wrapped as JSON -> visible on Learner -> hidden immediately on soft-delete (DaXoaTam=FALSE)
    const rCreate = await api('/admin/pg/lessons', {
      method: 'POST',
      token: adminToken,
      body: {
        level: 'A1',
        title: `QA Reading Sync ${stamp}`,
        skill: 'DocHieu',
        content: 'Welcome to our office. Every meeting starts on time.',
        status: 'DaXuatBan',
      },
    });
    assert.equal(rCreate.status, 200);
    const rId = rCreate.data.id;
    const learnerReadBefore = await api(`/reading/articles/${rId}`, { token: tokenA });
    assert.equal(learnerReadBefore.status, 200, 'New reading lesson created by Admin must be visible to Learner');
    await api(`/admin/pg/lessons/${rId}`, { method: 'DELETE', token: adminToken });
    const learnerReadAfter = await api(`/reading/articles/${rId}`, { token: tokenA });
    assert.equal(learnerReadAfter.status, 404, 'Soft-deleted reading lesson must immediately be hidden from Learner (DaXoaTam=FALSE)');
  });
});
