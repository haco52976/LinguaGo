// DataLib / PostgreSQL Repository (22 Tables — Bám sát nhóm/design_pattern.html)
import { pool } from '../db/pool.js';
import { calcSM2Next } from '../strategies/sm2Strategy.js';

export const pgRepository = {
  async getLearnerAccount(email = 'minhanh@gmail.com') {
    const { rows } = await pool.query(
      `SELECT nd.MaND, nd.HoTen, nd.Email, nd.VaiTro, nd.TrangThai,
              nh.MaNN, nh.TrinhDo, nh.MucTieuPhut, nh.GioNhac, nh.BatNhacNho, nh.ChuoiNgay
       FROM NGUOI_DUNG nd
       JOIN NGUOI_HOC nh ON nh.MaND = nd.MaND
       WHERE nd.Email = $1
       LIMIT 1`,
      [email]
    );
    return rows[0] || null;
  },

  async getAdminAccount(email = 'admin@linguago.vn') {
    const { rows } = await pool.query(
      `SELECT nd.MaND, nd.HoTen, nd.Email, nd.VaiTro, qtv.ChuyenMon, qtv.CapQuyen
       FROM NGUOI_DUNG nd
       JOIN QUAN_TRI_NOI_DUNG qtv ON qtv.MaND = nd.MaND
       WHERE nd.Email = $1
       LIMIT 1`,
      [email]
    );
    return rows[0] || null;
  },

  async updateLearnerProfile(email, { name, level, dailyGoalMin, reminderTime, reminderEnabled }) {
    const learner = await this.getLearnerAccount(email);
    if (!learner) return null;
    if (name) {
      await pool.query(`UPDATE NGUOI_DUNG SET HoTen = $1 WHERE MaND = $2`, [name, learner.mand]);
    }
    const updates = [];
    const params = [];
    if (level && ['A1', 'A2', 'B1', 'B2'].includes(level)) {
      params.push(level);
      updates.push(`TrinhDo = $${params.length}`);
    }
    if (dailyGoalMin && [5, 10, 15].includes(Number(dailyGoalMin))) {
      params.push(Number(dailyGoalMin));
      updates.push(`MucTieuPhut = $${params.length}`);
    }
    if (reminderTime) {
      params.push(reminderTime);
      updates.push(`GioNhac = $${params.length}`);
    }
    if (typeof reminderEnabled === 'boolean') {
      params.push(reminderEnabled);
      updates.push(`BatNhacNho = $${params.length}`);
    }
    if (updates.length) {
      params.push(learner.mand);
      await pool.query(`UPDATE NGUOI_HOC SET ${updates.join(', ')} WHERE MaND = $${params.length}`, params);
    }
    return this.getLearnerAccount(email);
  },

  // =========================================================================
  // TOEIC SUMMARY, PAGINATED DECKS & PAGINATED VOCABULARY (3,563+ words)
  // =========================================================================
  async getToeicSummary(learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner?.mand || 0;

    const { rows } = await pool.query(
      `SELECT b.CapDo AS level,
              COUNT(DISTINCT b.MaBo)::int AS decks,
              COUNT(t.MaTV)::int AS words,
              COUNT(CASE WHEN sm.KhoangCachNgay >= 3 THEN 1 END)::int AS mastered,
              COUNT(CASE WHEN sm.DaLuu = TRUE THEN 1 END)::int AS saved,
              COUNT(CASE WHEN sm.MaTV IS NULL OR sm.ThoiDiemOnKe <= CURRENT_TIMESTAMP THEN 1 END)::int AS due
       FROM BO_TU_VUNG b
       JOIN TU_VUNG t ON t.MaBo = b.MaBo AND t.DaXoaTam = FALSE
       LEFT JOIN TIEN_DO_TU_VUNG_SM2 sm ON sm.MaTV = t.MaTV AND sm.MaND = $1
       WHERE b.MaNN = 'en' AND b.TrangThai = 'DaXuatBan'
       GROUP BY b.CapDo
       ORDER BY b.CapDo`,
      [maND]
    );

    const totals = rows.reduce(
      (acc, r) => ({
        decks: acc.decks + r.decks,
        words: acc.words + r.words,
        mastered: acc.mastered + r.mastered,
        saved: acc.saved + r.saved,
        due: acc.due + r.due,
      }),
      { decks: 0, words: 0, mastered: 0, saved: 0, due: 0 }
    );

    return { totals, byLevel: rows };
  },

  async listToeicDecks({ level = 'ALL', q = '', page = 1, limit = 12, learnerEmail = 'minhanh@gmail.com' }) {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner?.mand || 0;
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(50, Math.max(1, Number(limit) || 12));
    const offset = (safePage - 1) * safeLimit;

    const where = [`b.MaNN = 'en'`, `b.TrangThai = 'DaXuatBan'`];
    const params = [maND];

    if (level && level !== 'ALL') {
      params.push(level.toUpperCase());
      where.push(`b.CapDo = $${params.length}`);
    }
    if (q && q.trim()) {
      params.push(`%${q.trim().toLowerCase()}%`);
      where.push(`(LOWER(b.TenBo) LIKE $${params.length} OR LOWER(b.ChuDe) LIKE $${params.length})`);
    }

    const whereSql = where.join(' AND ');

    const countParams = [];
    const countWhere = [`b.MaNN = 'en'`, `b.TrangThai = 'DaXuatBan'`];
    if (level && level !== 'ALL') {
      countParams.push(level.toUpperCase());
      countWhere.push(`b.CapDo = $${countParams.length}`);
    }
    if (q && q.trim()) {
      countParams.push(`%${q.trim().toLowerCase()}%`);
      countWhere.push(`(LOWER(b.TenBo) LIKE $${countParams.length} OR LOWER(b.ChuDe) LIKE $${countParams.length})`);
    }
    const totalRes = await pool.query(
      `SELECT COUNT(*)::int AS total FROM BO_TU_VUNG b WHERE ${countWhere.join(' AND ')}`,
      countParams
    );
    const total = totalRes.rows[0]?.total || 0;

    params.push(safeLimit, offset);
    const { rows } = await pool.query(
      `SELECT b.MaBo AS id, b.TenBo AS title, b.CapDo AS level, b.ChuDe AS topic, b.TrangThai AS status,
              COUNT(t.MaTV)::int AS word_count,
              COUNT(CASE WHEN sm.KhoangCachNgay >= 3 THEN 1 END)::int AS mastered_count,
              COUNT(CASE WHEN sm.MaTV IS NULL OR sm.ThoiDiemOnKe <= CURRENT_TIMESTAMP THEN 1 END)::int AS due_count
       FROM BO_TU_VUNG b
       LEFT JOIN TU_VUNG t ON t.MaBo = b.MaBo AND t.DaXoaTam = FALSE
       LEFT JOIN TIEN_DO_TU_VUNG_SM2 sm ON sm.MaTV = t.MaTV AND sm.MaND = $1
       WHERE ${whereSql}
       GROUP BY b.MaBo
       ORDER BY b.CapDo, b.MaBo
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return {
      items: rows,
      pagination: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      },
    };
  },

  async listToeicVocab({
    level = 'ALL',
    deckId = null,
    q = '',
    filter = 'all', // 'all' | 'due' | 'saved' | 'mastered'
    page = 1,
    limit = 30,
    includeDrafts = false,
    learnerEmail = 'minhanh@gmail.com',
  }) {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner?.mand || 0;
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(100, Math.max(1, Number(limit) || 30));
    const offset = (safePage - 1) * safeLimit;

    const where = [`b.MaNN = 'en'`, `t.DaXoaTam = FALSE`];
    if (!includeDrafts) where.push(`b.TrangThai = 'DaXuatBan'`);

    const params = [maND];
    if (level && level !== 'ALL') {
      params.push(level.toUpperCase());
      where.push(`b.CapDo = $${params.length}`);
    }
    if (deckId) {
      params.push(Number(deckId));
      where.push(`t.MaBo = $${params.length}`);
    }
    if (q && q.trim()) {
      params.push(`%${q.trim().toLowerCase()}%`);
      where.push(`(LOWER(t.TuGoc) LIKE $${params.length} OR LOWER(t.Nghia) LIKE $${params.length})`);
    }
    if (filter === 'due') {
      where.push(`(sm.MaTV IS NULL OR sm.ThoiDiemOnKe <= CURRENT_TIMESTAMP)`);
    } else if (filter === 'saved') {
      where.push(`sm.DaLuu = TRUE`);
    } else if (filter === 'mastered') {
      where.push(`sm.KhoangCachNgay >= 3`);
    }

    const whereSql = where.join(' AND ');

    const countRes = await pool.query(
      `SELECT COUNT(*)::int AS total
       FROM TU_VUNG t
       JOIN BO_TU_VUNG b ON b.MaBo = t.MaBo
       LEFT JOIN TIEN_DO_TU_VUNG_SM2 sm ON sm.MaTV = t.MaTV AND sm.MaND = $1
       WHERE ${whereSql}`,
      params
    );
    const total = countRes.rows[0]?.total || 0;

    params.push(safeLimit, offset);
    const { rows } = await pool.query(
      `SELECT t.MaTV AS id, t.MaBo AS deck_id, b.TenBo AS deck_title, b.CapDo AS level, b.ChuDe AS topic,
              b.TrangThai AS status, t.TuGoc AS word, COALESCE(t.PhienAmIPA, '') AS ipa,
              t.Nghia AS meaning, COALESCE(t.ViDu, '') AS example,
              COALESCE(sm.HeSoEF, 2.50)::float AS ef,
              COALESCE(sm.SoLanLap, 0)::int AS n,
              COALESCE(sm.KhoangCachNgay, 0)::int AS iv,
              sm.ThoiDiemOnKe AS next_review_at,
              COALESCE(sm.DaLuu, FALSE) AS saved,
              (sm.MaTV IS NULL OR sm.ThoiDiemOnKe <= CURRENT_TIMESTAMP) AS due,
              (COALESCE(sm.KhoangCachNgay, 0) >= 3) AS mastered
       FROM TU_VUNG t
       JOIN BO_TU_VUNG b ON b.MaBo = t.MaBo
       LEFT JOIN TIEN_DO_TU_VUNG_SM2 sm ON sm.MaTV = t.MaTV AND sm.MaND = $1
       WHERE ${whereSql}
       ORDER BY b.CapDo, t.MaBo, t.MaTV
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return {
      items: rows,
      pagination: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      },
    };
  },

  // BR-01: Persist SM-2 rating directly into TIEN_DO_TU_VUNG_SM2
  async rateVocabSM2(maTV, q, learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    if (!learner) throw Object.assign(new Error('Không tìm thấy học viên.'), { status: 404 });

    const { rows: curRows } = await pool.query(
      `SELECT COALESCE(sm.HeSoEF, 2.50)::float AS ef,
              COALESCE(sm.SoLanLap, 0)::int AS n,
              COALESCE(sm.KhoangCachNgay, 0)::int AS iv
       FROM TU_VUNG t
       LEFT JOIN TIEN_DO_TU_VUNG_SM2 sm ON sm.MaTV = t.MaTV AND sm.MaND = $1
       WHERE t.MaTV = $2 AND t.DaXoaTam = FALSE`,
      [learner.mand, Number(maTV)]
    );
    if (!curRows.length) throw Object.assign(new Error('Không tìm thấy từ vựng.'), { status: 404 });

    const next = calcSM2Next(curRows[0], Number(q));
    const nextReviewSql = Number(q) < 3
      ? `CURRENT_TIMESTAMP + INTERVAL '1 minute'`
      : `CURRENT_TIMESTAMP + make_interval(days => $5::int)`;

    const { rows } = await pool.query(
      `INSERT INTO TIEN_DO_TU_VUNG_SM2 (MaND, MaTV, HeSoEF, SoLanLap, KhoangCachNgay, ThoiDiemOnKe, MucDanhGiaCuoi)
       VALUES ($1, $2, $3, $4, $5, ${nextReviewSql}, $6)
       ON CONFLICT (MaND, MaTV) DO UPDATE SET
         HeSoEF = EXCLUDED.HeSoEF,
         SoLanLap = EXCLUDED.SoLanLap,
         KhoangCachNgay = EXCLUDED.KhoangCachNgay,
         ThoiDiemOnKe = EXCLUDED.ThoiDiemOnKe,
         MucDanhGiaCuoi = EXCLUDED.MucDanhGiaCuoi
       RETURNING MaTV AS id, HeSoEF::float AS ef, SoLanLap AS n, KhoangCachNgay AS iv, ThoiDiemOnKe AS next_review_at, DaLuu AS saved`,
      [learner.mand, Number(maTV), next.ef, next.n, next.iv, Number(q)]
    );

    // Update daily card count in HOAT_DONG_NGAY (BR-05)
    await pool.query(
      `INSERT INTO HOAT_DONG_NGAY (MaND, NgayHoc, SoPhutHoc, SoTheDaOn, DatMucTieu)
       VALUES ($1, CURRENT_DATE, 1, 1, (1 >= $2))
       ON CONFLICT (MaND, NgayHoc) DO UPDATE SET
         SoTheDaOn = HOAT_DONG_NGAY.SoTheDaOn + 1`,
      [learner.mand, learner.muctieuphut]
    );

    return { ...rows[0], label: next.label };
  },

  async toggleSaveVocab(maTV, learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    if (!learner) throw Object.assign(new Error('Không tìm thấy học viên.'), { status: 404 });

    const { rows } = await pool.query(
      `INSERT INTO TIEN_DO_TU_VUNG_SM2 (MaND, MaTV, DaLuu)
       VALUES ($1, $2, TRUE)
       ON CONFLICT (MaND, MaTV) DO UPDATE SET DaLuu = NOT TIEN_DO_TU_VUNG_SM2.DaLuu
       RETURNING MaTV AS id, DaLuu AS saved`,
      [learner.mand, Number(maTV)]
    );
    return rows[0];
  },

  // =========================================================================
  // ADMIN POSTGRESQL CRUD + 6s SOFT-DELETE (BR-06) + AUDIT LOG (NFR-07)
  // =========================================================================
  async logAdminAction(loaiDoiTuong, maDoiTuong, hanhDong, chiTiet, adminEmail = 'admin@linguago.vn') {
    const admin = await this.getAdminAccount(adminEmail);
    if (!admin) return null;
    const { rows } = await pool.query(
      `INSERT INTO NHAT_KY_NOI_DUNG (MaQTV, LoaiDoiTuong, MaDoiTuong, HanhDong, ChiTiet)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING MaNK AS id, LoaiDoiTuong, MaDoiTuong, HanhDong, ThoiDiem, ChiTiet`,
      [admin.mand, loaiDoiTuong, Number(maDoiTuong), hanhDong, chiTiet]
    );
    return rows[0];
  },

  async adminUpsertVocab({ id, deckId, word, ipa, meaning, example }, adminEmail = 'admin@linguago.vn') {
    if (!word?.trim() || !meaning?.trim()) {
      throw Object.assign(new Error('Từ gốc và nghĩa tiếng Việt là bắt buộc.'), { status: 400 });
    }
    if (id) {
      const { rows } = await pool.query(
        `UPDATE TU_VUNG
         SET TuGoc = $1, PhienAmIPA = $2, Nghia = $3, ViDu = $4
         WHERE MaTV = $5
         RETURNING MaTV AS id, MaBo AS deck_id, TuGoc AS word, PhienAmIPA AS ipa, Nghia AS meaning, ViDu AS example`,
        [word.trim(), ipa || null, meaning.trim(), example || null, Number(id)]
      );
      if (!rows.length) throw Object.assign(new Error('Không tìm thấy từ vựng.'), { status: 404 });
      await this.logAdminAction('TuVung', rows[0].id, 'Sua', `Cập nhật từ vựng "${word.trim()}"`, adminEmail);
      return rows[0];
    }

    const targetDeckId = deckId
      ? Number(deckId)
      : (await pool.query(`SELECT MaBo FROM BO_TU_VUNG ORDER BY MaBo LIMIT 1`)).rows[0]?.mabo;

    const { rows } = await pool.query(
      `INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING MaTV AS id, MaBo AS deck_id, TuGoc AS word, PhienAmIPA AS ipa, Nghia AS meaning, ViDu AS example`,
      [targetDeckId, word.trim(), ipa || null, meaning.trim(), example || null]
    );
    await this.logAdminAction('TuVung', rows[0].id, 'Them', `Thêm từ vựng "${word.trim()}"`, adminEmail);
    return rows[0];
  },

  async adminSoftDeleteVocab(maTV, adminEmail = 'admin@linguago.vn') {
    const { rows } = await pool.query(
      `UPDATE TU_VUNG
       SET DaXoaTam = TRUE, ThoiDiemXoaTam = CURRENT_TIMESTAMP
       WHERE MaTV = $1 AND DaXoaTam = FALSE
       RETURNING MaTV AS id, TuGoc AS word`,
      [Number(maTV)]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy từ vựng để xóa.'), { status: 404 });
    await this.logAdminAction('TuVung', rows[0].id, 'XoaTam', `Xóa tạm (6s) từ vựng "${rows[0].word}"`, adminEmail);
    return rows[0];
  },

  async adminUndoSoftDeleteVocab(maTV, adminEmail = 'admin@linguago.vn') {
    const { rows } = await pool.query(
      `UPDATE TU_VUNG
       SET DaXoaTam = FALSE, ThoiDiemXoaTam = NULL
       WHERE MaTV = $1 AND DaXoaTam = TRUE
       RETURNING MaTV AS id, TuGoc AS word`,
      [Number(maTV)]
    );
    if (!rows.length) return { restored: false };
    await this.logAdminAction('TuVung', rows[0].id, 'KhoiPhuc', `Hoàn tác xóa từ vựng "${rows[0].word}"`, adminEmail);
    return { restored: true, item: rows[0] };
  },

  // Background timer: permanently delete items soft-deleted > 6 seconds ago (BR-06)
  async purgeExpiredSoftDeletes() {
    const { rows } = await pool.query(
      `DELETE FROM TU_VUNG
       WHERE DaXoaTam = TRUE AND ThoiDiemXoaTam <= CURRENT_TIMESTAMP - INTERVAL '6 seconds'
       RETURNING MaTV AS id, TuGoc AS word`
    );
    for (const r of rows) {
      await this.logAdminAction('TuVung', r.id, 'XoaHan', `Xóa vĩnh viễn sau 6s từ vựng "${r.word}"`);
    }
    return rows.length;
  },

  async listAuditLogs(limit = 30) {
    const { rows } = await pool.query(
      `SELECT nk.MaNK AS id, nd.Email AS actor, nk.LoaiDoiTuong AS target_type,
              nk.MaDoiTuong AS target_id, nk.HanhDong AS action_type,
              nk.ChiTiet AS action, TO_CHAR(nk.ThoiDiem, 'DD/MM/YYYY HH24:MI') AS time
       FROM NHAT_KY_NOI_DUNG nk
       JOIN NGUOI_DUNG nd ON nd.MaND = nk.MaQTV
       ORDER BY nk.MaNK DESC
       LIMIT $1`,
      [Math.min(100, Number(limit) || 30)]
    );
    return rows;
  },
};
