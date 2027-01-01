// PostgreSQL Admin CMS & Analytics Repository (UC-11, UC-12, UC-13, BR-02, BR-05, BR-06, NFR-07)
import { pool } from '../db/pool.js';
import { pgRepository } from './pgRepository.js';

const VALID_LEVELS = new Set(['A1', 'A2', 'B1', 'B2']);
const VALID_SKILLS = new Set(['NguPhap', 'DocHieu', 'Viet', 'Nghe', 'Noi']);
const LEVELS_ORDER = ['A1', 'A2', 'B1', 'B2'];

// Consistent predicate for QA/load/e2e test accounts in PostgreSQL
const TEST_EMAIL_REGEX = `(@test\\.linguago\\.vn|@linguago\\.test|^qa\\.|^load_|^e2e_|^user[ab]_[0-9]+@)`;

// Live BR-05 streak CTE reusable across user listing, user summary & analytics
const LIVE_STREAK_CTE = `
  streak_groups AS (
    SELECT MaND, NgayHoc,
           NgayHoc - (ROW_NUMBER() OVER (PARTITION BY MaND ORDER BY NgayHoc))::int AS grp
    FROM HOAT_DONG_NGAY
    WHERE DatMucTieu = TRUE AND NgayHoc <= CURRENT_DATE
  ),
  streak_runs AS (
    SELECT MaND, grp, COUNT(*)::int AS run_len, MAX(NgayHoc) AS last_day
    FROM streak_groups
    GROUP BY MaND, grp
    HAVING MAX(NgayHoc) >= CURRENT_DATE - 1
  ),
  live_streaks AS (
    SELECT DISTINCT ON (MaND) MaND, run_len AS effective_streak
    FROM streak_runs
    ORDER BY MaND, last_day DESC
  )
`;

function safeDeltaPct(current, previous) {
  const cur = Number(current) || 0;
  const prev = Number(previous) || 0;
  if (prev === 0) {
    return cur > 0 ? 100 : 0;
  }
  return Math.round(((cur - prev) / prev) * 100);
}

// Protect Excel/Sheets against CSV Formula Injection (=, +, -, @, tab, CR)
export function escapeCsvCell(value) {
  const raw = value === null || value === undefined ? '' : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

function buildCsv(headers, rows) {
  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((r) => r.map(escapeCsvCell).join(',')),
  ];
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}

function wrapStructuredLessonContent(skill, content, title, existingRaw = null) {
  const trimmed = String(content || '').trim();
  if (!trimmed) return existingRaw || `Nội dung bài học ${title}`;

  // If user pasted valid JSON, preserve it as-is
  if (trimmed.startsWith('{')) {
    try {
      JSON.parse(trimmed);
      return trimmed;
    } catch {
      // fall through to structured wrapping
    }
  }

  // If updating an existing JSON lesson, preserve its JSON structure and update only text fields
  if (existingRaw && String(existingRaw).trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(existingRaw);
      if (skill === 'NguPhap') {
        parsed.summary = trimmed;
      } else if (skill === 'DocHieu') {
        const sentences = trimmed.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
        parsed.passage = trimmed;
        parsed.sentences = sentences.length ? sentences : [trimmed];
        parsed.wordCount = trimmed.split(/\s+/).filter(Boolean).length;
      } else if (skill === 'Nghe') {
        parsed.instruction = trimmed;
      }
      return JSON.stringify(parsed);
    } catch {
      // fall through
    }
  }

  // Creating a new lesson from plain text: auto-wrap JSON for skills that require JSON on learner side
  if (skill === 'DocHieu') {
    const sentences = trimmed.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
    const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
    return JSON.stringify({
      source: 'CEFR',
      category: 'Bài đọc quản trị',
      passageType: 'Article',
      wordCount,
      duration: `~${Math.max(1, Math.ceil(wordCount / 110))} phút`,
      passage: trimmed,
      sentences: sentences.length ? sentences : [trimmed],
      glossary: [],
      questions: [],
    });
  }

  if (skill === 'NguPhap') {
    return JSON.stringify({
      category: 'Chuyên đề bổ sung',
      grammarKey: 'verb_tense',
      formula: '',
      summary: trimmed,
      usage: [trimmed],
      signalWords: [],
      examples: [],
    });
  }

  if (skill === 'Nghe') {
    return JSON.stringify({
      part: 'Part 3',
      topic: 'Nghe hiểu TOEIC',
      instruction: trimmed,
      segments: [{ speaker: 'Speaker', en: trimmed, vi: '' }],
      questions: [],
    });
  }

  return trimmed;
}

