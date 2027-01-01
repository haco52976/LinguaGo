// Đồng bộ Overview / Path / Progress / Speaking / Reminders từ PostgreSQL
import { pool } from '../db/pool.js';
import { pgRepository } from './pgRepository.js';

export function resolveLearnerEmail(req) {
  if (req?.user?.email) return req.user.email;
  throw Object.assign(new Error('Chưa đăng nhập.'), { status: 401 });
}

async function requireLearner(email) {
  const learner = await pgRepository.getLearnerAccount(email);
  if (!learner) throw Object.assign(new Error('Không tìm thấy học viên.'), { status: 404 });
  return learner;
}

const pct = (done, total) => (total ? Math.round((done / total) * 100) : 0);

async function dailyMinutes(maND, days) {
  const { rows } = await pool.query(
    `SELECT TO_CHAR(d, 'YYYY-MM-DD') AS date, COALESCE(h.SoPhutHoc, 0)::int AS minutes,
            COALESCE(h.SoTheDaOn, 0)::int AS cards
     FROM generate_series(CURRENT_DATE - ($2::int - 1), CURRENT_DATE, INTERVAL '1 day') d
     LEFT JOIN HOAT_DONG_NGAY h ON h.MaND = $1 AND h.NgayHoc = d::date
     ORDER BY d`,
    [maND, days]
  );
  return rows;
}

// BR-05: Số ngày liên tiếp ĐẠT mục tiêu hằng ngày (DatMucTieu = TRUE), kết thúc ở hôm nay hoặc hôm qua
export async function recomputeAndSyncStreak(maND, dbClient = pool) {
  // Re-evaluate today's DatMucTieu against current MucTieuPhut in case goal changed (5/10/15p)
  await dbClient.query(
    `UPDATE HOAT_DONG_NGAY h
     SET DatMucTieu = (h.SoPhutHoc >= nh.MucTieuPhut)
     FROM NGUOI_HOC nh
     WHERE nh.MaND = h.MaND AND h.MaND = $1 AND h.NgayHoc = CURRENT_DATE`,
    [maND]
  );
  const { rows } = await dbClient.query(
    `WITH g AS (
       SELECT NgayHoc, NgayHoc - (ROW_NUMBER() OVER (ORDER BY NgayHoc))::int AS grp
       FROM HOAT_DONG_NGAY
       WHERE MaND = $1 AND DatMucTieu = TRUE AND NgayHoc <= CURRENT_DATE
     )
     SELECT COUNT(*)::int AS len
     FROM g
     GROUP BY grp
     HAVING MAX(NgayHoc) >= CURRENT_DATE - 1
     ORDER BY MAX(NgayHoc) DESC
     LIMIT 1`,
    [maND]
  );
  const len = rows[0]?.len || 0;
  await dbClient.query(`UPDATE NGUOI_HOC SET ChuoiNgay = $2 WHERE MaND = $1`, [maND, len]);
  return len;
}

async function streak(maND) {
  return recomputeAndSyncStreak(maND, pool);
}

// Đồng bộ chuẩn với pgRepository: từ chưa ôn (sm.MaTV IS NULL) hoặc đã đến hạn ôn (ThoiDiemOnKe <= NOW)
async function vocabStats(maND) {
  const { rows } = await pool.query(
    `SELECT COUNT(t.MaTV)::int AS total,
            COUNT(*) FILTER (WHERE sm.MaTV IS NULL OR sm.ThoiDiemOnKe <= CURRENT_TIMESTAMP)::int AS due,
            COUNT(*) FILTER (WHERE sm.KhoangCachNgay >= 3)::int AS mastered,
            COUNT(*) FILTER (WHERE sm.MucDanhGiaCuoi IS NOT NULL)::int AS learned
     FROM TU_VUNG t
     JOIN BO_TU_VUNG b ON b.MaBo = t.MaBo AND b.TrangThai = 'DaXuatBan' AND b.MaNN = 'en'
     LEFT JOIN TIEN_DO_TU_VUNG_SM2 sm ON sm.MaTV = t.MaTV AND sm.MaND = $1
     WHERE t.DaXoaTam = FALSE`,
    [maND]
  );
  return rows[0];
}

