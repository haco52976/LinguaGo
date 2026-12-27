import React, { useCallback, useEffect, useState } from 'react';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';

interface PgCourse {
  id: number;
  level: string;
  title: string;
  description: string;
  status: string;
  lesson_count: number;
  grammar_count: number;
  reading_count: number;
  listening_count: number;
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
  preview: string;
}

interface PgQuestion {
  id: number;
  level: string;
  skill: string;
  stem: string;
  explanation: string | null;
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
  streak: number | null;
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

const SKILL_LABELS: Record<string, string> = {
  NguPhap: 'Ngữ pháp',
  DocHieu: 'Đọc hiểu',
  Nghe: 'Nghe hiểu',
  Viet: 'Luyện viết',
  Noi: 'Luyện nói',
};

// =========================================================================
// TAB 2: COURSES & LESSONS (UC-11 + BR-06 6s Undo + NFR-07 Audit)
// =========================================================================
export function AdminPgLessonsPanel({ onChanged }: { onChanged?: () => void }) {
  const { openModal, closeModal, showToast } = useApp();
  const [courses, setCourses] = useState<PgCourse[]>([]);
  const [items, setItems] = useState<PgLesson[]>([]);
  const [level, setLevel] = useState('ALL');
  const [skill, setSkill] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [cRes, lRes] = await Promise.all([
        linguagoApi.adminPgCourses(),
        linguagoApi.adminPgListLessons({ level, skill, status, q: search.trim(), page, limit: 15 }),
      ]);
      setCourses(cRes.items);
      setItems(lRes.items);
      setTotal(lRes.pagination.total);
      setTotalPages(lRes.pagination.totalPages);
    } catch {
      showToast('Không thể tải danh sách bài học từ máy chủ.');
    } finally {
      setLoading(false);
    }
  }, [level, skill, status, search, page, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleToggleStatus = async (item: PgLesson) => {
    try {
      const updated = await linguagoApi.adminPgToggleLessonStatus(item.id);
      await loadData();
      onChanged?.();
      showToast(`Đã chuyển "${item.title}" sang ${updated.status === 'DaXuatBan' ? 'Đã xuất bản' : 'Bản nháp'}.`);
    } catch {
      showToast('Không thể đổi trạng thái bài học.');
    }
  };

  const handleSoftDelete = async (item: PgLesson) => {
    try {
      await linguagoApi.adminPgSoftDeleteLesson(item.id);
      await loadData();
      onChanged?.();
      showToast(`Đã xóa tạm bài học "${item.title}" (6s để hoàn tác)`, {
        seconds: 6,
        undoFn: async () => {
          await linguagoApi.adminPgUndoSoftDeleteLesson(item.id);
          await loadData();
          onChanged?.();
          showToast(`Đã khôi phục bài học "${item.title}"!`);
        },
      });
    } catch {
      showToast('Không thể xóa bài học.');
    }
  };

  const openLessonModal = (editItem?: PgLesson) => {
    const isEdit = Boolean(editItem);
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const title = String(fd.get('title') || '').trim();
      if (!title) return;
      try {
        await linguagoApi.adminPgUpsertLesson({
          id: editItem?.id,
          level: String(fd.get('level') || 'A1'),
          title,
          skill: String(fd.get('skill') || 'NguPhap'),
          content: String(fd.get('content') || ''),
          status: String(fd.get('status') || 'DaXuatBan'),
        });
        closeModal();
        await loadData();
        onChanged?.();
        showToast(isEdit ? `Đã cập nhật bài học "${title}"!` : `Đã thêm bài học "${title}"!`);
      } catch {
        showToast('Không thể lưu bài học.');
      }
    };

    openModal(
      <form className="col" style={{ gap: 14 }} onSubmit={handleSubmit}>
        <div className="row between">
          <h3>{isEdit ? `Chỉnh sửa bài học #${editItem?.id}` : 'Thêm bài học mới'}</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal}><Icon name="x" size={17} /></button>
        </div>
        <div className="field">
          <label>Tiêu đề bài học *</label>
          <input name="title" className="input" defaultValue={editItem?.title || ''} required />
        </div>
        <div className="grid-3">
          <div className="field">
            <label>Cấp độ CEFR</label>
            <select name="level" className="select" defaultValue={editItem?.level || 'A1'} disabled={isEdit}>
              {['A1', 'A2', 'B1', 'B2'].map(lv => <option key={lv} value={lv}>{lv}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Kỹ năng</label>
            <select name="skill" className="select" defaultValue={editItem?.skill || 'NguPhap'}>
              {Object.entries(SKILL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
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
        <div className="field">
          <label>Nội dung bài học {isEdit ? '(để trống nếu giữ nguyên)' : '*'}</label>
          <textarea name="content" className="textarea" rows={4} placeholder="Nhập nội dung bài học..." required={!isEdit} />
        </div>
        <div className="row between">
          <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button type="submit" className="btn btn-primary">{isEdit ? 'Lưu thay đổi' : 'Tạo bài học'}</button>
        </div>
      </form>
    );
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      <div className="grid-4">
        {courses.map(c => (
          <div key={c.id} className="card subtle col" style={{ gap: 6, padding: 14 }}>
            <div className="row between">
              <span className="badge primary">CEFR {c.level}</span>
              <span className="badge success">{c.lesson_count} bài</span>
            </div>
            <strong style={{ fontSize: '0.92rem' }}>{c.title}</strong>
            <span className="muted" style={{ fontSize: '0.78rem' }}>
              Ngữ pháp: {c.grammar_count} · Đọc: {c.reading_count} · Nghe: {c.listening_count}
            </span>
          </div>
        ))}
      </div>

      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="row wrap" style={{ gap: 8 }}>
          <input
            className="input"
            style={{ width: 240 }}
            placeholder="Tìm tiêu đề bài học..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
          <select className="select" style={{ width: 120 }} value={level} onChange={e => { setLevel(e.target.value); setPage(1); }}>
            <option value="ALL">Mọi CEFR</option>
            {['A1', 'A2', 'B1', 'B2'].map(lv => <option key={lv} value={lv}>{lv}</option>)}
          </select>
          <select className="select" style={{ width: 140 }} value={skill} onChange={e => { setSkill(e.target.value); setPage(1); }}>
            <option value="ALL">Mọi kỹ năng</option>
            {Object.entries(SKILL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <select className="select" style={{ width: 140 }} value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
            <option value="ALL">Mọi trạng thái</option>
            <option value="DaXuatBan">Đã xuất bản</option>
            <option value="Nhap">Bản nháp</option>
          </select>
          <span className="pill">{total} bài học</span>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => openLessonModal()}>
          <Icon name="plus" size={14} /> Thêm bài học
        </button>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tiêu đề</th>
              <th>Kỹ năng</th>
              <th>Cấp độ</th>
              <th>Trạng thái</th>
              <th style={{ textAlign: 'right' }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>Đang tải dữ liệu...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>Không có bài học phù hợp.</td></tr>
            ) : (
              items.map(item => (
                <tr key={item.id}>
                  <td className="mono muted">#{item.id}</td>
                  <td style={{ fontWeight: 600, maxWidth: 360 }}>{item.title}</td>
                  <td><span className="badge neutral">{SKILL_LABELS[item.skill] || item.skill}</span></td>
                  <td><span className="badge primary">{item.level}</span></td>
                  <td>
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
                  <td style={{ textAlign: 'right' }}>
                    <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => openLessonModal(item)}>Sửa</button>
                      <button className="btn btn-danger btn-sm" onClick={() => void handleSoftDelete(item)}>Xóa</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="row between">
        <span className="muted" style={{ fontSize: '0.84rem' }}>Trang {page} / {totalPages} ({total} bài học)</span>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))}>← Trước</button>
          <button className="btn btn-secondary btn-sm" disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Tiếp →</button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// TAB 3: QUESTION BANK (UC-13 + BR-02 1 correct answer + BR-06 6s Undo)
// =========================================================================
export function AdminPgQuestionsPanel({ onChanged }: { onChanged?: () => void }) {
  const { openModal, closeModal, showToast } = useApp();
  const [items, setItems] = useState<PgQuestion[]>([]);
  const [level, setLevel] = useState('ALL');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await linguagoApi.adminPgListQuestions({ level, q: search.trim(), page, limit: 15 });
      setItems(res.items);
      setTotal(res.pagination.total);
      setTotalPages(res.pagination.totalPages);
    } catch {
      showToast('Không thể tải ngân hàng câu hỏi.');
    } finally {
      setLoading(false);
    }
  }, [level, search, page, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleSoftDelete = async (item: PgQuestion) => {
    try {
      await linguagoApi.adminPgSoftDeleteQuestion(item.id);
      await loadData();
      onChanged?.();
      showToast(`Đã xóa tạm câu hỏi #${item.id} (6s để hoàn tác)`, {
        seconds: 6,
        undoFn: async () => {
          await linguagoApi.adminPgUndoSoftDeleteQuestion(item.id);
          await loadData();
          onChanged?.();
          showToast(`Đã khôi phục câu hỏi #${item.id}!`);
        },
      });
    } catch {
      showToast('Không thể xóa câu hỏi.');
    }
  };

  const openQuestionModal = (editItem?: PgQuestion) => {
    const isEdit = Boolean(editItem);
    const defaultCorrectIdx = editItem ? Math.max(0, editItem.options.findIndex(o => o.is_correct)) : 0;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const stem = String(fd.get('stem') || '').trim();
      const correctIdx = Number(fd.get('correctIdx') || 0);
      const options = [0, 1, 2, 3].map(i => ({
        text: String(fd.get(`opt${i}`) || '').trim(),
        isCorrect: i === correctIdx,
      }));
      if (!stem || options.some(o => !o.text)) {
        showToast('Vui lòng nhập đầy đủ câu hỏi và cả 4 phương án A, B, C, D.');
        return;
      }
      try {
        await linguagoApi.adminPgUpsertQuestion({
          id: editItem?.id,
          level: String(fd.get('level') || 'A2'),
          skill: String(fd.get('skill') || 'NguPhap'),
          stem,
          explanation: String(fd.get('explanation') || '').trim(),
          options,
        });
        closeModal();
        await loadData();
        onChanged?.();
        showToast(isEdit ? `Đã cập nhật câu hỏi #${editItem?.id}!` : 'Đã thêm câu hỏi mới vào ngân hàng đề!');
      } catch {
        showToast('Không thể lưu câu hỏi.');
      }
    };

    openModal(
      <form className="col" style={{ gap: 12 }} onSubmit={handleSubmit}>
        <div className="row between">
          <h3>{isEdit ? `Sửa câu hỏi #${editItem?.id}` : 'Thêm câu hỏi mới (4 phương án)'}</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal}><Icon name="x" size={17} /></button>
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Cấp độ CEFR</label>
            <select name="level" className="select" defaultValue={editItem?.level || 'A2'}>
              {['A1', 'A2', 'B1', 'B2'].map(lv => <option key={lv} value={lv}>{lv}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Đáp án đúng duy nhất</label>
            <select name="correctIdx" className="select" defaultValue={defaultCorrectIdx}>
              {['A', 'B', 'C', 'D'].map((ch, idx) => <option key={ch} value={idx}>Phương án {ch}</option>)}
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
    <div className="col" style={{ gap: 14 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="row wrap" style={{ gap: 8 }}>
          <input
            className="input"
            style={{ width: 280 }}
            placeholder="Tìm trong ngân hàng 2.291 câu hỏi..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
          <select className="select" style={{ width: 120 }} value={level} onChange={e => { setLevel(e.target.value); setPage(1); }}>
            <option value="ALL">Mọi CEFR</option>
            {['A1', 'A2', 'B1', 'B2'].map(lv => <option key={lv} value={lv}>{lv}</option>)}
          </select>
          <span className="pill">{total.toLocaleString()} câu hỏi</span>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => openQuestionModal()}>
          <Icon name="plus" size={14} /> Thêm câu hỏi
        </button>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cấp độ</th>
              <th>Câu hỏi &amp; Phương án</th>
              <th>Đáp án đúng</th>
              <th style={{ textAlign: 'right' }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24 }}>Đang tải câu hỏi...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24 }}>Không tìm thấy câu hỏi phù hợp.</td></tr>
            ) : (
              items.map(item => {
                const ans = item.options.find(o => o.is_correct);
                return (
                  <tr key={item.id}>
                    <td className="mono muted">#{item.id}</td>
                    <td><span className="badge primary">{item.level}</span></td>
                    <td style={{ maxWidth: 440 }}>
                      <div style={{ fontWeight: 600 }}>{item.stem}</div>
                      <div className="muted" style={{ fontSize: '0.78rem', marginTop: 2 }}>
                        {item.options.map((o, i) => `${['A', 'B', 'C', 'D'][i]}. ${o.text}`).join(' · ')}
                      </div>
                    </td>
                    <td><span className="badge success">{ans?.text || '—'}</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => openQuestionModal(item)}>Sửa</button>
                        <button className="btn btn-danger btn-sm" onClick={() => void handleSoftDelete(item)}>Xóa</button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="row between">
        <span className="muted" style={{ fontSize: '0.84rem' }}>Trang {page} / {totalPages} ({total.toLocaleString()} câu hỏi)</span>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))}>← Trước</button>
          <button className="btn btn-secondary btn-sm" disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Tiếp →</button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// TAB 4: USERS MANAGEMENT
// =========================================================================
export function AdminPgUsersPanel() {
  const { showToast } = useApp();
  const [items, setItems] = useState<PgUser[]>([]);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('ALL');
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await linguagoApi.adminPgListUsers({ q: search.trim(), role, page: 1, limit: 30 });
      setItems(res.items);
      setTotal(res.pagination.total);
    } catch {
      showToast('Không thể tải danh sách người dùng.');
    } finally {
      setLoading(false);
    }
  }, [search, role, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleToggle = async (u: PgUser) => {
    try {
      const res = await linguagoApi.adminPgToggleUserStatus(u.id);
      await loadData();
      showToast(`Đã chuyển tài khoản ${u.email} sang ${res.status === 'HoatDong' ? 'Hoạt động' : 'Tạm khóa'}.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Không thể đổi trạng thái tài khoản.');
    }
  };

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row wrap" style={{ gap: 8 }}>
        <input className="input" style={{ width: 260 }} placeholder="Tìm tên hoặc email..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="select" style={{ width: 160 }} value={role} onChange={e => setRole(e.target.value)}>
          <option value="ALL">Mọi vai trò</option>
          <option value="NguoiHoc">Học viên</option>
          <option value="QuanTriNoiDung">Quản trị nội dung</option>
        </select>
        <span className="pill">{total} tài khoản</span>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Họ tên &amp; Email</th>
              <th>Vai trò</th>
              <th>Trình độ / Chuỗi</th>
              <th>Trạng thái</th>
              <th style={{ textAlign: 'right' }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>Đang tải...</td></tr>
            ) : (
              items.map(u => (
                <tr key={u.id}>
                  <td className="mono muted">#{u.id}</td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{u.name}</div>
                    <div className="muted" style={{ fontSize: '0.78rem' }}>{u.email} · {u.auth_provider}</div>
                  </td>
                  <td>
                    <span className={`badge ${u.role === 'QuanTriNoiDung' ? 'warning' : 'primary'}`}>
                      {u.role === 'QuanTriNoiDung' ? 'Quản trị' : 'Học viên'}
                    </span>
                  </td>
                  <td className="muted">
                    {u.role === 'NguoiHoc' ? `${u.level || 'A1'} · ${u.daily_goal_min || 15}p/ngày · 🔥 ${u.streak || 0}` : '—'}
                  </td>
                  <td>
                    <span className={`badge ${u.status === 'HoatDong' ? 'success' : 'danger'}`}>
                      {u.status === 'HoatDong' ? 'Hoạt động' : 'Tạm khóa'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className={`btn btn-sm ${u.status === 'HoatDong' ? 'btn-danger' : 'btn-secondary'}`}
                      onClick={() => void handleToggle(u)}
                      disabled={u.role === 'QuanTriNoiDung'}
                    >
                      {u.status === 'HoatDong' ? 'Khóa' : 'Mở khóa'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// =========================================================================
// TAB 5: AUDIT LOGS (NFR-07 NHAT_KY_NOI_DUNG)
// =========================================================================
export function AdminPgAuditPanel() {
  const [audits, setAudits] = useState<PgAudit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    linguagoApi
      .adminPgAuditLogs(60)
      .then(res => setAudits(res.items || []))
      .catch(() => undefined)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Thời điểm</th>
            <th>Người thực hiện</th>
            <th>Đối tượng</th>
            <th>Hành động</th>
            <th>Chi tiết</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24 }}>Đang tải nhật ký...</td></tr>
          ) : audits.length === 0 ? (
            <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24 }}>Chưa có bản ghi nhật ký nào.</td></tr>
          ) : (
            audits.map(a => (
              <tr key={a.id}>
                <td className="mono muted" style={{ whiteSpace: 'nowrap' }}>{a.time}</td>
                <td>{a.actor}</td>
                <td><span className="badge neutral">{a.target_type} #{a.target_id}</span></td>
                <td>
                  <span className={`badge ${a.action_type.startsWith('Xoa') ? 'danger' : a.action_type === 'Them' ? 'success' : 'primary'}`}>
                    {a.action_type}
                  </span>
                </td>
                <td>{a.action}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// =========================================================================
// TAB 6: AI / STT / MEDIA & REMINDER SYSTEM HEALTH (Admin-only diagnostics)
// =========================================================================
export function AdminSystemHealthPanel() {
  const { showToast } = useApp();
  const [aiStatus, setAiStatus] = useState<Awaited<ReturnType<typeof linguagoApi.getAiStatus>> | null>(null);
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    linguagoApi.getAiStatus().then(setAiStatus).catch(() => undefined);
  }, []);

  const handleRunSweep = async () => {
    setSweeping(true);
    try {
      const res = await linguagoApi.adminPgRunReminderSweep();
      showToast(`Đã quét nhắc học (UC-25): kiểm tra ${res.checked} học viên, tạo ${res.created} thông báo.`);
    } catch {
      showToast('Không thể chạy bộ quét nhắc học.');
    } finally {
      setSweeping(false);
    }
  };

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="grid-3">
        <div className="card subtle col" style={{ gap: 6, padding: 16 }}>
          <div className="row between">
            <strong>Chấm Viết &amp; Dịch (LLM)</strong>
            <span className={`badge ${aiStatus?.llm.ready ? 'success' : 'warning'}`}>
              {aiStatus?.llm.ready ? 'Sẵn sàng' : 'Fallback nội bộ'}
            </span>
          </div>
          <span className="muted" style={{ fontSize: '0.84rem' }}>{aiStatus?.llm.label || 'Đang kiểm tra...'}</span>
          <span className="mono muted" style={{ fontSize: '0.78rem' }}>Model: {aiStatus?.llm.model || '—'}</span>
        </div>

        <div className="card subtle col" style={{ gap: 6, padding: 16 }}>
          <div className="row between">
            <strong>Nhận dạng Giọng nói (STT)</strong>
            <span className={`badge ${aiStatus?.stt.ready ? 'success' : 'warning'}`}>
              {aiStatus?.stt.ready ? 'Sẵn sàng' : 'Trình duyệt'}
            </span>
          </div>
          <span className="muted" style={{ fontSize: '0.84rem' }}>{aiStatus?.stt.label || 'Đang kiểm tra...'}</span>
          <span className="mono muted" style={{ fontSize: '0.78rem' }}>Model: {aiStatus?.stt.model || '—'}</span>
        </div>

        <div className="card subtle col" style={{ gap: 6, padding: 16 }}>
          <div className="row between">
            <strong>Kho Media (Audio &amp; Cover)</strong>
            <span className={`badge ${aiStatus?.media.ready ? 'success' : 'warning'}`}>
              {aiStatus?.media.ready ? 'Hoạt động' : 'Chưa cấu hình'}
            </span>
          </div>
          <span className="muted" style={{ fontSize: '0.84rem' }}>{aiStatus?.media.label || 'Đang kiểm tra...'}</span>
          <span className="mono muted" style={{ fontSize: '0.78rem' }}>Base: {aiStatus?.media.baseUrl || '/media'}</span>
        </div>
      </div>

      <div className="card subtle row between wrap" style={{ padding: 16, gap: 12 }}>
        <div>
          <strong>Bộ lập lịch Nhắc học tự động (UC-25)</strong>
          <div className="muted" style={{ fontSize: '0.84rem' }}>
            Chạy nền mỗi 60 giây trên Backend, kiểm tra giờ nhắc của từng học viên và giới hạn tối đa 2 thông báo/ngày.
          </div>
        </div>
        <button className="btn btn-primary btn-sm" disabled={sweeping} onClick={() => void handleRunSweep()}>
          {sweeping ? 'Đang quét...' : 'Chạy quét nhắc học ngay'}
        </button>
      </div>
    </div>
  );
}