export const pgAdminRepository = {
  async getStats() {
    const [vocab, decks, lessons, questions, exams, users, audits, reminders] = await Promise.all([
      pool.query(`SELECT COUNT(*)::int AS cnt FROM TU_VUNG WHERE DaXoaTam = FALSE`),
      pool.query(`SELECT COUNT(*)::int AS cnt FROM BO_TU_VUNG`),
      pool.query(
        `SELECT COUNT(*)::int AS total,
                COUNT(*) FILTER (WHERE TrangThai = 'DaXuatBan')::int AS published,
                COUNT(*) FILTER (WHERE TrangThai = 'Nhap')::int AS draft
         FROM BAI_HOC WHERE DaXoaTam = FALSE`
      ),
      pool.query(`SELECT COUNT(*)::int AS cnt FROM CAU_HOI WHERE DaXoaTam = FALSE`),
      pool.query(
        `SELECT COUNT(*)::int AS total,
                COUNT(*) FILTER (WHERE TrangThai = 'DaXuatBan')::int AS published
         FROM BAI_KIEM_TRA`
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total,
                COUNT(*) FILTER (WHERE VaiTro = 'NguoiHoc')::int AS learners,
                COUNT(*) FILTER (WHERE VaiTro = 'NguoiHoc' AND Email ~* $1)::int AS test_accounts
         FROM NGUOI_DUNG`,
        [TEST_EMAIL_REGEX]
      ),
      pool.query(`SELECT COUNT(*)::int AS cnt FROM NHAT_KY_NOI_DUNG`),
      pool.query(
        `SELECT COUNT(*)::int AS total,
                COUNT(*) FILTER (WHERE DaBamHocNgay = TRUE)::int AS clicked
         FROM THONG_BAO_NHAC_NHO`
      ),
    ]);
    return {
      vocabCount: vocab.rows[0].cnt,
      deckCount: decks.rows[0].cnt,
      lessonCount: lessons.rows[0].total,
      publishedLessonCount: lessons.rows[0].published,
      draftLessonCount: lessons.rows[0].draft,
      questionCount: questions.rows[0].cnt,
      examCount: exams.rows[0].total,
      publishedExamCount: exams.rows[0].published,
      userCount: users.rows[0].total,
      learnerCount: users.rows[0].learners,
      testAccountCount: users.rows[0].test_accounts,
      auditCount: audits.rows[0].cnt,
      reminderCount: reminders.rows[0].total,
      reminderClickedCount: reminders.rows[0].clicked,
    };
  },

  async listDecks({ level = 'ALL' } = {}) {
    const params = [];
    let whereSql = `b.MaNN = 'en'`;
    if (level && level !== 'ALL' && VALID_LEVELS.has(String(level).toUpperCase())) {
      params.push(String(level).toUpperCase());
      whereSql += ` AND b.CapDo = $${params.length}`;
    }
    const { rows } = await pool.query(
      `SELECT b.MaBo AS id, b.TenBo AS title, b.CapDo AS level, b.ChuDe AS topic, b.TrangThai AS status,
              COUNT(t.MaTV) FILTER (WHERE t.DaXoaTam = FALSE)::int AS word_count
       FROM BO_TU_VUNG b
       LEFT JOIN TU_VUNG t ON t.MaBo = b.MaBo
       WHERE ${whereSql}
       GROUP BY b.MaBo
       ORDER BY b.CapDo, b.MaBo`,
      params
    );
    return { items: rows };
  },

  // =========================================================================
  // UC-11: COURSES & LESSONS (KHOA_HOC + BAI_HOC)
  // =========================================================================
  async listCourses() {
    const { rows } = await pool.query(
      `SELECT k.MaKH AS id, k.MaNN AS lang, k.CapDo AS level, k.TenKH AS title,
              k.MoTa AS description, k.TrangThai AS status,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE)::int AS lesson_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.TrangThai = 'DaXuatBan')::int AS published_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.TrangThai = 'Nhap')::int AS draft_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'NguPhap')::int AS grammar_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'DocHieu')::int AS reading_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'Nghe')::int AS listening_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'Viet')::int AS writing_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'Noi')::int AS speaking_count
       FROM KHOA_HOC k
       LEFT JOIN BAI_HOC b ON b.MaKH = k.MaKH
       GROUP BY k.MaKH
       ORDER BY k.CapDo, k.MaKH`
    );
    return { items: rows };
  },

  async listLessons({ level = 'ALL', skill = 'ALL', status = 'ALL', q = '', page = 1, limit = 20 } = {}) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(50, Math.max(1, Number(limit) || 20));
    const offset = (safePage - 1) * safeLimit;

    const where = [`b.DaXoaTam = FALSE`];
    const params = [];
    if (level && level !== 'ALL' && VALID_LEVELS.has(String(level).toUpperCase())) {
      params.push(String(level).toUpperCase());
      where.push(`k.CapDo = $${params.length}`);
    }
    if (skill && skill !== 'ALL' && VALID_SKILLS.has(skill)) {
      params.push(skill);
      where.push(`b.LoaiKyNang = $${params.length}`);
    }
    if (status && status !== 'ALL' && ['Nhap', 'DaXuatBan'].includes(status)) {
      params.push(status);
      where.push(`b.TrangThai = $${params.length}`);
    }
    if (q && String(q).trim()) {
      params.push(`%${String(q).trim().toLowerCase()}%`);
      where.push(`(LOWER(b.TieuDe) LIKE $${params.length} OR LOWER(b.LoaiKyNang) LIKE $${params.length})`);
    }
    const whereSql = where.join(' AND ');

    const { rows: cnt } = await pool.query(
      `SELECT COUNT(*)::int AS total FROM BAI_HOC b JOIN KHOA_HOC k ON k.MaKH = b.MaKH WHERE ${whereSql}`,
      params
    );
    const total = cnt[0]?.total || 0;

    params.push(safeLimit, offset);
    const { rows } = await pool.query(
      `SELECT b.MaBH AS id, b.MaKH AS course_id, k.CapDo AS level, k.TenKH AS course_title,
              b.TieuDe AS title, b.LoaiKyNang AS skill, b.ThuTu AS sort_order,
              b.TrangThai AS status, b.AudioURL AS audio_url, b.HinhAnhURL AS image_url,
              (b.NoiDung LIKE '{%') AS is_structured_json,
              LEFT(b.NoiDung, 200) AS preview
       FROM BAI_HOC b
       JOIN KHOA_HOC k ON k.MaKH = b.MaKH
       WHERE ${whereSql}
       ORDER BY k.CapDo, b.LoaiKyNang, b.ThuTu, b.MaBH
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return {
      items: rows,
      pagination: { page: safePage, limit: safeLimit, total, totalPages: Math.max(1, Math.ceil(total / safeLimit)) },
    };
  },

  async upsertLesson({ id, courseId, level = 'A1', title, skill = 'NguPhap', content = '', status = 'DaXuatBan', audioUrl = null }, adminEmail) {
    const cleanTitle = String(title || '').trim();
    if (!cleanTitle) throw Object.assign(new Error('Tiêu đề bài học không được để trống.'), { status: 400 });
    const safeSkill = VALID_SKILLS.has(skill) ? skill : 'NguPhap';
    const safeStatus = status === 'Nhap' ? 'Nhap' : 'DaXuatBan';
    const explicitAudio = typeof audioUrl === 'string' && audioUrl.trim() ? audioUrl.trim() : null;

    if (id) {
      const { rows: existing } = await pool.query(
        `SELECT MaBH, LoaiKyNang, NoiDung, AudioURL FROM BAI_HOC WHERE MaBH = $1 AND DaXoaTam = FALSE`,
        [Number(id)]
      );
      if (!existing.length) throw Object.assign(new Error('Không tìm thấy bài học để cập nhật.'), { status: 404 });

      const prev = existing[0];
      const nextAudio = explicitAudio ?? prev.audiourl ?? (safeSkill === 'Nghe' ? '/media/listening/toeic-p1-a1-office-desk.mp3' : null);
      const nextContent = String(content || '').trim()
        ? wrapStructuredLessonContent(safeSkill, content, cleanTitle, prev.noidung)
        : prev.noidung;

      const { rows } = await pool.query(
        `UPDATE BAI_HOC
         SET TieuDe = $1, LoaiKyNang = $2, TrangThai = $3,
             NoiDung = $4,
             AudioURL = $5
         WHERE MaBH = $6 AND DaXoaTam = FALSE
         RETURNING MaBH AS id, MaKH AS course_id, TieuDe AS title, LoaiKyNang AS skill, TrangThai AS status, AudioURL AS audio_url`,
        [cleanTitle, safeSkill, safeStatus, nextContent, nextAudio, Number(id)]
      );
      await pgRepository.logAdminAction('BaiHoc', rows[0].id, 'Sua', `Cập nhật bài học "${cleanTitle}" (${safeSkill})`, adminEmail);
      return rows[0];
    }

    let targetCourseId = Number(courseId) || 0;
    if (!targetCourseId) {
      const safeLv = VALID_LEVELS.has(String(level).toUpperCase()) ? String(level).toUpperCase() : 'A1';
      const { rows: kh } = await pool.query(`SELECT MaKH FROM KHOA_HOC WHERE CapDo = $1 ORDER BY MaKH LIMIT 1`, [safeLv]);
      targetCourseId = kh[0]?.makh || 1;
    }
    const { rows: ord } = await pool.query(
      `SELECT COALESCE(MAX(ThuTu), 0)::int + 1 AS next_order FROM BAI_HOC WHERE MaKH = $1`,
      [targetCourseId]
    );
    const nextOrder = ord[0].next_order;
    const finalContent = wrapStructuredLessonContent(safeSkill, content, cleanTitle, null);
    const safeAudio = safeSkill === 'Nghe'
      ? (explicitAudio || '/media/listening/toeic-p1-a1-office-desk.mp3')
      : explicitAudio;

    const { rows } = await pool.query(
      `INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, AudioURL, ThuTu, TrangThai)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING MaBH AS id, MaKH AS course_id, TieuDe AS title, LoaiKyNang AS skill, ThuTu AS sort_order, TrangThai AS status, AudioURL AS audio_url`,
      [targetCourseId, cleanTitle, safeSkill, finalContent, safeAudio, nextOrder, safeStatus]
    );
    await pgRepository.logAdminAction('BaiHoc', rows[0].id, 'Them', `Thêm bài học "${cleanTitle}" (${safeSkill})`, adminEmail);
    return rows[0];
  },

  async toggleLessonStatus(maBH, adminEmail) {
    const { rows } = await pool.query(
      `UPDATE BAI_HOC
       SET TrangThai = CASE WHEN TrangThai = 'DaXuatBan' THEN 'Nhap' ELSE 'DaXuatBan' END
       WHERE MaBH = $1 AND DaXoaTam = FALSE
       RETURNING MaBH AS id, TieuDe AS title, TrangThai AS status`,
      [Number(maBH)]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy bài học.'), { status: 404 });
    await pgRepository.logAdminAction('BaiHoc', rows[0].id, 'Sua', `Đổi trạng thái bài "${rows[0].title}" → ${rows[0].status}`, adminEmail);
    return rows[0];
  },

  async softDeleteLesson(maBH, adminEmail) {
    const id = Number(maBH);
    const { rows: refs } = await pool.query(
      `SELECT (EXISTS (SELECT 1 FROM BAI_VIET WHERE MaBH = $1)
               OR EXISTS (SELECT 1 FROM LUOT_LUYEN_NOI WHERE MaBH = $1)) AS in_use`,
      [id]
    );
    if (refs[0]?.in_use) {
      throw Object.assign(
        new Error('Không thể xóa bài học vì đã có bài viết hoặc lượt luyện nói của học viên gắn với bài học này. Hãy chuyển sang Bản nháp thay vì xóa.'),
        { status: 409 }
      );
    }

    const { rows } = await pool.query(
      `UPDATE BAI_HOC
       SET DaXoaTam = TRUE, ThoiDiemXoaTam = CURRENT_TIMESTAMP
       WHERE MaBH = $1 AND DaXoaTam = FALSE
       RETURNING MaBH AS id, TieuDe AS title`,
      [id]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy bài học để xóa.'), { status: 404 });
    await pgRepository.logAdminAction('BaiHoc', rows[0].id, 'XoaTam', `Xóa tạm (6s) bài học "${rows[0].title}"`, adminEmail);
    return rows[0];
  },

  async undoSoftDeleteLesson(maBH, adminEmail) {
    const { rows } = await pool.query(
      `UPDATE BAI_HOC
       SET DaXoaTam = FALSE, ThoiDiemXoaTam = NULL
       WHERE MaBH = $1 AND DaXoaTam = TRUE
       RETURNING MaBH AS id, TieuDe AS title`,
      [Number(maBH)]
    );
    if (!rows.length) return { restored: false };
    await pgRepository.logAdminAction('BaiHoc', rows[0].id, 'KhoiPhuc', `Hoàn tác xóa bài học "${rows[0].title}"`, adminEmail);
    return { restored: true, item: rows[0] };
  },

  // =========================================================================
  // UC-13: QUESTION BANK & EXAMS (CAU_HOI + PHUONG_AN + BAI_KIEM_TRA)
  // =========================================================================
  async listQuestions({ level = 'ALL', q = '', page = 1, limit = 20 } = {}) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(50, Math.max(1, Number(limit) || 20));
    const offset = (safePage - 1) * safeLimit;

    const where = [`ch.DaXoaTam = FALSE`];
    const params = [];
    if (level && level !== 'ALL' && VALID_LEVELS.has(String(level).toUpperCase())) {
      params.push(String(level).toUpperCase());
      where.push(`ch.CapDo = $${params.length}`);
    }
    if (q && String(q).trim()) {
      params.push(`%${String(q).trim().toLowerCase()}%`);
      where.push(`(LOWER(ch.NoiDungCH) LIKE $${params.length} OR LOWER(COALESCE(ch.GiaiThich, '')) LIKE $${params.length})`);
    }
    const whereSql = where.join(' AND ');

    const { rows: cnt } = await pool.query(`SELECT COUNT(*)::int AS total FROM CAU_HOI ch WHERE ${whereSql}`, params);
    const total = cnt[0]?.total || 0;

    params.push(safeLimit, offset);
    const { rows: qRows } = await pool.query(
      `SELECT ch.MaCH AS id, ch.CapDo AS level,
              CASE WHEN ch.AudioURL IS NOT NULL THEN 'Nghe' ELSE 'NguPhap' END AS skill,
              ch.NoiDungCH AS stem, ch.GiaiThich AS explanation,
              ch.AudioURL AS audio_url,
              (SELECT COUNT(*)::int FROM BAI_KIEM_TRA_CAU_HOI bc WHERE bc.MaCH = ch.MaCH) AS exam_count,
              (SELECT COUNT(*)::int FROM CHI_TIET_TRA_LOI ct WHERE ct.MaCH = ch.MaCH) AS answer_count
       FROM CAU_HOI ch
       WHERE ${whereSql}
       ORDER BY ch.MaCH DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    const qIds = qRows.map((r) => r.id);
    const optionsByQ = {};
    if (qIds.length) {
      const { rows: optRows } = await pool.query(
        `SELECT MaPA AS id, MaCH AS question_id, ThuTu AS ord, NoiDungPA AS text, LaDapAnDung AS is_correct
         FROM PHUONG_AN
         WHERE MaCH = ANY($1::int[])
         ORDER BY MaCH, ThuTu`,
        [qIds]
      );
      for (const o of optRows) {
        if (!optionsByQ[o.question_id]) optionsByQ[o.question_id] = [];
        optionsByQ[o.question_id].push(o);
      }
    }

    return {
      items: qRows.map((r) => ({ ...r, options: optionsByQ[r.id] || [] })),
      pagination: { page: safePage, limit: safeLimit, total, totalPages: Math.max(1, Math.ceil(total / safeLimit)) },
    };
  },

  async upsertQuestion({ id, level = 'A2', skill = 'NguPhap', stem, explanation = '', options = [] }, adminEmail) {
    const cleanStem = String(stem || '').trim();
    if (!cleanStem) throw Object.assign(new Error('Nội dung câu hỏi không được để trống.'), { status: 400 });
    const safeLevel = VALID_LEVELS.has(String(level).toUpperCase()) ? String(level).toUpperCase() : 'A2';
    const safeSkill = VALID_SKILLS.has(skill) ? skill : 'NguPhap';

    const cleanOpts = (Array.isArray(options) ? options : [])
      .map((o) => ({ text: String(o?.text || '').trim(), isCorrect: Boolean(o?.isCorrect) }))
      .filter((o) => o.text);
    if (cleanOpts.length !== 4) {
      throw Object.assign(new Error('BR-02: Mỗi câu hỏi phải có đúng 4 phương án trả lời (A, B, C, D).'), { status: 400 });
    }
    const correctCount = cleanOpts.filter((o) => o.isCorrect).length;
    if (correctCount !== 1) {
      throw Object.assign(new Error('BR-02: Mỗi câu hỏi phải có duy nhất 1 đáp án đúng.'), { status: 400 });
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      let maCH = Number(id) || 0;
      const isEdit = maCH > 0;

      if (isEdit) {
        const { rows } = await client.query(
          `UPDATE CAU_HOI
           SET CapDo = $1, NoiDungCH = $2, GiaiThich = $3
           WHERE MaCH = $4 AND DaXoaTam = FALSE
           RETURNING MaCH AS id`,
          [safeLevel, cleanStem, String(explanation || '').trim() || null, maCH]
        );
        if (!rows.length) throw Object.assign(new Error('Không tìm thấy câu hỏi để cập nhật.'), { status: 404 });

        // Update PHUONG_AN in-place (preserves MaPA PK so FK CHI_TIET_TRA_LOI never breaks!)
        await client.query(`UPDATE PHUONG_AN SET LaDapAnDung = FALSE WHERE MaCH = $1`, [maCH]);
        for (let i = 0; i < 4; i++) {
          const ord = i + 1;
          const upd = await client.query(
            `UPDATE PHUONG_AN
             SET NoiDungPA = $1, LaDapAnDung = $2
             WHERE MaCH = $3 AND ThuTu = $4`,
            [cleanOpts[i].text, cleanOpts[i].isCorrect, maCH, ord]
          );
          if (upd.rowCount === 0) {
            await client.query(
              `INSERT INTO PHUONG_AN (MaCH, ThuTu, NoiDungPA, LaDapAnDung)
               VALUES ($1, $2, $3, $4)`,
              [maCH, ord, cleanOpts[i].text, cleanOpts[i].isCorrect]
            );
          }
        }
      } else {
        const admin = await pgRepository.getAdminAccount(adminEmail);
        const maQTV = admin?.mand || (await client.query(`SELECT MaND FROM QUAN_TRI_NOI_DUNG ORDER BY MaND LIMIT 1`)).rows[0]?.mand || 1;
        const { rows } = await client.query(
          `INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
           VALUES ('en', $1, $2, $3, $4)
           RETURNING MaCH AS id`,
          [maQTV, safeLevel, cleanStem, String(explanation || '').trim() || null]
        );
        maCH = rows[0].id;
        for (let i = 0; i < 4; i++) {
          await client.query(
            `INSERT INTO PHUONG_AN (MaCH, ThuTu, NoiDungPA, LaDapAnDung)
             VALUES ($1, $2, $3, $4)`,
            [maCH, i + 1, cleanOpts[i].text, cleanOpts[i].isCorrect]
          );
        }
      }

      await pgRepository.logAdminAction(
        'CauHoi',
        maCH,
        isEdit ? 'Sua' : 'Them',
        `${isEdit ? 'Cập nhật' : 'Thêm'} câu hỏi ${safeLevel}: "${cleanStem.slice(0, 60)}"`,
        adminEmail,
        client
      );
      await client.query('COMMIT');
      return { id: maCH, level: safeLevel, skill: safeSkill, stem: cleanStem, explanation, options: cleanOpts };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async softDeleteQuestion(maCH, adminEmail) {
    const id = Number(maCH);
    const { rows: refs } = await pool.query(
      `SELECT (EXISTS (SELECT 1 FROM BAI_KIEM_TRA_CAU_HOI WHERE MaCH = $1)) AS in_exam,
              (EXISTS (SELECT 1 FROM CHI_TIET_TRA_LOI WHERE MaCH = $1)) AS has_answers`,
      [id]
    );
    if (refs[0]?.in_exam || refs[0]?.has_answers) {
      const reason = refs[0].in_exam
        ? 'câu hỏi đang thuộc đề kiểm tra'
        : 'câu hỏi đã có lượt trả lời của học viên';
      throw Object.assign(new Error(`Không thể xóa vì ${reason}.`), { status: 409 });
    }

    const { rows } = await pool.query(
      `UPDATE CAU_HOI
       SET DaXoaTam = TRUE, ThoiDiemXoaTam = CURRENT_TIMESTAMP
       WHERE MaCH = $1 AND DaXoaTam = FALSE
       RETURNING MaCH AS id, LEFT(NoiDungCH, 60) AS stem`,
      [id]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy câu hỏi để xóa.'), { status: 404 });
    await pgRepository.logAdminAction('CauHoi', rows[0].id, 'XoaTam', `Xóa tạm (6s) câu hỏi #${rows[0].id} "${rows[0].stem}"`, adminEmail);
    return rows[0];
  },

  async undoSoftDeleteQuestion(maCH, adminEmail) {
    const { rows } = await pool.query(
      `UPDATE CAU_HOI
       SET DaXoaTam = FALSE, ThoiDiemXoaTam = NULL
       WHERE MaCH = $1 AND DaXoaTam = TRUE
       RETURNING MaCH AS id, LEFT(NoiDungCH, 60) AS stem`,
      [Number(maCH)]
    );
    if (!rows.length) return { restored: false };
    await pgRepository.logAdminAction('CauHoi', rows[0].id, 'KhoiPhuc', `Hoàn tác xóa câu hỏi #${rows[0].id}`, adminEmail);
    return { restored: true, item: rows[0] };
  },

  async listExams({ level = 'ALL', status = 'ALL', excludeTest = false } = {}) {
    const hideTest = excludeTest === true || excludeTest === 'true' || excludeTest === '1';
    const where = [`bkt.MaNN = 'en'`];
    const params = [];
    if (level && level !== 'ALL' && VALID_LEVELS.has(String(level).toUpperCase())) {
      params.push(String(level).toUpperCase());
      where.push(`bkt.CapDo = $${params.length}`);
    }
    if (status && status !== 'ALL' && ['Nhap', 'DaXuatBan'].includes(status)) {
      params.push(status);
      where.push(`bkt.TrangThai = $${params.length}`);
    }
    let attemptJoinSql = '';
    let attemptWhereSql = `l.ThoiDiemNop IS NOT NULL`;
    if (hideTest) {
      params.push(TEST_EMAIL_REGEX);
      attemptJoinSql = `JOIN NGUOI_DUNG nd ON nd.MaND = l.MaND`;
      attemptWhereSql += ` AND nd.VaiTro = 'NguoiHoc' AND NOT (nd.Email ~* $${params.length})`;
    }
    const { rows } = await pool.query(
      `SELECT bkt.MaBKT AS id, bkt.TieuDe AS title, bkt.CapDo AS level,
              bkt.LoaiKiemTra AS test_type, bkt.ThoiGianPhut AS duration_mins,
              bkt.TrangThai AS status,
              COUNT(DISTINCT ch.MaCH)::int AS question_count,
              COALESCE(att.attempt_count, 0)::int AS attempt_count,
              att.avg_score,
              att.pass_rate
       FROM BAI_KIEM_TRA bkt
       LEFT JOIN BAI_KIEM_TRA_CAU_HOI bc ON bc.MaBKT = bkt.MaBKT
       LEFT JOIN CAU_HOI ch ON ch.MaCH = bc.MaCH AND ch.DaXoaTam = FALSE
       LEFT JOIN (
         SELECT l.MaBKT,
                COUNT(*)::int AS attempt_count,
                ROUND(AVG(l.DiemSo), 2)::float AS avg_score,
                ROUND(100.0 * COUNT(*) FILTER (WHERE l.DiemSo >= 5.0) / NULLIF(COUNT(*), 0), 1)::float AS pass_rate
         FROM LUOT_LAM_BAI l
         ${attemptJoinSql}
         WHERE ${attemptWhereSql}
         GROUP BY l.MaBKT
       ) att ON att.MaBKT = bkt.MaBKT
       WHERE ${where.join(' AND ')}
       GROUP BY bkt.MaBKT, att.attempt_count, att.avg_score, att.pass_rate
       ORDER BY bkt.CapDo, bkt.MaBKT`,
      params
    );
    return { items: rows };
  },

  async toggleExamStatus(maBKT, adminEmail) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const { rows } = await client.query(
        `UPDATE BAI_KIEM_TRA
         SET TrangThai = CASE WHEN TrangThai = 'DaXuatBan' THEN 'Nhap' ELSE 'DaXuatBan' END
         WHERE MaBKT = $1
         RETURNING MaBKT AS id, TieuDe AS title, TrangThai AS status`,
        [Number(maBKT)]
      );
      if (!rows.length) throw Object.assign(new Error('Không tìm thấy đề kiểm tra.'), { status: 404 });
      await pgRepository.logAdminAction(
        'BaiKiemTra',
        rows[0].id,
        rows[0].status === 'DaXuatBan' ? 'XuatBan' : 'Sua',
        `Đổi trạng thái đề thi "${rows[0].title}" → ${rows[0].status}`,
        adminEmail,
        client
      );
      await client.query('COMMIT');
      return rows[0];
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  // =========================================================================
  // USER MANAGEMENT (NGUOI_DUNG + NGUOI_HOC + LIVE BR-05 STREAK + DETAIL DRAWER)
  // =========================================================================
  async listUsers({ q = '', role = 'ALL', status = 'ALL', level = 'ALL', excludeTest = false, page = 1, limit = 20 } = {}) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(500, Math.max(1, Number(limit) || 20));
    const offset = (safePage - 1) * safeLimit;

    const where = ['TRUE'];
    const params = [];
    if (role && role !== 'ALL' && ['NguoiHoc', 'QuanTriNoiDung'].includes(role)) {
      params.push(role);
      where.push(`nd.VaiTro = $${params.length}`);
    }
    if (status && status !== 'ALL' && ['HoatDong', 'DaKhoa'].includes(status)) {
      params.push(status);
      where.push(`nd.TrangThai = $${params.length}`);
    }
    if (level && level !== 'ALL' && VALID_LEVELS.has(String(level).toUpperCase())) {
      params.push(String(level).toUpperCase());
      where.push(`nh.TrinhDo = $${params.length}`);
    }
    if (excludeTest === true || excludeTest === 'true' || excludeTest === '1') {
      params.push(TEST_EMAIL_REGEX);
      where.push(`NOT (nd.VaiTro = 'NguoiHoc' AND nd.Email ~* $${params.length})`);
    }
    if (q && String(q).trim()) {
      params.push(`%${String(q).trim().toLowerCase()}%`);
      where.push(`(LOWER(nd.HoTen) LIKE $${params.length} OR LOWER(nd.Email) LIKE $${params.length})`);
    }
    const whereSql = where.join(' AND ');

    const { rows: cnt } = await pool.query(
      `SELECT COUNT(*)::int AS total
       FROM NGUOI_DUNG nd
       LEFT JOIN NGUOI_HOC nh ON nh.MaND = nd.MaND
       WHERE ${whereSql}`,
      params
    );
    const total = cnt[0]?.total || 0;

    params.push(TEST_EMAIL_REGEX, safeLimit, offset);
    const regexParam = `$${params.length - 2}`;
    const limitParam = `$${params.length - 1}`;
    const offsetParam = `$${params.length}`;

    const { rows } = await pool.query(
      `WITH ${LIVE_STREAK_CTE},
       study_agg AS (
         SELECT MaND,
                COALESCE(SUM(SoPhutHoc), 0)::int AS total_minutes,
                COALESCE(SUM(SoTheDaOn), 0)::int AS total_cards,
                MAX(NgayHoc) AS last_study_date
         FROM HOAT_DONG_NGAY
         GROUP BY MaND
       ),
       exam_agg AS (
         SELECT MaND, COUNT(*)::int AS exam_count, ROUND(AVG(DiemSo), 2)::float AS avg_score
         FROM LUOT_LAM_BAI
         WHERE ThoiDiemNop IS NOT NULL
         GROUP BY MaND
       )
       SELECT nd.MaND AS id, nd.HoTen AS name, nd.Email AS email, nd.VaiTro AS role,
              nd.TrangThai AS status, nd.AuthProvider AS auth_provider,
              nh.TrinhDo AS level, nh.MucTieuPhut AS daily_goal_min,
              COALESCE(ls.effective_streak, 0)::int AS streak,
              COALESCE(sa.total_minutes, 0)::int AS total_minutes,
              COALESCE(sa.total_cards, 0)::int AS total_cards,
              COALESCE(ea.exam_count, 0)::int AS exam_count,
              ea.avg_score,
              TO_CHAR(sa.last_study_date, 'DD/MM/YYYY') AS last_active,
              (nd.VaiTro = 'NguoiHoc' AND nd.Email ~* ${regexParam}) AS is_test_account,
              TO_CHAR(nd.NgayTao, 'DD/MM/YYYY') AS created_at
       FROM NGUOI_DUNG nd
       LEFT JOIN NGUOI_HOC nh ON nh.MaND = nd.MaND
       LEFT JOIN live_streaks ls ON ls.MaND = nd.MaND
       LEFT JOIN study_agg sa ON sa.MaND = nd.MaND
       LEFT JOIN exam_agg ea ON ea.MaND = nd.MaND
       WHERE ${whereSql}
       ORDER BY nd.MaND DESC
       LIMIT ${limitParam} OFFSET ${offsetParam}`,
      params
    );

    return {
      items: rows,
      pagination: { page: safePage, limit: safeLimit, total, totalPages: Math.max(1, Math.ceil(total / safeLimit)) },
    };
  },

  async getUserSummary(maND) {
    const uid = Number(maND);
    const { rows: userRows } = await pool.query(
      `WITH ${LIVE_STREAK_CTE}
       SELECT nd.MaND AS id, nd.HoTen AS name, nd.Email AS email, nd.VaiTro AS role,
              nd.TrangThai AS status, nd.AuthProvider AS auth_provider,
              TO_CHAR(nd.NgayTao, 'DD/MM/YYYY HH24:MI') AS created_at,
              nh.TrinhDo AS level, nh.MucTieuPhut AS daily_goal_min,
              TO_CHAR(nh.GioNhac, 'HH24:MI') AS reminder_time, nh.BatNhacNho AS reminder_enabled,
              COALESCE(ls.effective_streak, 0)::int AS streak
       FROM NGUOI_DUNG nd
       LEFT JOIN NGUOI_HOC nh ON nh.MaND = nd.MaND
       LEFT JOIN live_streaks ls ON ls.MaND = nd.MaND
       WHERE nd.MaND = $1`,
      [uid]
    );
    if (!userRows.length) throw Object.assign(new Error('Không tìm thấy người dùng.'), { status: 404 });

    const [activity, sm2, lessons, exams, writings, speaking, reminders, recentDays] = await Promise.all([
      pool.query(
        `SELECT COALESCE(SUM(SoPhutHoc), 0)::int AS total_minutes,
                COALESCE(SUM(SoTheDaOn), 0)::int AS total_cards,
                COUNT(*) FILTER (WHERE SoPhutHoc > 0)::int AS active_days,
                COUNT(*) FILTER (WHERE DatMucTieu = TRUE)::int AS goal_met_days
         FROM HOAT_DONG_NGAY WHERE MaND = $1`,
        [uid]
      ),
      pool.query(
        `SELECT COUNT(*) FILTER (WHERE KhoangCachNgay >= 3)::int AS mastered,
                COUNT(*) FILTER (WHERE DaLuu = TRUE)::int AS saved,
                COUNT(*)::int AS touched
         FROM TIEN_DO_TU_VUNG_SM2 WHERE MaND = $1`,
        [uid]
      ),
      pool.query(
        `SELECT b.LoaiKyNang AS skill, COUNT(*) FILTER (WHERE td.TrangThai = 'HoanThanh')::int AS completed
         FROM TIEN_DO_BAI_HOC td
         JOIN BAI_HOC b ON b.MaBH = td.MaBH AND b.DaXoaTam = FALSE
         WHERE td.MaND = $1
         GROUP BY b.LoaiKyNang`,
        [uid]
      ),
      pool.query(
        `SELECT l.MaLuot AS id, bkt.TieuDe AS title, bkt.CapDo AS level,
                l.SoCauDung AS correct_count, l.DiemSo::float AS score10, l.XepLoai AS grade,
                TO_CHAR(l.ThoiDiemNop, 'DD/MM/YYYY HH24:MI') AS submitted_at
         FROM LUOT_LAM_BAI l
         JOIN BAI_KIEM_TRA bkt ON bkt.MaBKT = l.MaBKT
         WHERE l.MaND = $1 AND l.ThoiDiemNop IS NOT NULL
         ORDER BY l.MaLuot DESC LIMIT 10`,
        [uid]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total,
                COUNT(*) FILTER (WHERE TrangThai = 'DaNop')::int AS submitted
         FROM BAI_VIET WHERE MaND = $1`,
        [uid]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS attempts,
                ROUND(AVG(DiemPhatAm), 1)::float AS avg_score
         FROM LUOT_LUYEN_NOI WHERE MaND = $1`,
        [uid]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS sent,
                COUNT(*) FILTER (WHERE DaBamHocNgay = TRUE)::int AS clicked
         FROM THONG_BAO_NHAC_NHO WHERE MaND = $1`,
        [uid]
      ),
      pool.query(
        `SELECT TO_CHAR(d, 'DD/MM') AS label,
                COALESCE(h.SoPhutHoc, 0)::int AS minutes,
                COALESCE(h.SoTheDaOn, 0)::int AS cards,
                COALESCE(h.DatMucTieu, FALSE) AS goal_met
         FROM generate_series(CURRENT_DATE - 13, CURRENT_DATE, INTERVAL '1 day') d
         LEFT JOIN HOAT_DONG_NGAY h ON h.MaND = $1 AND h.NgayHoc = d::date
         ORDER BY d`,
        [uid]
      ),
    ]);

    const lessonBySkill = Object.fromEntries(lessons.rows.map((r) => [r.skill, r.completed]));
    return {
      user: userRows[0],
      activity: activity.rows[0],
      vocab: sm2.rows[0],
      lessons: {
        grammar: lessonBySkill.NguPhap || 0,
        reading: lessonBySkill.DocHieu || 0,
        listening: lessonBySkill.Nghe || 0,
      },
      writings: writings.rows[0],
      speaking: speaking.rows[0],
      reminders: reminders.rows[0],
      recentExams: exams.rows,
      recent14Days: recentDays.rows,
    };
  },

  async toggleUserStatus(targetMaND, actorMaND, adminEmail) {
    if (Number(targetMaND) === Number(actorMaND)) {
      throw Object.assign(new Error('Không thể tự khóa tài khoản Quản trị đang đăng nhập.'), { status: 400 });
    }
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const { rows } = await client.query(
        `UPDATE NGUOI_DUNG
         SET TrangThai = CASE WHEN TrangThai = 'HoatDong' THEN 'DaKhoa' ELSE 'HoatDong' END
         WHERE MaND = $1
         RETURNING MaND AS id, Email AS email, TrangThai AS status`,
        [Number(targetMaND)]
      );
      if (!rows.length) throw Object.assign(new Error('Không tìm thấy người dùng.'), { status: 404 });

      if (rows[0].status === 'DaKhoa') {
        await client.query(`UPDATE auth.PHIEN_DANG_NHAP SET DaThuHoi = TRUE WHERE MaND = $1`, [Number(targetMaND)]);
      }

      await pgRepository.logAdminAction(
        'NguoiDung',
        rows[0].id,
        'Sua',
        `Đổi trạng thái tài khoản ${rows[0].email} → ${rows[0].status}`,
        adminEmail,
        client
      );
      await client.query('COMMIT');
      return rows[0];
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  // =========================================================================
  // AUDIT LOGS (NFR-07 — PAGINATED & FILTERABLE)
  // =========================================================================
  async listAuditLogs({ targetType = 'ALL', actionType = 'ALL', q = '', page = 1, limit = 25 } = {}) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(500, Math.max(1, Number(limit) || 25));
    const offset = (safePage - 1) * safeLimit;

    const where = ['TRUE'];
    const params = [];
    if (targetType && targetType !== 'ALL') {
      params.push(targetType);
      where.push(`nk.LoaiDoiTuong = $${params.length}`);
    }
    if (actionType && actionType !== 'ALL') {
      params.push(actionType);
      where.push(`nk.HanhDong = $${params.length}`);
    }
    if (q && String(q).trim()) {
      params.push(`%${String(q).trim().toLowerCase()}%`);
      where.push(`(LOWER(COALESCE(nk.ChiTiet, '')) LIKE $${params.length} OR LOWER(nd.Email) LIKE $${params.length})`);
    }
    const whereSql = where.join(' AND ');

    const { rows: cnt } = await pool.query(
      `SELECT COUNT(*)::int AS total
       FROM NHAT_KY_NOI_DUNG nk
       JOIN NGUOI_DUNG nd ON nd.MaND = nk.MaQTV
       WHERE ${whereSql}`,
      params
    );
    const total = cnt[0]?.total || 0;

    params.push(safeLimit, offset);
    const { rows } = await pool.query(
      `SELECT nk.MaNK AS id, nd.Email AS actor, nk.LoaiDoiTuong AS target_type,
              nk.MaDoiTuong AS target_id, nk.HanhDong AS action_type,
              nk.ChiTiet AS action, TO_CHAR(nk.ThoiDiem, 'DD/MM/YYYY HH24:MI') AS time
       FROM NHAT_KY_NOI_DUNG nk
       JOIN NGUOI_DUNG nd ON nd.MaND = nk.MaQTV
       WHERE ${whereSql}
       ORDER BY nk.MaNK DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return {
      items: rows,
      pagination: { page: safePage, limit: safeLimit, total, totalPages: Math.max(1, Math.ceil(total / safeLimit)) },
    };
  },

  // =========================================================================
  // SYSTEM DIAGNOSTICS (DB Pool, Active Sessions, 6s Queue, Recent Reminders)
  // =========================================================================
  async getSystemDiagnostics() {
    const [tables, sessions, softQueue, reminders, recentReminders] = await Promise.all([
      pool.query(`SELECT COUNT(*)::int AS cnt FROM information_schema.tables WHERE table_schema = 'public'`),
      pool.query(
        `SELECT COUNT(*)::int AS active_sessions,
                COUNT(DISTINCT MaND)::int AS active_users
         FROM auth.PHIEN_DANG_NHAP
         WHERE DaThuHoi = FALSE AND HetHanLuc > CURRENT_TIMESTAMP`
      ),
      pool.query(
        `SELECT (SELECT COUNT(*)::int FROM TU_VUNG WHERE DaXoaTam = TRUE) AS vocab,
                (SELECT COUNT(*)::int FROM BAI_HOC WHERE DaXoaTam = TRUE) AS lessons,
                (SELECT COUNT(*)::int FROM CAU_HOI WHERE DaXoaTam = TRUE) AS questions`
      ),
      pool.query(
        `SELECT COUNT(*)::int AS sent,
                COUNT(*) FILTER (WHERE DaBamHocNgay = TRUE)::int AS clicked,
                COUNT(DISTINCT MaND)::int AS unique_learners
         FROM THONG_BAO_NHAC_NHO`
      ),
      pool.query(
        `SELECT tb.MaTB AS id, nd.Email AS email, nd.HoTen AS name,
                tb.NoiDung AS message, tb.PhutConThieu AS missing_minutes,
                tb.DaBamHocNgay AS clicked,
                TO_CHAR(tb.ThoiDiemGui, 'DD/MM/YYYY HH24:MI') AS sent_at
         FROM THONG_BAO_NHAC_NHO tb
         JOIN NGUOI_DUNG nd ON nd.MaND = tb.MaND
         ORDER BY tb.MaTB DESC
         LIMIT 15`
      ),
    ]);

    const rSum = reminders.rows[0];
    return {
      database: {
        publicTables: tables.rows[0].cnt,
        poolTotal: pool.totalCount,
        poolIdle: pool.idleCount,
        poolWaiting: pool.waitingCount,
      },
      sessions: sessions.rows[0],
      softDeleteQueue: {
        ...softQueue.rows[0],
        total: softQueue.rows[0].vocab + softQueue.rows[0].lessons + softQueue.rows[0].questions,
      },
      reminders: {
        ...rSum,
        ctr: rSum.sent > 0 ? Number(((rSum.clicked / rSum.sent) * 100).toFixed(1)) : 0,
        recent: recentReminders.rows,
      },
    };
  },

  // =========================================================================
  // EXECUTIVE ANALYTICS (100% Real PostgreSQL 16 Data — 7d / 30d / 8w)
  // =========================================================================
  async getAnalytics({ range = '30d', excludeTest = false } = {}) {
    const safeRange = ['7d', '30d', '8w'].includes(range) ? range : '30d';
    const hideTest = excludeTest === true || excludeTest === 'true' || excludeTest === '1';
    const days = safeRange === '7d' ? 7 : safeRange === '8w' ? 56 : 30;
    const isWeekly = safeRange === '8w';

    // Learner scope filter applied consistently to user/activity/exam/reminder metrics
    const learnerFilterSql = hideTest
      ? `nd.VaiTro = 'NguoiHoc' AND NOT (nd.Email ~* $1::text)`
      : `nd.VaiTro = 'NguoiHoc' AND ($1::text IS NOT NULL)`;

    const [
      kpiActivity,
      kpiUsers,
      kpiExams,
      kpiContent,
      timeSeriesRes,
      vocabMatrixRes,
      lessonMatrixRes,
      questionMatrixRes,
      examMatrixRes,
      learnersByLevelRes,
      gradeDistRes,
      examPerfRes,
      reminderFunnelRes,
      qualityRes,
      topLearnersRes,
      recentAuditsRes,
    ] = await Promise.all([
      // 1. Study activity current vs previous window
      pool.query(
        `SELECT
           COUNT(DISTINCT h.MaND) FILTER (WHERE h.NgayHoc > CURRENT_DATE - $2::int AND h.SoPhutHoc > 0)::int AS cur_active,
           COUNT(DISTINCT h.MaND) FILTER (WHERE h.NgayHoc <= CURRENT_DATE - $2::int AND h.NgayHoc > CURRENT_DATE - ($2::int * 2) AND h.SoPhutHoc > 0)::int AS prev_active,
           COALESCE(SUM(h.SoPhutHoc) FILTER (WHERE h.NgayHoc > CURRENT_DATE - $2::int), 0)::int AS cur_minutes,
           COALESCE(SUM(h.SoPhutHoc) FILTER (WHERE h.NgayHoc <= CURRENT_DATE - $2::int AND h.NgayHoc > CURRENT_DATE - ($2::int * 2)), 0)::int AS prev_minutes,
           COALESCE(SUM(h.SoTheDaOn) FILTER (WHERE h.NgayHoc > CURRENT_DATE - $2::int), 0)::int AS cur_cards,
           COUNT(*) FILTER (WHERE h.NgayHoc > CURRENT_DATE - $2::int AND h.DatMucTieu = TRUE)::int AS goal_met_days,
           COUNT(*) FILTER (WHERE h.NgayHoc > CURRENT_DATE - $2::int AND h.SoPhutHoc > 0)::int AS active_days
         FROM HOAT_DONG_NGAY h
         JOIN NGUOI_DUNG nd ON nd.MaND = h.MaND
         WHERE ${learnerFilterSql}`,
        [TEST_EMAIL_REGEX, days]
      ),
      // 2. Users & signups
      pool.query(
        `SELECT
           COUNT(*)::int AS total_users_all,
           COUNT(*) FILTER (WHERE VaiTro = 'NguoiHoc' AND Email ~* $1)::int AS test_account_count,
           COUNT(*) FILTER (WHERE ${learnerFilterSql})::int AS scoped_learners,
           COUNT(*) FILTER (WHERE ${learnerFilterSql} AND NgayTao::date > CURRENT_DATE - $2::int)::int AS new_signups,
           COUNT(*) FILTER (WHERE ${learnerFilterSql} AND NgayTao::date <= CURRENT_DATE - $2::int AND NgayTao::date > CURRENT_DATE - ($2::int * 2))::int AS prev_signups
         FROM NGUOI_DUNG nd`,
        [TEST_EMAIL_REGEX, days]
      ),
      // 3. Exam attempts current vs previous window
      pool.query(
        `SELECT
           COUNT(*) FILTER (WHERE l.ThoiDiemNop::date > CURRENT_DATE - $2::int)::int AS cur_attempts,
           COUNT(*) FILTER (WHERE l.ThoiDiemNop::date <= CURRENT_DATE - $2::int AND l.ThoiDiemNop::date > CURRENT_DATE - ($2::int * 2))::int AS prev_attempts,
           ROUND(AVG(l.DiemSo) FILTER (WHERE l.ThoiDiemNop::date > CURRENT_DATE - $2::int), 2)::float AS cur_avg_score,
           ROUND(AVG(l.DiemSo), 2)::float AS all_avg_score,
           COUNT(*)::int AS all_attempts,
           COUNT(*) FILTER (WHERE l.ThoiDiemNop::date > CURRENT_DATE - $2::int AND l.DiemSo >= 5.0)::int AS cur_passed,
           COUNT(*) FILTER (WHERE l.DiemSo >= 5.0)::int AS all_passed
         FROM LUOT_LAM_BAI l
         JOIN NGUOI_DUNG nd ON nd.MaND = l.MaND
         WHERE l.ThoiDiemNop IS NOT NULL AND ${learnerFilterSql}`,
        [TEST_EMAIL_REGEX, days]
      ),
      // 4. Content health & CMS actions in range
      pool.query(
        `SELECT
           (SELECT COUNT(*)::int FROM TU_VUNG WHERE DaXoaTam = FALSE) AS vocab_count,
           (SELECT COUNT(*)::int FROM BO_TU_VUNG) AS deck_count,
           (SELECT COUNT(*)::int FROM BAI_HOC WHERE DaXoaTam = FALSE AND TrangThai = 'DaXuatBan') AS published_lessons,
           (SELECT COUNT(*)::int FROM BAI_HOC WHERE DaXoaTam = FALSE AND TrangThai = 'Nhap') AS draft_lessons,
           (SELECT COUNT(*)::int FROM CAU_HOI WHERE DaXoaTam = FALSE) AS question_count,
           (SELECT COUNT(*)::int FROM BAI_KIEM_TRA WHERE TrangThai = 'DaXuatBan') AS published_exams,
           (SELECT COUNT(*)::int FROM NHAT_KY_NOI_DUNG WHERE ThoiDiem::date > CURRENT_DATE - $1::int) AS cms_actions_in_range,
           (SELECT COUNT(*)::int FROM NHAT_KY_NOI_DUNG) AS total_cms_actions`,
        [days]
      ),
      // 5. Continuous time-series via generate_series (7d / 30d daily OR 8w rolling 7-day weeks ending today)
      isWeekly
        ? pool.query(
            `WITH buckets AS (
               SELECT idx,
                      (CURRENT_DATE - ((9 - idx) * 7) + 1)::date AS start_date,
                      (CURRENT_DATE - ((8 - idx) * 7))::date AS end_date
               FROM generate_series(1, 8) AS idx
             ),
             scoped_users AS (
               SELECT MaND FROM NGUOI_DUNG nd WHERE ${learnerFilterSql}
             )
             SELECT
               TO_CHAR(b.start_date, 'DD/MM') || '–' || TO_CHAR(b.end_date, 'DD/MM') AS label,
               TO_CHAR(b.start_date, 'YYYY-MM-DD') AS bucket,
               COALESCE((SELECT SUM(h.SoPhutHoc)::int FROM HOAT_DONG_NGAY h JOIN scoped_users su ON su.MaND = h.MaND WHERE h.NgayHoc BETWEEN b.start_date AND b.end_date), 0) AS study_minutes,
               COALESCE((SELECT COUNT(DISTINCT h.MaND)::int FROM HOAT_DONG_NGAY h JOIN scoped_users su ON su.MaND = h.MaND WHERE h.NgayHoc BETWEEN b.start_date AND b.end_date AND h.SoPhutHoc > 0), 0) AS active_learners,
               COALESCE((SELECT SUM(h.SoTheDaOn)::int FROM HOAT_DONG_NGAY h JOIN scoped_users su ON su.MaND = h.MaND WHERE h.NgayHoc BETWEEN b.start_date AND b.end_date), 0) AS cards_reviewed,
               COALESCE((SELECT COUNT(*)::int FROM auth.PHIEN_DANG_NHAP p JOIN scoped_users su ON su.MaND = p.MaND WHERE p.TaoLuc::date BETWEEN b.start_date AND b.end_date), 0) AS login_sessions,
               COALESCE((SELECT COUNT(*)::int FROM NGUOI_DUNG nd WHERE ${learnerFilterSql} AND nd.NgayTao::date BETWEEN b.start_date AND b.end_date), 0) AS new_users,
               COALESCE((SELECT COUNT(*)::int FROM NHAT_KY_NOI_DUNG nk WHERE nk.ThoiDiem::date BETWEEN b.start_date AND b.end_date), 0) AS cms_actions,
               COALESCE((SELECT COUNT(*)::int FROM THONG_BAO_NHAC_NHO tb JOIN scoped_users su ON su.MaND = tb.MaND WHERE tb.ThoiDiemGui::date BETWEEN b.start_date AND b.end_date), 0) AS reminders_sent,
               COALESCE((SELECT COUNT(*)::int FROM THONG_BAO_NHAC_NHO tb JOIN scoped_users su ON su.MaND = tb.MaND WHERE tb.ThoiDiemGui::date BETWEEN b.start_date AND b.end_date AND tb.DaBamHocNgay = TRUE), 0) AS reminders_clicked
             FROM buckets b
             ORDER BY b.idx`,
            [TEST_EMAIL_REGEX]
          )
        : pool.query(
            `WITH days AS (
               SELECT d::date AS day_date
               FROM generate_series(CURRENT_DATE - ($2::int - 1), CURRENT_DATE, INTERVAL '1 day') AS d
             ),
             scoped_users AS (
               SELECT MaND FROM NGUOI_DUNG nd WHERE ${learnerFilterSql}
             ),
             act AS (
               SELECT h.NgayHoc AS day_date,
                      SUM(h.SoPhutHoc)::int AS study_minutes,
                      COUNT(DISTINCT h.MaND) FILTER (WHERE h.SoPhutHoc > 0)::int AS active_learners,
                      SUM(h.SoTheDaOn)::int AS cards_reviewed
               FROM HOAT_DONG_NGAY h
               JOIN scoped_users su ON su.MaND = h.MaND
               WHERE h.NgayHoc >= CURRENT_DATE - ($2::int - 1)
               GROUP BY h.NgayHoc
             ),
             sess AS (
               SELECT p.TaoLuc::date AS day_date, COUNT(*)::int AS login_sessions
               FROM auth.PHIEN_DANG_NHAP p
               JOIN scoped_users su ON su.MaND = p.MaND
               WHERE p.TaoLuc::date >= CURRENT_DATE - ($2::int - 1)
               GROUP BY p.TaoLuc::date
             ),
             signups AS (
               SELECT nd.NgayTao::date AS day_date, COUNT(*)::int AS new_users
               FROM NGUOI_DUNG nd
               WHERE ${learnerFilterSql} AND nd.NgayTao::date >= CURRENT_DATE - ($2::int - 1)
               GROUP BY nd.NgayTao::date
             ),
             cms AS (
               SELECT nk.ThoiDiem::date AS day_date, COUNT(*)::int AS cms_actions
               FROM NHAT_KY_NOI_DUNG nk
               WHERE nk.ThoiDiem::date >= CURRENT_DATE - ($2::int - 1)
               GROUP BY nk.ThoiDiem::date
             ),
             rem AS (
               SELECT tb.ThoiDiemGui::date AS day_date,
                      COUNT(*)::int AS reminders_sent,
                      COUNT(*) FILTER (WHERE tb.DaBamHocNgay = TRUE)::int AS reminders_clicked
               FROM THONG_BAO_NHAC_NHO tb
               JOIN scoped_users su ON su.MaND = tb.MaND
               WHERE tb.ThoiDiemGui::date >= CURRENT_DATE - ($2::int - 1)
               GROUP BY tb.ThoiDiemGui::date
             )
             SELECT
               TO_CHAR(days.day_date, 'DD/MM') AS label,
               TO_CHAR(days.day_date, 'YYYY-MM-DD') AS bucket,
               COALESCE(act.study_minutes, 0)::int AS study_minutes,
               COALESCE(act.active_learners, 0)::int AS active_learners,
               COALESCE(act.cards_reviewed, 0)::int AS cards_reviewed,
               COALESCE(sess.login_sessions, 0)::int AS login_sessions,
               COALESCE(signups.new_users, 0)::int AS new_users,
               COALESCE(cms.cms_actions, 0)::int AS cms_actions,
               COALESCE(rem.reminders_sent, 0)::int AS reminders_sent,
               COALESCE(rem.reminders_clicked, 0)::int AS reminders_clicked
             FROM days
             LEFT JOIN act ON act.day_date = days.day_date
             LEFT JOIN sess ON sess.day_date = days.day_date
             LEFT JOIN signups ON signups.day_date = days.day_date
             LEFT JOIN cms ON cms.day_date = days.day_date
             LEFT JOIN rem ON rem.day_date = days.day_date
             ORDER BY days.day_date`,
            [TEST_EMAIL_REGEX, days]
          ),
      // 6. Content matrix parts (vocab, lessons, questions, exams by CEFR)
      pool.query(
        `SELECT b.CapDo AS level,
                COUNT(DISTINCT b.MaBo)::int AS decks,
                COUNT(t.MaTV) FILTER (WHERE t.DaXoaTam = FALSE)::int AS vocab
         FROM BO_TU_VUNG b
         LEFT JOIN TU_VUNG t ON t.MaBo = b.MaBo
         GROUP BY b.CapDo`
      ),
      pool.query(
        `SELECT k.CapDo AS level,
                COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'NguPhap')::int AS grammar,
                COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'DocHieu')::int AS reading,
                COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'Nghe')::int AS listening,
                COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'Viet')::int AS writing,
                COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'Noi')::int AS speaking,
                COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.TrangThai = 'Nhap')::int AS drafts
         FROM KHOA_HOC k
         LEFT JOIN BAI_HOC b ON b.MaKH = k.MaKH
         GROUP BY k.CapDo`
      ),
      pool.query(
        `SELECT CapDo AS level, COUNT(*)::int AS questions
         FROM CAU_HOI WHERE DaXoaTam = FALSE
         GROUP BY CapDo`
      ),
      pool.query(
        `SELECT CapDo AS level, COUNT(*)::int AS exams
         FROM BAI_KIEM_TRA
         GROUP BY CapDo`
      ),
      // 7. Learners by CEFR level
      pool.query(
        `SELECT nh.TrinhDo AS level, COUNT(*)::int AS count
         FROM NGUOI_HOC nh
         JOIN NGUOI_DUNG nd ON nd.MaND = nh.MaND
         WHERE ${learnerFilterSql}
         GROUP BY nh.TrinhDo`,
        [TEST_EMAIL_REGEX]
      ),
      // 8. Exam grade distribution (all-time for scoped learners)
      pool.query(
        `SELECT l.XepLoai AS grade, COUNT(*)::int AS count
         FROM LUOT_LAM_BAI l
         JOIN NGUOI_DUNG nd ON nd.MaND = l.MaND
         WHERE l.ThoiDiemNop IS NOT NULL AND l.XepLoai IS NOT NULL AND ${learnerFilterSql}
         GROUP BY l.XepLoai`,
        [TEST_EMAIL_REGEX]
      ),
      // 9. Performance across all 16 exams (scoped learners)
      pool.query(
        `SELECT bkt.MaBKT AS id, bkt.TieuDe AS title, bkt.CapDo AS level,
                bkt.LoaiKiemTra AS test_type, bkt.TrangThai AS status,
                COUNT(DISTINCT ch.MaCH)::int AS question_count,
                COALESCE(att.attempts, 0)::int AS attempts,
                att.avg_score,
                att.pass_rate
         FROM BAI_KIEM_TRA bkt
         LEFT JOIN BAI_KIEM_TRA_CAU_HOI bc ON bc.MaBKT = bkt.MaBKT
         LEFT JOIN CAU_HOI ch ON ch.MaCH = bc.MaCH AND ch.DaXoaTam = FALSE
         LEFT JOIN (
           SELECT l.MaBKT,
                  COUNT(*)::int AS attempts,
                  ROUND(AVG(l.DiemSo), 2)::float AS avg_score,
                  ROUND(100.0 * COUNT(*) FILTER (WHERE l.DiemSo >= 5.0) / NULLIF(COUNT(*), 0), 1)::float AS pass_rate
           FROM LUOT_LAM_BAI l
           JOIN NGUOI_DUNG nd ON nd.MaND = l.MaND
           WHERE l.ThoiDiemNop IS NOT NULL AND ${learnerFilterSql}
           GROUP BY l.MaBKT
         ) att ON att.MaBKT = bkt.MaBKT
         GROUP BY bkt.MaBKT, att.attempts, att.avg_score, att.pass_rate
         ORDER BY COALESCE(att.attempts, 0) DESC, bkt.CapDo, bkt.MaBKT`,
        [TEST_EMAIL_REGEX]
      ),
      // 10. Reminder funnel (UC-25)
      pool.query(
        `SELECT COUNT(*)::int AS sent,
                COUNT(*) FILTER (WHERE tb.DaBamHocNgay = TRUE)::int AS clicked,
                COUNT(DISTINCT tb.MaND)::int AS learners_reminded
         FROM THONG_BAO_NHAC_NHO tb
         JOIN NGUOI_DUNG nd ON nd.MaND = tb.MaND
         WHERE ${learnerFilterSql}`,
        [TEST_EMAIL_REGEX]
      ),
      // 11. Data quality & hygiene checks
      pool.query(
        `SELECT
           (SELECT COUNT(*)::int FROM BAI_HOC WHERE DaXoaTam = FALSE AND TrangThai = 'Nhap') AS draft_lessons,
           (SELECT COUNT(*)::int FROM CAU_HOI ch WHERE ch.DaXoaTam = FALSE AND (
              (SELECT COUNT(*) FROM PHUONG_AN p WHERE p.MaCH = ch.MaCH) <> 4
              OR (SELECT COUNT(*) FROM PHUONG_AN p WHERE p.MaCH = ch.MaCH AND p.LaDapAnDung = TRUE) <> 1
           )) AS broken_br02_questions,
           (SELECT COUNT(*)::int FROM NGUOI_DUNG nd WHERE ${learnerFilterSql}
              AND NOT EXISTS (SELECT 1 FROM HOAT_DONG_NGAY h WHERE h.MaND = nd.MaND AND h.SoPhutHoc > 0)
           ) AS inactive_learners,
           (SELECT COUNT(*)::int FROM NGUOI_DUNG WHERE VaiTro = 'NguoiHoc' AND Email ~* $1) AS test_accounts,
           (SELECT (SELECT COUNT(*)::int FROM TU_VUNG WHERE DaXoaTam = TRUE)
                 + (SELECT COUNT(*)::int FROM BAI_HOC WHERE DaXoaTam = TRUE)
                 + (SELECT COUNT(*)::int FROM CAU_HOI WHERE DaXoaTam = TRUE)) AS pending_soft_deletes`,
        [TEST_EMAIL_REGEX]
      ),
      // 12. Top learners by study effort + live streak
      pool.query(
        `WITH ${LIVE_STREAK_CTE}
         SELECT nd.MaND AS id, nd.HoTen AS name, nd.Email AS email, nh.TrinhDo AS level,
                COALESCE(SUM(h.SoPhutHoc), 0)::int AS total_minutes,
                COALESCE(SUM(h.SoTheDaOn), 0)::int AS total_cards,
                COALESCE(ls.effective_streak, 0)::int AS streak,
                (SELECT COUNT(*)::int FROM LUOT_LAM_BAI l WHERE l.MaND = nd.MaND AND l.ThoiDiemNop IS NOT NULL) AS exam_count
         FROM NGUOI_DUNG nd
         JOIN NGUOI_HOC nh ON nh.MaND = nd.MaND
         LEFT JOIN HOAT_DONG_NGAY h ON h.MaND = nd.MaND
         LEFT JOIN live_streaks ls ON ls.MaND = nd.MaND
         WHERE ${learnerFilterSql}
         GROUP BY nd.MaND, nh.TrinhDo, ls.effective_streak
         ORDER BY total_minutes DESC, total_cards DESC, exam_count DESC, nd.MaND ASC
         LIMIT 5`,
        [TEST_EMAIL_REGEX]
      ),
      // 13. Recent 5 CMS audit actions
      pool.query(
        `SELECT nk.MaNK AS id, nd.Email AS actor, nk.LoaiDoiTuong AS target_type,
                nk.MaDoiTuong AS target_id, nk.HanhDong AS action_type,
                nk.ChiTiet AS action, TO_CHAR(nk.ThoiDiem, 'DD/MM HH24:MI') AS time
         FROM NHAT_KY_NOI_DUNG nk
         JOIN NGUOI_DUNG nd ON nd.MaND = nk.MaQTV
         ORDER BY nk.MaNK DESC
         LIMIT 5`
      ),
    ]);

    const act = kpiActivity.rows[0];
    const usr = kpiUsers.rows[0];
    const ex = kpiExams.rows[0];
    const cnt = kpiContent.rows[0];
    const rem = reminderFunnelRes.rows[0];
    const remCtr = rem.sent > 0 ? Number(((rem.clicked / rem.sent) * 100).toFixed(1)) : 0;

    // Build complete A1..B2 content matrix
    const vMap = Object.fromEntries(vocabMatrixRes.rows.map((r) => [r.level, r]));
    const lMap = Object.fromEntries(lessonMatrixRes.rows.map((r) => [r.level, r]));
    const qMap = Object.fromEntries(questionMatrixRes.rows.map((r) => [r.level, r]));
    const eMap = Object.fromEntries(examMatrixRes.rows.map((r) => [r.level, r]));

    const contentMatrix = LEVELS_ORDER.map((lv) => ({
      level: lv,
      vocab: vMap[lv]?.vocab || 0,
      decks: vMap[lv]?.decks || 0,
      grammar: lMap[lv]?.grammar || 0,
      reading: lMap[lv]?.reading || 0,
      listening: lMap[lv]?.listening || 0,
      writing: lMap[lv]?.writing || 0,
      speaking: lMap[lv]?.speaking || 0,
      drafts: lMap[lv]?.drafts || 0,
      lessonsTotal:
        (lMap[lv]?.grammar || 0) +
        (lMap[lv]?.reading || 0) +
        (lMap[lv]?.listening || 0) +
        (lMap[lv]?.writing || 0) +
        (lMap[lv]?.speaking || 0),
      questions: qMap[lv]?.questions || 0,
      exams: eMap[lv]?.exams || 0,
    }));

    const lvCountMap = Object.fromEntries(learnersByLevelRes.rows.map((r) => [r.level, r.count]));
    const learnersByLevel = LEVELS_ORDER.map((lv) => ({ level: lv, count: lvCountMap[lv] || 0 }));

    const gradeMap = Object.fromEntries(gradeDistRes.rows.map((r) => [r.grade, r.count]));
    const examGradeDistribution = [
      { grade: 'Gioi', label: 'Giỏi (≥8.5)', count: gradeMap.Gioi || 0 },
      { grade: 'Kha', label: 'Khá (7.0–8.4)', count: gradeMap.Kha || 0 },
      { grade: 'TrungBinh', label: 'Trung bình (5.0–6.9)', count: gradeMap.TrungBinh || 0 },
      { grade: 'CanOn', label: 'Cần ôn (<5.0)', count: gradeMap.CanOn || 0 },
    ];

    const examPassRate = ex.cur_attempts > 0
      ? Number(((ex.cur_passed / ex.cur_attempts) * 100).toFixed(1))
      : ex.all_attempts > 0
        ? Number(((ex.all_passed / ex.all_attempts) * 100).toFixed(1))
        : 0;

    return {
      range: safeRange,
      days,
      excludeTest: hideTest,
      generatedAt: new Date().toISOString(),
      kpis: {
        activeLearners: {
          current: act.cur_active,
          previous: act.prev_active,
          deltaPct: safeDeltaPct(act.cur_active, act.prev_active),
          newSignups: usr.new_signups,
          prevSignups: usr.prev_signups,
          scopedLearners: usr.scoped_learners,
          totalUsers: usr.total_users_all,
          testAccountCount: usr.test_account_count,
        },
        studyEffort: {
          totalMinutes: act.cur_minutes,
          previousMinutes: act.prev_minutes,
          deltaPct: safeDeltaPct(act.cur_minutes, act.prev_minutes),
          totalCards: act.cur_cards,
          goalMetDays: act.goal_met_days,
          activeDays: act.active_days,
          goalMetRate: act.active_days > 0 ? Math.round((act.goal_met_days / act.active_days) * 100) : 0,
        },
        assessments: {
          attempts: ex.cur_attempts,
          previousAttempts: ex.prev_attempts,
          deltaPct: safeDeltaPct(ex.cur_attempts, ex.prev_attempts),
          allTimeAttempts: ex.all_attempts,
          avgScore10: ex.cur_avg_score ?? ex.all_avg_score,
          passRate: examPassRate,
          publishedExams: cnt.published_exams,
        },
        contentHealth: {
          publishedLessons: cnt.published_lessons,
          draftLessons: cnt.draft_lessons,
          totalLessons: cnt.published_lessons + cnt.draft_lessons,
          vocabCount: cnt.vocab_count,
          deckCount: cnt.deck_count,
          questionCount: cnt.question_count,
          cmsActionsInRange: cnt.cms_actions_in_range,
          totalCmsActions: cnt.total_cms_actions,
          reminderSent: rem.sent,
          reminderClicked: rem.clicked,
          reminderCtr: remCtr,
        },
      },
      timeSeries: timeSeriesRes.rows.map((r) => ({
        bucket: r.bucket,
        label: r.label,
        studyMinutes: r.study_minutes,
        activeLearners: r.active_learners,
        cardsReviewed: r.cards_reviewed,
        loginSessions: r.login_sessions,
        newUsers: r.new_users,
        cmsActions: r.cms_actions,
        remindersSent: r.reminders_sent,
        remindersClicked: r.reminders_clicked,
      })),
      contentMatrix,
      learnerAndExam: {
        learnersByLevel,
        examGradeDistribution,
        examPerformance: examPerfRes.rows,
      },
      operations: {
        reminderFunnel: {
          sent: rem.sent,
          clicked: rem.clicked,
          ctr: remCtr,
          learnersReminded: rem.learners_reminded,
        },
        qualityChecks: {
          draftLessons: qualityRes.rows[0].draft_lessons,
          brokenBr02Questions: qualityRes.rows[0].broken_br02_questions,
          inactiveLearners: qualityRes.rows[0].inactive_learners,
          testAccounts: qualityRes.rows[0].test_accounts,
          pendingSoftDeletes: qualityRes.rows[0].pending_soft_deletes,
        },
        topLearners: topLearnersRes.rows,
        recentAudits: recentAuditsRes.rows,
      },
    };
  },

  // =========================================================================
  // CSV REPORT EXPORT (UTF-8 BOM + Formula Injection Protection)
  // =========================================================================
  async exportReportCsv({ type = 'overview', range = '30d', excludeTest = false } = {}) {
    const safeType = ['overview', 'content', 'users', 'exams', 'audit'].includes(type) ? type : 'overview';
    const stamp = new Date().toISOString().slice(0, 10);

    if (safeType === 'overview') {
      const data = await this.getAnalytics({ range, excludeTest });
      const csv = buildCsv(
        ['Kỳ', 'Mốc thời gian', 'Phút học', 'Học viên hoạt động', 'Thẻ SM-2 đã ôn', 'Phiên đăng nhập', 'Người dùng mới', 'Thao tác CMS', 'Nhắc học gửi', 'Nhắc học click'],
        data.timeSeries.map((r) => [
          r.label,
          r.bucket,
          r.studyMinutes,
          r.activeLearners,
          r.cardsReviewed,
          r.loginSessions,
          r.newUsers,
          r.cmsActions,
          r.remindersSent,
          r.remindersClicked,
        ])
      );
      return { filename: `linguago-overview-${data.range}-${stamp}.csv`, csv };
    }

    if (safeType === 'content') {
      const data = await this.getAnalytics({ range, excludeTest });
      const csv = buildCsv(
        ['Cấp độ CEFR', 'Từ vựng', 'Bộ từ', 'Ngữ pháp', 'Đọc hiểu', 'Nghe hiểu', 'Luyện viết', 'Luyện nói', 'Bản nháp', 'Tổng bài học', 'Câu hỏi', 'Đề thi'],
        data.contentMatrix.map((r) => [
          r.level,
          r.vocab,
          r.decks,
          r.grammar,
          r.reading,
          r.listening,
          r.writing,
          r.speaking,
          r.drafts,
          r.lessonsTotal,
          r.questions,
          r.exams,
        ])
      );
      return { filename: `linguago-content-matrix-${stamp}.csv`, csv };
    }

    if (safeType === 'users') {
      const res = await this.listUsers({ excludeTest, page: 1, limit: 500 });
      const csv = buildCsv(
        ['ID', 'Họ tên', 'Email', 'Vai trò', 'Trạng thái', 'Trình độ', 'Mục tiêu (phút)', 'Chuỗi sống', 'Tổng phút học', 'Số thẻ ôn', 'Lượt thi', 'Điểm TB', 'Tài khoản test', 'Ngày tạo'],
        res.items.map((u) => [
          u.id,
          u.name,
          u.email,
          u.role,
          u.status,
          u.level || '',
          u.daily_goal_min || '',
          u.streak ?? 0,
          u.total_minutes ?? 0,
          u.total_cards ?? 0,
          u.exam_count ?? 0,
          u.avg_score ?? '',
          u.is_test_account ? 'Có' : 'Không',
          u.created_at,
        ])
      );
      return { filename: `linguago-users-${stamp}.csv`, csv };
    }

    if (safeType === 'exams') {
      const res = await this.listExams({ excludeTest });
      const csv = buildCsv(
        ['ID', 'Tiêu đề đề thi', 'Cấp độ', 'Loại đề', 'Thời gian (phút)', 'Trạng thái', 'Số câu hỏi', 'Số lượt thi', 'Điểm TB (/10)', 'Tỷ lệ đạt (%)'],
        res.items.map((e) => [
          e.id,
          e.title,
          e.level,
          e.test_type,
          e.duration_mins,
          e.status,
          e.question_count,
          e.attempt_count,
          e.avg_score ?? '',
          e.pass_rate ?? '',
        ])
      );
      return { filename: `linguago-exams-${stamp}.csv`, csv };
    }

    // audit
    const res = await this.listAuditLogs({ page: 1, limit: 500 });
    const csv = buildCsv(
      ['ID', 'Thời điểm', 'Người thực hiện', 'Loại đối tượng', 'Mã đối tượng', 'Hành động', 'Chi tiết'],
      res.items.map((a) => [a.id, a.time, a.actor, a.target_type, a.target_id, a.action_type, a.action])
    );
    return { filename: `linguago-audit-log-${stamp}.csv`, csv };
  },
};
