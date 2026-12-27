// PostgreSQL Admin CMS Repository (UC-11, UC-12, UC-13, BR-02, BR-06, NFR-07)
import { pool } from '../db/pool.js';
import { pgRepository } from './pgRepository.js';

const VALID_LEVELS = new Set(['A1', 'A2', 'B1', 'B2']);
const VALID_SKILLS = new Set(['NguPhap', 'DocHieu', 'Viet', 'Nghe', 'Noi']);

export const pgAdminRepository = {
  async getStats() {
    const [vocab, lessons, questions, exams, users, audits, reminders] = await Promise.all([
      pool.query(`SELECT COUNT(*)::int AS cnt FROM TU_VUNG WHERE DaXoaTam = FALSE`),
      pool.query(`SELECT COUNT(*)::int AS cnt FROM BAI_HOC WHERE DaXoaTam = FALSE`),
      pool.query(`SELECT COUNT(*)::int AS cnt FROM CAU_HOI WHERE DaXoaTam = FALSE`),
      pool.query(`SELECT COUNT(*)::int AS cnt FROM BAI_KIEM_TRA`),
      pool.query(`SELECT COUNT(*)::int AS cnt FROM NGUOI_DUNG`),
      pool.query(`SELECT COUNT(*)::int AS cnt FROM NHAT_KY_NOI_DUNG`),
      pool.query(`SELECT COUNT(*)::int AS cnt FROM THONG_BAO_NHAC_NHO`),
    ]);
    return {
      vocabCount: vocab.rows[0].cnt,
      lessonCount: lessons.rows[0].cnt,
      questionCount: questions.rows[0].cnt,
      examCount: exams.rows[0].cnt,
      userCount: users.rows[0].cnt,
      auditCount: audits.rows[0].cnt,
      reminderCount: reminders.rows[0].cnt,
    };
  },

  // =========================================================================
  // UC-11: COURSES & LESSONS (KHOA_HOC + BAI_HOC)
  // =========================================================================
  async listCourses() {
    const { rows } = await pool.query(
      `SELECT k.MaKH AS id, k.MaNN AS lang, k.CapDo AS level, k.TenKH AS title,
              k.MoTa AS description, k.TrangThai AS status,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE)::int AS lesson_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'NguPhap')::int AS grammar_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'DocHieu')::int AS reading_count,
              COUNT(b.MaBH) FILTER (WHERE b.DaXoaTam = FALSE AND b.LoaiKyNang = 'Nghe')::int AS listening_count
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
    const safeAudio = safeSkill === 'Nghe' ? (audioUrl || '/media/audio/listening/placeholder.mp3') : (audioUrl || null);

    if (id) {
      const { rows } = await pool.query(
        `UPDATE BAI_HOC
         SET TieuDe = $1, LoaiKyNang = $2, TrangThai = $3,
             NoiDung = COALESCE(NULLIF($4, ''), NoiDung),
             AudioURL = COALESCE($5, AudioURL)
         WHERE MaBH = $6 AND DaXoaTam = FALSE
         RETURNING MaBH AS id, MaKH AS course_id, TieuDe AS title, LoaiKyNang AS skill, TrangThai AS status`,
        [cleanTitle, safeSkill, safeStatus, String(content || ''), safeAudio, Number(id)]
      );
      if (!rows.length) throw Object.assign(new Error('Không tìm thấy bài học để cập nhật.'), { status: 404 });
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
    const cleanContent = String(content || '').trim() || `Nội dung bài học ${cleanTitle}`;

    const { rows } = await pool.query(
      `INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, AudioURL, ThuTu, TrangThai)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING MaBH AS id, MaKH AS course_id, TieuDe AS title, LoaiKyNang AS skill, ThuTu AS sort_order, TrangThai AS status`,
      [targetCourseId, cleanTitle, safeSkill, cleanContent, safeAudio, nextOrder, safeStatus]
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
    const { rows } = await pool.query(
      `UPDATE BAI_HOC
       SET DaXoaTam = TRUE, ThoiDiemXoaTam = CURRENT_TIMESTAMP
       WHERE MaBH = $1 AND DaXoaTam = FALSE
       RETURNING MaBH AS id, TieuDe AS title`,
      [Number(maBH)]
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
  // UC-13: QUESTION BANK (CAU_HOI + PHUONG_AN — BR-02: exactly 1 correct answer)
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
      `SELECT ch.MaCH AS id, ch.CapDo AS level, 'NguPhap' AS skill,
              ch.NoiDungCH AS stem, ch.GiaiThich AS explanation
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
        await client.query(`DELETE FROM PHUONG_AN WHERE MaCH = $1`, [maCH]);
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
      }

      for (let i = 0; i < 4; i++) {
        await client.query(
          `INSERT INTO PHUONG_AN (MaCH, ThuTu, NoiDungPA, LaDapAnDung)
           VALUES ($1, $2, $3, $4)`,
          [maCH, i + 1, cleanOpts[i].text, cleanOpts[i].isCorrect]
        );
      }

      await client.query('COMMIT');
      await pgRepository.logAdminAction(
        'CauHoi',
        maCH,
        isEdit ? 'Sua' : 'Them',
        `${isEdit ? 'Cập nhật' : 'Thêm'} câu hỏi ${safeLevel}: "${cleanStem.slice(0, 60)}"`,
        adminEmail
      );
      return { id: maCH, level: safeLevel, skill: safeSkill, stem: cleanStem, explanation, options: cleanOpts };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async softDeleteQuestion(maCH, adminEmail) {
    const { rows } = await pool.query(
      `UPDATE CAU_HOI
       SET DaXoaTam = TRUE, ThoiDiemXoaTam = CURRENT_TIMESTAMP
       WHERE MaCH = $1 AND DaXoaTam = FALSE
       RETURNING MaCH AS id, LEFT(NoiDungCH, 60) AS stem`,
      [Number(maCH)]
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

  // =========================================================================
  // USER MANAGEMENT (NGUOI_DUNG + NGUOI_HOC)
  // =========================================================================
  async listUsers({ q = '', role = 'ALL', page = 1, limit = 20 } = {}) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(50, Math.max(1, Number(limit) || 20));
    const offset = (safePage - 1) * safeLimit;

    const where = ['TRUE'];
    const params = [];
    if (role && role !== 'ALL' && ['NguoiHoc', 'QuanTriNoiDung'].includes(role)) {
      params.push(role);
      where.push(`nd.VaiTro = $${params.length}`);
    }
    if (q && String(q).trim()) {
      params.push(`%${String(q).trim().toLowerCase()}%`);
      where.push(`(LOWER(nd.HoTen) LIKE $${params.length} OR LOWER(nd.Email) LIKE $${params.length})`);
    }
    const whereSql = where.join(' AND ');

    const { rows: cnt } = await pool.query(`SELECT COUNT(*)::int AS total FROM NGUOI_DUNG nd WHERE ${whereSql}`, params);
    const total = cnt[0]?.total || 0;

    params.push(safeLimit, offset);
    const { rows } = await pool.query(
      `SELECT nd.MaND AS id, nd.HoTen AS name, nd.Email AS email, nd.VaiTro AS role,
              nd.TrangThai AS status, nd.AuthProvider AS auth_provider,
              nh.TrinhDo AS level, nh.MucTieuPhut AS daily_goal_min, nh.ChuoiNgay AS streak,
              TO_CHAR(nd.NgayTao, 'DD/MM/YYYY') AS created_at
       FROM NGUOI_DUNG nd
       LEFT JOIN NGUOI_HOC nh ON nh.MaND = nd.MaND
       WHERE ${whereSql}
       ORDER BY nd.MaND DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return {
      items: rows,
      pagination: { page: safePage, limit: safeLimit, total, totalPages: Math.max(1, Math.ceil(total / safeLimit)) },
    };
  },

  async toggleUserStatus(targetMaND, actorMaND, adminEmail) {
    if (Number(targetMaND) === Number(actorMaND)) {
      throw Object.assign(new Error('Không thể tự khóa tài khoản Quản trị đang đăng nhập.'), { status: 400 });
    }
    const { rows } = await pool.query(
      `UPDATE NGUOI_DUNG
       SET TrangThai = CASE WHEN TrangThai = 'HoatDong' THEN 'DaKhoa' ELSE 'HoatDong' END
       WHERE MaND = $1
       RETURNING MaND AS id, Email AS email, TrangThai AS status`,
      [Number(targetMaND)]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy người dùng.'), { status: 404 });
    await pgRepository.logAdminAction(
      'NguoiDung',
      rows[0].id,
      'Sua',
      `Đổi trạng thái tài khoản ${rows[0].email} → ${rows[0].status}`,
      adminEmail
    );
    return rows[0];
  },
};
