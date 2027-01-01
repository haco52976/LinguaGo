import { activatable } from '@/components/common/a11y';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { isAxiosError } from 'axios';
import { apiClient } from '@/services/apiClient';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';
import { findLessonById, getPublishedSpace, getSpace, playSfx } from '@/utils/learningUtils';
import { TranslationStudio } from '@/features/writing/TranslationStudio';
import {
  TRANSLATION_SCENARIOS,
  buildCustomScenario,
  type TranslationScenario,
} from '@/features/writing/translationScenarios';

function countWords(text: string): number {
  const clean = String(text || '').trim();
  return clean ? clean.split(/\s+/).length : 0;
}

/**
 * BUG-T1-002a: Word-boundary-safe, case-aware suggestion replacement.
 * Prevents single-letter fixes like `i -> I` from corrupting words like `this -> thIs`,
 * and uses a replacer callback `() => fix` so `$` characters in `fix` are never interpreted.
 */
function applySafeSuggestionFix(text: string, original: string, fix: string): { next: string; changed: boolean } {
  const orig = String(original || '');
  if (!orig) return { next: text, changed: false };
  const escaped = orig.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const startBoundary = /^[A-Za-z0-9_]/.test(orig) ? '\\b' : '';
  const endBoundary = /[A-Za-z0-9_]$/.test(orig) ? '\\b' : '';
  const pattern = `${startBoundary}${escaped}${endBoundary}`;

  const exactRe = new RegExp(pattern);
  if (exactRe.test(text)) {
    const next = text.replace(exactRe, () => fix);
    return { next, changed: next !== text };
  }
  const ciRe = new RegExp(pattern, 'i');
  if (ciRe.test(text)) {
    const next = text.replace(ciRe, () => fix);
    return { next, changed: next !== text };
  }
  return { next: text, changed: false };
}

const SAMPLE_CUSTOM_VI = `Vàng thuộc giống chó ta nên dáng người gọn gàng, săn chắc mà vẫn nhanh nhẹn. Bộ lông vàng óng như mật trải đều khắp thân, sờ vào êm và hơi ấm dưới nắng sớm. Đôi mắt nâu đen lúc nào cũng long lanh, vừa tò mò vừa biết dỗ dành. Buổi sáng, chỉ cần nghe tiếng dép lẹp xẹp là chú đã vươn vai, nhảy cẫng lên đòi ra sân. Với mình, Vàng không chỉ là con vật nuôi mà là một người bạn nhỏ đúng nghĩa.`;

type CefrLv = 'A1' | 'A2' | 'B1' | 'B2';

interface WritingDetail {
  id: number;
  title: string | null;
  content: string;
  word_count: number;
  status: 'BanNhap' | 'DaNop';
  updated_at: string;
  suggestions: Array<{
    id: number;
    original: string;
    fix: string;
    type: 'ChinhTa' | 'NguPhap' | 'TuVung';
    explanation: string | null;
    applied?: boolean;
  }>;
}

const ERROR_TYPE_LABEL = { ChinhTa: 'Chính tả', NguPhap: 'Ngữ pháp', TuVung: 'Từ vựng' };

function apiError(err: unknown, fallback: string): string {
  return (isAxiosError<{ error?: string }>(err) && err.response?.data?.error) || fallback;
}

