// UC-25 Backend Study Reminder Timer Scheduler
// Periodically checks NGUOI_HOC.GioNhac vs HOAT_DONG_NGAY & enforces max 2 reminders/day in THONG_BAO_NHAC_NHO.
import { pool } from '../db/pool.js';

const MAX_REMINDERS_PER_DAY = 2;

/**
 * Checks eligible learners and writes due reminder notifications to THONG_BAO_NHAC_NHO.
 * - Normal mode (scheduled every 60s): matches learners whose GioNhac <= current local HH:MM
 *   and haven't received a reminder in the last 25 minutes.
 * - Test/Admin mode (`forceEmail`): checks that specific learner regardless of clock time
 *   while still strictly enforcing `BatNhacNho = TRUE`, `missingMinutes > 0`, and `<= 2/day` (UC-25).
 */
export async function runStudyReminderSweep({ forceEmail = null } = {}) {
  const params = [MAX_REMINDERS_PER_DAY];
  let emailFilter = '';
  if (forceEmail) {
    params.push(String(forceEmail).trim().toLowerCase());
    emailFilter = `AND LOWER(nd.Email) = $${params.length}`;
  } else {
    emailFilter = `AND nh.GioNhac <= CURRENT_TIME
      AND NOT EXISTS (
        SELECT 1 FROM THONG_BAO_NHAC_NHO recent
        WHERE recent.MaND = nh.MaND
          AND recent.ThoiDiemGui >= CURRENT_TIMESTAMP - INTERVAL '25 minutes'
      )`;
  }

  const { rows: dueLearners } = await pool.query(
    `SELECT nh.MaND, nd.Email, nh.MucTieuPhut, nh.GioNhac,
            COALESCE(hd.SoPhutHoc, 0)::int AS learned_today,
            (
              SELECT COUNT(*)::int FROM THONG_BAO_NHAC_NHO tb
              WHERE tb.MaND = nh.MaND AND tb.ThoiDiemGui::date = CURRENT_DATE
            ) AS sent_today
     FROM NGUOI_HOC nh
     JOIN NGUOI_DUNG nd ON nd.MaND = nh.MaND
     LEFT JOIN HOAT_DONG_NGAY hd ON hd.MaND = nh.MaND AND hd.NgayHoc = CURRENT_DATE
     WHERE nd.TrangThai = 'HoatDong'
       AND nh.BatNhacNho = TRUE
       AND COALESCE(hd.SoPhutHoc, 0) < nh.MucTieuPhut
       AND (
         SELECT COUNT(*) FROM THONG_BAO_NHAC_NHO tb
         WHERE tb.MaND = nh.MaND AND tb.ThoiDiemGui::date = CURRENT_DATE
       ) < $1
       ${emailFilter}`,
    params
  );

  const inserted = [];
  for (const row of dueLearners) {
    const missing = Math.max(1, Number(row.muctieuphut) - Number(row.learned_today));
    const msg = `Đến giờ học (${String(row.gionhac).slice(0, 5)}): bạn còn thiếu ${missing} phút để hoàn thành mục tiêu hôm nay!`;
    const { rows } = await pool.query(
      `INSERT INTO THONG_BAO_NHAC_NHO (MaND, NoiDung, PhutConThieu, ThoiDiemGui)
       VALUES ($1, $2, $3, CURRENT_TIMESTAMP)
       RETURNING MaTB AS id, MaND AS user_id, NoiDung AS message, PhutConThieu AS missing_minutes`,
      [row.mand, msg, missing]
    );
    inserted.push(rows[0]);
  }

  return { checked: dueLearners.length, created: inserted.length, items: inserted };
}
