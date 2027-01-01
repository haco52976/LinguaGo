// Admin UX display helpers: eliminate redundant CEFR level repetition & internal DB jargon

export const SKILL_LABELS: Record<string, string> = {
  NguPhap: 'Ngữ pháp',
  DocHieu: 'Đọc hiểu',
  Nghe: 'Nghe hiểu',
  Viet: 'Luyện viết',
  Noi: 'Luyện nói',
};

export const TARGET_TYPE_LABELS: Record<string, string> = {
  KhoaHoc: 'Khóa học',
  BaiHoc: 'Bài học',
  BoTuVung: 'Bộ từ vựng',
  TuVung: 'Từ vựng',
  BaiKiemTra: 'Đề kiểm tra',
  CauHoi: 'Câu hỏi',
  NguoiDung: 'Người dùng',
};

export const ACTION_TYPE_LABELS: Record<string, string> = {
  Them: 'Thêm mới',
  Sua: 'Cập nhật',
  XoaTam: 'Xóa tạm',
  KhoiPhuc: 'Khôi phục',
  XoaHan: 'Xóa vĩnh viễn',
  XuatBan: 'Xuất bản',
};

export const EXAM_TYPE_LABELS: Record<string, string> = {
  DayDu: 'Đề đầy đủ',
  QuizNhanh: 'Quiz nhanh',
};

/**
 * Strip redundant CEFR level tag ("TOEIC B1 · ", "CEFR B1 · ") when a level badge is already rendered.
 * e.g. "TOEIC B1 · Thảo luận & Đàm phán" -> "Thảo luận & Đàm phán"
 */
export function cleanCourseTitle(title: string, level?: string): string {
  const lv = (level || '').trim().toUpperCase();
  if (!lv) return title;
  const rx = new RegExp(`^(?:TOEIC|CEFR)\\s+${lv}\\s*[·•:\\-–]\\s*`, 'i');
  return title.replace(rx, '').trim() || title;
}

/**
 * Strip redundant level markers in lesson titles when the CEFR column is already shown.
 * e.g. "CEFR A1 #01 · Greetings" -> "#01 · Greetings", "Email Policy (B1)" -> "Email Policy"
 */
export function cleanLessonTitle(title: string, level?: string): string {
  const lv = (level || '').trim().toUpperCase();
  if (!lv) return title;
  let out = title
    .replace(new RegExp(`^(?:CEFR|TOEIC)\\s+${lv}\\s+`, 'i'), '')
    .replace(new RegExp(`\\s*\\(${lv}\\)\\s*$`, 'i'), '')
    .replace(new RegExp(`\\s*[·•:\\-–]\\s*${lv}$`, 'i'), '')
    .trim();
  return out || title;
}

/**
 * Strip redundant CEFR level inside deck titles when CEFR column is already shown.
 * e.g. "Từ vựng Công sở & Giao tiếp A1 · Phần 01" -> "Từ vựng Công sở & Giao tiếp · Phần 01"
 */
export function cleanDeckTitle(title: string, level?: string): string {
  const lv = (level || '').trim().toUpperCase();
  if (!lv) return title;
  const out = title
    .replace(new RegExp(`\\s+${lv}(?=\\s*[·•\\-–]|$)`, 'gi'), '')
    .replace(new RegExp(`\\s*\\(${lv}\\)`, 'gi'), '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return out || title;
}

export function extractApiError(err: unknown, fallback: string): string {
  if (err && typeof err === 'object') {
    const e = err as { response?: { data?: { error?: string } }; message?: string };
    if (e.response?.data?.error) return e.response.data.error;
    if (e.message && !e.message.startsWith('Request failed')) return e.message;
  }
  return fallback;
}
