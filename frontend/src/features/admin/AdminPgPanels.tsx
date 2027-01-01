import React, { useCallback, useEffect, useState } from 'react';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import {
  ACTION_TYPE_LABELS,
  EXAM_TYPE_LABELS,
  SKILL_LABELS,
  TARGET_TYPE_LABELS,
  cleanCourseTitle,
  cleanLessonTitle,
  extractApiError,
} from '@/features/admin/adminFormatters';
import {
  type AdminExamItem,
  type AdminSystemDiagnostics,
  type AdminUserSummary,
  linguagoApi,
} from '@/services/linguagoApi';

interface PgCourse {
  id: number;
  level: string;
  title: string;
  description: string;
  status: string;
  lesson_count: number;
  published_count: number;
  draft_count: number;
  grammar_count: number;
  reading_count: number;
  listening_count: number;
  writing_count: number;
  speaking_count: number;
}

interface PgLesson {
  id: number;
  course_id: number;
  level: string;
  course_title: string;
  title: string;
  skill: string;
  sort_order: number;
  status: 'DaXuatBan' | 'Nhap';
  audio_url?: string | null;
  is_structured_json?: boolean;
  preview: string;
}

interface PgQuestion {
  id: number;
  level: string;
  skill: string;
  stem: string;
  explanation: string | null;
  audio_url?: string | null;
  exam_count?: number;
  answer_count?: number;
  options: Array<{ id: number; ord: number; text: string; is_correct: boolean }>;
}

interface PgUser {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  auth_provider: string;
  level: string | null;
  daily_goal_min: number | null;
  streak: number;
  total_minutes: number;
  total_cards: number;
  exam_count: number;
  avg_score: number | null;
  last_active: string | null;
  is_test_account: boolean;
  created_at: string;
}

interface PgAudit {
  id: number;
  actor: string;
  target_type: string;
  target_id: number;
  action_type: string;
  action: string;
  time: string;
}

