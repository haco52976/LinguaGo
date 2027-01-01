// PostgreSQL Repository cho NHÓM 3 — PHẦN V (EdTech Core Features)
import { pool } from '../db/pool.js';
import { pgRepository } from './pgRepository.js';

const CEFR = ['A1', 'A2', 'B1', 'B2'];

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

async function requireLearner(email) {
  const learner = await pgRepository.getLearnerAccount(email);
  if (!learner) throw httpError(404, 'Tài khoản này chưa có hồ sơ người học trong PostgreSQL.');
  return learner;
}

// Coi %, _ và \ trong từ khóa là ký tự thường khi dùng ILIKE
function likeEscape(text) {
  return String(text).replace(/[\\%_]/g, (c) => `\\${c}`);
}

export const pgFeatureRepository = {
  //WRITING
  async getWritingDetail(maBV, email) {
    const learner = await requireLearner(email); 
    // Lọc theo MaND: không đọc được bài của người khác bằng cách đổi id
    const { rows } = await pool.query(
      `SELECT MaBV AS id, MaBH AS lesson_id, NoiDung AS body, SoTu AS word_count,
              TrangThai AS status,
              TO_CHAR(ThoiDiemCapNhat, 'DD/MM/YYYY HH24:MI') AS updated_at
       FROM BAI_VIET
       WHERE MaBV = $1 AND MaND = $2`,
      [maBV, learner.mand]
    );
    if (!rows.length) throw httpError(404, 'Không tìm thấy bài viết.');

    const { rows: suggestions } = await pool.query(
      `SELECT MaGoiY AS id, ViTriBatDau AS position, DoanGoc AS original,
              DeXuatSua AS fix, LoaiLoi AS type, DaApDung AS applied
       FROM GOI_Y_SUA_LOI
       WHERE MaBV = $1
       ORDER BY MaGoiY`,
      [maBV]
    );

    // savePgWriting lưu dạng "[Tiêu đề]\n\nNội dung" nên tách lại ở đây
    const { body, ...item } = rows[0];
    const match = /^\[(.*?)\]\r?\n\r?\n([\s\S]*)$/.exec(body);
    return {
      ...item,
      title: match ? match[1] : null,
      content: match ? match[2] : body,
      suggestions,
    };
  },

  // MISTAKES
  async listMistakes(email, { level = 'ALL' } = {}) {
    const learner = await requireLearner(email);
    const params = [learner.mand];
    let levelSql = '';
    if (level !== 'ALL') {
      params.push(level);
      levelSql = `AND ch.CapDo = $${params.length}`;
    }

    // MaPAChon IS NOT NULL: chỉ tính câu đã chọn sai, không tính câu bỏ trống
    const { rows } = await pool.query(
      `WITH attempts AS (
         SELECT ct.MaCH, ct.MaLuot, ct.MaPAChon, ct.DungSai,
                COALESCE(l.ThoiDiemNop, l.ThoiDiemBatDau) AS answered_at
         FROM CHI_TIET_TRA_LOI ct
         JOIN LUOT_LAM_BAI l ON l.MaLuot = ct.MaLuot
         WHERE l.MaND = $1 AND ct.MaPAChon IS NOT NULL
       ),
       summary AS (
         SELECT MaCH,
                (COUNT(*) FILTER (WHERE DungSai = FALSE))::int AS wrong_count,
                MAX(MaLuot) FILTER (WHERE DungSai = FALSE) AS last_wrong_attempt_id,
                MAX(answered_at) FILTER (WHERE DungSai = FALSE) AS last_wrong_at,
                (ARRAY_AGG(DungSai ORDER BY MaLuot DESC))[1] AS latest_correct,
                (ARRAY_AGG(MaPAChon ORDER BY MaLuot DESC) FILTER (WHERE DungSai = FALSE))[1]
                  AS last_wrong_option_id
         FROM attempts
         GROUP BY MaCH
         HAVING COUNT(*) FILTER (WHERE DungSai = FALSE) > 0
       )
       SELECT ch.MaCH AS id, ch.CapDo AS level, ch.NoiDungCH AS stem,
              COALESCE(ch.GiaiThich, '') AS explanation,
              s.wrong_count, s.last_wrong_attempt_id, s.last_wrong_option_id,
              COALESCE(s.latest_correct, FALSE) AS resolved_on_server,
              TO_CHAR(s.last_wrong_at, 'DD/MM/YYYY HH24:MI') AS last_wrong_at,
              (SELECT json_agg(
                        json_build_object('id', pa.MaPA, 'order', pa.ThuTu,
                                          'text', pa.NoiDungPA, 'is_correct', pa.LaDapAnDung)
                        ORDER BY pa.ThuTu)
                 FROM PHUONG_AN pa WHERE pa.MaCH = ch.MaCH) AS options
       FROM summary s
       JOIN CAU_HOI ch ON ch.MaCH = s.MaCH
       WHERE ch.DaXoaTam = FALSE ${levelSql}
       ORDER BY s.wrong_count DESC, s.last_wrong_at DESC
       LIMIT 200`,
      params
    );
    return { items: rows, total: rows.length };
  },

  // SEARCH
  async globalSearch(q, limit = 5) {
    const contains = `%${likeEscape(q)}%`;
    const prefix = `${likeEscape(q)}%`;

    const [vocab, grammar, reading, exams] = await Promise.all([
      pool.query(
        `SELECT t.MaTV AS id, t.MaBo AS deck_id, t.TuGoc AS title, t.Nghia AS subtitle, b.CapDo AS level
         FROM TU_VUNG t
         JOIN BO_TU_VUNG b ON b.MaBo = t.MaBo
         WHERE t.DaXoaTam = FALSE AND b.TrangThai = 'DaXuatBan' AND b.MaNN = 'en'
           AND (t.TuGoc ILIKE $1 OR t.Nghia ILIKE $1)
         ORDER BY (LOWER(t.TuGoc) = LOWER($2)) DESC, (t.TuGoc ILIKE $3) DESC,
                  (t.TuGoc ILIKE $1) DESC, LENGTH(t.TuGoc), t.MaTV
         LIMIT $4`,
        [contains, q, prefix, limit]
      ),
      pool.query(
        `SELECT b.MaBH AS id, b.TieuDe AS title, k.TenKH AS subtitle, k.CapDo AS level
         FROM BAI_HOC b
         JOIN KHOA_HOC k ON k.MaKH = b.MaKH
         WHERE b.LoaiKyNang = 'NguPhap' AND b.TrangThai = 'DaXuatBan' AND b.DaXoaTam = FALSE AND k.MaNN = 'en'
           AND b.TieuDe ILIKE $1
         ORDER BY (b.TieuDe ILIKE $2) DESC, k.CapDo, b.ThuTu
         LIMIT $3`,
        [contains, prefix, limit]
      ),
      pool.query(
        `SELECT b.MaBH AS id, b.TieuDe AS title, k.TenKH AS subtitle, k.CapDo AS level
         FROM BAI_HOC b
         JOIN KHOA_HOC k ON k.MaKH = b.MaKH
         WHERE b.LoaiKyNang = 'DocHieu' AND b.TrangThai = 'DaXuatBan' AND b.DaXoaTam = FALSE AND k.MaNN = 'en'
           AND b.NoiDung LIKE '{%' AND b.TieuDe ILIKE $1
         ORDER BY (b.TieuDe ILIKE $2) DESC, k.CapDo, b.ThuTu
         LIMIT $3`,
        [contains, prefix, limit]
      ),
      pool.query(
        `SELECT bkt.MaBKT AS id, bkt.TieuDe AS title,
                (COUNT(ch.MaCH) || ' câu · ' || bkt.ThoiGianPhut || ' phút') AS subtitle,
                bkt.CapDo AS level
         FROM BAI_KIEM_TRA bkt
         JOIN BAI_KIEM_TRA_CAU_HOI bc ON bc.MaBKT = bkt.MaBKT
         JOIN CAU_HOI ch ON ch.MaCH = bc.MaCH AND ch.DaXoaTam = FALSE
         WHERE bkt.TrangThai = 'DaXuatBan' AND bkt.MaNN = 'en' AND bkt.TieuDe ILIKE $1
         GROUP BY bkt.MaBKT
         ORDER BY (bkt.TieuDe ILIKE $2) DESC, bkt.CapDo, bkt.MaBKT
         LIMIT $3`,
        [contains, prefix, limit]
      ),
    ]);

    return { vocab: vocab.rows, grammar: grammar.rows, reading: reading.rows, exams: exams.rows };
  },

  // Lấy ngẫu nhiên 2 câu mỗi cấp.
  async getPlacementQuestions(perLevel = 2) {
    const { rows } = await pool.query(
      `WITH picked AS (
         SELECT MaCH, CapDo, NoiDungCH,
                ROW_NUMBER() OVER (PARTITION BY CapDo ORDER BY random()) AS rn
         FROM CAU_HOI ch
         WHERE ch.MaNN = 'en' AND ch.DaXoaTam = FALSE
           AND (SELECT COUNT(*) FROM PHUONG_AN p WHERE p.MaCH = ch.MaCH) = 4
           AND EXISTS (SELECT 1 FROM PHUONG_AN p WHERE p.MaCH = ch.MaCH AND p.LaDapAnDung)
       )
       SELECT q.MaCH AS id, q.CapDo AS level, q.NoiDungCH AS stem,
              json_agg(json_build_object('id', pa.MaPA, 'order', pa.ThuTu, 'text', pa.NoiDungPA)
                       ORDER BY pa.ThuTu) AS options
       FROM picked q
       JOIN PHUONG_AN pa ON pa.MaCH = q.MaCH
       WHERE q.rn <= $1
       GROUP BY q.MaCH, q.CapDo, q.NoiDungCH
       ORDER BY q.CapDo, q.MaCH`,
      [perLevel]
    );
    if (rows.length !== CEFR.length * perLevel) {
      throw httpError(503, 'Ngân hàng câu hỏi chưa đủ cho bài xếp lớp (cần 2 câu mỗi cấp A1–B2).');
    }
    return rows;
  },

  // Chấm ở server. Chỉ trả số câu đúng theo cấp, không trả đáp án đúng.
  async gradePlacement(questionIds, answers) {
    const { rows } = await pool.query(
      `SELECT ch.MaCH AS id, ch.CapDo AS level, pa.MaPA AS correct_option_id
       FROM CAU_HOI ch
       JOIN PHUONG_AN pa ON pa.MaCH = ch.MaCH AND pa.LaDapAnDung = TRUE
       WHERE ch.MaCH = ANY($1::int[])`,
      [questionIds]
    );

    const byLevel = CEFR.map((level) => ({ level, correct: 0, total: 0 }));
    for (const row of rows) {
      const bucket = byLevel.find((x) => x.level === row.level);
      bucket.total += 1;
      if (Number(answers[row.id]) === row.correct_option_id) bucket.correct += 1;
    }

    // Cấp thấp nhất chưa đúng trọn 2/2; đúng hết thì B2
    const recommended = byLevel.find((x) => x.correct < x.total)?.level || 'B2';
    return {
      byLevel,
      correct: byLevel.reduce((sum, x) => sum + x.correct, 0),
      total: rows.length,
      recommended,
    };
  },

  // Idempotent: bấm nhiều lần vẫn là "đã lưu" (khác toggleSaveVocab)
  async bookmarkVocab(email, { vocabId, word }) {
    const learner = await requireLearner(email);
    const { rows: found } = await pool.query(
      `SELECT t.MaTV AS id, t.TuGoc AS word
       FROM TU_VUNG t
       JOIN BO_TU_VUNG b ON b.MaBo = t.MaBo
       WHERE t.DaXoaTam = FALSE AND b.TrangThai = 'DaXuatBan' AND b.MaNN = 'en'
         AND ${vocabId ? 't.MaTV = $1' : 'LOWER(t.TuGoc) = LOWER($1)'}
       ORDER BY b.CapDo, t.MaTV
       LIMIT 1`,
      [vocabId || word]
    );
    if (!found.length) throw httpError(404, 'Từ này chưa có trong kho từ vựng nên chưa lưu được.');

    await pool.query(
      `INSERT INTO TIEN_DO_TU_VUNG_SM2 (MaND, MaTV, DaLuu)
       VALUES ($1, $2, TRUE)
       ON CONFLICT (MaND, MaTV) DO UPDATE SET DaLuu = TRUE`,
      [learner.mand, found[0].id]
    );
    return { ...found[0], saved: true };
  },
};