async function vocabByLevel(maND) {
  const { rows } = await pool.query(
    `SELECT b.CapDo AS level, COUNT(t.MaTV)::int AS total,
            COUNT(*) FILTER (WHERE sm.MaTV IS NULL OR sm.ThoiDiemOnKe <= CURRENT_TIMESTAMP)::int AS due,
            COUNT(*) FILTER (WHERE sm.KhoangCachNgay >= 3)::int AS mastered
     FROM TU_VUNG t
     JOIN BO_TU_VUNG b ON b.MaBo = t.MaBo AND b.TrangThai = 'DaXuatBan' AND b.MaNN = 'en'
     LEFT JOIN TIEN_DO_TU_VUNG_SM2 sm ON sm.MaTV = t.MaTV AND sm.MaND = $1
     WHERE t.DaXoaTam = FALSE
     GROUP BY b.CapDo`,
    [maND]
  );
  return Object.fromEntries(rows.map(({ level, ...stats }) => [level, stats]));
}

async function lessonStats(maND) {
  const { rows } = await pool.query(
    `SELECT b.LoaiKyNang AS skill, COUNT(*)::int AS total,
            COUNT(*) FILTER (WHERE td.TrangThai = 'HoanThanh')::int AS done
     FROM BAI_HOC b
     LEFT JOIN TIEN_DO_BAI_HOC td ON td.MaBH = b.MaBH AND td.MaND = $1
     WHERE b.TrangThai = 'DaXuatBan' AND b.DaXoaTam = FALSE AND b.LoaiKyNang IN ('NguPhap', 'DocHieu')
     GROUP BY b.LoaiKyNang`,
    [maND]
  );
  const get = (skill) => rows.find((r) => r.skill === skill) || { total: 0, done: 0 };
  return { grammar: get('NguPhap'), reading: get('DocHieu') };
}

// Mọi học liệu của các chặng, kèm trạng thái và đường dẫn trỏ đúng từng mục
async function buildPath(maND) {
  const [{ rows: units }, { rows: items }] = await Promise.all([
    pool.query(
      `SELECT c.MaChang AS id, c.ThuTu AS sort_order, c.TenChang AS title, k.CapDo AS level, k.TenKH AS course_title
       FROM lotrinh.CHANG_LO_TRINH c JOIN KHOA_HOC k ON k.MaKH = c.MaKH
       ORDER BY k.CapDo, c.ThuTu`
    ),
    pool.query(
      `SELECT x.MaChang AS unit_id, 'vocab' AS type, b.MaBo AS id, b.TenBo AS title,
              COUNT(t.MaTV)::int AS total,
              COUNT(sm.MaTV) FILTER (WHERE sm.MucDanhGiaCuoi IS NOT NULL)::int AS done
       FROM lotrinh.CHANG_BO_TU x
       JOIN BO_TU_VUNG b ON b.MaBo = x.MaBo AND b.TrangThai = 'DaXuatBan'
       LEFT JOIN TU_VUNG t ON t.MaBo = b.MaBo AND t.DaXoaTam = FALSE
       LEFT JOIN TIEN_DO_TU_VUNG_SM2 sm ON sm.MaTV = t.MaTV AND sm.MaND = $1
       GROUP BY x.MaChang, b.MaBo
       UNION ALL
       SELECT x.MaChang, CASE b.LoaiKyNang WHEN 'NguPhap' THEN 'grammar' ELSE 'reading' END,
              b.MaBH, b.TieuDe, 1, (COALESCE(td.TrangThai, '') = 'HoanThanh')::int
       FROM lotrinh.CHANG_BAI_HOC x
       JOIN BAI_HOC b ON b.MaBH = x.MaBH AND b.TrangThai = 'DaXuatBan' AND b.DaXoaTam = FALSE
       LEFT JOIN TIEN_DO_BAI_HOC td ON td.MaBH = b.MaBH AND td.MaND = $1
       UNION ALL
       SELECT x.MaChang, 'exam', e.MaBKT, e.TieuDe, 1,
              EXISTS (SELECT 1 FROM LUOT_LAM_BAI l
                      WHERE l.MaBKT = e.MaBKT AND l.MaND = $1 AND l.DiemSo >= 5)::int
       FROM lotrinh.CHANG_KIEM_TRA x
       JOIN BAI_KIEM_TRA e ON e.MaBKT = x.MaBKT AND e.TrangThai = 'DaXuatBan'
       ORDER BY 1, 2, 3`,
      [maND]
    ),
  ]);

  const href = {
    vocab: (id) => `/app/vocab/review/pg-${id}`,
    grammar: (id) => `/app/grammar/pg/${id}`,
    reading: (id) => `/app/reading/pg-${id}`,
    exam: (id) => `/exam/pg/${id}`,
  };

  return units.map((u) => {
    const own = items.filter((i) => i.unit_id === u.id);
    const skills = {};
    for (const type of ['vocab', 'grammar', 'reading', 'exam']) {
      const list = own.filter((i) => i.type === type);
      if (!list.length) continue;
      const total = list.reduce((s, i) => s + i.total, 0);
      const done = list.reduce((s, i) => s + i.done, 0);
      skills[type] = {
        total,
        done,
        percent: pct(done, total),
        items: list.map((i) => ({
          id: i.id, title: i.title, completed: i.total > 0 && i.done >= i.total, href: href[type](i.id),
        })),
      };
    }
    // % chặng = trung bình các kỹ năng, để hàng trăm từ vựng không lấn át bài học
    const parts = Object.values(skills);
    const percent = parts.length
      ? Math.floor(parts.reduce((s, p) => s + (p.total ? p.done / p.total : 0), 0) / parts.length * 100)
      : 0;
    return { ...u, percent, skills };
  });
}