// =========================================================================
// TAB: COURSES & LESSONS (UC-11 + BR-06 6s Undo + NFR-07 Audit)
// =========================================================================
export function AdminPgLessonsPanel({
  onChanged,
  initialLevel = 'ALL',
  initialStatus = 'ALL',
}: {
  onChanged?: () => void;
  initialLevel?: string;
  initialStatus?: string;
}) {
  const { openModal, closeModal, showToast } = useApp();
  const [courses, setCourses] = useState<PgCourse[]>([]);
  const [items, setItems] = useState<PgLesson[]>([]);
  const [level, setLevel] = useState(initialLevel);
  const [skill, setSkill] = useState('ALL');
  const [status, setStatus] = useState(initialStatus);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLevel(initialLevel);
    setPage(1);
  }, [initialLevel]);

  useEffect(() => {
    setStatus(initialStatus);
    setPage(1);
  }, [initialStatus]);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [search]);

  const loadCourses = useCallback(async () => {
    try {
      const cRes = await linguagoApi.adminPgCourses();
      setCourses(cRes.items);
    } catch {
      // handled in loadLessons toast
    }
  }, []);

  const loadLessons = useCallback(async () => {
    setLoading(true);
    try {
      const lRes = await linguagoApi.adminPgListLessons({
        level,
        skill,
        status,
        q: debouncedSearch,
        page,
        limit: 15,
      });
      setItems(lRes.items);
      setTotal(lRes.pagination.total);
      setTotalPages(lRes.pagination.totalPages);
    } catch {
      showToast('Không thể tải danh sách bài học từ máy chủ.');
    } finally {
      setLoading(false);
    }
  }, [level, skill, status, debouncedSearch, page, showToast]);

  useEffect(() => {
    void loadCourses();
  }, [loadCourses]);

  useEffect(() => {
    void loadLessons();
  }, [loadLessons]);

  const refreshAll = async () => {
    await Promise.all([loadCourses(), loadLessons()]);
    onChanged?.();
  };

  const handleToggleStatus = async (item: PgLesson) => {
    try {
      const updated = await linguagoApi.adminPgToggleLessonStatus(item.id);
      await refreshAll();
      showToast(`Đã chuyển "${cleanLessonTitle(item.title, item.level)}" sang ${updated.status === 'DaXuatBan' ? 'Đã xuất bản' : 'Bản nháp'}.`);
    } catch (err) {
      showToast(extractApiError(err, 'Không thể đổi trạng thái bài học.'));
    }
  };

  const handleSoftDelete = async (item: PgLesson) => {
    try {
      await linguagoApi.adminPgSoftDeleteLesson(item.id);
      await refreshAll();
      showToast(`Đã xóa tạm bài học "${cleanLessonTitle(item.title, item.level)}" (6 giây để hoàn tác)`, {
        seconds: 6,
        undoFn: async () => {
          await linguagoApi.adminPgUndoSoftDeleteLesson(item.id);
          await refreshAll();
          showToast(`Đã khôi phục bài học "${cleanLessonTitle(item.title, item.level)}"!`);
        },
      });
    } catch (err) {
      showToast(extractApiError(err, 'Không thể xóa bài học.'));
    }
  };

  const openLessonModal = (editItem?: PgLesson) => {
    const isEdit = Boolean(editItem);

    function LessonModalForm() {
      const [modalSkill, setModalSkill] = useState(editItem?.skill || 'NguPhap');
      const [saving, setSaving] = useState(false);

      const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const title = String(fd.get('title') || '').trim();
        if (!title) return;
        setSaving(true);
        try {
          await linguagoApi.adminPgUpsertLesson({
            id: editItem?.id,
            level: String(fd.get('level') || 'A1'),
            title,
            skill: modalSkill,
            content: String(fd.get('content') || ''),
            status: String(fd.get('status') || 'DaXuatBan'),
            audioUrl: String(fd.get('audioUrl') || '').trim() || undefined,
          });
          closeModal();
          await refreshAll();
          showToast(isEdit ? `Đã cập nhật bài học "${title}"!` : `Đã thêm bài học "${title}"!`);
        } catch (err) {
          showToast(extractApiError(err, 'Không thể lưu bài học.'));
        } finally {
          setSaving(false);
        }
      };

      return (
        <form className="col" style={{ gap: 14 }} onSubmit={handleSubmit}>
          <div className="row between" style={{ flexWrap: 'nowrap', alignItems: 'center', gap: 10 }}>
            <h3 style={{ margin: 0 }}>{isEdit ? `Chỉnh sửa bài học #${editItem?.id}` : 'Thêm bài học mới'}</h3>
            <button type="button" className="btn btn-ghost btn-icon" style={{ flexShrink: 0 }} onClick={closeModal} aria-label="Đóng">
              <Icon name="x" size={17} />
            </button>
          </div>
          <div className="field">
            <label>Tiêu đề bài học *</label>
            <input name="title" className="input" defaultValue={editItem?.title || ''} required />
          </div>
          <div className="grid-3">
            <div className="field">
              <label>Cấp độ CEFR</label>
              <select name="level" className="select" defaultValue={editItem?.level || (level !== 'ALL' ? level : 'A1')} disabled={isEdit}>
                {['A1', 'A2', 'B1', 'B2'].map((lv) => (
                  <option key={lv} value={lv}>{lv}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Kỹ năng</label>
              <select name="skill" className="select" value={modalSkill} onChange={(e) => setModalSkill(e.target.value)}>
                {Object.entries(SKILL_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Trạng thái</label>
              <select name="status" className="select" defaultValue={editItem?.status || 'DaXuatBan'}>
                <option value="DaXuatBan">Đã xuất bản</option>
                <option value="Nhap">Bản nháp</option>
              </select>
            </div>
          </div>
          {(modalSkill === 'Nghe' || Boolean(editItem?.audio_url)) && (
            <div className="field">
              <label>Đường dẫn Audio {editItem?.audio_url ? '(bảo toàn tệp hiện có nếu giữ nguyên)' : '(tùy chọn, vd: /media/listening/...)'}</label>
              <input name="audioUrl" className="input mono" defaultValue={editItem?.audio_url || ''} placeholder="/media/listening/..." />
            </div>
          )}
          <div className="field">
            <label>
              Nội dung bài học {isEdit ? '(để trống nếu giữ nguyên nội dung gốc)' : '*'}
            </label>
            {isEdit && editItem?.is_structured_json && (
              <span className="muted" style={{ fontSize: '0.78rem' }}>
                Bài học đang dùng cấu trúc dữ liệu chuẩn (từ vựng/câu hỏi đi kèm). Nếu nhập văn bản mới, hệ thống tự động cập nhật phần tóm tắt/đoạn văn mà không làm mất cấu trúc.
              </span>
            )}
            <textarea name="content" className="textarea" rows={4} placeholder="Nhập nội dung bài học..." required={!isEdit} />
          </div>
          <div className="row between">
            <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Đang lưu...' : isEdit ? 'Lưu thay đổi' : 'Tạo bài học'}</button>
          </div>
        </form>
      );
    }

    openModal(<LessonModalForm />);
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* Interactive CEFR Course Filter Cards (zero duplicated CEFR prefix + exact 5-skill sum) */}
      <div className="grid-4">
        {courses.map((c) => {
          const isSelected = level === c.level;
          const extraSkills: string[] = [];
          if (c.writing_count > 0) extraSkills.push(`Viết: ${c.writing_count}`);
          if (c.speaking_count > 0) extraSkills.push(`Nói: ${c.speaking_count}`);
          return (
            <button
              key={c.id}
              type="button"
              className={`card subtle adm-course-card col ${isSelected ? 'active' : ''}`}
              onClick={() => {
                setLevel(isSelected ? 'ALL' : c.level);
                setPage(1);
              }}
              aria-pressed={isSelected}
            >
              <div className="row between" style={{ width: '100%' }}>
                <span className="badge primary">{c.level}</span>
                <div className="row" style={{ gap: 6 }}>
                  {c.draft_count > 0 && <span className="badge warning">{c.draft_count} nháp</span>}
                  <span className="badge success">{c.lesson_count} bài</span>
                </div>
              </div>
              <strong style={{ fontSize: '0.94rem', textAlign: 'left' }}>
                {cleanCourseTitle(c.title, c.level)}
              </strong>
              <span className="muted" style={{ fontSize: '0.78rem', textAlign: 'left', lineHeight: 1.45 }}>
                Ngữ pháp: {c.grammar_count} · Đọc: {c.reading_count} · Nghe: {c.listening_count}
                {extraSkills.length > 0 ? ` · ${extraSkills.join(' · ')}` : ''}
              </span>
            </button>
          );
        })}
      </div>

      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="row wrap" style={{ gap: 8 }}>
          <input
            className="input"
            style={{ width: 240 }}
            placeholder="Tìm tiêu đề bài học..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select"
            style={{ width: 132 }}
            value={level}
            onChange={(e) => { setLevel(e.target.value); setPage(1); }}
          >
            <option value="ALL">Mọi CEFR</option>
            {['A1', 'A2', 'B1', 'B2'].map((lv) => (
              <option key={lv} value={lv}>{lv}</option>
            ))}
          </select>
          <select
            className="select"
            style={{ width: 152 }}
            value={skill}
            onChange={(e) => { setSkill(e.target.value); setPage(1); }}
          >
            <option value="ALL">Mọi kỹ năng</option>
            {Object.entries(SKILL_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          <select
            className="select"
            style={{ width: 168 }}
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          >
            <option value="ALL">Mọi trạng thái</option>
            <option value="DaXuatBan">Đã xuất bản</option>
            <option value="Nhap">Bản nháp</option>
          </select>
          <span className="badge neutral">{total} bài học</span>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => openLessonModal()}>
          <Icon name="plus" size={14} /> Thêm bài học
        </button>
      </div>

      <div className="tbl-wrap">
        <table className="data-tbl">
          <thead>
            <tr>
              <th style={{ width: 70 }}>ID</th>
              <th>Tiêu đề bài học</th>
              <th style={{ width: 120 }}>Kỹ năng</th>
              <th style={{ width: 84 }}>Cấp độ</th>
              <th style={{ width: 132 }}>Trạng thái</th>
              <th style={{ textAlign: 'right', width: 168 }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 28 }} className="muted">Đang tải danh sách bài học...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 28 }} className="muted">Không có bài học phù hợp.</td></tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  <td data-label="ID" className="mono muted">#{item.id}</td>
                  <td data-label="Tiêu đề" style={{ fontWeight: 600 }}>
                    {cleanLessonTitle(item.title, item.level)}
                  </td>
                  <td data-label="Kỹ năng">
                    <span className="badge neutral">{SKILL_LABELS[item.skill] || item.skill}</span>
                  </td>
                  <td data-label="Cấp độ">
                    <span className="badge primary">{item.level}</span>
                  </td>
                  <td data-label="Trạng thái">
                    <button
                      type="button"
                      className={`badge ${item.status === 'DaXuatBan' ? 'success' : 'warning'}`}
                      style={{ cursor: 'pointer', border: 0 }}
                      onClick={() => void handleToggleStatus(item)}
                      title="Bấm để đổi trạng thái Xuất bản / Bản nháp"
                    >
                      {item.status === 'DaXuatBan' ? 'Đã xuất bản' : 'Bản nháp'}
                    </button>
                  </td>
                  <td data-label="Thao tác" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => openLessonModal(item)}>Sửa</button>
                      <button className="btn btn-danger btn-sm" onClick={() => void handleSoftDelete(item)}>Xóa tạm</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="row between wrap" style={{ gap: 10 }}>
        <span className="muted" style={{ fontSize: '0.84rem' }}>Trang {page} / {totalPages} · {total} bài học</span>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>← Trước</button>
          <button className="btn btn-secondary btn-sm" disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Tiếp →</button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// TAB: QUESTION BANK & EXAMS (UC-13 + BR-02 + BR-06 6s Undo)
// =========================================================================
export function AdminPgQuestionsPanel({ onChanged }: { onChanged?: () => void }) {
  const { openModal, closeModal, showToast } = useApp();
  const [subTab, setSubTab] = useState<'questions' | 'exams'>('questions');

  // Questions state
  const [items, setItems] = useState<PgQuestion[]>([]);
  const [level, setLevel] = useState('ALL');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  // Exams state
  const [exams, setExams] = useState<AdminExamItem[]>([]);
  const [examLevel, setExamLevel] = useState('ALL');
  const [examsLoading, setExamsLoading] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [search]);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await linguagoApi.adminPgListQuestions({ level, q: debouncedSearch, page, limit: 15 });
      setItems(res.items);
      setTotal(res.pagination.total);
      setTotalPages(res.pagination.totalPages);
    } catch {
      showToast('Không thể tải ngân hàng câu hỏi.');
    } finally {
      setLoading(false);
    }
  }, [level, debouncedSearch, page, showToast]);

  const loadExams = useCallback(async () => {
    setExamsLoading(true);
    try {
      const res = await linguagoApi.adminPgListExams({ level: examLevel });
      setExams(res.items || []);
    } catch {
      showToast('Không thể tải danh sách đề thi.');
    } finally {
      setExamsLoading(false);
    }
  }, [examLevel, showToast]);

  useEffect(() => {
    void loadQuestions();
  }, [loadQuestions]);

  useEffect(() => {
    void loadExams();
  }, [loadExams]);

  const handleSoftDelete = async (item: PgQuestion) => {
    try {
      await linguagoApi.adminPgSoftDeleteQuestion(item.id);
      await loadQuestions();
      onChanged?.();
      showToast(`Đã xóa tạm câu hỏi #${item.id} (6 giây để hoàn tác)`, {
        seconds: 6,
        undoFn: async () => {
          await linguagoApi.adminPgUndoSoftDeleteQuestion(item.id);
          await loadQuestions();
          onChanged?.();
          showToast(`Đã khôi phục câu hỏi #${item.id}!`);
        },
      });
    } catch (err) {
      showToast(extractApiError(err, 'Không thể xóa câu hỏi.'));
    }
  };

  const handleToggleExam = async (exam: AdminExamItem) => {
    try {
      const res = await linguagoApi.adminPgToggleExamStatus(exam.id);
      await loadExams();
      onChanged?.();
      showToast(`Đã chuyển đề "${exam.title}" sang ${res.status === 'DaXuatBan' ? 'Đã xuất bản' : 'Bản nháp'}.`);
    } catch (err) {
      showToast(extractApiError(err, 'Không thể đổi trạng thái đề thi.'));
    }
  };

  const openQuestionModal = (editItem?: PgQuestion) => {
    const isEdit = Boolean(editItem);
    const defaultCorrectIdx = editItem ? Math.max(0, editItem.options.findIndex((o) => o.is_correct)) : 0;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const stem = String(fd.get('stem') || '').trim();
      const correctIdx = Number(fd.get('correctIdx') || 0);
      const options = [0, 1, 2, 3].map((i) => ({
        text: String(fd.get(`opt${i}`) || '').trim(),
        isCorrect: i === correctIdx,
      }));
      if (!stem || options.some((o) => !o.text)) {
        showToast('Vui lòng nhập đầy đủ câu hỏi và cả 4 phương án A, B, C, D.');
        return;
      }
      try {
        await linguagoApi.adminPgUpsertQuestion({
          id: editItem?.id,
          level: String(fd.get('level') || 'A2'),
          skill: editItem?.skill || 'NguPhap',
          stem,
          explanation: String(fd.get('explanation') || '').trim(),
          options,
        });
        closeModal();
        await loadQuestions();
        onChanged?.();
        showToast(isEdit ? `Đã cập nhật câu hỏi #${editItem?.id}!` : 'Đã thêm câu hỏi mới vào ngân hàng đề!');
      } catch (err) {
        showToast(extractApiError(err, 'Không thể lưu câu hỏi.'));
      }
    };

    openModal(
      <form className="col" style={{ gap: 12 }} onSubmit={handleSubmit}>
        <div className="row between">
          <h3>{isEdit ? `Sửa câu hỏi #${editItem?.id}` : 'Thêm câu hỏi mới (4 phương án)'}</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal} aria-label="Đóng">
            <Icon name="x" size={17} />
          </button>
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Cấp độ CEFR</label>
            <select name="level" className="select" defaultValue={editItem?.level || 'A2'}>
              {['A1', 'A2', 'B1', 'B2'].map((lv) => (
                <option key={lv} value={lv}>{lv}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Đáp án đúng duy nhất</label>
            <select name="correctIdx" className="select" defaultValue={defaultCorrectIdx}>
              {['A', 'B', 'C', 'D'].map((ch, idx) => (
                <option key={ch} value={idx}>Phương án {ch}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label>Nội dung câu hỏi *</label>
          <textarea name="stem" className="textarea" rows={2} defaultValue={editItem?.stem || ''} required />
        </div>
        <div className="grid-2">
          {['A', 'B', 'C', 'D'].map((ch, idx) => (
            <div className="field" key={ch}>
              <label>Phương án {ch} *</label>
              <input name={`opt${idx}`} className="input" defaultValue={editItem?.options[idx]?.text || ''} required />
            </div>
          ))}
        </div>
        <div className="field">
          <label>Giải thích đáp án</label>
          <input name="explanation" className="input" defaultValue={editItem?.explanation || ''} />
        </div>
        <div className="row between">
          <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button type="submit" className="btn btn-primary">{isEdit ? 'Lưu thay đổi' : 'Lưu câu hỏi'}</button>
        </div>
      </form>
    );
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="adm-seg-group" role="tablist" aria-label="Chuyển đổi câu hỏi và đề thi">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'questions'}
            className={`adm-seg-btn ${subTab === 'questions' ? 'active' : ''}`}
            onClick={() => setSubTab('questions')}
          >
            Ngân hàng câu hỏi ({total.toLocaleString()})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'exams'}
            className={`adm-seg-btn ${subTab === 'exams' ? 'active' : ''}`}
            onClick={() => setSubTab('exams')}
          >
            Bộ đề kiểm tra ({exams.length})
          </button>
        </div>

        {subTab === 'questions' && (
          <button className="btn btn-primary btn-sm" onClick={() => openQuestionModal()}>
            <Icon name="plus" size={14} /> Thêm câu hỏi
          </button>
        )}
      </div>

      {subTab === 'questions' ? (
        <>
          <div className="row wrap" style={{ gap: 8 }}>
            <input
              className="input"
              style={{ width: 280 }}
              placeholder="Tìm nội dung câu hỏi hoặc giải thích..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="select"
              style={{ width: 132 }}
              value={level}
              onChange={(e) => { setLevel(e.target.value); setPage(1); }}
            >
              <option value="ALL">Mọi CEFR</option>
              {['A1', 'A2', 'B1', 'B2'].map((lv) => (
                <option key={lv} value={lv}>{lv}</option>
              ))}
            </select>
            <span className="badge neutral">{total.toLocaleString()} câu hỏi</span>
          </div>

          <div className="tbl-wrap">
            <table className="data-tbl">
              <thead>
                <tr>
                  <th style={{ width: 70 }}>ID</th>
                  <th style={{ width: 120 }}>Cấp độ / Kỹ năng</th>
                  <th>Câu hỏi &amp; 4 phương án</th>
                  <th style={{ width: 180 }}>Đáp án đúng</th>
                  <th style={{ textAlign: 'right', width: 168 }}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 28 }} className="muted">Đang tải câu hỏi...</td></tr>
                ) : items.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 28 }} className="muted">Không tìm thấy câu hỏi phù hợp.</td></tr>
                ) : (
                  items.map((item) => {
                    const ans = item.options.find((o) => o.is_correct);
                    return (
                      <tr key={item.id}>
                        <td data-label="ID" className="mono muted">#{item.id}</td>
                        <td data-label="Cấp độ">
                          <div className="row wrap" style={{ gap: 4 }}>
                            <span className="badge primary">{item.level}</span>
                            <span className="badge neutral">{SKILL_LABELS[item.skill] || item.skill}</span>
                            {(item.exam_count || 0) > 0 && (
                              <span className="badge warning" title="Đang gắn trong đề kiểm tra">
                                {item.exam_count} đề
                              </span>
                            )}
                          </div>
                        </td>
                        <td data-label="Câu hỏi">
                          <div style={{ fontWeight: 600 }}>{item.stem}</div>
                          <div className="muted" style={{ fontSize: '0.78rem', marginTop: 3 }}>
                            {item.options.map((o, i) => `${['A', 'B', 'C', 'D'][i]}. ${o.text}`).join(' · ')}
                          </div>
                        </td>
                        <td data-label="Đáp án đúng">
                          <span className="badge success">{ans?.text || '—'}</span>
                        </td>
                        <td data-label="Thao tác" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                          <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
                            <button className="btn btn-ghost btn-sm" onClick={() => openQuestionModal(item)}>Sửa</button>
                            <button className="btn btn-danger btn-sm" onClick={() => void handleSoftDelete(item)}>Xóa tạm</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="row between wrap" style={{ gap: 10 }}>
            <span className="muted" style={{ fontSize: '0.84rem' }}>Trang {page} / {totalPages} · {total.toLocaleString()} câu hỏi</span>
            <div className="row" style={{ gap: 8 }}>
              <button className="btn btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>← Trước</button>
              <button className="btn btn-secondary btn-sm" disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Tiếp →</button>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="row wrap" style={{ gap: 8 }}>
            <select
              className="select"
              style={{ width: 132 }}
              value={examLevel}
              onChange={(e) => setExamLevel(e.target.value)}
            >
              <option value="ALL">Mọi CEFR</option>
              {['A1', 'A2', 'B1', 'B2'].map((lv) => (
                <option key={lv} value={lv}>{lv}</option>
              ))}
            </select>
            <span className="badge neutral">{exams.length} đề kiểm tra</span>
          </div>

          <div className="tbl-wrap">
            <table className="data-tbl">
              <thead>
                <tr>
                  <th style={{ width: 64 }}>ID</th>
                  <th>Tên bộ đề kiểm tra</th>
                  <th style={{ width: 80 }}>CEFR</th>
                  <th style={{ width: 120 }}>Loại đề</th>
                  <th style={{ width: 132 }}>Cấu trúc</th>
                  <th style={{ width: 162 }}>Lượt thi / TB</th>
                  <th style={{ textAlign: 'right', width: 132 }}>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {examsLoading ? (
                  <tr><td colSpan={7} style={{ textAlign: 'center', padding: 28 }} className="muted">Đang tải danh sách đề thi...</td></tr>
                ) : exams.length === 0 ? (
                  <tr><td colSpan={7} style={{ textAlign: 'center', padding: 28 }} className="muted">Chưa có đề kiểm tra nào.</td></tr>
                ) : (
                  exams.map((ex) => (
                    <tr key={ex.id}>
                      <td data-label="ID" className="mono muted">#{ex.id}</td>
                      <td data-label="Tên đề" style={{ fontWeight: 600 }}>{ex.title}</td>
                      <td data-label="CEFR"><span className="badge primary">{ex.level}</span></td>
                      <td data-label="Loại đề">
                        <span className="badge neutral">{EXAM_TYPE_LABELS[ex.test_type] || ex.test_type}</span>
                      </td>
                      <td data-label="Cấu trúc" className="mono" style={{ whiteSpace: 'nowrap' }}>
                        {ex.question_count} câu · {ex.duration_mins}p
                      </td>
                      <td data-label="Kết quả" style={{ whiteSpace: 'nowrap' }}>
                        <span className="mono">{ex.attempt_count} lượt</span>
                        {ex.avg_score !== null && (
                          <div className="muted" style={{ fontSize: '0.78rem' }}>
                            TB {ex.avg_score}/10 · Đạt {ex.pass_rate ?? 0}%
                          </div>
                        )}
                      </td>
                      <td data-label="Trạng thái" style={{ textAlign: 'right' }}>
                        <button
                          type="button"
                          className={`badge ${ex.status === 'DaXuatBan' ? 'success' : 'warning'}`}
                          style={{ cursor: 'pointer', border: 0 }}
                          onClick={() => void handleToggleExam(ex)}
                          title="Bấm để chuyển Xuất bản / Bản nháp"
                        >
                          {ex.status === 'DaXuatBan' ? 'Đã xuất bản' : 'Bản nháp'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

// =========================================================================
// TAB: USERS MANAGEMENT (LIVE BR-05 STREAK + CONFIRM LOCK + PROGRESS DRAWER)
// =========================================================================
export function AdminPgUsersPanel({ onChanged }: { onChanged?: () => void }) {
  const { openModal, closeModal, showToast } = useApp();
  const [items, setItems] = useState<PgUser[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [role, setRole] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [level, setLevel] = useState('ALL');
  const [excludeTest, setExcludeTest] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [search]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await linguagoApi.adminPgListUsers({
        q: debouncedSearch,
        role,
        status,
        level,
        excludeTest,
        page,
        limit: 20,
      });
      setItems(res.items);
      setTotal(res.pagination.total);
      setTotalPages(res.pagination.totalPages);
    } catch {
      showToast('Không thể tải danh sách người dùng.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, role, status, level, excludeTest, page, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const confirmToggleUser = (u: PgUser) => {
    const locking = u.status === 'HoatDong';
    openModal(
      <div className="col" style={{ gap: 14 }}>
        <div className="row between">
          <h3>{locking ? 'Xác nhận tạm khóa tài khoản' : 'Xác nhận mở khóa tài khoản'}</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal} aria-label="Đóng">
            <Icon name="x" size={17} />
          </button>
        </div>
        <p style={{ margin: 0, fontSize: '0.92rem' }}>
          {locking
            ? `Bạn có chắc chắn muốn tạm khóa tài khoản ${u.name} (${u.email})? Mọi phiên đăng nhập hiện tại của tài khoản này sẽ bị thu hồi ngay lập tức.`
            : `Mở khóa tài khoản ${u.name} (${u.email}) để cho phép đăng nhập trở lại?`}
        </p>
        <div className="row between">
          <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button
            type="button"
            className={`btn ${locking ? 'btn-danger' : 'btn-primary'}`}
            onClick={async () => {
              try {
                const res = await linguagoApi.adminPgToggleUserStatus(u.id);
                closeModal();
                await loadData();
                onChanged?.();
                showToast(`Đã chuyển tài khoản ${u.email} sang ${res.status === 'HoatDong' ? 'Hoạt động' : 'Tạm khóa'}.`);
              } catch (err) {
                showToast(extractApiError(err, 'Không thể đổi trạng thái tài khoản.'));
              }
            }}
          >
            {locking ? 'Xác nhận khóa' : 'Xác nhận mở khóa'}
          </button>
        </div>
      </div>
    );
  };

  const openUserDetail = async (u: PgUser) => {
    openModal(
      <div className="col" style={{ gap: 12, padding: 12 }}>
        <div className="row between">
          <h3>Đang tải hồ sơ {u.name}...</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal} aria-label="Đóng">
            <Icon name="x" size={17} />
          </button>
        </div>
      </div>
    );

    try {
      const summary: AdminUserSummary = await linguagoApi.adminPgUserSummary(u.id);
      const maxMin = Math.max(1, ...summary.recent14Days.map((d) => d.minutes));
      openModal(
        <div className="col" style={{ gap: 14, maxHeight: '80vh', overflowY: 'auto' }}>
          <div className="row between" style={{ flexWrap: 'nowrap', alignItems: 'flex-start', gap: 10 }}>
            <div style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
              <h3 style={{ margin: 0 }}>{summary.user.name}</h3>
              <div className="muted" style={{ fontSize: '0.82rem' }}>
                {summary.user.email} · Tạo lúc {summary.user.created_at}
              </div>
            </div>
            <button type="button" className="btn btn-ghost btn-icon" style={{ flexShrink: 0 }} onClick={closeModal} aria-label="Đóng">
              <Icon name="x" size={17} />
            </button>
          </div>

          <div className="grid-4" style={{ gap: 10 }}>
            <div className="card subtle col" style={{ padding: 10, gap: 2 }}>
              <span className="muted" style={{ fontSize: '0.75rem' }}>Chuỗi sống</span>
              <strong>{summary.user.streak} ngày</strong>
            </div>
            <div className="card subtle col" style={{ padding: 10, gap: 2 }}>
              <span className="muted" style={{ fontSize: '0.75rem' }}>Tổng thời lượng</span>
              <strong>{summary.activity.total_minutes} phút</strong>
            </div>
            <div className="card subtle col" style={{ padding: 10, gap: 2 }}>
              <span className="muted" style={{ fontSize: '0.75rem' }}>Từ thành thạo</span>
              <strong>{summary.vocab.mastered} / {summary.vocab.touched}</strong>
            </div>
            <div className="card subtle col" style={{ padding: 10, gap: 2 }}>
              <span className="muted" style={{ fontSize: '0.75rem' }}>Nhắc học</span>
              <strong>{summary.reminders.clicked}/{summary.reminders.sent} click</strong>
            </div>
          </div>

          <div className="card subtle col" style={{ padding: 12, gap: 8 }}>
            <div className="row between">
              <strong style={{ fontSize: '0.86rem' }}>Hoạt động 14 ngày gần nhất</strong>
              <span className="muted" style={{ fontSize: '0.78rem' }}>
                Đạt mục tiêu: {summary.activity.goal_met_days}/{summary.activity.active_days} ngày học
              </span>
            </div>
            <svg viewBox="0 0 420 74" style={{ width: '100%', height: 74 }}>
              {summary.recent14Days.map((d, idx) => {
                const barH = d.minutes > 0 ? Math.max(4, (d.minutes / maxMin) * 44) : 2;
                const x = idx * 30 + 6;
                return (
                  <g key={d.label}>
                    <rect
                      x={x}
                      y={52 - barH}
                      width={18}
                      height={barH}
                      rx={3}
                      fill={d.goal_met ? '#10B981' : d.minutes > 0 ? '#2563EB' : 'var(--color-border-default)'}
                    >
                      <title>{`${d.label}: ${d.minutes} phút, ${d.cards} thẻ`}</title>
                    </rect>
                    {idx % 2 === 0 && (
                      <text x={x + 9} y={68} textAnchor="middle" fontSize={9} fill="var(--color-text-muted)">
                        {d.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="row wrap muted" style={{ gap: 12, fontSize: '0.82rem' }}>
            <span>Ngữ pháp xong: <strong>{summary.lessons.grammar}</strong></span>
            <span>Đọc hiểu xong: <strong>{summary.lessons.reading}</strong></span>
            <span>Bài viết đã nộp: <strong>{summary.writings.submitted}/{summary.writings.total}</strong></span>
            <span>Luyện nói: <strong>{summary.speaking.attempts} lượt</strong></span>
          </div>

          {summary.recentExams.length > 0 && (
            <div className="col" style={{ gap: 6 }}>
              <strong style={{ fontSize: '0.86rem' }}>Lịch sử kiểm tra gần nhất</strong>
              <div className="tbl-wrap">
                <table className="data-tbl">
                  <thead>
                    <tr>
                      <th>Đề thi</th>
                      <th>Điểm</th>
                      <th>Thời điểm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.recentExams.map((ex) => (
                      <tr key={ex.id}>
                        <td data-label="Đề thi">{ex.title}</td>
                        <td data-label="Điểm"><span className="badge primary">{ex.score10}/10</span></td>
                        <td data-label="Thời điểm" className="mono muted">{ex.submitted_at}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      );
    } catch {
      closeModal();
      showToast('Không thể tải chi tiết học viên.');
    }
  };

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="row wrap" style={{ gap: 8, alignItems: 'center' }}>
          <input
            className="input"
            style={{ width: 230 }}
            placeholder="Tìm tên hoặc email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="select" style={{ width: 155 }} value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }}>
            <option value="ALL">Mọi vai trò</option>
            <option value="NguoiHoc">Học viên</option>
            <option value="QuanTriNoiDung">Quản trị nội dung</option>
          </select>
          <select className="select" style={{ width: 155 }} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="ALL">Mọi trạng thái</option>
            <option value="HoatDong">Hoạt động</option>
            <option value="DaKhoa">Tạm khóa</option>
          </select>
          <select className="select" style={{ width: 120 }} value={level} onChange={(e) => { setLevel(e.target.value); setPage(1); }}>
            <option value="ALL">Mọi CEFR</option>
            {['A1', 'A2', 'B1', 'B2'].map((lv) => (
              <option key={lv} value={lv}>{lv}</option>
            ))}
          </select>
          <label className="adm-toggle-label">
            <input
              type="checkbox"
              checked={excludeTest}
              onChange={(e) => { setExcludeTest(e.target.checked); setPage(1); }}
            />
            <span>Ẩn tài khoản kiểm thử</span>
          </label>
          <span className="badge neutral">{total} tài khoản</span>
        </div>
      </div>

      <div className="tbl-wrap">
        <table className="data-tbl">
          <thead>
            <tr>
              <th style={{ width: 64 }}>ID</th>
              <th>Họ tên &amp; Email</th>
              <th style={{ width: 112 }}>Vai trò</th>
              <th>Tiến độ &amp; Chuỗi sống</th>
              <th style={{ width: 116 }}>Trạng thái</th>
              <th style={{ textAlign: 'right', width: 176 }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 28 }} className="muted">Đang tải danh sách tài khoản...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 28 }} className="muted">Không tìm thấy tài khoản phù hợp.</td></tr>
            ) : (
              items.map((u) => (
                <tr key={u.id}>
                  <td data-label="ID" className="mono muted">#{u.id}</td>
                  <td data-label="Tài khoản">
                    <div className="row wrap" style={{ gap: 6 }}>
                      <strong style={{ fontWeight: 600 }}>{u.name}</strong>
                      {u.is_test_account && <span className="badge neutral">Test</span>}
                    </div>
                    <div className="muted" style={{ fontSize: '0.78rem' }}>
                      {u.email} · {u.auth_provider} · Tạo {u.created_at}
                    </div>
                  </td>
                  <td data-label="Vai trò">
                    <span className={`badge ${u.role === 'QuanTriNoiDung' ? 'warning' : 'primary'}`}>
                      {u.role === 'QuanTriNoiDung' ? 'Quản trị' : 'Học viên'}
                    </span>
                  </td>
                  <td data-label="Tiến độ" className="muted" style={{ fontSize: '0.84rem' }}>
                    {u.role === 'NguoiHoc' ? (
                      <div>
                        <span className="badge primary" style={{ marginRight: 6 }}>{u.level || 'A1'}</span>
                        <span>{u.total_minutes}p học · {u.exam_count} bài thi · Chuỗi {u.streak} ngày</span>
                      </div>
                    ) : (
                      'Tài khoản quản trị'
                    )}
                  </td>
                  <td data-label="Trạng thái">
                    <span className={`badge ${u.status === 'HoatDong' ? 'success' : 'danger'}`}>
                      {u.status === 'HoatDong' ? 'Hoạt động' : 'Tạm khóa'}
                    </span>
                  </td>
                  <td data-label="Thao tác" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
                      {u.role === 'NguoiHoc' && (
                        <button className="btn btn-ghost btn-sm" onClick={() => void openUserDetail(u)}>
                          Chi tiết
                        </button>
                      )}
                      <button
                        className={`btn btn-sm ${u.status === 'HoatDong' ? 'btn-danger' : 'btn-secondary'}`}
                        onClick={() => confirmToggleUser(u)}
                        disabled={u.role === 'QuanTriNoiDung'}
                      >
                        {u.status === 'HoatDong' ? 'Khóa' : 'Mở khóa'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="row between wrap" style={{ gap: 10 }}>
        <span className="muted" style={{ fontSize: '0.84rem' }}>Trang {page} / {totalPages} · {total} tài khoản</span>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>← Trước</button>
          <button className="btn btn-secondary btn-sm" disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Tiếp →</button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// TAB: AUDIT LOGS (NFR-07 — PAGINATED, FILTERABLE & CSV EXPORT)
// =========================================================================
export function AdminPgAuditPanel() {
  const { showToast } = useApp();
  const [audits, setAudits] = useState<PgAudit[]>([]);
  const [targetType, setTargetType] = useState('ALL');
  const [actionType, setActionType] = useState('ALL');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [search]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await linguagoApi.adminPgAuditLogs({
        targetType,
        actionType,
        q: debouncedSearch,
        page,
        limit: 25,
      });
      setAudits(res.items || []);
      setTotal(res.pagination?.total ?? res.items.length);
      setTotalPages(res.pagination?.totalPages ?? 1);
    } catch {
      showToast('Không thể tải nhật ký nội dung.');
    } finally {
      setLoading(false);
    }
  }, [targetType, actionType, debouncedSearch, page, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="row wrap" style={{ gap: 8 }}>
          <input
            className="input"
            style={{ width: 260 }}
            placeholder="Tìm chi tiết hoặc email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select"
            style={{ width: 160 }}
            value={targetType}
            onChange={(e) => { setTargetType(e.target.value); setPage(1); }}
          >
            <option value="ALL">Mọi đối tượng</option>
            {Object.entries(TARGET_TYPE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          <select
            className="select"
            style={{ width: 160 }}
            value={actionType}
            onChange={(e) => { setActionType(e.target.value); setPage(1); }}
          >
            <option value="ALL">Mọi hành động</option>
            {Object.entries(ACTION_TYPE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          <span className="badge neutral">{total.toLocaleString()} bản ghi</span>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={async () => {
            try {
              const fn = await linguagoApi.adminPgExportCsv({ type: 'audit' });
              showToast(`Đã xuất nhật ký: ${fn}`);
            } catch {
              showToast('Không thể xuất CSV nhật ký.');
            }
          }}
        >
          <Icon name="download" size={14} /> Xuất CSV
        </button>
      </div>

      <div className="tbl-wrap">
        <table className="data-tbl">
          <thead>
            <tr>
              <th style={{ width: 145 }}>Thời điểm</th>
              <th style={{ width: 190 }}>Người thực hiện</th>
              <th style={{ width: 140 }}>Đối tượng</th>
              <th style={{ width: 120 }}>Hành động</th>
              <th>Chi tiết</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} style={{ textAlign: 'center', padding: 28 }} className="muted">Đang tải nhật ký...</td></tr>
            ) : audits.length === 0 ? (
              <tr><td colSpan={5} style={{ textAlign: 'center', padding: 28 }} className="muted">Chưa có bản ghi nhật ký phù hợp.</td></tr>
            ) : (
              audits.map((a) => (
                <tr key={a.id}>
                  <td data-label="Thời điểm" className="mono muted" style={{ whiteSpace: 'nowrap' }}>{a.time}</td>
                  <td data-label="Người thực hiện">{a.actor}</td>
                  <td data-label="Đối tượng">
                    <span className="badge neutral">
                      {TARGET_TYPE_LABELS[a.target_type] || a.target_type} #{a.target_id}
                    </span>
                  </td>
                  <td data-label="Hành động">
                    <span className={`badge ${a.action_type.startsWith('Xoa') ? 'danger' : a.action_type === 'Them' ? 'success' : 'primary'}`}>
                      {ACTION_TYPE_LABELS[a.action_type] || a.action_type}
                    </span>
                  </td>
                  <td data-label="Chi tiết">{a.action}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="row between wrap" style={{ gap: 10 }}>
        <span className="muted" style={{ fontSize: '0.84rem' }}>Trang {page} / {totalPages} · {total.toLocaleString()} bản ghi</span>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>← Trước</button>
          <button className="btn btn-secondary btn-sm" disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Tiếp →</button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// TAB: AI / STT / MEDIA & SYSTEM DIAGNOSTICS (TRUTHFUL LIVE PROBE)
// =========================================================================
export function AdminSystemHealthPanel({ onChanged }: { onChanged?: () => void }) {
  const { showToast } = useApp();
  const [aiStatus, setAiStatus] = useState<Awaited<ReturnType<typeof linguagoApi.getAiStatus>> | null>(null);
  const [diag, setDiag] = useState<AdminSystemDiagnostics | null>(null);
  const [sweeping, setSweeping] = useState(false);

  const loadAll = useCallback(async () => {
    const [ai, sys] = await Promise.all([
      linguagoApi.getAiStatus().catch(() => null),
      linguagoApi.adminPgSystemDiagnostics().catch(() => null),
    ]);
    if (ai) setAiStatus(ai);
    if (sys) setDiag(sys);
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleRunSweep = async () => {
    setSweeping(true);
    try {
      const res = await linguagoApi.adminPgRunReminderSweep();
      await loadAll();
      onChanged?.();
      showToast(`Đã quét nhắc học (UC-25): kiểm tra ${res.checked} học viên, tạo ${res.created} thông báo.`);
    } catch {
      showToast('Không thể chạy bộ quét nhắc học.');
    } finally {
      setSweeping(false);
    }
  };

  const llmBadge = !aiStatus
    ? { cls: 'neutral', text: 'Đang kiểm tra' }
    : aiStatus.llm.isFallback
      ? { cls: 'primary', text: 'Chế độ cục bộ (0ms)' }
      : { cls: 'success', text: 'AI sẵn sàng' };

  const sttBadge = !aiStatus
    ? { cls: 'neutral', text: 'Đang kiểm tra' }
    : aiStatus.stt.isFallback
      ? { cls: 'primary', text: 'Trình duyệt (Fallback)' }
      : aiStatus.stt.reachable === false
        ? { cls: 'warning', text: 'Mất kết nối · Fallback' }
        : { cls: 'success', text: 'Whisper sẵn sàng' };

  return (
    <div className="col" style={{ gap: 16 }}>
      <div className="grid-3">
        <div className="card subtle col" style={{ gap: 6, padding: 16 }}>
          <div className="row between wrap" style={{ gap: 6 }}>
            <strong>Chấm Viết &amp; Dịch (LLM)</strong>
            <span className={`badge ${llmBadge.cls}`}>{llmBadge.text}</span>
          </div>
          <span className="muted" style={{ fontSize: '0.84rem' }}>{aiStatus?.llm.label || 'Đang kiểm tra...'}</span>
          <span className="mono muted" style={{ fontSize: '0.78rem' }}>Model: {aiStatus?.llm.model || '—'}</span>
        </div>

        <div className="card subtle col" style={{ gap: 6, padding: 16 }}>
          <div className="row between wrap" style={{ gap: 6 }}>
            <strong>Nhận dạng Giọng nói (STT)</strong>
            <span className={`badge ${sttBadge.cls}`}>{sttBadge.text}</span>
          </div>
          <span className="muted" style={{ fontSize: '0.84rem' }}>{aiStatus?.stt.label || 'Đang kiểm tra...'}</span>
          <span className="muted" style={{ fontSize: '0.78rem' }}>
            {aiStatus?.stt.statusDetail || `Model: ${aiStatus?.stt.model || '—'}`}
          </span>
        </div>

        <div className="card subtle col" style={{ gap: 6, padding: 16 }}>
          <div className="row between wrap" style={{ gap: 6 }}>
            <strong>Kho Media (Audio &amp; Cover)</strong>
            <span className={`badge ${!aiStatus ? 'neutral' : aiStatus.media.ready ? 'success' : 'warning'}`}>
              {!aiStatus ? 'Đang kiểm tra' : aiStatus.media.ready ? 'Hoạt động' : 'Chưa cấu hình'}
            </span>
          </div>
          <span className="muted" style={{ fontSize: '0.84rem' }}>{aiStatus?.media.label || 'Đang kiểm tra...'}</span>
          <span className="mono muted" style={{ fontSize: '0.78rem' }}>Base: {aiStatus?.media.baseUrl || '/media'}</span>
        </div>
      </div>

      {/* Live Infrastructure Diagnostics */}
      {diag && (
        <div className="grid-3">
          <div className="card subtle col" style={{ gap: 4, padding: 14 }}>
            <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 600 }}>Cơ sở dữ liệu &amp; Kết nối</span>
            <strong style={{ fontSize: '1.1rem' }}>{diag.database.publicTables} bảng chuẩn</strong>
            <span className="muted" style={{ fontSize: '0.8rem' }}>
              Pool: {diag.database.poolTotal} kết nối ({diag.database.poolIdle} rảnh, {diag.database.poolWaiting} chờ)
            </span>
          </div>
          <div className="card subtle col" style={{ gap: 4, padding: 14 }}>
            <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 600 }}>Phiên đăng nhập hoạt động</span>
            <strong style={{ fontSize: '1.1rem' }}>{diag.sessions.active_sessions} phiên</strong>
            <span className="muted" style={{ fontSize: '0.8rem' }}>
              Đang phục vụ {diag.sessions.active_users} người dùng hợp lệ
            </span>
          </div>
          <div className="card subtle col" style={{ gap: 4, padding: 14 }}>
            <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 600 }}>Hàng đợi xóa tạm (6 giây)</span>
            <strong style={{ fontSize: '1.1rem' }}>{diag.softDeleteQueue.total} mục chờ xóa</strong>
            <span className="muted" style={{ fontSize: '0.8rem' }}>
              Từ vựng: {diag.softDeleteQueue.vocab} · Bài học: {diag.softDeleteQueue.lessons} · Câu hỏi: {diag.softDeleteQueue.questions}
            </span>
          </div>
        </div>
      )}

      <div className="card subtle row between wrap" style={{ padding: 16, gap: 12 }}>
        <div>
          <strong>Bộ lập lịch Nhắc học tự động (UC-25)</strong>
          <div className="muted" style={{ fontSize: '0.84rem' }}>
            Chạy nền mỗi 60 giây trên máy chủ, kiểm tra giờ nhắc của từng học viên và giới hạn tối đa 2 thông báo/ngày.
            {diag ? ` Tổng đã gửi: ${diag.reminders.sent} · Tỷ lệ bấm học ngay: ${diag.reminders.ctr}%.` : ''}
          </div>
        </div>
        <button className="btn btn-primary btn-sm" disabled={sweeping} onClick={() => void handleRunSweep()}>
          {sweeping ? 'Đang quét...' : 'Chạy quét nhắc học ngay'}
        </button>
      </div>

      {diag && diag.reminders.recent.length > 0 && (
        <div className="col" style={{ gap: 8 }}>
          <strong style={{ fontSize: '0.92rem' }}>Lịch sử thông báo nhắc học gần nhất (15 mục)</strong>
          <div className="tbl-wrap">
            <table className="data-tbl">
              <thead>
                <tr>
                  <th style={{ width: 156 }}>Thời điểm gửi</th>
                  <th>Học viên</th>
                  <th>Nội dung nhắc học</th>
                  <th style={{ width: 108 }}>Còn thiếu</th>
                  <th style={{ width: 120 }}>Phản hồi</th>
                </tr>
              </thead>
              <tbody>
                {diag.reminders.recent.map((r) => (
                  <tr key={r.id}>
                    <td data-label="Thời điểm" className="mono muted" style={{ whiteSpace: 'nowrap' }}>{r.sent_at}</td>
                    <td data-label="Học viên">
                      <div style={{ fontWeight: 600 }}>{r.name}</div>
                      <div className="muted" style={{ fontSize: '0.76rem' }}>{r.email}</div>
                    </td>
                    <td data-label="Nội dung">{r.message}</td>
                    <td data-label="Còn thiếu" className="mono" style={{ whiteSpace: 'nowrap' }}>{r.missing_minutes} phút</td>
                    <td data-label="Phản hồi">
                      <span className={`badge ${r.clicked ? 'success' : 'neutral'}`}>
                        {r.clicked ? 'Đã bấm học' : 'Chưa bấm'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
