// DataLib / PostgreSQL Repository (22 Tables — Bám sát nhóm/design_pattern.html)
import { pool } from '../db/pool.js';
import { calcSM2Next } from '../strategies/sm2Strategy.js';
import { resolveMediaUrl } from '../utils/mediaUrl.js';

// BR-05: Recalculate today's DatMucTieu & sync consecutive qualifying days into NGUOI_HOC.ChuoiNgay
async function syncLearnerStreak(maND, dbClient = pool) {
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
      await syncLearnerStreak(learner.mand, pool);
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
              b.AnhBiaURL AS cover_url,
              COUNT(t.MaTV)::int AS word_count,
              COUNT(CASE WHEN sm.KhoangCachNgay >= 3 THEN 1 END)::int AS mastered_count,
              COUNT(CASE WHEN sm.MaTV IS NULL OR sm.ThoiDiemOnKe <= CURRENT_TIMESTAMP THEN 1 END)::int AS due_count,
              COALESCE((ARRAY_AGG(t.TuGoc ORDER BY t.MaTV) FILTER (WHERE t.TuGoc IS NOT NULL))[1:5], ARRAY[]::text[]) AS sample_words
       FROM BO_TU_VUNG b
       LEFT JOIN TU_VUNG t ON t.MaBo = b.MaBo AND t.DaXoaTam = FALSE
       LEFT JOIN TIEN_DO_TU_VUNG_SM2 sm ON sm.MaTV = t.MaTV AND sm.MaND = $1
       WHERE ${whereSql}
       GROUP BY b.MaBo
       ORDER BY b.CapDo, b.ChuDe, b.MaBo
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
              t.AudioURL AS audio_url, t.HinhAnhURL AS image_url,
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
      items: rows.map((r) => ({ ...r, audio_url: resolveMediaUrl(r.audio_url) })),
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
         SoPhutHoc = HOAT_DONG_NGAY.SoPhutHoc + 1,
         SoTheDaOn = HOAT_DONG_NGAY.SoTheDaOn + 1,
         DatMucTieu = ((HOAT_DONG_NGAY.SoPhutHoc + 1) >= $2)`,
      [learner.mand, learner.muctieuphut]
    );
    await syncLearnerStreak(learner.mand, pool);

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
  async listAdminVocab({ level = 'ALL', deckId = null, q = '', page = 1, limit = 20 } = {}) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(100, Math.max(1, Number(limit) || 20));
    const offset = (safePage - 1) * safeLimit;

    const where = [`b.MaNN = 'en'`, `t.DaXoaTam = FALSE`];
    const params = [];
    if (level && level !== 'ALL') {
      params.push(String(level).toUpperCase());
      where.push(`b.CapDo = $${params.length}`);
    }
    if (deckId && Number(deckId) > 0) {
      params.push(Number(deckId));
      where.push(`t.MaBo = $${params.length}`);
    }
    if (q && String(q).trim()) {
      params.push(`%${String(q).trim().toLowerCase()}%`);
      where.push(`(LOWER(t.TuGoc) LIKE $${params.length} OR LOWER(t.Nghia) LIKE $${params.length})`);
    }

    const whereSql = where.join(' AND ');
    const countRes = await pool.query(
      `SELECT COUNT(*)::int AS total
       FROM TU_VUNG t
       JOIN BO_TU_VUNG b ON b.MaBo = t.MaBo
       WHERE ${whereSql}`,
      params
    );
    const total = countRes.rows[0]?.total || 0;

    params.push(safeLimit, offset);
    const { rows } = await pool.query(
      `SELECT t.MaTV AS id, t.MaBo AS deck_id, b.TenBo AS deck_title, b.CapDo AS level, b.ChuDe AS topic,
              b.TrangThai AS status, t.TuGoc AS word, COALESCE(t.PhienAmIPA, '') AS ipa,
              t.Nghia AS meaning, COALESCE(t.ViDu, '') AS example,
              t.AudioURL AS audio_url, t.HinhAnhURL AS image_url
       FROM TU_VUNG t
       JOIN BO_TU_VUNG b ON b.MaBo = t.MaBo
       WHERE ${whereSql}
       ORDER BY b.CapDo, t.MaBo, t.MaTV DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return {
      items: rows.map((r) => ({ ...r, audio_url: resolveMediaUrl(r.audio_url) })),
      pagination: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      },
    };
  },

  async logAdminAction(loaiDoiTuong, maDoiTuong, hanhDong, chiTiet, adminEmail = 'admin@linguago.vn', dbClient = pool) {
    const admin = await this.getAdminAccount(adminEmail);
    if (!admin) return null;
    const { rows } = await dbClient.query(
      `INSERT INTO NHAT_KY_NOI_DUNG (MaQTV, LoaiDoiTuong, MaDoiTuong, HanhDong, ChiTiet)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING MaNK AS id, LoaiDoiTuong, MaDoiTuong, HanhDong, ThoiDiem, ChiTiet`,
      [admin.mand, loaiDoiTuong, Number(maDoiTuong), hanhDong, chiTiet]
    );
    return rows[0];
  },

  async adminUpsertVocab({ id, deckId, level, word, ipa, meaning, example }, adminEmail = 'admin@linguago.vn') {
    const cleanWord = String(word || '').trim();
    const cleanMeaning = String(meaning || '').trim();
    if (!cleanWord || !cleanMeaning) {
      throw Object.assign(new Error('Từ gốc và nghĩa tiếng Việt là bắt buộc.'), { status: 400 });
    }
    const cleanIpa = (() => {
      const raw = String(ipa || '').trim();
      if (!raw) return null;
      let s = raw
        .replace(/^\/+|\/+$/g, '')
        .trim()
        .replace(/ɳ|η/g, 'ŋ')
        .replace(/∫/g, 'ʃ')
        .replace(/Λ/g, 'ʌ')
        .replace(/Ʊ/g, 'ʊ')
        .replace(/['’´ˊ′]/g, 'ˈ')
        .replace(/[¸,`]/g, 'ˌ')
        .replace(/:/g, 'ː')
        .replace(/·/g, '.')
        .replace(/g/g, 'ɡ')
        .replace(/ʧ/g, 'tʃ')
        .replace(/ʤ/g, 'dʒ')
        .replace(/ʌɪ/g, 'aɪ')
        .replace(/\s+/g, ' ')
        .trim();
      return s ? `/${s}/` : null;
    })();

    let resolvedDeckId = null;
    if (deckId !== undefined && deckId !== null && deckId !== '') {
      const numericDeck = Number(deckId);
      if (!Number.isInteger(numericDeck) || numericDeck <= 0) {
        throw Object.assign(new Error('Bộ từ vựng không hợp lệ.'), { status: 400 });
      }
      const { rows: deckCheck } = await pool.query(`SELECT MaBo FROM BO_TU_VUNG WHERE MaBo = $1`, [numericDeck]);
      if (!deckCheck.length) {
        throw Object.assign(new Error(`Không tìm thấy bộ từ vựng #${numericDeck}.`), { status: 400 });
      }
      resolvedDeckId = numericDeck;
    }

    try {
      if (id) {
        const { rows } = await pool.query(
          `UPDATE TU_VUNG
           SET MaBo = COALESCE($1, MaBo), TuGoc = $2, PhienAmIPA = $3, Nghia = $4, ViDu = $5
           WHERE MaTV = $6 AND DaXoaTam = FALSE
           RETURNING MaTV AS id, MaBo AS deck_id, TuGoc AS word, PhienAmIPA AS ipa, Nghia AS meaning, ViDu AS example`,
          [resolvedDeckId, cleanWord, cleanIpa, cleanMeaning, example ? String(example).trim() : null, Number(id)]
        );
        if (!rows.length) throw Object.assign(new Error('Không tìm thấy từ vựng.'), { status: 404 });
        await this.logAdminAction('TuVung', rows[0].id, 'Sua', `Cập nhật từ vựng "${cleanWord}"`, adminEmail);
        return rows[0];
      }

      if (!resolvedDeckId) {
        const safeLv = level && ['A1', 'A2', 'B1', 'B2'].includes(String(level).toUpperCase())
          ? String(level).toUpperCase()
          : null;
        const { rows: fallbackDeck } = safeLv
          ? await pool.query(`SELECT MaBo FROM BO_TU_VUNG WHERE CapDo = $1 ORDER BY MaBo LIMIT 1`, [safeLv])
          : await pool.query(`SELECT MaBo FROM BO_TU_VUNG ORDER BY MaBo LIMIT 1`);
        resolvedDeckId = fallbackDeck[0]?.mabo;
      }
      if (!resolvedDeckId) {
        throw Object.assign(new Error('Chưa có bộ từ vựng nào trong hệ thống.'), { status: 400 });
      }

      const { rows } = await pool.query(
        `INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING MaTV AS id, MaBo AS deck_id, TuGoc AS word, PhienAmIPA AS ipa, Nghia AS meaning, ViDu AS example`,
        [resolvedDeckId, cleanWord, cleanIpa, cleanMeaning, example ? String(example).trim() : null]
      );
      await this.logAdminAction('TuVung', rows[0].id, 'Them', `Thêm từ vựng "${cleanWord}"`, adminEmail);
      return rows[0];
    } catch (err) {
      if (err?.code === '23505') {
        throw Object.assign(new Error(`Từ "${cleanWord}" đã tồn tại trong bộ từ này.`), { status: 409 });
      }
      if (err?.code === '23503') {
        throw Object.assign(new Error('Bộ từ vựng được chọn không tồn tại.'), { status: 400 });
      }
      throw err;
    }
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

  // Background timer: permanently delete items soft-deleted > 6 seconds ago (BR-06) across TU_VUNG, BAI_HOC & CAU_HOI
  // Guards against FK RESTRICT violations so one referenced row never stalls the purge queue.
  async purgeExpiredSoftDeletes() {
    let totalPurged = 0;
    const { rows: vocabRows } = await pool.query(
      `DELETE FROM TU_VUNG
       WHERE DaXoaTam = TRUE AND ThoiDiemXoaTam <= CURRENT_TIMESTAMP - INTERVAL '6 seconds'
       RETURNING MaTV AS id, TuGoc AS word`
    );
    for (const r of vocabRows) {
      await this.logAdminAction('TuVung', r.id, 'XoaHan', `Xóa vĩnh viễn sau 6s từ vựng "${r.word}"`);
    }
    totalPurged += vocabRows.length;

    const { rows: lessonRows } = await pool.query(
      `DELETE FROM BAI_HOC b
       WHERE b.DaXoaTam = TRUE
         AND b.ThoiDiemXoaTam <= CURRENT_TIMESTAMP - INTERVAL '6 seconds'
         AND NOT EXISTS (SELECT 1 FROM BAI_VIET bv WHERE bv.MaBH = b.MaBH)
         AND NOT EXISTS (SELECT 1 FROM LUOT_LUYEN_NOI ln WHERE ln.MaBH = b.MaBH)
       RETURNING b.MaBH AS id, b.TieuDe AS title`
    );
    for (const r of lessonRows) {
      await this.logAdminAction('BaiHoc', r.id, 'XoaHan', `Xóa vĩnh viễn sau 6s bài học "${r.title}"`);
    }
    totalPurged += lessonRows.length;

    const { rows: qRows } = await pool.query(
      `DELETE FROM CAU_HOI ch
       WHERE ch.DaXoaTam = TRUE
         AND ch.ThoiDiemXoaTam <= CURRENT_TIMESTAMP - INTERVAL '6 seconds'
         AND NOT EXISTS (SELECT 1 FROM BAI_KIEM_TRA_CAU_HOI bc WHERE bc.MaCH = ch.MaCH)
         AND NOT EXISTS (SELECT 1 FROM CHI_TIET_TRA_LOI ct WHERE ct.MaCH = ch.MaCH)
       RETURNING ch.MaCH AS id, LEFT(ch.NoiDungCH, 60) AS stem`
    );
    for (const r of qRows) {
      await this.logAdminAction('CauHoi', r.id, 'XoaHan', `Xóa vĩnh viễn sau 6s câu hỏi #${r.id} "${r.stem}"`);
    }
    totalPurged += qRows.length;

    return totalPurged;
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

  // =========================================================================
  // GRAMMAR LESSONS (BAI_HOC LoaiKyNang = 'NguPhap' + TIEN_DO_BAI_HOC)
  // =========================================================================
  async getGrammarSummary(learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner ? learner.mand : 0;

    const { rows } = await pool.query(
      `SELECT k.CapDo AS level,
              k.TenKH AS course_title,
              COUNT(b.MaBH)::int AS lessons,
              COUNT(td.MaBH) FILTER (WHERE td.TrangThai = 'HoanThanh')::int AS completed
       FROM KHOA_HOC k
       LEFT JOIN BAI_HOC b ON b.MaKH = k.MaKH AND b.LoaiKyNang = 'NguPhap' AND b.TrangThai = 'DaXuatBan' AND b.DaXoaTam = FALSE
       LEFT JOIN TIEN_DO_BAI_HOC td ON td.MaBH = b.MaBH AND td.MaND = $1
       GROUP BY k.CapDo, k.TenKH
       ORDER BY k.CapDo`,
      [maND]
    );

    const totals = rows.reduce(
      (acc, r) => ({
        lessons: acc.lessons + r.lessons,
        completed: acc.completed + r.completed,
      }),
      { lessons: 0, completed: 0 }
    );

    return { totals, byLevel: rows };
  },

  async listGrammarLessons({ level = 'ALL', category = 'ALL', q = '', learnerEmail = 'minhanh@gmail.com' } = {}) {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner ? learner.mand : 0;

    const where = [`b.LoaiKyNang = 'NguPhap'`, `b.TrangThai = 'DaXuatBan'`, `b.DaXoaTam = FALSE`];
    const params = [maND];

    if (level && level !== 'ALL') {
      params.push(level.toUpperCase());
      where.push(`k.CapDo = $${params.length}`);
    }
    if (q && q.trim()) {
      params.push(`%${q.trim()}%`);
      where.push(`(b.TieuDe ILIKE $${params.length} OR b.NoiDung ILIKE $${params.length})`);
    }

    const { rows } = await pool.query(
      `SELECT b.MaBH AS id, k.CapDo AS level, k.TenKH AS course_title,
              b.TieuDe AS title, b.NoiDung AS raw_content, b.ThuTu AS sort_order,
              b.AudioURL AS audio_url, b.HinhAnhURL AS image_url,
              COALESCE(td.TrangThai, 'ChuaHoc') AS progress_status,
              (td.TrangThai = 'HoanThanh') AS completed
       FROM BAI_HOC b
       JOIN KHOA_HOC k ON k.MaKH = b.MaKH
       LEFT JOIN TIEN_DO_BAI_HOC td ON td.MaBH = b.MaBH AND td.MaND = $1
       WHERE ${where.join(' AND ')}
       ORDER BY k.CapDo, b.ThuTu, b.MaBH`,
      params
    );

    const allItems = rows.map((r) => {
      let parsed = null;
      try {
        parsed = JSON.parse(r.raw_content);
      } catch {
        parsed = { formula: '', summary: r.raw_content, usage: [], signalWords: [], examples: [] };
      }
      return {
        id: r.id,
        level: r.level,
        course_title: r.course_title,
        title: r.title,
        category: parsed?.category || 'Chuyên đề chung',
        grammar_key: parsed?.grammarKey || 'verb_tense',
        sort_order: r.sort_order,
        audio_url: r.audio_url,
        image_url: r.image_url,
        completed: Boolean(r.completed),
        content: parsed,
      };
    });

    // Preserve natural curriculum order of categories
    const categories = [];
    for (const it of allItems) {
      if (!categories.includes(it.category)) categories.push(it.category);
    }

    const items =
      category && category !== 'ALL'
        ? allItems.filter((it) => it.category.toLowerCase() === category.toLowerCase())
        : allItems;

    return { items, total: items.length, totalInLevel: allItems.length, categories };
  },

  async getGrammarPracticeQuestions(maBH, limit = 8) {
    const safeLimit = Math.min(20, Math.max(3, Number(limit) || 8));
    const { rows: lessonRows } = await pool.query(
      `SELECT b.MaBH AS id, k.CapDo AS level, b.TieuDe AS title, b.NoiDung AS raw_content
       FROM BAI_HOC b JOIN KHOA_HOC k ON k.MaKH = b.MaKH
       WHERE b.MaBH = $1 AND b.LoaiKyNang = 'NguPhap' AND b.TrangThai = 'DaXuatBan' AND b.DaXoaTam = FALSE`,
      [Number(maBH)]
    );
    if (!lessonRows.length) throw Object.assign(new Error('Không tìm thấy bài ngữ pháp.'), { status: 404 });

    let gkey = '';
    try {
      gkey = JSON.parse(lessonRows[0].raw_content)?.grammarKey || '';
    } catch {
      gkey = '';
    }
    const level = lessonRows[0].level;

    // Map grammarKey to matching thematic exam title keyword to prioritize topic-exact Part 5 questions
    const KEY_EXAM_HINT = {
      word_form: '%Word Families%',
      verb_tense: '%Chia Thì%',
      preposition: '%Giới từ%',
      conjunction: '%Liên từ%',
      passive_voice: '%Bị động%',
      relative_clause: '%Bị động%',
      pronoun: '%Đại từ%',
      comparison: '%Đại từ%',
      quantifier: '%Đại từ%',
    };
    const examPattern = KEY_EXAM_HINT[gkey] || null;

    let qRows = [];
    if (examPattern) {
      const res = await pool.query(
        `SELECT ch.MaCH AS id, ch.CapDo AS level, ch.NoiDungCH AS stem, ch.GiaiThich AS explanation,
                json_agg(
                  json_build_object('id', pa.MaPA, 'order', pa.ThuTu, 'text', pa.NoiDungPA, 'is_correct', pa.LaDapAnDung)
                  ORDER BY pa.ThuTu
                ) AS options
         FROM BAI_KIEM_TRA bkt
         JOIN BAI_KIEM_TRA_CAU_HOI bc ON bc.MaBKT = bkt.MaBKT
         JOIN CAU_HOI ch ON ch.MaCH = bc.MaCH
         JOIN PHUONG_AN pa ON pa.MaCH = ch.MaCH
         WHERE bkt.TieuDe ILIKE $1 AND ch.DaXoaTam = FALSE
         GROUP BY ch.MaCH, bc.ThuTu
         ORDER BY (CASE WHEN ch.CapDo = $2 THEN 0 ELSE 1 END), bc.ThuTu
         LIMIT $3`,
        [examPattern, level, safeLimit]
      );
      qRows = res.rows;
    }

    if (qRows.length < safeLimit) {
      const existingIds = qRows.map((x) => x.id);
      const res = await pool.query(
        `SELECT ch.MaCH AS id, ch.CapDo AS level, ch.NoiDungCH AS stem, ch.GiaiThich AS explanation,
                json_agg(
                  json_build_object('id', pa.MaPA, 'order', pa.ThuTu, 'text', pa.NoiDungPA, 'is_correct', pa.LaDapAnDung)
                  ORDER BY pa.ThuTu
                ) AS options
         FROM CAU_HOI ch
         JOIN PHUONG_AN pa ON pa.MaCH = ch.MaCH
         WHERE ch.CapDo = $1 AND ch.DaXoaTam = FALSE AND NOT (ch.MaCH = ANY($2::int[]))
         GROUP BY ch.MaCH
         ORDER BY ch.MaCH
         LIMIT $3`,
        [level, existingIds, safeLimit - qRows.length]
      );
      qRows = [...qRows, ...res.rows];
    }

    return {
      lesson_id: lessonRows[0].id,
      level,
      grammar_key: gkey,
      items: qRows,
    };
  },

  async listPgQuestions({ level = 'ALL', q = '', page = 1, limit = 20 } = {}) {
    const safeLimit = Math.min(50, Math.max(5, Number(limit) || 20));
    const safePage = Math.max(1, Number(page) || 1);
    const offset = (safePage - 1) * safeLimit;

    const where = ['ch.DaXoaTam = FALSE'];
    const params = [];
    if (level && level !== 'ALL') {
      params.push(level.toUpperCase());
      where.push(`ch.CapDo = $${params.length}`);
    }
    if (q && q.trim()) {
      params.push(`%${q.trim()}%`);
      where.push(`(ch.NoiDungCH ILIKE $${params.length} OR COALESCE(ch.GiaiThich, '') ILIKE $${params.length})`);
    }
    const whereSql = where.join(' AND ');

    const countRes = await pool.query(`SELECT COUNT(*)::int AS total FROM CAU_HOI ch WHERE ${whereSql}`, params);
    const total = countRes.rows[0]?.total || 0;

    params.push(safeLimit, offset);
    const { rows } = await pool.query(
      `SELECT ch.MaCH AS id, ch.CapDo AS level, ch.NoiDungCH AS stem,
              COALESCE(ch.GiaiThich, '') AS explanation,
              ch.AudioURL AS audio_url, ch.HinhAnhURL AS image_url,
              json_agg(
                json_build_object('id', pa.MaPA, 'order', pa.ThuTu, 'text', pa.NoiDungPA, 'is_correct', pa.LaDapAnDung)
                ORDER BY pa.ThuTu
              ) AS options
       FROM CAU_HOI ch
       JOIN PHUONG_AN pa ON pa.MaCH = ch.MaCH
       WHERE ${whereSql}
       GROUP BY ch.MaCH
       ORDER BY ch.MaCH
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

  async toggleGrammarComplete(maBH, learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    if (!learner) throw Object.assign(new Error('Không tìm thấy học viên.'), { status: 404 });

    const { rows: exists } = await pool.query(
      `SELECT MaBH FROM BAI_HOC WHERE MaBH = $1 AND LoaiKyNang = 'NguPhap' AND TrangThai = 'DaXuatBan' AND DaXoaTam = FALSE`,
      [Number(maBH)]
    );
    if (!exists.length) throw Object.assign(new Error('Không tìm thấy bài ngữ pháp.'), { status: 404 });

    const { rows } = await pool.query(
      `INSERT INTO TIEN_DO_BAI_HOC (MaND, MaBH, TrangThai, DiemCaoNhat, CapNhatCuoi)
       VALUES ($1, $2, 'HoanThanh', 100, CURRENT_TIMESTAMP)
       ON CONFLICT (MaND, MaBH) DO UPDATE SET
         TrangThai = CASE WHEN TIEN_DO_BAI_HOC.TrangThai = 'HoanThanh' THEN 'DangHoc' ELSE 'HoanThanh' END,
         CapNhatCuoi = CURRENT_TIMESTAMP
       RETURNING MaBH AS id, (TrangThai = 'HoanThanh') AS completed, TrangThai AS status`,
      [learner.mand, Number(maBH)]
    );

    if (rows[0]?.completed) {
      await pool.query(
        `INSERT INTO HOAT_DONG_NGAY (MaND, NgayHoc, SoPhutHoc, SoTheDaOn, DatMucTieu)
         VALUES ($1, CURRENT_DATE, 5, 0, (5 >= $2))
         ON CONFLICT (MaND, NgayHoc) DO UPDATE SET
           SoPhutHoc = HOAT_DONG_NGAY.SoPhutHoc + 5,
           DatMucTieu = ((HOAT_DONG_NGAY.SoPhutHoc + 5) >= $2)`,
        [learner.mand, learner.muctieuphut]
      );
      await syncLearnerStreak(learner.mand, pool);
    }

    return rows[0];
  },

  // =========================================================================
  // ASSESSMENTS (BAI_KIEM_TRA, CAU_HOI, PHUONG_AN, LUOT_LAM_BAI, CHI_TIET_TRA_LOI)
  // =========================================================================
  async listAssessments(learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner ? learner.mand : 0;

    const { rows } = await pool.query(
      `SELECT bkt.MaBKT AS id, bkt.TieuDe AS title, bkt.CapDo AS level,
              bkt.LoaiKiemTra AS test_type, bkt.ThoiGianPhut AS duration_mins,
              COUNT(DISTINCT ch.MaCH)::int AS question_count,
              (SELECT COUNT(*)::int FROM LUOT_LAM_BAI l WHERE l.MaBKT = bkt.MaBKT AND l.MaND = $1) AS attempts_count,
              (SELECT MAX(l.DiemSo)::float FROM LUOT_LAM_BAI l WHERE l.MaBKT = bkt.MaBKT AND l.MaND = $1) AS best_score
       FROM BAI_KIEM_TRA bkt
       LEFT JOIN BAI_KIEM_TRA_CAU_HOI bc ON bc.MaBKT = bkt.MaBKT
       LEFT JOIN CAU_HOI ch ON ch.MaCH = bc.MaCH AND ch.DaXoaTam = FALSE
       WHERE bkt.TrangThai = 'DaXuatBan'
       GROUP BY bkt.MaBKT
       HAVING COUNT(DISTINCT ch.MaCH) > 0
       ORDER BY bkt.CapDo, bkt.MaBKT`,
      [maND]
    );

    const { rows: history } = await pool.query(
      `SELECT l.MaLuot AS attempt_id, l.MaBKT AS test_id, bkt.TieuDe AS test_title,
              bkt.CapDo AS level, l.SoCauDung AS correct_count,
              l.DiemSo::float AS score10, l.XepLoai AS grade,
              TO_CHAR(l.ThoiDiemNop, 'DD/MM/YYYY HH24:MI') AS submitted_at
       FROM LUOT_LAM_BAI l
       JOIN BAI_KIEM_TRA bkt ON bkt.MaBKT = l.MaBKT
       WHERE l.MaND = $1 AND l.ThoiDiemNop IS NOT NULL
       ORDER BY l.MaLuot DESC
       LIMIT 15`,
      [maND]
    );

    return { items: rows, history };
  },

  async getAssessmentQuestions(maBKT, { includeAnswers = false } = {}) {
    const { rows: tests } = await pool.query(
      `SELECT MaBKT AS id, TieuDe AS title, CapDo AS level, LoaiKiemTra AS test_type, ThoiGianPhut AS duration_mins
       FROM BAI_KIEM_TRA WHERE MaBKT = $1 AND TrangThai = 'DaXuatBan'`,
      [Number(maBKT)]
    );
    if (!tests.length) throw Object.assign(new Error('Không tìm thấy đề kiểm tra.'), { status: 404 });

    const { rows: qRows } = await pool.query(
      `SELECT ch.MaCH AS id, bc.ThuTu AS sort_order, ch.CapDo AS level,
              ch.NoiDungCH AS stem, ch.GiaiThich AS explanation,
              ch.AudioURL AS audio_url, ch.HinhAnhURL AS image_url,
              MAX(CASE WHEN pa.LaDapAnDung THEN pa.MaPA END)::int AS correct_option_id,
              json_agg(
                json_build_object(
                  'id', pa.MaPA,
                  'order', pa.ThuTu,
                  'text', pa.NoiDungPA
                ) ORDER BY pa.ThuTu
              ) AS options
       FROM BAI_KIEM_TRA_CAU_HOI bc
       JOIN CAU_HOI ch ON ch.MaCH = bc.MaCH
       JOIN PHUONG_AN pa ON pa.MaCH = ch.MaCH
       WHERE bc.MaBKT = $1 AND ch.DaXoaTam = FALSE
       GROUP BY ch.MaCH, bc.ThuTu
       ORDER BY bc.ThuTu`,
      [Number(maBKT)]
    );

    const sanitized = includeAnswers
      ? qRows
      : qRows.map(({ correct_option_id: _hidden, ...rest }) => rest);

    return { test: tests[0], questions: sanitized };
  },

  async submitAssessmentAttempt(maBKT, answersMap = {}, learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    if (!learner) throw Object.assign(new Error('Không tìm thấy học viên.'), { status: 404 });

    const { rows: tests } = await pool.query(
      `SELECT MaBKT AS id, TieuDe AS title, CapDo AS level FROM BAI_KIEM_TRA WHERE MaBKT = $1 AND TrangThai = 'DaXuatBan'`,
      [Number(maBKT)]
    );
    if (!tests.length) throw Object.assign(new Error('Không tìm thấy đề kiểm tra.'), { status: 404 });

    const { rows: qRows } = await pool.query(
      `SELECT ch.MaCH AS id, ch.NoiDungCH AS stem, ch.GiaiThich AS explanation,
              pa.MaPA AS correct_option_id, pa.NoiDungPA AS correct_text
       FROM BAI_KIEM_TRA_CAU_HOI bc
       JOIN CAU_HOI ch ON ch.MaCH = bc.MaCH
       JOIN PHUONG_AN pa ON pa.MaCH = ch.MaCH AND pa.LaDapAnDung = TRUE
       WHERE bc.MaBKT = $1 AND ch.DaXoaTam = FALSE
       ORDER BY bc.ThuTu`,
      [Number(maBKT)]
    );

    const total = qRows.length;
    if (total === 0) throw Object.assign(new Error('Đề kiểm tra chưa có câu hỏi.'), { status: 400 });

    let correctCount = 0;
    const details = qRows.map((q) => {
      const pickedRaw = answersMap[String(q.id)] ?? answersMap[q.id] ?? null;
      const pickedId = pickedRaw ? Number(pickedRaw) : null;
      const isCorrect = pickedId !== null && pickedId === Number(q.correct_option_id);
      if (isCorrect) correctCount += 1;
      return {
        question_id: q.id,
        picked_option_id: pickedId,
        correct_option_id: q.correct_option_id,
        correct_text: q.correct_text,
        explanation: q.explanation,
        is_correct: isCorrect,
      };
    });

    const score10 = Number(((correctCount / total) * 10).toFixed(2));
    const grade = score10 >= 8.5 ? 'Gioi' : score10 >= 7.0 ? 'Kha' : score10 >= 5.0 ? 'TrungBinh' : 'CanOn';

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const { rows: attemptRows } = await client.query(
        `INSERT INTO LUOT_LAM_BAI (MaND, MaBKT, ThoiDiemBatDau, ThoiDiemNop, SoCauDung, DiemSo, XepLoai)
         VALUES ($1, $2, CURRENT_TIMESTAMP - INTERVAL '3 minutes', CURRENT_TIMESTAMP, $3, $4, $5)
         RETURNING MaLuot AS attempt_id, SoCauDung AS correct_count, DiemSo::float AS score10, XepLoai AS grade`,
        [learner.mand, Number(maBKT), correctCount, score10, grade]
      );
      const attemptId = attemptRows[0].attempt_id;

      for (const d of details) {
        await client.query(
          `INSERT INTO CHI_TIET_TRA_LOI (MaLuot, MaCH, MaPAChon, DungSai)
           VALUES ($1, $2, $3, $4)`,
          [attemptId, d.question_id, d.picked_option_id, d.is_correct]
        );
      }

      await client.query(
        `INSERT INTO HOAT_DONG_NGAY (MaND, NgayHoc, SoPhutHoc, SoTheDaOn, DatMucTieu)
         VALUES ($1, CURRENT_DATE, 5, 0, (5 >= $2))
         ON CONFLICT (MaND, NgayHoc) DO UPDATE SET
           SoPhutHoc = HOAT_DONG_NGAY.SoPhutHoc + 5,
           DatMucTieu = ((HOAT_DONG_NGAY.SoPhutHoc + 5) >= $2)`,
        [learner.mand, learner.muctieuphut]
      );
      await syncLearnerStreak(learner.mand, client);
      await client.query('COMMIT');

      return {
        attempt_id: attemptId,
        test: tests[0],
        total,
        correct_count: correctCount,
        score10,
        grade,
        details,
      };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  // =========================================================================
  // READING BANK (BAI_HOC LoaiKyNang = 'DocHieu' — Part 6, Part 7, CEFR A1-B2)
  // =========================================================================
  async getReadingSummary(learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner ? learner.mand : 0;

    const { rows } = await pool.query(
      `SELECT k.CapDo AS level,
              (b.NoiDung::jsonb ->> 'source') AS source,
              COUNT(b.MaBH)::int AS count,
              COUNT(td.MaBH) FILTER (WHERE td.TrangThai = 'HoanThanh')::int AS completed
       FROM BAI_HOC b
       JOIN KHOA_HOC k ON k.MaKH = b.MaKH
       LEFT JOIN TIEN_DO_BAI_HOC td ON td.MaBH = b.MaBH AND td.MaND = $1
       WHERE b.LoaiKyNang = 'DocHieu' AND b.TrangThai = 'DaXuatBan' AND b.DaXoaTam = FALSE AND b.NoiDung LIKE '{%'
       GROUP BY k.CapDo, (b.NoiDung::jsonb ->> 'source')`,
      [maND]
    );

    const bySourceMap = new Map();
    const byLevelMap = new Map(['A1', 'A2', 'B1', 'B2'].map((lv) => [lv, { level: lv, count: 0, completed: 0 }]));
    let total = 0;
    let completed = 0;

    for (const r of rows) {
      total += r.count;
      completed += r.completed;
      const s = bySourceMap.get(r.source) || { source: r.source, count: 0, completed: 0 };
      s.count += r.count;
      s.completed += r.completed;
      bySourceMap.set(r.source, s);

      const lv = byLevelMap.get(r.level);
      if (lv) {
        lv.count += r.count;
        lv.completed += r.completed;
      }
    }

    return {
      totals: { articles: total, completed },
      bySource: Array.from(bySourceMap.values()),
      byLevel: Array.from(byLevelMap.values()),
    };
  },

  async listReadingArticles({ source = 'ALL', level = 'ALL', q = '', page = 1, limit = 12, learnerEmail = 'minhanh@gmail.com' } = {}) {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner ? learner.mand : 0;
    const safeLimit = Math.min(30, Math.max(4, Number(limit) || 12));
    const safePage = Math.max(1, Number(page) || 1);
    const offset = (safePage - 1) * safeLimit;

    const where = [`b.LoaiKyNang = 'DocHieu'`, `b.TrangThai = 'DaXuatBan'`, `b.DaXoaTam = FALSE`, `b.NoiDung LIKE '{%'`];
    const params = [maND];

    if (source && source !== 'ALL') {
      params.push(source);
      where.push(`(b.NoiDung::jsonb ->> 'source') = $${params.length}`);
    }
    if (level && level !== 'ALL') {
      params.push(level.toUpperCase());
      where.push(`k.CapDo = $${params.length}`);
    }
    if (q && q.trim()) {
      params.push(`%${q.trim()}%`);
      where.push(`(b.TieuDe ILIKE $${params.length} OR b.NoiDung ILIKE $${params.length})`);
    }
    const whereSql = where.join(' AND ');
    const countParams = params.slice(1);
    let countWhere = whereSql;
    for (let i = 2; i <= params.length; i++) {
      countWhere = countWhere.replace(`$${i}`, `$${i - 1}`);
    }
    const cRes = await pool.query(
      `SELECT COUNT(*)::int AS total FROM BAI_HOC b JOIN KHOA_HOC k ON k.MaKH = b.MaKH WHERE ${countWhere}`,
      countParams
    );
    const total = cRes.rows[0]?.total || 0;

    params.push(safeLimit, offset);
    const { rows } = await pool.query(
      `SELECT b.MaBH AS id, k.CapDo AS level, b.TieuDe AS title, b.ThuTu AS sort_order,
              b.AudioURL AS audio_url, b.HinhAnhURL AS image_url,
              (b.NoiDung::jsonb ->> 'source') AS source,
              (b.NoiDung::jsonb ->> 'category') AS category,
              (b.NoiDung::jsonb ->> 'passageType') AS passage_type,
              COALESCE((b.NoiDung::jsonb ->> 'wordCount')::int, 0) AS word_count,
              COALESCE(b.NoiDung::jsonb ->> 'duration', '~2 phút') AS duration,
              jsonb_array_length(COALESCE(b.NoiDung::jsonb -> 'questions', '[]'::jsonb))::int AS question_count,
              jsonb_array_length(COALESCE(b.NoiDung::jsonb -> 'glossary', '[]'::jsonb))::int AS glossary_count,
              (td.TrangThai = 'HoanThanh') AS completed,
              td.DiemCaoNhat::float AS best_score
       FROM BAI_HOC b
       JOIN KHOA_HOC k ON k.MaKH = b.MaKH
       LEFT JOIN TIEN_DO_BAI_HOC td ON td.MaBH = b.MaBH AND td.MaND = $1
       WHERE ${whereSql}
       ORDER BY k.CapDo, b.ThuTu, b.MaBH
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return {
      items: rows.map((r) => ({
        ...r,
        audio_url: resolveMediaUrl(r.audio_url),
        image_url: resolveMediaUrl(r.image_url),
        completed: Boolean(r.completed),
      })),
      pagination: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      },
    };
  },

  async getReadingArticle(maBH, learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner ? learner.mand : 0;

    const { rows } = await pool.query(
      `SELECT b.MaBH AS id, k.CapDo AS level, b.TieuDe AS title, b.NoiDung AS raw_content,
              b.AudioURL AS audio_url, b.HinhAnhURL AS image_url,
              (td.TrangThai = 'HoanThanh') AS completed,
              td.DiemCaoNhat::float AS best_score
       FROM BAI_HOC b
       JOIN KHOA_HOC k ON k.MaKH = b.MaKH
       LEFT JOIN TIEN_DO_BAI_HOC td ON td.MaBH = b.MaBH AND td.MaND = $1
       WHERE b.MaBH = $2 AND b.LoaiKyNang = 'DocHieu' AND b.TrangThai = 'DaXuatBan' AND b.DaXoaTam = FALSE`,
      [maND, Number(maBH)]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy bài đọc hiểu.'), { status: 404 });

    const r = rows[0];
    let content = {};
    try {
      content = JSON.parse(r.raw_content);
    } catch {
      content = { passage: r.raw_content, sentences: [r.raw_content], glossary: [], questions: [] };
    }
    return {
      id: r.id,
      level: r.level,
      title: r.title,
      audio_url: resolveMediaUrl(r.audio_url),
      image_url: resolveMediaUrl(r.image_url),
      completed: Boolean(r.completed),
      best_score: r.best_score,
      content,
    };
  },

  async completeReadingArticle(maBH, scorePct = 100, learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    if (!learner) throw Object.assign(new Error('Không tìm thấy học viên.'), { status: 404 });

    const { rows: exists } = await pool.query(
      `SELECT MaBH FROM BAI_HOC WHERE MaBH = $1 AND LoaiKyNang = 'DocHieu' AND TrangThai = 'DaXuatBan' AND DaXoaTam = FALSE`,
      [Number(maBH)]
    );
    if (!exists.length) throw Object.assign(new Error('Không tìm thấy bài đọc hiểu.'), { status: 404 });

    const safeScore = Math.min(100, Math.max(0, Number(scorePct) || 100));
    const { rows } = await pool.query(
      `INSERT INTO TIEN_DO_BAI_HOC (MaND, MaBH, TrangThai, DiemCaoNhat, CapNhatCuoi)
       VALUES ($1, $2, 'HoanThanh', $3, CURRENT_TIMESTAMP)
       ON CONFLICT (MaND, MaBH) DO UPDATE SET
         TrangThai = 'HoanThanh',
         DiemCaoNhat = GREATEST(COALESCE(TIEN_DO_BAI_HOC.DiemCaoNhat, 0), EXCLUDED.DiemCaoNhat),
         CapNhatCuoi = CURRENT_TIMESTAMP
       RETURNING MaBH AS id, (TrangThai = 'HoanThanh') AS completed, DiemCaoNhat::float AS best_score`,
      [learner.mand, Number(maBH), safeScore]
    );

    await pool.query(
      `INSERT INTO HOAT_DONG_NGAY (MaND, NgayHoc, SoPhutHoc, SoTheDaOn, DatMucTieu)
       VALUES ($1, CURRENT_DATE, 4, 0, (4 >= $2))
       ON CONFLICT (MaND, NgayHoc) DO UPDATE SET
         SoPhutHoc = HOAT_DONG_NGAY.SoPhutHoc + 4,
         DatMucTieu = ((HOAT_DONG_NGAY.SoPhutHoc + 4) >= $2)`,
      [learner.mand, learner.muctieuphut]
    );
    await syncLearnerStreak(learner.mand, pool);

    return rows[0];
  },

  // =========================================================================
  // WRITING SUBMISSIONS (BAI_VIET + GOI_Y_SUA_LOI — BR-03: >= 50 words to submit, NFR-05: 30s PG auto-save)
  // =========================================================================
  async savePgWriting({ draftId = null, title = 'Bài luyện viết', content = '', status = 'BanNhap', suggestions = [], learnerEmail = 'minhanh@gmail.com' } = {}) {
    const learner = await this.getLearnerAccount(learnerEmail);
    if (!learner) throw Object.assign(new Error('Không tìm thấy học viên.'), { status: 404 });

    const cleanContent = String(content || '').trim();
    const wordCount = cleanContent ? cleanContent.split(/\s+/).length : 0;
    const safeStatus = status === 'DaNop' ? 'DaNop' : 'BanNhap';

    if (safeStatus === 'DaNop' && wordCount < 50) {
      throw Object.assign(
        new Error(`BR-03: Bài viết nộp phải đạt tối thiểu 50 từ (hiện tại: ${wordCount} từ).`),
        { status: 400 }
      );
    }

    const { rows: bhRows } = await pool.query(
      `SELECT MaBH FROM BAI_HOC WHERE LoaiKyNang = 'Viet' AND DaXoaTam = FALSE ORDER BY MaBH LIMIT 1`
    );
    const maBH = bhRows[0]?.mabh || 1;
    const storedBody = title ? `[${title}]\n\n${cleanContent}` : cleanContent;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      let savedRow = null;
      if (draftId && Number.isInteger(Number(draftId))) {
        const { rows: upd } = await client.query(
          `UPDATE BAI_VIET
           SET NoiDung = $1, SoTu = $2, TrangThai = $3, ThoiDiemCapNhat = CURRENT_TIMESTAMP
           WHERE MaBV = $4 AND MaND = $5 AND TrangThai = 'BanNhap'
           RETURNING MaBV AS id, SoTu AS word_count, TrangThai AS status,
                     TO_CHAR(ThoiDiemCapNhat, 'DD/MM/YYYY HH24:MI') AS updated_at`,
          [storedBody, wordCount, safeStatus, Number(draftId), learner.mand]
        );
        if (upd.length) {
          savedRow = upd[0];
        } else if (safeStatus === 'BanNhap') {
          // BUG-T1-001 guard: if draftId was already submitted (DaNop), never spawn duplicate BanNhap rows
          const { rows: existingSubmitted } = await client.query(
            `SELECT MaBV AS id, SoTu AS word_count, TrangThai AS status,
                    TO_CHAR(ThoiDiemCapNhat, 'DD/MM/YYYY HH24:MI') AS updated_at
             FROM BAI_VIET
             WHERE MaBV = $1 AND MaND = $2 AND TrangThai = 'DaNop'
             LIMIT 1`,
            [Number(draftId), learner.mand]
          );
          if (existingSubmitted.length) {
            await client.query('COMMIT');
            return { ...existingSubmitted[0], skipped: true, savedSuggestions: [] };
          }
        }
      }

      if (!savedRow) {
        const { rows } = await client.query(
          `INSERT INTO BAI_VIET (MaND, MaBH, NoiDung, SoTu, TrangThai, ThoiDiemCapNhat)
           VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP)
           RETURNING MaBV AS id, SoTu AS word_count, TrangThai AS status,
                     TO_CHAR(ThoiDiemCapNhat, 'DD/MM/YYYY HH24:MI') AS updated_at`,
          [learner.mand, maBH, storedBody, wordCount, safeStatus]
        );
        savedRow = rows[0];
      }
      const maBV = savedRow.id;

      const savedSuggestions = [];
      if (suggestions && suggestions.length) {
        await client.query(`DELETE FROM GOI_Y_SUA_LOI WHERE MaBV = $1`, [maBV]);
        for (const sug of suggestions.slice(0, 10)) {
          const loai = ['ChinhTa', 'NguPhap', 'TuVung'].includes(sug.type) ? sug.type : 'NguPhap';
          const { rows: gyRows } = await client.query(
            `INSERT INTO GOI_Y_SUA_LOI (MaBV, ViTriBatDau, DoanGoc, DeXuatSua, LoaiLoi, DaApDung)
             VALUES ($1, $2, $3, $4, $5, FALSE)
             RETURNING MaGoiY AS id, DoanGoc AS original, DeXuatSua AS fix, LoaiLoi AS type, DaApDung AS applied`,
            [
              maBV,
              Math.max(0, Number(sug.pos) || 0),
              String(sug.original || '').slice(0, 195),
              String(sug.fix || '').slice(0, 195),
              loai,
            ]
          );
          if (gyRows[0]) savedSuggestions.push(gyRows[0]);
        }
      }

      if (safeStatus === 'DaNop') {
        await client.query(
          `INSERT INTO HOAT_DONG_NGAY (MaND, NgayHoc, SoPhutHoc, SoTheDaOn, DatMucTieu)
           VALUES ($1, CURRENT_DATE, 5, 0, (5 >= $2))
           ON CONFLICT (MaND, NgayHoc) DO UPDATE SET
             SoPhutHoc = HOAT_DONG_NGAY.SoPhutHoc + 5,
             DatMucTieu = ((HOAT_DONG_NGAY.SoPhutHoc + 5) >= $2)`,
          [learner.mand, learner.muctieuphut]
        );
        await syncLearnerStreak(learner.mand, client);
      }
      await client.query('COMMIT');
      return { ...savedRow, savedSuggestions };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  // TC-04 / UC-08: Persist GOI_Y_SUA_LOI.DaApDung = TRUE (scoped to learner ownership)
  async markWritingSuggestionApplied(maGoiY, learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    if (!learner) throw Object.assign(new Error('Không tìm thấy học viên.'), { status: 404 });
    const { rows } = await pool.query(
      `UPDATE GOI_Y_SUA_LOI gy
       SET DaApDung = TRUE
       FROM BAI_VIET bv
       WHERE gy.MaBV = bv.MaBV AND gy.MaGoiY = $1 AND bv.MaND = $2
       RETURNING gy.MaGoiY AS id, gy.MaBV AS essay_id, gy.DaApDung AS applied`,
      [Number(maGoiY), learner.mand]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy gợi ý sửa lỗi.'), { status: 404 });
    return rows[0];
  },

  async listPgWritingHistory(limit = 15, learnerEmail = 'minhanh@gmail.com') {
    const learner = await this.getLearnerAccount(learnerEmail);
    const maND = learner ? learner.mand : 0;
    const { rows } = await pool.query(
      `SELECT bv.MaBV AS id, bv.SoTu AS word_count, bv.TrangThai AS status,
              LEFT(bv.NoiDung, 180) AS preview,
              TO_CHAR(bv.ThoiDiemCapNhat, 'DD/MM/YYYY HH24:MI') AS updated_at,
              COUNT(gy.MaGoiY)::int AS suggestion_count
       FROM BAI_VIET bv
       LEFT JOIN GOI_Y_SUA_LOI gy ON gy.MaBV = bv.MaBV
       WHERE bv.MaND = $1
       GROUP BY bv.MaBV
       ORDER BY bv.MaBV DESC
       LIMIT $2`,
      [maND, Math.min(30, Number(limit) || 15)]
    );
    return { items: rows };
  },

  // =========================================================================
  // TOEIC LISTENING PART 1-4 LESSONS (BAI_HOC LoaiKyNang='Nghe')
  // =========================================================================
  async listListeningLessons({ level = 'ALL', part = 'ALL' } = {}) {
    const conds = [
      "b.LoaiKyNang = 'Nghe'",
      "b.TrangThai = 'DaXuatBan'",
      'b.DaXoaTam = FALSE',
      "b.NoiDung LIKE '{%'",
    ];
    const params = [];
    if (level && level !== 'ALL') {
      params.push(String(level).toUpperCase());
      conds.push(`k.CapDo = $${params.length}`);
    }
    const { rows } = await pool.query(
      `SELECT b.MaBH AS id, k.CapDo AS level, b.TieuDe AS title, b.AudioURL AS audio_url,
              b.NoiDung AS raw_content, b.LoiThoai AS dialogue
       FROM BAI_HOC b
       JOIN KHOA_HOC k ON k.MaKH = b.MaKH
       WHERE ${conds.join(' AND ')}
       ORDER BY k.CapDo, b.ThuTu, b.MaBH`,
      params
    );
    const items = rows
      .map((r) => {
        let parsed = null;
        try {
          parsed = JSON.parse(r.raw_content);
        } catch {
          parsed = null;
        }
        const unitPart = parsed?.part || 'Part 3';
        return {
          id: r.id,
          level: r.level,
          part: unitPart,
          topic: parsed?.topic || 'Nghe hiểu TOEIC',
          title: r.title,
          instruction: parsed?.instruction || r.raw_content,
          audio_url: resolveMediaUrl(r.audio_url),
          segment_count: Array.isArray(parsed?.segments) ? parsed.segments.length : 1,
          question_count: Array.isArray(parsed?.questions) ? parsed.questions.length : 0,
        };
      })
      .filter(
        (it) =>
          it.question_count > 0 &&
          (!part || part === 'ALL' || it.part.toLowerCase() === String(part).toLowerCase())
      );

    return { items, total: items.length };
  },

  async getListeningLesson(maBH) {
    const { rows } = await pool.query(
      `SELECT b.MaBH AS id, k.CapDo AS level, b.TieuDe AS title, b.AudioURL AS audio_url,
              b.NoiDung AS raw_content, b.LoiThoai AS dialogue
       FROM BAI_HOC b
       JOIN KHOA_HOC k ON k.MaKH = b.MaKH
       WHERE b.MaBH = $1
         AND b.LoaiKyNang = 'Nghe'
         AND b.DaXoaTam = FALSE
         AND b.TrangThai = 'DaXuatBan'
         AND b.NoiDung LIKE '{%'`,
      [Number(maBH)]
    );
    if (!rows.length) throw Object.assign(new Error('Không tìm thấy bài nghe hiểu.'), { status: 404 });
    const r = rows[0];
    let parsed = null;
    try {
      parsed = JSON.parse(r.raw_content);
    } catch {
      parsed = null;
    }
    return {
      id: r.id,
      level: r.level,
      part: parsed?.part || 'Part 3',
      topic: parsed?.topic || 'Nghe hiểu TOEIC',
      title: r.title,
      instruction: parsed?.instruction || r.raw_content,
      audio_url: resolveMediaUrl(r.audio_url),
      dialogue: r.dialogue || '',
      segments: Array.isArray(parsed?.segments)
        ? parsed.segments
        : [{ speaker: 'Speaker', en: r.dialogue || r.raw_content, vi: '' }],
      questions: Array.isArray(parsed?.questions) ? parsed.questions : [],
    };
  },
};
