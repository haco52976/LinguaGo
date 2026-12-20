import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';
import { findLessonById, getPublishedSpace, getSpace, playSfx } from '@/utils/learningUtils';

function countWords(text: string): number {
  const clean = String(text || '').trim();
  return clean ? clean.split(/\s+/).length : 0;
}

export function WritingPage() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();
  const { promptId } = useParams();
  const [searchParams] = useSearchParams();

  const [hubTab, setHubTab] = useState<'library' | 'mine'>('library');
  const [hubLevel, setHubLevel] = useState('ALL');
  const [hubStatus, setHubStatus] = useState<'ALL' | 'new' | 'draft' | 'done'>('ALL');
  const [hintTab, setHintTab] = useState<'grammar' | 'vocab' | 'check'>('grammar');

  const [draftText, setDraftText] = useState('');
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    promptId: string;
    words: number;
    scorePct: number;
    suggestions: Array<{ type: string; original: string; fix: string; note: string }>;
  } | null>(null);

  const lessonParam = searchParams.get('lesson') || '';
  const fromParam = searchParams.get('from') || '';

  useEffect(() => {
    if (!state || !promptId) return;
    const sp = getSpace(state);
    const d = sp.progress.writingDrafts?.[promptId];
    setDraftText(d?.content ?? d?.text ?? '');
    setSavedAt(d?.updatedAt ?? d?.savedAt ?? null);
    setFeedback(null);
  }, [promptId]);

  // 30s Auto-save to Backend (NFR-05)
  useEffect(() => {
    if (!promptId || !draftText.trim()) return;
    const iv = window.setInterval(async () => {
      try {
        const res = await linguagoApi.saveWritingDraft({ promptId, content: draftText });
        setState(res.state);
        setSavedAt(res.updatedAt);
      } catch {
        // ignore transient errors
      }
    }, 30000);
    return () => window.clearInterval(iv);
  }, [promptId, draftText, setState]);

  if (!state) return null;
  const s = state;
  const sp = getSpace(s);
  const pub = getPublishedSpace(s);
  const allPrompts = [...pub.writingPrompts, ...pub.customWritingPrompts];

  // TIER 2: WRITING STUDIO
  if (promptId) {
    const prompt = allPrompts.find(p => p.id === promptId) || pub.writingPrompts[0];
    const words = countWords(draftText);
    const enough = words >= 50;
    const foundLesson = lessonParam ? findLessonById(pub, lessonParam) : null;

    const handleSubmit = async () => {
      if (!enough) return;
      try {
        const res = await linguagoApi.submitWriting({ promptId: prompt.id, content: draftText });
        setState(res.state);
        setFeedback({
          promptId: prompt.id,
          words: res.analysis.words,
          scorePct: res.analysis.scorePct,
          suggestions: res.analysis.suggestions,
        });
        if (lessonParam) {
          const lRes = await linguagoApi.markLessonSkill({ lessonId: lessonParam, skillKey: 'writing' });
          setState(lRes.state);
        }
        playSfx(res.analysis.suggestions.length ? 'err' : 'ok', s.settings.soundEffects);
        showToast(`Đã nộp bài viết (${res.analysis.words} từ · ${res.analysis.scorePct}%)!`);
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Lỗi khi nộp bài viết.');
      }
    };

    return (
      <div className="col" style={{ gap: 14 }}>
        {foundLesson && (
          <div className="context-bar">
            <span>
              <strong>Đang học theo lộ trình:</strong> {foundLesson.unit.code} ({foundLesson.unit.level}) › {foundLesson.lesson.title}
            </span>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => navigate(fromParam === 'app' ? '/app' : `/app/path/${foundLesson.unit.level}`)}
            >
              <Icon name="arrowLeft" size={14} /> {fromParam === 'app' ? 'Quay lại Tổng quan' : `Quay lại Lộ trình ${foundLesson.unit.level}`}
            </button>
          </div>
        )}

        <div className="card row between" style={{ padding: '12px 18px' }}>
          <div className="breadcrumb">
            <button onClick={() => navigate('/app/writing')}>
              <Icon name="arrowLeft" size={14} /> {prompt.isCustom ? 'Đề viết của tôi' : 'Thư viện chuẩn'}
            </button>
            <span>/</span>
            <span>CEFR {prompt.level}</span>
            <span>/</span>
            <strong>{prompt.title}</strong>
          </div>
          <div className="row">
            {prompt.isCustom && <span className="badge purple">Cá nhân</span>}
            <span className="badge neutral">
              Tự lưu mỗi 30 giây{savedAt ? ` · Đã lưu lúc ${savedAt}` : ''}
            </span>
          </div>
        </div>

        <div className="split-main">
          <div className="col" style={{ gap: 16 }}>
            <div className="card col" style={{ gap: 12 }}>
              <div className="row between">
                <div className="row">
                  <span className="badge primary">CEFR {prompt.level}</span>
                  <span className="badge neutral">{prompt.genre || 'Luyện viết'}</span>
                </div>
                <span className={`badge ${enough ? 'success' : 'warning'}`}>{words} / 50 từ tối thiểu</span>
              </div>
              <h3>{prompt.title}</h3>
              <p className="muted" style={{ fontSize: '0.9rem' }}>{prompt.instruction}</p>
              <textarea
                className="textarea"
                value={draftText}
                onChange={e => setDraftText(e.target.value)}
                placeholder="Nhập bài viết tiếng Anh của bạn tại đây (tối thiểu 50 từ)... Bạn có thể bấm '+ Chèn mẫu' ở cột phải để dựng khung nhanh."
              />
              <div className="row between">
                <span className="muted" style={{ fontSize: '0.82rem' }}>
                  {enough ? '✅ Đã đạt tối thiểu 50 từ — sẵn sàng nộp bài!' : `⚠️ Cần thêm ${50 - words} từ nữa để đủ điều kiện nộp bài.`}
                </span>
                <div className="row">
                  <button className="btn btn-ghost btn-sm" onClick={() => { setDraftText(''); setFeedback(null); }}>
                    Xóa nháp
                  </button>
                  <button className="btn btn-primary" disabled={!enough} onClick={handleSubmit}>
                    <Icon name="check" size={16} /> Nộp bài &amp; Soát lỗi
                  </button>
                </div>
              </div>
            </div>

            {feedback && feedback.promptId === prompt.id && (
              <div
                className="card col"
                style={{
                  gap: 12,
                  borderColor: feedback.suggestions.length ? 'var(--color-status-warning)' : 'var(--color-brand-primary)',
                }}
              >
                <div className="row between">
                  <h3>Kiểm tra nhanh lỗi phổ biến (Cục bộ)</h3>
                  <span className={`badge ${feedback.suggestions.length ? 'warning' : 'success'}`}>
                    {feedback.suggestions.length
                      ? `Phát hiện ${feedback.suggestions.length} gợi ý · ${feedback.scorePct}%`
                      : `Không phát hiện lỗi cơ bản · ${feedback.scorePct}%`}
                  </span>
                </div>
                {feedback.suggestions.length > 0 ? (
                  feedback.suggestions.map((sg, i) => (
                    <div key={i} className="card subtle row between" style={{ padding: '10px 14px' }}>
                      <div>
                        <div>
                          <span className="badge danger">{sg.original}</span> →{' '}
                          <span className="badge success">{sg.fix}</span>
                        </div>
                        <div className="muted" style={{ fontSize: '0.84rem', marginTop: 4 }}>{sg.note}</div>
                      </div>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          setDraftText(t => t.replace(new RegExp(sg.original, 'i'), sg.fix));
                          showToast(`Đã áp dụng sửa: "${sg.fix}"`);
                        }}
                      >
                        Áp dụng sửa
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="muted" style={{ fontSize: '0.86rem' }}>
                    Bài viết đã được ghi nhận vào tiến độ kỹ năng Viết.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="card col" style={{ gap: 12 }}>
            <div className="tabs">
              <button className={`tab-btn ${hintTab === 'grammar' ? 'active' : ''}`} onClick={() => setHintTab('grammar')}>
                Mẫu câu
              </button>
              <button className={`tab-btn ${hintTab === 'vocab' ? 'active' : ''}`} onClick={() => setHintTab('vocab')}>
                Từ vựng
              </button>
              <button className={`tab-btn ${hintTab === 'check' ? 'active' : ''}`} onClick={() => setHintTab('check')}>
                Checklist
              </button>
            </div>

            {hintTab === 'grammar' ? (
              <div className="col" style={{ gap: 10 }}>
                {prompt.grammarTips.map((t, i) => (
                  <div key={i} className="card subtle col" style={{ padding: 12, gap: 6 }}>
                    <div className="row between">
                      <strong style={{ fontSize: '0.85rem', color: 'var(--color-brand-primary)' }}>{t.label}</strong>
                      <button
                        className="btn btn-secondary btn-sm"
                        style={{ minHeight: 30, padding: '3px 9px' }}
                        onClick={() => setDraftText(prev => (prev ? `${prev.trim()} ${t.sample}` : t.sample))}
                      >
                        + Chèn mẫu
                      </button>
                    </div>
                    <div style={{ fontSize: '0.85rem' }}>&quot;{t.sample}&quot;</div>
                  </div>
                ))}
              </div>
            ) : hintTab === 'vocab' ? (
              <div className="col" style={{ gap: 8 }}>
                {prompt.vocabTips.map((item, i) => {
                  const w = typeof item === 'string' ? item : item.w;
                  const vi = typeof item === 'string' ? '' : item.vi;
                  return (
                    <button
                      key={i}
                      className="card subtle row between"
                      style={{ padding: '9px 12px', textAlign: 'left' }}
                      onClick={() => setDraftText(prev => (prev ? `${prev} ${w}` : w))}
                    >
                      <span>
                        <strong>{w}</strong>
                        {vi && <span className="muted"> · {vi}</span>}
                      </span>
                      <span className="badge primary">+ Chèn</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <ul className="muted" style={{ paddingLeft: 18, fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: 6, margin: 0 }}>
                <li>Độ dài tối thiểu 50 từ.</li>
                <li>Có lời chào mở đầu &amp; lời cảm ơn kết thúc rõ ràng.</li>
                <li>Dùng đúng cấu trúc ngữ pháp của trình độ {prompt.level}.</li>
                <li>Kiểm tra viết hoa đại từ &quot;I&quot; và dấu câu cuối dòng.</li>
              </ul>
            )}
          </div>
        </div>
      </div>
    );
  }

  // TIER 1: 2-TAB WRITING HUB
  const drafts = sp.progress.writingDrafts || {};
  const exRes = pub.progress.exerciseResults || {};
  const statusOf = (p: (typeof allPrompts)[number]) => {
    if (exRes[`write-${p.id}`]) return 'done';
    const txt = drafts[p.id]?.content ?? drafts[p.id]?.text ?? '';
    if (countWords(txt) > 0) return 'draft';
    return 'new';
  };
  const sourceList = hubTab === 'library' ? pub.writingPrompts : pub.customWritingPrompts;
  const filteredPrompts = sourceList.filter(p => {
    if (hubLevel !== 'ALL' && p.level !== hubLevel) return false;
    if (hubStatus !== 'ALL' && statusOf(p) !== hubStatus) return false;
    return true;
  });

  return (
    <div className="col" style={{ gap: 18 }}>
      <div className="hero-card col" style={{ padding: 24, gap: 12 }}>
        <div className="row between">
          <div>
            <span className="badge purple">Luyện viết học thuật &amp; công sở · ≥ 50 từ</span>
            <h1 style={{ fontSize: '1.6rem', marginTop: 6 }}>Phòng Luyện viết Tiếng Anh</h1>
            <p className="muted">
              Chọn đề từ Thư viện chuẩn A1–B2 hoặc tạo đề viết cá nhân; hệ thống đếm từ trực tiếp, tự lưu mỗi 30 giây và gợi ý sửa lỗi.
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setHubTab('mine')}
          >
            <Icon name="sparkles" size={16} /> Đề viết của tôi ({pub.customWritingPrompts.length})
          </button>
        </div>

        <div className="row between">
          <div className="tabs" style={{ border: 0, padding: 0 }}>
            <button className={`tab-btn ${hubTab === 'library' ? 'active' : ''}`} data-wrht="library" onClick={() => setHubTab('library')}>
              Thư viện chuẩn A1–B2 ({pub.writingPrompts.length})
            </button>
            <button className={`tab-btn ${hubTab === 'mine' ? 'active' : ''}`} data-wrht="mine" onClick={() => setHubTab('mine')}>
              Đề viết của tôi ({pub.customWritingPrompts.length})
            </button>
          </div>
          <div className="row">
            <div className="pill-group">
              {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
                <button key={lv} className={`pill-opt ${hubLevel === lv ? 'active' : ''}`} onClick={() => setHubLevel(lv)}>
                  {lv === 'ALL' ? 'Tất cả' : lv}
                </button>
              ))}
            </div>
            <div className="pill-group">
              {(
                [
                  ['ALL', 'Mọi trạng thái'],
                  ['new', 'Chưa làm'],
                  ['draft', 'Bản nháp'],
                  ['done', 'Đã nộp'],
                ] as const
              ).map(([k, lbl]) => (
                <button key={k} className={`pill-opt ${hubStatus === k ? 'active' : ''}`} onClick={() => setHubStatus(k)}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        {filteredPrompts.length ? (
          filteredPrompts.map(p => {
            const st = statusOf(p);
            const wCnt = countWords(drafts[p.id]?.content ?? drafts[p.id]?.text ?? '');
            return (
              <div key={p.id} className="hub-card" style={{ cursor: 'pointer' }} onClick={() => navigate(`/app/writing/${p.id}`)}>
                <div className="row between">
                  <div className="row" style={{ gap: 6 }}>
                    <span className="badge primary">CEFR {p.level}</span>
                    <span className="badge neutral">{p.genre || 'Luyện viết'}</span>
                    {p.isCustom && <span className="badge purple">Cá nhân</span>}
                  </div>
                  <span className={`badge ${st === 'done' ? 'success' : st === 'draft' ? 'warning' : 'neutral'}`}>
                    {st === 'done' ? 'Đã nộp ✓' : st === 'draft' ? `Nháp · ${wCnt} từ` : 'Chưa làm'}
                  </span>
                </div>
                <h3>{p.title}</h3>
                <p className="muted" style={{ fontSize: '0.86rem', flex: 1 }}>{p.instruction}</p>
                <div className="row between" style={{ marginTop: 4 }}>
                  <span className="muted" style={{ fontSize: '0.8rem' }}>
                    Tối thiểu 50 từ · {p.grammarTips.length} mẫu gợi ý
                  </span>
                  <div className="row">
                    {p.isCustom && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={async e => {
                          e.stopPropagation();
                          const res = await linguagoApi.deleteCustomWritingPrompt(p.id);
                          setState(res.state);
                          showToast('Đã xóa đề viết cá nhân.');
                        }}
                      >
                        <Icon name="trash" size={14} />
                      </button>
                    )}
                    <span style={{ color: 'var(--color-brand-primary)', fontWeight: 700, fontSize: '0.88rem' }}>
                      {st === 'draft' ? 'Viết tiếp →' : 'Vào viết bài →'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="card col" style={{ gridColumn: '1/-1', textAlign: 'center', alignItems: 'center', padding: 32, gap: 10 }}>
            <h3>{hubTab === 'mine' ? 'Bạn chưa tạo đề viết cá nhân nào' : 'Không có đề viết phù hợp bộ lọc'}</h3>
            <p className="muted">
              {hubTab === 'mine'
                ? 'Tạo đề viết riêng theo tình huống công việc/học tập của bạn — sẽ lưu gọn tại đây.'
                : 'Hãy thử đổi bộ lọc trình độ hoặc trạng thái.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
