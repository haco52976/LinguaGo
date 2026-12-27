import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';
import { AdminPgToeicPanel } from '@/features/admin/AdminPgToeicPanel';
import type { CEFRLevel, LearningUnit, LessonNode, QuestionItem, VocabCard } from '@/types/linguago';
import { getSpace } from '@/utils/learningUtils';

type AdminTab = 'vocab' | 'pg-toeic' | 'lessons' | 'questions' | 'courses' | 'units' | 'grammar' | 'audit';

export function AdminPortalPage() {
  const { state, setState, openModal, closeModal, showToast } = useApp();
  const navigate = useNavigate();

  const [adminTab, setAdminTab] = useState<AdminTab>('vocab');
  const [adminSearch, setAdminSearch] = useState('');
  const [adminLevel, setAdminLevel] = useState('ALL');
  const [adminStatus, setAdminStatus] = useState('ALL');

  if (!state) return null;
  const s = state;
  const sp = getSpace(s);
  const allLessonsFlat = sp.units.flatMap(u => u.lessons.map(l => ({ unit: u, lesson: l })));

  const q = adminSearch.trim().toLowerCase();
  const matchCommon = (item: { level?: string; status?: string }, fields: Array<string | undefined>, lvOverride?: string) => {
    const lv = lvOverride || item.level;
    if (adminLevel !== 'ALL' && lv && lv !== adminLevel) return false;
    if (adminStatus !== 'ALL' && item.status && item.status !== adminStatus) return false;
    if (q && !fields.some(f => String(f || '').toLowerCase().includes(q))) return false;
    return true;
  };

  const handleSoftDelete = async (payload: { collection: string; id: string; unitId?: string | null; label: string; traceCode?: string }) => {
    const res = await linguagoApi.adminSoftDelete(payload);
    setState(res.state);
    const deleteId = res.pending.deleteId;
    showToast(`Đã xóa ${payload.label}`, {
      seconds: 6,
      undoFn: async () => {
        const uRes = await linguagoApi.adminUndoSoftDelete(deleteId);
        setState(uRes.state);
        showToast(`Đã hoàn tác khôi phục ${payload.label}!`);
      },
      onCommit: async () => {
        const cRes = await linguagoApi.adminCommitSoftDelete(deleteId);
        setState(cRes.state);
      },
    });
  };

  const openVocabModal = (editItem?: VocabCard) => {
    const isEdit = Boolean(editItem);
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const word = String(fd.get('word') || '').trim();
      const meaning = String(fd.get('meaning') || '').trim();
      if (!word || !meaning) {
        showToast('Vui lòng nhập đầy đủ từ tiếng Anh và nghĩa tiếng Việt.');
        return;
      }
      const res = await linguagoApi.adminUpsertVocab({
        id: editItem?.id,
        word,
        ipa: String(fd.get('ipa') || '').trim() || `/${word.toLowerCase()}/`,
        pos: String(fd.get('pos') || 'noun'),
        meaning,
        exampleEn: String(fd.get('exampleEn') || '').trim(),
        exampleVi: String(fd.get('exampleVi') || '').trim(),
        level: String(fd.get('level') || 'A2') as CEFRLevel,
        deckId: String(fd.get('deckId') || sp.vocabDecks[0]?.id || 'deck-a2-5'),
        status: String(fd.get('status') || 'Đã xuất bản'),
      });
      setState(res.state);
      closeModal();
      showToast(isEdit ? `Đã cập nhật từ "${word}"!` : `Đã thêm từ "${word}"!`);
    };

    openModal(
      <form className="col" style={{ gap: 14 }} onSubmit={handleSubmit}>
        <div className="row between">
          <h3>{isEdit ? `Chỉnh sửa từ: ${editItem?.word}` : 'Thêm từ vựng mới'}</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal}><Icon name="x" size={17} /></button>
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Từ tiếng Anh *</label>
            <input name="word" className="input" defaultValue={editItem?.word || ''} placeholder="vd: collaborate" required />
          </div>
          <div className="field">
            <label>Phiên âm IPA</label>
            <input name="ipa" className="input mono" defaultValue={editItem?.ipa || ''} placeholder="/kəˈlæbəreɪt/" />
          </div>
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Nghĩa tiếng Việt *</label>
            <input name="meaning" className="input" defaultValue={editItem?.meaning || ''} placeholder="hợp tác, phối hợp" required />
          </div>
          <div className="field">
            <label>Từ loại</label>
            <select name="pos" className="select" defaultValue={editItem?.pos || 'noun'}>
              {['noun', 'verb', 'adjective', 'adverb'].map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Cấp độ CEFR</label>
            <select name="level" className="select" defaultValue={editItem?.level || 'A2'}>
              {['A1', 'A2', 'B1', 'B2'].map(lv => <option key={lv} value={lv}>{lv}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Bộ bài học (Deck)</label>
            <select name="deckId" className="select" defaultValue={editItem?.deckId || sp.vocabDecks[0]?.id}>
              {sp.vocabDecks.map(d => <option key={d.id} value={d.id}>{d.level} · {d.title}</option>)}
            </select>
          </div>
        </div>
        <div className="field">
          <label>Câu ví dụ tiếng Anh</label>
          <input name="exampleEn" className="input" defaultValue={editItem?.exampleEn || ''} />
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Dịch câu ví dụ</label>
            <input name="exampleVi" className="input" defaultValue={editItem?.exampleVi || ''} />
          </div>
          <div className="field">
            <label>Trạng thái</label>
            <select name="status" className="select" defaultValue={editItem?.status || 'Đã xuất bản'}>
              <option value="Đã xuất bản">Đã xuất bản</option>
              <option value="Bản nháp">Bản nháp</option>
            </select>
          </div>
        </div>
        <div className="row between">
          <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button type="submit" className="btn btn-primary">{isEdit ? 'Lưu thay đổi' : 'Thêm từ vựng'}</button>
        </div>
      </form>
    );
  };

  const openLessonModal = (editUnit?: LearningUnit, editLesson?: LessonNode) => {
    const isEdit = Boolean(editLesson);
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const unitId = editUnit?.id || String(fd.get('unitId') || sp.units[0]?.id);
      const title = String(fd.get('title') || '').trim();
      const shortTitle = String(fd.get('shortTitle') || '').trim();
      if (!title || !shortTitle) {
        showToast('Vui lòng nhập tên bài học và nhãn ngắn.');
        return;
      }
      const res = await linguagoApi.adminUpsertLesson({
        unitId,
        lesson: {
          id: editLesson?.id,
          title,
          shortTitle,
          objective: String(fd.get('objective') || '').trim() || 'Thực hành từ vựng và kỹ năng theo chủ đề Unit.',
          primarySkill: String(fd.get('primarySkill') || 'vocab'),
          status: String(fd.get('status') || 'Đã xuất bản'),
        },
      });
      setState(res.state);
      closeModal();
      showToast('Đã lưu bài học — bản đồ lộ trình cập nhật ngay!');
    };

    openModal(
      <form className="col" style={{ gap: 14 }} onSubmit={handleSubmit}>
        <div className="row between">
          <h3>{isEdit ? 'Chỉnh sửa bài học' : 'Thêm bài học mới vào lộ trình'}</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal}><Icon name="x" size={17} /></button>
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Thuộc Unit *</label>
            <select name="unitId" className="select" defaultValue={editUnit?.id || 'u4'} disabled={isEdit}>
              {sp.units.map(u => <option key={u.id} value={u.id}>{u.code} ({u.level}) · {u.title}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Kỹ năng trọng tâm</label>
            <select name="primarySkill" className="select" defaultValue={editLesson?.primarySkill || 'vocab'}>
              <option value="vocab">Từ vựng</option>
              <option value="grammar">Ngữ pháp</option>
              <option value="reading">Đọc hiểu</option>
              <option value="writing">Luyện viết</option>
              <option value="listen-speak">Nghe &amp; Nói</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label>Tên bài học *</label>
          <input name="title" className="input" defaultValue={editLesson?.title || ''} required />
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Nhãn ngắn trên bản đồ đường cong *</label>
            <input name="shortTitle" className="input" defaultValue={editLesson?.shortTitle || ''} required />
          </div>
          <div className="field">
            <label>Trạng thái</label>
            <select name="status" className="select" defaultValue={editLesson?.status || 'Đã xuất bản'}>
              <option value="Đã xuất bản">Đã xuất bản</option>
              <option value="Bản nháp">Bản nháp</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label>Mục tiêu bài học</label>
          <input name="objective" className="input" defaultValue={editLesson?.objective || ''} />
        </div>
        <div className="row between">
          <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button type="submit" className="btn btn-primary">{isEdit ? 'Lưu bài học' : 'Thêm bài học'}</button>
        </div>
      </form>
    );
  };

  const openQuestionModal = (editItem?: QuestionItem) => {
    const isEdit = Boolean(editItem);
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const qText = String(fd.get('q') || '').trim();
      const opts = [0, 1, 2, 3].map(i => String(fd.get(`o${i}`) || '').trim());
      const exp = String(fd.get('exp') || '').trim();
      if (!qText || opts.some(o => !o) || !exp) {
        showToast('Vui lòng nhập đầy đủ câu hỏi, 4 đáp án A–D và giải thích.');
        return;
      }
      const res = await linguagoApi.adminUpsertQuestion({
        id: editItem?.id,
        q: qText,
        opts,
        ans: Number(fd.get('ans')),
        skill: String(fd.get('skill')),
        level: String(fd.get('level')) as CEFRLevel,
        exp,
        status: 'Đã xuất bản',
      });
      setState(res.state);
      closeModal();
      showToast('Đã lưu ngân hàng câu hỏi — đồng bộ sang trang Kiểm tra!');
    };

    openModal(
      <form className="col" style={{ gap: 12 }} onSubmit={handleSubmit}>
        <div className="row between">
          <h3>{isEdit ? 'Sửa câu hỏi kiểm tra' : 'Thêm câu hỏi kiểm tra mới'}</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal}><Icon name="x" size={17} /></button>
        </div>
        <div className="field">
          <label>Nội dung câu hỏi *</label>
          <input name="q" className="input" defaultValue={editItem?.q || ''} required />
        </div>
        <div className="grid-2">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className="field">
              <label>Đáp án {String.fromCharCode(65 + i)} *</label>
              <input name={`o${i}`} className="input" defaultValue={editItem?.opts?.[i] || ''} required />
            </div>
          ))}
        </div>
        <div className="grid-3">
          <div className="field">
            <label>Đáp án đúng</label>
            <select name="ans" className="select" defaultValue={editItem?.ans ?? 0}>
              {[0, 1, 2, 3].map(i => <option key={i} value={i}>Đáp án {String.fromCharCode(65 + i)}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Kỹ năng</label>
            <select name="skill" className="select" defaultValue={editItem?.skill || 'Ngữ pháp'}>
              {['Ngữ pháp', 'Từ vựng', 'Đọc hiểu', 'Nghe hiểu'].map(sk => <option key={sk} value={sk}>{sk}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Cấp độ</label>
            <select name="level" className="select" defaultValue={editItem?.level || 'A2'}>
              {['A1', 'A2', 'B1', 'B2'].map(lv => <option key={lv} value={lv}>{lv}</option>)}
            </select>
          </div>
        </div>
        <div className="field">
          <label>Giải thích đáp án *</label>
          <input name="exp" className="input" defaultValue={editItem?.exp || ''} required />
        </div>
        <div className="row between">
          <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button type="submit" className="btn btn-primary">{isEdit ? 'Lưu câu hỏi' : 'Thêm câu hỏi'}</button>
        </div>
      </form>
    );
  };

  const tabs: Array<[AdminTab, string]> = [
    ['vocab', `Từ vựng (${sp.vocab.length})`],
    ['pg-toeic', 'Kho TOEIC DB (3.563)'],
    ['lessons', `Bài học (${allLessonsFlat.length})`],
    ['questions', `Câu hỏi (${sp.questions.length})`],
    ['courses', `Khóa học (${sp.courses.length})`],
    ['units', `Unit (${sp.units.length})`],
    ['grammar', `Ngữ pháp (${sp.grammarPatterns.length})`],
    ['audit', `Nhật ký (${sp.auditLog.length})`],
  ];

  return (
    <div style={{ maxWidth: 1420, margin: '0 auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <header className="topbar" style={{ borderColor: 'var(--color-bg-focus)' }}>
        <div className="tb-left">
          <div className="logo-mark admin"><Icon name="shield" size={18} /></div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>LinguaGo Admin Portal</div>
            <div className="muted" style={{ fontSize: '0.76rem' }}>Phạm vi quản trị độc lập · 🇬🇧 Tiếng Anh A1–B2</div>
          </div>
        </div>
        <div className="tb-right">
          <button
            className="btn btn-ghost btn-sm"
            onClick={async () => {
              const res = await linguagoApi.updateSettings({ theme: s.settings.theme === 'dark' ? 'light' : 'dark' });
              setState(res.state);
            }}
          >
            <Icon name={s.settings.theme === 'dark' ? 'sun' : 'moon'} size={15} />{' '}
            {s.settings.theme === 'dark' ? 'Sáng' : 'Tối'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app')}>
            <Icon name="eye" size={15} /> Xem trước trang học
          </button>
          <button
            className="btn btn-danger btn-sm"
            onClick={async () => {
              await linguagoApi.logout();
              setState(prev => (prev ? { ...prev, user: { ...prev.user, loggedIn: false, role: 'learner' } } : prev));
              showToast('Đã đăng xuất khỏi Cổng quản trị.');
              navigate('/admin/login');
            }}
          >
            <Icon name="logout" size={15} /> Đăng xuất
          </button>
        </div>
      </header>

      <div className="grid-4">
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Khóa học &amp; Unit</span>
          <span className="kpi-num">
            {sp.courses.length} <span className="muted" style={{ fontSize: '0.9rem' }}>khóa · {sp.units.length} Unit</span>
          </span>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Kho từ vựng</span>
          <div className="row between">
            <span className="kpi-num">{sp.vocab.length}</span>
            <span className="badge success">{sp.vocab.filter(v => v.status === 'Đã xuất bản').length} xuất bản</span>
          </div>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Bài học trên Lộ trình</span>
          <span className="kpi-num">{allLessonsFlat.length}</span>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Ngân hàng Câu hỏi</span>
          <span className="kpi-num">{sp.questions.length}</span>
        </div>
      </div>

      <div className="card col" style={{ gap: 14 }}>
        <div className="row between">
          <div className="tabs" style={{ border: 0, padding: 0 }}>
            {tabs.map(([k, lbl]) => (
              <button key={k} className={`tab-btn ${adminTab === k ? 'active' : ''}`} data-admtab={k} onClick={() => setAdminTab(k)}>
                {lbl}
              </button>
            ))}
          </div>
          <div className="row">
            {adminTab === 'vocab' && (
              <button className="btn btn-primary btn-sm" onClick={() => openVocabModal()}>
                <Icon name="plus" size={15} /> Thêm từ vựng
              </button>
            )}
            {adminTab === 'lessons' && (
              <button className="btn btn-primary btn-sm" onClick={() => openLessonModal()}>
                <Icon name="plus" size={15} /> Thêm bài học
              </button>
            )}
            {adminTab === 'questions' && (
              <button className="btn btn-primary btn-sm" onClick={() => openQuestionModal()}>
                <Icon name="plus" size={15} /> Thêm câu hỏi
              </button>
            )}
          </div>
        </div>

        {adminTab !== 'audit' && adminTab !== 'pg-toeic' && (
          <div className="row between">
            <input
              className="input"
              style={{ maxWidth: 340 }}
              value={adminSearch}
              onChange={e => setAdminSearch(e.target.value)}
              placeholder="Tìm kiếm nội dung..."
            />
            <div className="row">
              <select className="select" style={{ width: 130 }} value={adminLevel} onChange={e => setAdminLevel(e.target.value)}>
                {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
                  <option key={lv} value={lv}>{lv === 'ALL' ? 'Mọi cấp độ' : `CEFR ${lv}`}</option>
                ))}
              </select>
              <select className="select" style={{ width: 155 }} value={adminStatus} onChange={e => setAdminStatus(e.target.value)}>
                {['ALL', 'Đã xuất bản', 'Bản nháp'].map(st => (
                  <option key={st} value={st}>{st === 'ALL' ? 'Mọi trạng thái' : st}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div id="adm-results">
          {adminTab === 'vocab' && (
            <div className="tbl-wrap">
              <table className="data-tbl">
                <thead>
                  <tr><th>Từ</th><th>IPA</th><th>Nghĩa</th><th>Ví dụ</th><th>Cấp độ</th><th>Trạng thái</th><th>Thao tác</th></tr>
                </thead>
                <tbody>
                  {sp.vocab.filter(v => matchCommon(v, [v.word, v.meaning, v.exampleEn])).map(v => (
                    <tr key={v.id}>
                      <td data-label="Từ"><strong>{v.word}</strong> <span className="muted" style={{ fontSize: '0.76rem' }}>({v.pos})</span></td>
                      <td data-label="IPA" className="mono" style={{ fontSize: '0.82rem' }}>{v.ipa}</td>
                      <td data-label="Nghĩa">{v.meaning}</td>
                      <td data-label="Ví dụ" style={{ maxWidth: 250, fontSize: '0.84rem' }} className="muted">{v.exampleEn || '—'}</td>
                      <td data-label="Cấp độ"><span className="badge primary">{v.level}</span></td>
                      <td data-label="Trạng thái"><span className={`badge ${v.status === 'Đã xuất bản' ? 'success' : 'warning'}`}>{v.status}</span></td>
                      <td data-label="Thao tác">
                        <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => openVocabModal(v)}>Sửa</button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleSoftDelete({ collection: 'vocab', id: v.id, label: `từ vựng "${v.word}"`, traceCode: 'UC-12' })}
                          >
                            <Icon name="trash" size={14} /> Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {adminTab === 'lessons' && (
            <div className="tbl-wrap">
              <table className="data-tbl">
                <thead>
                  <tr><th>Bài học</th><th>Unit</th><th>Kỹ năng</th><th>Cấp độ</th><th>Trạng thái</th><th>Thao tác</th></tr>
                </thead>
                <tbody>
                  {allLessonsFlat
                    .filter(({ unit, lesson }) => matchCommon(lesson, [lesson.title, lesson.shortTitle, unit.code], unit.level))
                    .map(({ unit, lesson }) => (
                      <tr key={lesson.id}>
                        <td data-label="Bài học"><strong>{lesson.title}</strong></td>
                        <td data-label="Unit">{unit.code}</td>
                        <td data-label="Kỹ năng"><span className="badge accent">{lesson.primarySkill}</span></td>
                        <td data-label="Cấp độ"><span className="badge primary">{unit.level}</span></td>
                        <td data-label="Trạng thái"><span className={`badge ${lesson.status === 'Đã xuất bản' ? 'success' : 'warning'}`}>{lesson.status}</span></td>
                        <td data-label="Thao tác">
                          <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}>
                            <button className="btn btn-ghost btn-sm" onClick={() => openLessonModal(unit, lesson)}>Sửa</button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleSoftDelete({ collection: 'lesson', unitId: unit.id, id: lesson.id, label: `bài học "${lesson.title}"`, traceCode: 'UC-12' })}
                            >
                              <Icon name="trash" size={14} /> Xóa
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {adminTab === 'questions' && (
            <div className="tbl-wrap">
              <table className="data-tbl">
                <thead>
                  <tr><th>Câu hỏi</th><th>Kỹ năng</th><th>Đáp án đúng</th><th>Cấp độ</th><th>Trạng thái</th><th>Thao tác</th></tr>
                </thead>
                <tbody>
                  {sp.questions.filter(x => matchCommon(x, [x.q, x.skill, x.exp])).map(item => (
                    <tr key={item.id}>
                      <td data-label="Câu hỏi" style={{ maxWidth: 340 }}><strong>{item.q}</strong></td>
                      <td data-label="Kỹ năng"><span className="badge accent">{item.skill}</span></td>
                      <td data-label="Đáp án đúng"><span className="badge success">{item.opts[item.ans]}</span></td>
                      <td data-label="Cấp độ"><span className="badge primary">{item.level}</span></td>
                      <td data-label="Trạng thái"><span className={`badge ${item.status === 'Đã xuất bản' ? 'success' : 'warning'}`}>{item.status}</span></td>
                      <td data-label="Thao tác">
                        <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => openQuestionModal(item)}>Sửa</button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleSoftDelete({ collection: 'questions', id: item.id, label: `câu hỏi "${item.q.slice(0, 28)}..."`, traceCode: 'UC-12' })}
                          >
                            <Icon name="trash" size={14} /> Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {adminTab === 'courses' && (
            <div className="tbl-wrap">
              <table className="data-tbl">
                <thead><tr><th>Tên khóa học</th><th>Cấp độ</th><th>Chủ đề</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
                <tbody>
                  {sp.courses.filter(c => matchCommon(c, [c.name, c.topic])).map(c => (
                    <tr key={c.id}>
                      <td data-label="Khóa học"><strong>{c.name}</strong></td>
                      <td data-label="Cấp độ"><span className="badge primary">{c.level}</span></td>
                      <td data-label="Chủ đề">{c.topic}</td>
                      <td data-label="Trạng thái"><span className={`badge ${c.status === 'Đã xuất bản' ? 'success' : 'warning'}`}>{c.status}</span></td>
                      <td data-label="Thao tác">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={async () => {
                            const res = await linguagoApi.adminToggleStatus({ collection: 'courses', id: c.id });
                            setState(res.state);
                          }}
                        >
                          {c.status === 'Đã xuất bản' ? 'Chuyển nháp' : 'Xuất bản'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {adminTab === 'units' && (
            <div className="tbl-wrap">
              <table className="data-tbl">
                <thead><tr><th>Mã Unit</th><th>Tiêu đề</th><th>Số bài</th><th>Cấp độ</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
                <tbody>
                  {sp.units.filter(u => matchCommon(u, [u.code, u.title])).map(u => (
                    <tr key={u.id}>
                      <td data-label="Unit"><strong>{u.code}</strong></td>
                      <td data-label="Tiêu đề">{u.title}</td>
                      <td data-label="Số bài">{u.lessons.length} bài</td>
                      <td data-label="Cấp độ"><span className="badge primary">{u.level}</span></td>
                      <td data-label="Trạng thái"><span className={`badge ${u.status === 'Đã xuất bản' ? 'success' : 'warning'}`}>{u.status}</span></td>
                      <td data-label="Thao tác">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={async () => {
                            const res = await linguagoApi.adminToggleStatus({ collection: 'units', id: u.id });
                            setState(res.state);
                          }}
                        >
                          {u.status === 'Đã xuất bản' ? 'Chuyển nháp' : 'Xuất bản'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {adminTab === 'grammar' && (
            <div className="tbl-wrap">
              <table className="data-tbl">
                <thead><tr><th>Công thức</th><th>Tên mẫu ngữ pháp</th><th>Cấp độ</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
                <tbody>
                  {sp.grammarPatterns.filter(g => matchCommon(g, [g.formula, g.title])).map(g => (
                    <tr key={g.id}>
                      <td data-label="Công thức" className="mono"><strong>{g.formula}</strong></td>
                      <td data-label="Tên mẫu">{g.title}</td>
                      <td data-label="Cấp độ"><span className="badge primary">{g.level}</span></td>
                      <td data-label="Trạng thái"><span className={`badge ${g.status === 'Đã xuất bản' ? 'success' : 'warning'}`}>{g.status}</span></td>
                      <td data-label="Thao tác">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={async () => {
                            const res = await linguagoApi.adminToggleStatus({ collection: 'grammarPatterns', id: g.id });
                            setState(res.state);
                          }}
                        >
                          {g.status === 'Đã xuất bản' ? 'Chuyển nháp' : 'Xuất bản'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {adminTab === 'pg-toeic' && <AdminPgToeicPanel />}

          {adminTab === 'audit' && (
            <div className="col" style={{ gap: 8 }}>
              {sp.auditLog.map(log => (
                <div key={log.id} className="card subtle row between" style={{ padding: '12px 16px' }} data-trace={log.traceCode || ''}>
                  <div className="row">
                    <span className="badge primary">{log.actor}</span>
                    <strong>{log.action}</strong>
                  </div>
                  <span className="mono muted" style={{ fontSize: '0.82rem' }}>{log.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
