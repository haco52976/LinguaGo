import type { LanguageSpace, LearningUnit, QuestionItem } from '@/types/linguago';

export interface PgTestItem {
  id: number;
  title: string;
  level: string;
  test_type: string;
  duration_mins: number;
  question_count: number;
  attempts_count: number;
  best_score: number | null;
}

export interface PgHistoryItem {
  attempt_id: number;
  test_id: number;
  test_title: string;
  level: string;
  correct_count: number;
  score10: number;
  grade: string;
  submitted_at: string;
}

export interface ExamBriefingTarget {
  source: 'pg' | 'local';
  id: string;
  title: string;
  level: string;
  categoryLabel: string;
  questionCount: number;
  durationMins: number;
  passScore: number;
  hasAudio?: boolean;
  fromParam?: string;
}

export interface LocalTestSpec {
  id: string;
  category: string;
  badge: string;
  title: string;
  level: string;
  durationMins: number;
  sourceLabel: string;
  questions: QuestionItem[];
  unit: LearningUnit | null;
  passScore: number;
}

export const GRADE_LABEL: Record<string, string> = {
  Gioi: 'Giỏi',
  Kha: 'Khá',
  TrungBinh: 'Trung bình',
  CanOn: 'Cần ôn tập',
};

export function scoreTone(score10: number | null | undefined): 'success' | 'primary' | 'warning' | 'danger' | 'neutral' {
  if (score10 === null || score10 === undefined) return 'neutral';
  if (score10 >= 8) return 'success';
  if (score10 >= 6.5) return 'primary';
  if (score10 >= 5) return 'warning';
  return 'danger';
}

export function cefrPillClass(level: string): string {
  const lv = String(level || '').toUpperCase();
  if (lv === 'A1') return 'as-cefr-pill lv-A1';
  if (lv === 'A2') return 'as-cefr-pill lv-A2';
  if (lv === 'B1') return 'as-cefr-pill lv-B1';
  if (lv === 'B2') return 'as-cefr-pill lv-B2';
  return 'as-cefr-pill lv-ALL';
}

export function resolveLocalTestSpec(testId: string, pub: LanguageSpace): LocalTestSpec | null {
  if (testId === 'quick5') {
    return {
      id: 'quick5',
      category: 'quick5',
      badge: 'Quiz phản xạ 5 câu',
      title: 'Quiz phản xạ nhanh 5 câu tổng hợp',
      level: 'A1–B2',
      durationMins: 3,
      sourceLabel: 'Tổng hợp A1–B2',
      questions: pub.questions.slice(0, 5),
      unit: null,
      passScore: 6.0,
    };
  }
  if (testId.startsWith('unit-')) {
    const uid = testId.replace('unit-', '');
    const u = pub.units.find(x => x.id === uid);
    if (u) {
      let qs = (u.checkpoint?.questionIds || [])
        .map(id => pub.questions.find(q => q.id === id))
        .filter((q): q is QuestionItem => Boolean(q));
      if (!qs.length) qs = pub.questions.filter(q => q.level === u.level);
      return {
        id: testId,
        category: 'unit_checkpoint',
        badge: `Cột mốc ${u.code} · ${u.level}`,
        title: u.checkpoint?.title || `Kiểm tra Cột mốc ${u.code}`,
        level: u.level,
        durationMins: Math.max(5, Math.ceil(qs.length * 1.2)),
        sourceLabel: `Lộ trình ${u.level} › ${u.code}`,
        questions: qs,
        unit: u,
        passScore: u.checkpoint?.passScore || 6.5,
      };
    }
  }
  if (testId.startsWith('skill-')) {
    const parts = testId.split('-');
    const skKey = parts[1];
    const lv = parts[2] || 'ALL';
    const mapName: Record<string, string> = {
      vocab: 'Từ vựng',
      grammar: 'Ngữ pháp',
      reading: 'Đọc hiểu',
      listening: 'Nghe hiểu',
    };
    const skName = mapName[skKey] || 'Ngữ pháp';
    let qs = pub.questions.filter(q => q.skill === skName && (lv === 'ALL' || q.level === lv));
    if (!qs.length) qs = pub.questions.filter(q => q.skill === skName);
    return {
      id: testId,
      category: 'skill_test',
      badge: `Kỹ năng ${skName} · ${lv === 'ALL' ? 'A1–B2' : lv}`,
      title: `Kiểm tra chuyên sâu: ${skName} (${lv === 'ALL' ? 'Tổng hợp A1–B2' : `CEFR ${lv}`})`,
      level: lv === 'ALL' ? 'A1–B2' : lv,
      durationMins: Math.max(5, Math.ceil(qs.length * 1.2)),
      sourceLabel: `Kỹ năng ${skName}`,
      questions: qs,
      unit: null,
      passScore: 6.5,
    };
  }
  if (testId.startsWith('cefr-')) {
    const lv = testId.replace('cefr-', '').toUpperCase();
    const qs = pub.questions.filter(q => q.level === lv);
    const list = qs.length ? qs : pub.questions.slice(0, 6);
    return {
      id: testId,
      category: 'level_full',
      badge: `Tổng hợp CEFR ${lv}`,
      title: `Đề thi Tổng hợp trình độ CEFR ${lv}`,
      level: lv,
      durationMins: Math.max(6, Math.ceil(list.length * 1.2)),
      sourceLabel: `Tổng hợp toàn cấp độ ${lv}`,
      questions: list,
      unit: null,
      passScore: 6.5,
    };
  }
  return null;
}