export const pgSyncRepository = {
  async getPath(email) {
    const learner = await requireLearner(email);
    const units = await buildPath(learner.mand);
    const levels = ['A1', 'A2', 'B1', 'B2'].map((level) => {
      const own = units.filter((u) => u.level === level);
      return {
        level,
        percent: own.length ? Math.floor(own.reduce((s, u) => s + u.percent, 0) / own.length) : 0,
        units: own,
      };
    });
    return { currentLevel: learner.trinhdo, levels };
  },

  async getOverview(email) {
    const learner = await requireLearner(email);
    const id = learner.mand;
    const [vocab, byLevel, lessons, week, days, exam, path] = await Promise.all([
      vocabStats(id),
      vocabByLevel(id),
      lessonStats(id),
      dailyMinutes(id, 7),
      streak(id),
      pool.query(`SELECT ROUND(AVG(DiemSo), 2)::float AS avg FROM LUOT_LAM_BAI WHERE MaND = $1 AND ThoiDiemNop IS NOT NULL`, [id]),
      this.getPath(email),
    ]);
    const open = path.levels.flatMap((l) => l.units).filter((u) => u.percent < 100);
    const unit = open.find((u) => u.level === learner.trinhdo) || open[0] || null;
    return {
      level: learner.trinhdo,
      vocabByLevel: byLevel,
      dueVocabCount: vocab.due,
      masteredVocabCount: vocab.mastered,
      totalVocabCount: vocab.total,
      completedGrammarCount: lessons.grammar.done,
      totalGrammarCount: lessons.grammar.total,
      completedReadingCount: lessons.reading.done,
      totalReadingCount: lessons.reading.total,
      avgExamScore10: exam.rows[0].avg,
      streak: days,
      dailyGoalMin: learner.muctieuphut,
      learnedMinToday: week[6].minutes,
      weeklyMinutes: week.map((d) => d.minutes),
      weekDates: week.map((d) => d.date),
      recommendedUnit: unit && {
        id: unit.id,
        level: unit.level,
        title: unit.title,
        percent: unit.percent,
        skills: Object.entries(unit.skills).map(([type, s]) => ({
          type,
          done: s.done,
          total: s.total,
          nextHref: s.items.find((i) => !i.completed)?.href || null,
        })),
      },
    };
  },

  async getProgress(email) {
    const learner = await requireLearner(email);
    const id = learner.mand;
    const [vocab, lessons, month, exams, writings, speaking] = await Promise.all([
      vocabStats(id),
      lessonStats(id),
      dailyMinutes(id, 30),
      pool.query(
        `SELECT l.MaLuot AS id, e.MaBKT AS exam_id, e.TieuDe AS title, e.CapDo AS level, l.DiemSo::float AS score10,
                EXISTS (SELECT 1 FROM lotrinh.CHANG_KIEM_TRA c WHERE c.MaBKT = e.MaBKT) AS is_checkpoint,
                TO_CHAR(l.ThoiDiemNop, 'DD/MM/YYYY HH24:MI') AS at
         FROM LUOT_LAM_BAI l JOIN BAI_KIEM_TRA e ON e.MaBKT = l.MaBKT
         WHERE l.MaND = $1 AND l.ThoiDiemNop IS NOT NULL ORDER BY l.MaLuot DESC LIMIT 20`, [id]),
      pool.query(
        `SELECT MaBV AS id, SoTu AS word_count, TrangThai AS status, TO_CHAR(ThoiDiemCapNhat, 'DD/MM/YYYY HH24:MI') AS at
         FROM BAI_VIET WHERE MaND = $1 ORDER BY MaBV DESC LIMIT 20`, [id]),
      pool.query(
        `SELECT MaLN AS id, DiemPhatAm AS score, TuCanSua AS missed_words, TO_CHAR(ThoiDiem, 'DD/MM/YYYY HH24:MI') AS at
         FROM LUOT_LUYEN_NOI WHERE MaND = $1 ORDER BY MaLN DESC LIMIT 20`, [id]),
    ]);
    return {
      skills: {
        vocab: { done: vocab.mastered, total: vocab.total },
        grammar: lessons.grammar,
        reading: lessons.reading,
        writing: { submitted: writings.rows.filter((w) => w.status === 'DaNop').length, total: writings.rows.length },
        speaking: { attempts: speaking.rows.length, recentAvg: speaking.rows.length
          ? Math.round(speaking.rows.reduce((s, r) => s + r.score, 0) / speaking.rows.length) : null },
      },
      minutes7: month.slice(-7),
      minutes30: month,
      exams: exams.rows,
      writings: writings.rows,
      speaking: speaking.rows,
    };
  },

  async logSpeaking(email, { transcript, score, missedWords = [], lessonId } = {}) {
    const n = Number(score);
    if (!String(transcript || '').trim() || score === null || score === '' || !Number.isFinite(n) || n < 0 || n > 100) {
      throw Object.assign(new Error('Cần transcript và score (0–100).'), { status: 400 });
    }
    const learner = await requireLearner(email);
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      // Đoạn Shadowing/Roleplay không nằm trong BAI_HOC nên gắn vào bài Nói mặc định
      const { rows: lesson } = await client.query(
        `SELECT MaBH FROM BAI_HOC WHERE LoaiKyNang = 'Noi' AND DaXoaTam = FALSE ORDER BY (MaBH = $1) DESC, MaBH LIMIT 1`,
        [Number(lessonId) || 0]
      );
      if (!lesson.length) throw Object.assign(new Error('Chưa có bài luyện nói trong BAI_HOC.'), { status: 409 });
      const { rows } = await client.query(
        `INSERT INTO LUOT_LUYEN_NOI (MaND, MaBH, VanBanNhanDang, DiemPhatAm, TuCanSua)
         VALUES ($1, $2, $3, $4, $5) RETURNING MaLN AS id, DiemPhatAm AS score`,
        [learner.mand, lesson[0].mabh, String(transcript).trim(), Math.round(n),
          [].concat(missedWords || []).join(', ') || null]
      );
      await client.query(
        `INSERT INTO HOAT_DONG_NGAY (MaND, NgayHoc, SoPhutHoc, DatMucTieu)
         VALUES ($1, CURRENT_DATE, 1, 1 >= $2)
         ON CONFLICT (MaND, NgayHoc) DO UPDATE SET
           SoPhutHoc = HOAT_DONG_NGAY.SoPhutHoc + 1,
           DatMucTieu = HOAT_DONG_NGAY.SoPhutHoc + 1 >= $2`,
        [learner.mand, learner.muctieuphut]
      );
      await recomputeAndSyncStreak(learner.mand, client);
      await client.query('COMMIT');
      return rows[0];
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async getReminders(email) {
    const learner = await requireLearner(email);
    const [today, days, history] = await Promise.all([
      dailyMinutes(learner.mand, 1),
      streak(learner.mand),
      pool.query(
        `SELECT MaTB AS id, NoiDung AS message, PhutConThieu AS missing_minutes,
                DaBamHocNgay AS clicked,
                TO_CHAR(ThoiDiemGui, 'YYYY-MM-DD HH24:MI') AS at
         FROM THONG_BAO_NHAC_NHO WHERE MaND = $1 ORDER BY MaTB DESC LIMIT 10`, [learner.mand]),
    ]);
    return {
      reminderTime: String(learner.gionhac).slice(0, 5),
      enabled: learner.batnhacnho,
      dailyGoalMin: learner.muctieuphut,
      learnedMinToday: today[0].minutes,
      streak: days,
      missingMinutes: Math.max(0, learner.muctieuphut - today[0].minutes),
      history: history.rows,
    };
  },

  async snoozeReminder(email, minutes = 30) {
    const learner = await requireLearner(email);
    const delay = Math.min(120, Math.max(1, Number(minutes) || 30));
    const { missingMinutes } = await this.getReminders(email);
    if (!missingMinutes) return { snoozed: false, reason: 'Đã đạt mục tiêu hôm nay.' };

    // UC-25: Tối đa 2 lần nhắc nhở trong ngày
    const { rows: todayCnt } = await pool.query(
      `SELECT COUNT(*)::int AS cnt FROM THONG_BAO_NHAC_NHO
       WHERE MaND = $1 AND ThoiDiemGui::date = CURRENT_DATE`,
      [learner.mand]
    );
    if ((todayCnt[0]?.cnt || 0) >= 2) {
      return {
        snoozed: false,
        limitReached: true,
        reason: 'Bạn đã đạt giới hạn tối đa 2 lần nhắc nhở học tập trong hôm nay (UC-25).',
      };
    }

    const { rows } = await pool.query(
      `INSERT INTO THONG_BAO_NHAC_NHO (MaND, NoiDung, PhutConThieu, ThoiDiemGui)
       VALUES ($1, $2, $3, CURRENT_TIMESTAMP + make_interval(mins => $4::int))
       RETURNING MaTB AS id, TO_CHAR(ThoiDiemGui, 'YYYY-MM-DD HH24:MI') AS remind_at`,
      [learner.mand, `Hoãn nhắc học ${delay} phút (còn thiếu ${missingMinutes} phút)`, missingMinutes, delay]
    );
    return { snoozed: true, ...rows[0] };
  },

  // TC-17 / UC-25: Mark latest reminder notification as clicked ("Học ngay" -> DaBamHocNgay = TRUE)
  async markReminderStudyClicked(email, notificationId = null) {
    const learner = await requireLearner(email);
    const { rows } = notificationId
      ? await pool.query(
          `UPDATE THONG_BAO_NHAC_NHO
           SET DaBamHocNgay = TRUE
           WHERE MaTB = $1 AND MaND = $2
           RETURNING MaTB AS id, DaBamHocNgay AS clicked`,
          [Number(notificationId), learner.mand]
        )
      : await pool.query(
          `UPDATE THONG_BAO_NHAC_NHO
           SET DaBamHocNgay = TRUE
           WHERE MaTB = (
             SELECT MaTB FROM THONG_BAO_NHAC_NHO
             WHERE MaND = $1
             ORDER BY MaTB DESC
             LIMIT 1
           )
           RETURNING MaTB AS id, DaBamHocNgay AS clicked`,
          [learner.mand]
        );
    return { ok: true, updated: rows[0] || null };
  },
};