function NewPromptModal({
  defaultLevel,
  onClose,
  onCreate,
}: {
  defaultLevel: CefrLv;
  onClose: () => void;
  onCreate: (p: { title: string; level: CefrLv; genre: string; instruction: string }) => Promise<void>;
}) {
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<CefrLv>(defaultLevel);
  const [genre, setGenre] = useState('Email');
  const [instruction, setInstruction] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5 || title.trim().length > 120) {
      setError('Tiêu đề phải từ 5 đến 120 ký tự.');
      return;
    }
    if (instruction.trim().length < 20 || instruction.trim().length > 1000) {
      setError('Yêu cầu đề bài phải từ 20 đến 1000 ký tự.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onCreate({ title: title.trim(), level, genre, instruction: instruction.trim() });
    } catch (err) {
      setError(apiError(err, 'Không lưu được đề viết. Hãy thử lại.'));
      setSaving(false);
    }
  };

  return createPortal(
    <div className="fv-overlay" onMouseDown={e => e.target === e.currentTarget && !saving && onClose()}>
      <form className="fv-dialog fv-form" role="dialog" aria-modal="true" aria-label="Tạo đề viết mới" onSubmit={submit}>
        <h3>Tạo đề viết mới</h3>
        <div className="field">
          <label htmlFor="np-title">Tiêu đề</label>
          <input id="np-title" className="input" autoFocus maxLength={120} value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="np-level">Trình độ CEFR</label>
            <select id="np-level" className="select" value={level} onChange={e => setLevel(e.target.value as CefrLv)}>
              {(['A1', 'A2', 'B1', 'B2'] as const).map(lv => <option key={lv} value={lv}>CEFR {lv}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="np-genre">Thể loại</label>
            <select id="np-genre" className="select" value={genre} onChange={e => setGenre(e.target.value)}>
              {['Email', 'Essay', 'Báo cáo', 'Thư tín', 'Đoạn văn'].map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="np-instruction">Yêu cầu đề bài</label>
          <textarea id="np-instruction" className="textarea" maxLength={1000} value={instruction} onChange={e => setInstruction(e.target.value)} />
        </div>
        {error && <div className="fv-error" role="alert">{error}</div>}
        <div className="row between">
          <button type="button" className="btn btn-ghost" disabled={saving} onClick={onClose}>Hủy</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Đang lưu...' : 'Tạo đề & vào viết'}</button>
        </div>
      </form>
    </div>,
    document.body
  );
}

function WritingHistoryDrawer({
  essayId,
  onClose,
  onResume,
}: {
  essayId: number;
  onClose: () => void;
  onResume: (essay: WritingDetail) => Promise<void>;
}) {
  const [essay, setEssay] = useState<WritingDetail | null>(null);
  const [error, setError] = useState('');
  const [resuming, setResuming] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setEssay(null);
    setError('');
    apiClient
      .get<WritingDetail>(`/features/writing/${essayId}`, { signal: controller.signal })
      .then(res => setEssay(res.data))
      .catch(err => {
        if (!controller.signal.aborted) setError(apiError(err, 'Không tải được bài viết.'));
      });
    return () => controller.abort();
  }, [essayId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div className="fv-drawer-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <aside className="fv-drawer" role="dialog" aria-modal="true" aria-label="Chi tiết bài viết">
        <div className="row between">
          <h3>Bài #{essayId}</h3>
          <button type="button" className="btn btn-ghost btn-icon" aria-label="Đóng" onClick={onClose}>
            <Icon name="x" size={17} />
          </button>
        </div>
        {error && <div className="fv-state fv-error">{error}</div>}
        {!essay && !error && <div className="fv-state">Đang tải...</div>}
        {essay && (
          <>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <span className={`badge ${essay.status === 'DaNop' ? 'success' : 'warning'}`}>
                {essay.status === 'DaNop' ? 'Đã nộp' : 'Bản nháp'}
              </span>
              <span className="muted">{essay.word_count} từ · {essay.updated_at}</span>
            </div>
            {essay.title && <strong>{essay.title}</strong>}
            <div className="card subtle fv-essay">{essay.content}</div>
            <strong>Gợi ý sửa lỗi ({essay.suggestions.length})</strong>
            {essay.suggestions.length === 0 && <span className="muted">Bài này không có gợi ý sửa lỗi nào được lưu.</span>}
            {essay.suggestions.map(sg => (
              <div key={sg.id} className="card subtle col" style={{ gap: 6, padding: 12 }}>
                <div className="row between">
                  <span className="badge neutral">{ERROR_TYPE_LABEL[sg.type]}</span>
                  {sg.applied && <span className="badge success">Đã áp dụng ✓</span>}
                </div>
                <div><strong>Câu gốc:</strong> {sg.original}</div>
                <div><strong>Đề xuất sửa:</strong> {sg.fix}</div>
                <div className="muted">
                  <strong>Giải thích:</strong> {sg.explanation || 'Chưa có giải thích được lưu cho gợi ý này.'}
                </div>
              </div>
            ))}
            {essay.status === 'BanNhap' && (
              <button
                type="button"
                className="btn btn-primary"
                disabled={resuming}
                onClick={async () => {
                  setResuming(true);
                  setError('');
                  try {
                    await onResume(essay);
                  } catch (err) {
                    setError(apiError(err, 'Không mở lại được bản nháp.'));
                  } finally {
                    setResuming(false);
                  }
                }}
              >
                {resuming ? 'Đang mở...' : 'Viết tiếp'}
              </button>
            )}
          </>
        )}
      </aside>
    </div>,
    document.body
  );
}

export function WritingPage() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();
  const { promptId } = useParams();
  const [searchParams] = useSearchParams();

  // Hub tabs: Translation Studio (default), Essay Library (BR-03), My Custom Prompts
  const [hubTab, setHubTab] = useState<'translate' | 'library' | 'mine'>('translate');
  const [trModeFilter, setTrModeFilter] = useState<'ALL' | 'dialogue' | 'passage'>('ALL');
  const [hubLevel, setHubLevel] = useState('ALL');
  const [hubStatus, setHubStatus] = useState<'ALL' | 'new' | 'draft' | 'done'>('ALL');
  const [hintTab, setHintTab] = useState<'grammar' | 'vocab' | 'check'>('grammar');

  // Active Translation Studio scenario (curated or user-pasted)
  const [activeScenario, setActiveScenario] = useState<TranslationScenario | null>(null);
  const [showCustomPaste, setShowCustomPaste] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customText, setCustomText] = useState('');
  const [customLevel, setCustomLevel] = useState<'A1' | 'A2' | 'B1' | 'B2'>('B1');
  
  // Modal tạo đề + drawer lịch sử
  const [showNewPrompt, setShowNewPrompt] = useState(false);
  const [drawerId, setDrawerId] = useState<number | null>(null);

  // Essay Studio states
  const [draftText, setDraftText] = useState('');
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [pgSavedId, setPgSavedId] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const lastSavedContentRef = useRef('');
  const [feedback, setFeedback] = useState<{
    promptId: string;
    words: number;
    scorePct: number;
    suggestions: Array<{ id?: number; applied?: boolean; type: string; original: string; fix: string; note: string }>;
  } | null>(null);

  // PostgreSQL BAI_VIET History
  const [pgHistory, setPgHistory] = useState<
    Array<{
      id: number;
      word_count: number;
      status: 'BanNhap' | 'DaNop';
      preview: string;
      updated_at: string;
      suggestion_count: number;
    }>
  >([]);

  const lessonParam = searchParams.get('lesson') || '';
  const fromParam = searchParams.get('from') || '';

  const loadPgHistory = async () => {
    try {
      const res = await linguagoApi.listPgWritingHistory(8);
      setPgHistory(res.items || []);
    } catch {
      // ignore if backend unavailable
    }
  };

  useEffect(() => {
    void loadPgHistory();
  }, []);

  useEffect(() => {
    if (!state || !promptId) return;
    const resumeId = Number(searchParams.get('resumeId') || 0);
    if (resumeId > 0) {
      apiClient
        .get<WritingDetail>(`/features/writing/${resumeId}`)
        .then(res => {
          const loaded = res.data.content || '';
          setDraftText(loaded);
          lastSavedContentRef.current = loaded;
          setSavedAt(res.data.updated_at || null);
          setPgSavedId(res.data.status === 'BanNhap' ? res.data.id : null);
          setIsSubmitted(res.data.status === 'DaNop');
          setFeedback(null);
        })
        .catch(() => undefined);
      return;
    }
    const sp = getSpace(state);
    const d = sp.progress.writingDrafts?.[promptId];
    const initial = d?.content ?? d?.text ?? '';
    setDraftText(initial);
    lastSavedContentRef.current = initial;
    setSavedAt(d?.updatedAt ?? d?.savedAt ?? null);
    setPgSavedId(null);
    setIsSubmitted(false);
    setFeedback(null);
  }, [promptId]);

  // 30s Auto-save directly to PostgreSQL BAI_VIET (NFR-05 — BanNhap, upsert by draftId)
  // BUG-T1-001: Stops immediately once submitted (`isSubmitted`) and skips unchanged content.
  useEffect(() => {
    if (!promptId || !draftText.trim() || !state || isSubmitted) return;
    const pubCur = getPublishedSpace(state);
    const pr = [...pubCur.writingPrompts, ...pubCur.customWritingPrompts].find(p => p.id === promptId);
    const titleStr = pr ? `${pr.level} · ${pr.title}` : `Bài luyện viết ${promptId}`;
    const levelStr = pr?.level || state.user.level || 'A2';
    const iv = window.setInterval(async () => {
      if (draftText.trim() === lastSavedContentRef.current.trim()) return;
      try {
        const pgRes = await linguagoApi.savePgWriting({
          draftId: pgSavedId,
          title: titleStr,
          content: draftText,
          level: levelStr,
          status: 'BanNhap',
        });
        lastSavedContentRef.current = draftText;
        setPgSavedId(pgRes.id);
        setSavedAt(pgRes.updated_at);
        void loadPgHistory();
      } catch {
        // Fallback silently on transient network error
      }
    }, 30000);
    return () => window.clearInterval(iv);
  }, [promptId, draftText, pgSavedId, isSubmitted, state]);

  if (!state) return null;
  const s = state;
  const sp = getSpace(s);
  const pub = getPublishedSpace(s);
  const allPrompts = [...pub.writingPrompts, ...pub.customWritingPrompts];

  // TIER 2A: SENTENCE-BY-SENTENCE TRANSLATION STUDIO
  if (!promptId && activeScenario) {
    return (
      <TranslationStudio
        scenario={activeScenario}
        soundEffects={s.settings.soundEffects}
        onBack={() => setActiveScenario(null)}
        onSavedToPg={() => void loadPgHistory()}
        showToast={showToast}
      />
    );
  }

  // TIER 2B: ESSAY & EMAIL WRITING STUDIO (BR-03 >= 50 words + PG BAI_VIET)
  if (promptId) {
    const prompt = allPrompts.find(p => p.id === promptId) || pub.writingPrompts[0];
    const words = countWords(draftText);
    const enough = words >= 50;
    const foundLesson = lessonParam ? findLessonById(pub, lessonParam) : null;

    const handleSubmit = async () => {
      if (!enough) return;
      try {
        // Primary: Server 3-API LLM Essay Analyzer (HuggingFace / Ollama / Groq + local fallback)
        const aiRes = await linguagoApi.analyzeWritingEssay({
          title: `${prompt.level} · ${prompt.title}`,
          content: draftText,
          level: prompt.level,
        });
        const mappedSuggestions = (aiRes.suggestions || []).map(sg => ({
          type: sg.type === 'ChinhTa' ? 'Chính tả' : sg.type === 'TuVung' ? 'Từ vựng' : 'Ngữ pháp',
          original: sg.original || '',
          fix: sg.fix || '',
          note: sg.explanation || '',
        }));
        const scorePct = Math.round((Number(aiRes.score10) || 6.5) * 10);

        // Persist to PostgreSQL BAI_VIET + GOI_Y_SUA_LOI (BR-03 enforced at DB & API)
        const pgRes = await linguagoApi.savePgWriting({
          draftId: pgSavedId,
          title: `${prompt.level} · ${prompt.title}`,
          content: draftText,
          level: prompt.level,
          status: 'DaNop',
          suggestions: (aiRes.suggestions || []).map((sg, idx) => ({
            pos: idx,
            type: ['ChinhTa', 'NguPhap', 'TuVung'].includes(sg.type) ? sg.type : 'NguPhap',
            original: sg.original || '',
            fix: sg.fix || '',
          })),
        });
        const savedMap = pgRes.savedSuggestions || [];
        setFeedback({
          promptId: prompt.id,
          words: aiRes.wordCount || words,
          scorePct,
          suggestions: mappedSuggestions.map((sg, idx) => ({
            ...sg,
            id: savedMap[idx]?.id,
            applied: Boolean(savedMap[idx]?.applied),
          })),
        });
        setPgSavedId(pgRes.id);
        setSavedAt(pgRes.updated_at);
        setIsSubmitted(true);
        lastSavedContentRef.current = draftText;
        void loadPgHistory();

        if (lessonParam) {
          const lRes = await linguagoApi.markLessonSkill({ lessonId: lessonParam, skillKey: 'writing' });
          setState(lRes.state);
        }
        playSfx(mappedSuggestions.length ? 'err' : 'ok', s.settings.soundEffects);
        showToast(`Đã chấm & nộp bài viết (${aiRes.wordCount || words} từ · ${aiRes.score10}/10)!`);
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Lỗi khi nộp bài viết.');
      }
    };

    const handleSavePgDraft = async () => {
      if (!draftText.trim()) return;
      try {
        const pgRes = await linguagoApi.savePgWriting({
          draftId: pgSavedId,
          title: `${prompt.level} · ${prompt.title}`,
          content: draftText,
          level: prompt.level,
          status: 'BanNhap',
        });
        setPgSavedId(pgRes.id);
        setSavedAt(pgRes.updated_at);
        setIsSubmitted(false);
        lastSavedContentRef.current = draftText;
        void loadPgHistory();
        showToast(`Đã lưu bản nháp bài #${pgRes.id} (${pgRes.word_count} từ).`);
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Không thể lưu bản nháp.');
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
              <Icon name="arrowLeft" size={14} /> {prompt.isCustom ? 'Đề viết của tôi' : 'Phòng Luyện viết'}
            </button>
            <span>/</span>
            <span>CEFR {prompt.level}</span>
            <span>/</span>
            <strong>{prompt.title}</strong>
          </div>
          <div className="row" style={{ gap: 8 }}>
            {pgSavedId && <span className="badge success">Bài viết #{pgSavedId}</span>}
            {prompt.isCustom && <span className="badge purple">Cá nhân</span>}
            <span className="badge neutral">
              Tự lưu mỗi 30 giây{savedAt ? ` · Đã lưu ${savedAt}` : ''}
            </span>
          </div>
        </div>

        <div className="split-main">
          <div className="col" style={{ gap: 16 }}>
            <div className="card col" style={{ gap: 12 }}>
              <div className="row between">
                <div className="row" style={{ gap: 8 }}>
                  <span className="badge primary">CEFR {prompt.level}</span>
                  <span className="badge neutral">{prompt.genre || 'Luyện viết'}</span>
                </div>
                <span className={`badge ${enough ? 'success' : 'warning'}`}>{words} / 50 từ tối thiểu</span>
              </div>
              <h3>{prompt.title}</h3>
              <p className="muted" style={{ fontSize: '0.9rem' }}>{prompt.instruction}</p>
              <textarea
                className="textarea"
                style={{ minHeight: 230 }}
                value={draftText}
                onChange={e => {
                  setDraftText(e.target.value);
                  if (isSubmitted) {
                    setIsSubmitted(false);
                    setPgSavedId(null);
                  }
                }}
                placeholder="Nhập bài viết tiếng Anh của bạn tại đây (tối thiểu 50 từ)... Bạn có thể bấm '+ Chèn mẫu' ở cột phải để dựng khung nhanh."
              />
              <div className="row between" style={{ flexWrap: 'wrap', gap: 10 }}>
                <span className="muted" style={{ fontSize: '0.82rem' }}>
                  {enough ? '✅ Đã đạt tối thiểu 50 từ — sẵn sàng nộp bài!' : `⚠️ Cần thêm ${50 - words} từ nữa để đủ yêu cầu tối thiểu 50 từ.`}
                </span>
                <div className="row" style={{ gap: 8 }}>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setDraftText('');
                      lastSavedContentRef.current = '';
                      setPgSavedId(null);
                      setIsSubmitted(false);
                      setFeedback(null);
                    }}
                  >
                    Xóa nháp
                  </button>
                  <button className="btn btn-secondary btn-sm" disabled={!draftText.trim()} onClick={handleSavePgDraft}>
                    Lưu bản nháp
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
                  <h3>Kết quả soát lỗi &amp; đánh giá bài viết</h3>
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
                        className={`btn ${sg.applied ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                        disabled={Boolean(sg.applied)}
                        onClick={async () => {
                          const { next, changed } = applySafeSuggestionFix(draftText, sg.original, sg.fix);
                          if (changed) {
                            setDraftText(next);
                            lastSavedContentRef.current = next;
                          }
                          if (sg.id) {
                            await linguagoApi.applyWritingSuggestion(sg.id).catch(() => undefined);
                          }
                          setFeedback(prev =>
                            prev
                              ? {
                                  ...prev,
                                  suggestions: prev.suggestions.map((item, idx) =>
                                    idx === i ? { ...item, applied: true } : item
                                  ),
                                }
                              : prev
                          );
                          showToast(
                            changed
                              ? `Đã áp dụng sửa: "${sg.fix}"`
                              : `Đã ghi nhận áp dụng gợi ý ("${sg.original}" không còn xuất hiện trong văn bản).`
                          );
                        }}
                      >
                        {sg.applied ? 'Đã áp dụng ✓' : 'Áp dụng sửa'}
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="muted" style={{ fontSize: '0.86rem' }}>
                    Bài viết đã được ghi nhận vào tiến độ kỹ năng Viết và lưu vào lịch sử bài viết của bạn.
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
                <li>Độ dài yêu cầu tối thiểu 50 từ.</li>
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

  // TIER 1: UPGRADED DUAL-MODE WRITING HUB
  const drafts = sp.progress.writingDrafts || {};
  const exRes = pub.progress.exerciseResults || {};
  const statusOf = (p: (typeof allPrompts)[number]) => {
    if (exRes[`write-${p.id}`]) return 'done';
    const txt = drafts[p.id]?.content ?? drafts[p.id]?.text ?? '';
    if (countWords(txt) > 0) return 'draft';
    return 'new';
  };

  const filteredScenarios = TRANSLATION_SCENARIOS.filter(sc => {
    if (trModeFilter !== 'ALL' && sc.mode !== trModeFilter) return false;
    if (hubLevel !== 'ALL' && sc.level !== hubLevel) return false;
    return true;
  });

  const sourceList = hubTab === 'library' ? pub.writingPrompts : pub.customWritingPrompts;
  const filteredPrompts = sourceList.filter(p => {
    if (hubLevel !== 'ALL' && p.level !== hubLevel) return false;
    if (hubStatus !== 'ALL' && statusOf(p) !== hubStatus) return false;
    return true;
  });

  const createPrompt = async (p: { title: string; level: CefrLv; genre: string; instruction: string }) => {
    const id = `wp-custom-${Date.now()}`;
    const res = await linguagoApi.saveCustomWritingPrompt({
      id,
      ...p,
      grammarTips: [],
      vocabTips: [],
      isCustom: true,
    });
    setState(res.state);
    setShowNewPrompt(false);
    setHubTab('mine');
    navigate(`/app/writing/${id}`);
  };

  const resumeDraft = async (essay: WritingDetail) => {
    const existing = allPrompts.find(p => `${p.level} · ${p.title}` === essay.title);
    let targetId = existing?.id;

    // Tạo đề cá nhân để viết tiếp
    if (!targetId) {
      const parsed = /^(A1|A2|B1|B2) · (.+)$/.exec(essay.title || '');
      targetId = `wp-resume-${essay.id}`;
      if (!allPrompts.some(p => p.id === targetId)) {
        const res = await linguagoApi.saveCustomWritingPrompt({
          id: targetId,
          level: (parsed?.[1] as CefrLv) || s.user.level,
          title: parsed?.[2] || essay.title || `Bản nháp #${essay.id}`,
          genre: 'Bản nháp',
          instruction: `Viết tiếp bản nháp #${essay.id}.`,
          grammarTips: [],
          vocabTips: [],
          isCustom: true,
        });
        setState(res.state);
      }
    }

    setDrawerId(null);
    navigate(`/app/writing/${targetId}?resumeId=${essay.id}`);
  };

  const handleLaunchCustomText = () => {
    const clean = customText.trim();
    if (!clean) {
      showToast('Hãy dán ít nhất một câu tiếng Việt để bắt đầu luyện dịch.');
      return;
    }
    const sc = buildCustomScenario(customTitle || 'User Provided Text', clean, customLevel);
    if (!sc.sentences.length) {
      showToast('Không tách được câu từ văn bản này — hãy kiểm tra lại.');
      return;
    }
    setShowCustomPaste(false);
    setActiveScenario(sc);
  };

  return (
    <div className="col" style={{ gap: 18 }}>
      {/* Clean Header Banner */}
      <div className="hero-card col" style={{ padding: 22, gap: 14 }}>
        <div className="row between" style={{ flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: '1.58rem', margin: 0 }}>Phòng Luyện viết &amp; Phản xạ Dịch câu</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Luyện dịch hội thoại/đoạn văn Việt → Anh có chấm điểm thang 10 &amp; gợi ý cải thiện, hoặc viết Email/Essay chuẩn TOEIC.
            </p>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button
              className="btn btn-primary"
              onClick={() => {
                setHubTab('translate');
                setShowCustomPaste(v => !v);
              }}
            >
              <Icon name="sparkles" size={16} /> Tự dán văn bản tiếng Việt
            </button>
            <button className="btn btn-secondary" onClick={() => setShowNewPrompt(true)}>
              <Icon name="plus" size={16} /> Tạo đề viết mới
            </button>
          </div>
        </div>

        {/* Underline Tab Bar (consistent with Reading Hub) */}
        <div className="rd-underline-tabs">
          <button
            className={`rd-utab ${hubTab === 'translate' ? 'active' : ''}`}
            onClick={() => setHubTab('translate')}
          >
            Luyện dịch câu ({TRANSLATION_SCENARIOS.length} kịch bản + Tự dán)
          </button>
          <button
            className={`rd-utab ${hubTab === 'library' ? 'active' : ''}`}
            data-wrht="library"
            onClick={() => setHubTab('library')}
          >
            Viết bài &amp; Email A1–B2 ({pub.writingPrompts.length})
          </button>
          <button
            className={`rd-utab ${hubTab === 'mine' ? 'active' : ''}`}
            data-wrht="mine"
            onClick={() => setHubTab('mine')}
          >
            Đề viết của tôi ({pub.customWritingPrompts.length})
          </button>
        </div>
      </div>

      {/* USER PROVIDED TEXT PASTE STUDIO (collapsible panel) */}
      {showCustomPaste && (
        <div className="card col tr-paste-panel" style={{ gap: 12 }}>
          <div className="row between" style={{ flexWrap: 'wrap', gap: 8 }}>
            <div>
              <h3 style={{ margin: 0 }}>✨ Tự dán văn bản tiếng Việt để luyện dịch từng câu</h3>
              <p className="muted" style={{ fontSize: '0.85rem', marginTop: 2 }}>
                Dán đoạn văn hoặc hội thoại (dạng <code>Tên: nội dung</code>) — hệ thống tự động tách câu 1/N và mở phòng luyện dịch song ngữ.
              </p>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setCustomTitle('Chú chó Vàng (Đoạn văn mẫu)');
                  setCustomText(SAMPLE_CUSTOM_VI);
                  setCustomLevel('B1');
                }}
              >
                Dùng đoạn văn mẫu
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowCustomPaste(false)}>
                Đóng
              </button>
            </div>
          </div>

          <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
            <input
              className="input"
              style={{ flex: 1, minWidth: 220 }}
              value={customTitle}
              onChange={e => setCustomTitle(e.target.value)}
              placeholder="Tên chủ đề (vd: Nhật ký công việc, Email xin nghỉ phép...)"
            />
            <div className="pill-group">
              {(['A1', 'A2', 'B1', 'B2'] as const).map(lv => (
                <button
                  key={lv}
                  type="button"
                  className={`pill-opt ${customLevel === lv ? 'active' : ''}`}
                  onClick={() => setCustomLevel(lv)}
                >
                  CEFR {lv}
                </button>
              ))}
            </div>
          </div>

          <textarea
            className="textarea"
            style={{ minHeight: 120 }}
            value={customText}
            onChange={e => setCustomText(e.target.value)}
            placeholder="Dán đoạn văn tiếng Việt của bạn vào đây..."
          />

          <div className="row between">
            <span className="muted" style={{ fontSize: '0.82rem' }}>
              Tự động nhận diện hội thoại 2 người hoặc đoạn văn tách theo dấu chấm câu.
            </span>
            <button type="button" className="btn btn-primary" onClick={handleLaunchCustomText}>
              <Icon name="play" size={15} /> Bắt đầu luyện dịch →
            </button>
          </div>
        </div>
      )}

      {/* TAB 1: SENTENCE-BY-SENTENCE TRANSLATION SCENARIOS */}
      {hubTab === 'translate' && (
        <div className="col" style={{ gap: 16 }}>
          <div className="row between" style={{ flexWrap: 'wrap', gap: 10 }}>
            <div className="pill-group">
              {(
                [
                  ['ALL', 'Tất cả kịch bản'],
                  ['dialogue', 'Hội thoại song ngữ'],
                  ['passage', 'Đoạn văn song ngữ'],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  className={`pill-opt ${trModeFilter === k ? 'active' : ''}`}
                  onClick={() => setTrModeFilter(k)}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="pill-group">
              {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
                <button
                  key={lv}
                  className={`pill-opt ${hubLevel === lv ? 'active' : ''}`}
                  onClick={() => setHubLevel(lv)}
                >
                  {lv === 'ALL' ? 'Mọi cấp độ' : `CEFR ${lv}`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-2">
            {filteredScenarios.map(sc => (
              <div
                key={sc.id}
                className="hub-card tr-scenario-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveScenario(sc)}
              >
                <div className="row between">
                  <div className="row" style={{ gap: 6 }}>
                    <span className={`badge ${sc.mode === 'dialogue' ? 'primary' : 'purple'}`}>
                      {sc.mode === 'dialogue' ? 'Hội thoại song ngữ' : 'Đoạn văn song ngữ'}
                    </span>
                    <span className="badge neutral">CEFR {sc.level}</span>
                  </div>
                  <span className="badge success">{sc.sentences.length} câu</span>
                </div>

                <h3>{sc.title}</h3>
                <p className="muted" style={{ fontSize: '0.86rem', flex: 1 }}>{sc.subtitle}</p>

                <div className="tr-preview-quote">
                  &ldquo;{sc.sentences[0]?.vi}&rdquo;
                </div>

                <div className="row between" style={{ marginTop: 4 }}>
                  <span className="muted" style={{ fontSize: '0.8rem' }}>
                    {sc.category} · Độ khó {sc.difficulty}
                  </span>
                  <span style={{ color: 'var(--color-brand-primary)', fontWeight: 700, fontSize: '0.88rem' }}>
                    Luyện dịch ngay →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2 & 3: ESSAY / EMAIL LIBRARY & MY PROMPTS */}
      {(hubTab === 'library' || hubTab === 'mine') && (
        <div className="col" style={{ gap: 16 }}>
          <div className="row between" style={{ flexWrap: 'wrap', gap: 10 }}>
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

          <div className="grid-2">
            {filteredPrompts.length ? (
              filteredPrompts.map(p => {
                const st = statusOf(p);
                const wCnt = countWords(drafts[p.id]?.content ?? drafts[p.id]?.text ?? '');
                return (
                  <div key={p.id} className="hub-card" style={{ cursor: 'pointer' }} {...activatable(() => navigate(`/app/writing/${p.id}`))}>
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
                        Yêu cầu tối thiểu 50 từ · {p.grammarTips.length} mẫu gợi ý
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
                    ? 'Bạn có thể tạo bài viết từ lộ trình hoặc dán đoạn văn tiếng Việt ở tab Luyện dịch câu.'
                    : 'Hãy thử đổi bộ lọc trình độ hoặc trạng thái.'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* RECENT POSTGRESQL BAI_VIET HISTORY */}
      {pgHistory.length > 0 && (
        <div className="card col" style={{ gap: 12 }}>
          <div className="row between">
            <h3 style={{ margin: 0 }}>Lịch sử bài viết của bạn ({pgHistory.length})</h3>
            <span className="badge neutral">Đã lưu bài viết &amp; gợi ý sửa lỗi</span>
          </div>
          <div className="col" style={{ gap: 8 }}>
            {pgHistory.map(h => (
              <div key={h.id} className="card subtle row between" style={{ padding: '10px 14px', gap: 12 }}>
                <div className="col" style={{ gap: 2, minWidth: 0, flex: 1 }}>
                  <div className="row" style={{ gap: 8 }}>
                    <strong>Bài #{h.id}</strong>
                    <span className={`badge ${h.status === 'DaNop' ? 'success' : 'warning'}`}>
                      {h.status === 'DaNop' ? 'Đã nộp' : 'Bản nháp'}
                    </span>
                    <span className="muted" style={{ fontSize: '0.8rem' }}>
                      {h.word_count} từ · {h.suggestion_count} gợi ý · {h.updated_at}
                    </span>
                  </div>
                  <div
                    className="muted"
                    style={{ fontSize: '0.84rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                  >
                	{h.preview.replace(/\s+/g, ' ')}
                  </div>
                </div>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setDrawerId(h.id)}>
                  Xem lại
                </button>
              </div>
            ))}
                    </div>
        </div>
      )}

      {showNewPrompt && (
        <NewPromptModal defaultLevel={s.user.level} onClose={() => setShowNewPrompt(false)} onCreate={createPrompt} />
      )}
      {drawerId !== null && (
        <WritingHistoryDrawer essayId={drawerId} onClose={() => setDrawerId(null)} onResume={resumeDraft} />
      )}
    </div>
  );
}
