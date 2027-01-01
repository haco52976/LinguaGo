import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { GogoMascot } from '@/components/common/Illustrations';
import { SkeletonCard } from '@/components/common/Skeleton';
import { useDismissiblePopover } from '@/hooks/useDismissiblePopover';
import { linguagoApi } from '@/services/linguagoApi';
import { classifyScore, getPublishedSpace, playSfx, speakText } from '@/utils/learningUtils';
import {
  GRADE_LABEL,
  cefrPillClass,
  resolveLocalTestSpec,
  scoreTone,
} from './assessmentTypes';

interface UnifiedOption {
  id: number | string;
  order: number;
  text: string;
}

interface UnifiedQuestion {
  id: number | string;
  num: number;
  skill: string;
  level: string;
  stem: string;
  audioText?: string;
  explanation?: string | null;
  correctOptionId?: number | string; // known for local tests
  options: UnifiedOption[];
}

interface UnifiedResultDetail {
  questionId: number | string;
  correctOptionId: number | string;
  correctText: string;
  explanation: string | null;
  isCorrect: boolean;
}

interface UnifiedResult {
  attemptId?: number;
  total: number;
  correctCount: number;
  score10: number;
  gradeLabel: string;
  gradeTone: 'success' | 'primary' | 'warning' | 'danger' | 'neutral';
  passedCup?: boolean;
  weakSkills: string[];
  details: Record<string, UnifiedResultDetail>;
}

function formatCountdown(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function FullScreenExamRoom() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();
  const { source = 'local', testId = '' } = useParams();
  const [searchParams] = useSearchParams();

  const initialMode = searchParams.get('mode') === 'practice' ? 'practice' : 'exam';
  const fromParam = searchParams.get('from') || '';

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Unified Exam Metadata & Questions
  const [examTitle, setExamTitle] = useState('');
  const [examLevel, setExamLevel] = useState('A2');
  const [examBadge, setExamBadge] = useState('');
  const [durationMins, setDurationMins] = useState(10);
  const [passScore, setPassScore] = useState(6.5);
  const [questions, setQuestions] = useState<UnifiedQuestion[]>([]);

  // Exam Interaction State
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [activeIdx, setActiveIdx] = useState(0);
  const [sectionFilter, setSectionFilter] = useState('ALL');
  const [paletteFilter, setPaletteFilter] = useState<'all' | 'unanswered' | 'flagged'>('all');
  const [viewMode, setViewMode] = useState<'list' | 'single'>('list');
  const [railPos, setRailPos] = useState<'right' | 'left' | 'hidden'>(() => {
    const saved = window.localStorage.getItem('linguago_exam_rail_pos');
    return saved === 'left' || saved === 'hidden' ? saved : 'right';
  });
  const [showDisplayMenu, setShowDisplayMenu] = useState(false);
  const displayMenuRef = useRef<HTMLDivElement | null>(null);
  const closeDisplayMenu = useCallback(() => setShowDisplayMenu(false), []);
  useDismissiblePopover(showDisplayMenu, closeDisplayMenu, displayMenuRef);
  const answersRef = useRef<Record<string, number | string>>({});
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<UnifiedResult | null>(null);
  const [remainingSec, setRemainingSec] = useState(600);

  const pub = state ? getPublishedSpace(state) : null;

  const setRailPosition = (pos: 'right' | 'left' | 'hidden') => {
    setRailPos(pos);
    window.localStorage.setItem('linguago_exam_rail_pos', pos);
  };

  // Load Exam (PostgreSQL or Local)
  const loadExam = async () => {
    setLoading(true);
    setLoadError(null);
    setAnswers({});
    setFlagged({});
    setActiveIdx(0);
    setSectionFilter('ALL');
    setResult(null);

    try {
      if (source === 'pg') {
        const res = await linguagoApi.getPgAssessmentQuestions(Number(testId), initialMode);
        const cleanTitle = res.test.title.replace(/\s*\(\d+\s*câu\)\s*$/i, '').trim();
        setExamTitle(cleanTitle || res.test.title);
        setExamLevel(res.test.level);
        setExamBadge(`TOEIC ${res.test.level}`);
        setDurationMins(res.test.duration_mins || 10);
        setPassScore(6.5);
        setRemainingSec((res.test.duration_mins || 10) * 60);
        setQuestions(
          res.questions.map((q, idx) => ({
            id: q.id,
            num: idx + 1,
            skill: 'TOEIC Part 5–6',
            level: q.level,
            stem: q.stem,
            explanation: q.explanation,
            correctOptionId: q.correct_option_id,
            options: q.options.map(o => ({ id: o.id, order: o.order, text: o.text })),
          }))
        );
      } else if (pub) {
        const spec = resolveLocalTestSpec(testId, pub);
        if (!spec) {
          setLoadError('Không tìm thấy đề kiểm tra này.');
          return;
        }
        setExamTitle(spec.title);
        setExamLevel(spec.level);
        setExamBadge(spec.badge);
        setDurationMins(spec.durationMins);
        setPassScore(spec.passScore);
        setRemainingSec(spec.durationMins * 60);
        setQuestions(
          spec.questions.map((q, idx) => ({
            id: q.id,
            num: idx + 1,
            skill: q.skill,
            level: q.level,
            stem: q.q,
            audioText: q.audioText,
            explanation: q.exp,
            correctOptionId: q.ans,
            options: q.opts.map((txt, oi) => ({ id: oi, order: oi + 1, text: txt })),
          }))
        );
      }
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Không thể tải dữ liệu bài kiểm tra.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadExam();
  }, [source, testId, initialMode]);

  // Countdown timer in Exam mode
  useEffect(() => {
    if (loading || loadError || result || initialMode === 'practice') return;
    const iv = window.setInterval(() => {
      setRemainingSec(prev => {
        if (prev <= 1) {
          window.clearInterval(iv);
          void handleConfirmSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(iv);
  }, [loading, loadError, result, initialMode]);

  const sections = useMemo(() => {
    const uniq = Array.from(new Set(questions.map(q => q.skill)));
    return uniq;
  }, [questions]);

  const visibleQuestions = useMemo(() => {
    const list = sectionFilter === 'ALL' ? questions : questions.filter(q => q.skill === sectionFilter);
    return list;
  }, [questions, sectionFilter]);

  // A11y: Escape đóng hộp thoại / ngăn kéo bảng câu hỏi
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setShowSubmitModal(false);
      setShowExitModal(false);
      setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const answeredCount = useMemo(
    () => questions.filter(q => answers[String(q.id)] !== undefined).length,
    [questions, answers]
  );

  const flaggedCount = useMemo(
    () => questions.filter(q => flagged[String(q.id)]).length,
    [questions, flagged]
  );

  const paletteQuestions = useMemo(() => {
    return questions.filter(q => {
      const k = String(q.id);
      if (paletteFilter === 'unanswered') return answers[k] === undefined;
      if (paletteFilter === 'flagged') return Boolean(flagged[k]);
      return true;
    });
  }, [questions, answers, flagged, paletteFilter]);

  const handleBackExit = () => {
    const dest = fromParam.startsWith('path-')
      ? `/app/path/${fromParam.replace('path-', '')}`
      : source === 'pg'
        ? '/app/assessment/mock-exams'
        : '/app/assessment';
    navigate(dest);
  };

  const handleConfirmSubmit = async (isAutoTimeout = false) => {
    if (submitting || result) return;
    setShowSubmitModal(false);
    setSubmitting(true);
    const currentAnswers = answersRef.current;
    try {
      if (source === 'pg') {
        const numericAnswers: Record<number, number> = {};
        for (const [k, v] of Object.entries(currentAnswers)) {
          numericAnswers[Number(k)] = Number(v);
        }
        const res = await linguagoApi.submitPgAssessment(Number(testId), numericAnswers);
        const detailMap: Record<string, UnifiedResultDetail> = {};
        for (const d of res.details) {
          detailMap[String(d.question_id)] = {
            questionId: d.question_id,
            correctOptionId: d.correct_option_id,
            correctText: d.correct_text,
            explanation: d.explanation,
            isCorrect: d.is_correct,
          };
        }
        setResult({
          attemptId: res.attempt_id,
          total: res.total,
          correctCount: res.correct_count,
          score10: res.score10,
          gradeLabel: GRADE_LABEL[res.grade] || res.grade,
          gradeTone: scoreTone(res.score10),
          weakSkills: res.score10 < 6.5 ? ['Ngữ pháp'] : [],
          details: detailMap,
        });
        playSfx(res.score10 >= 5 ? 'ok' : 'err', state?.settings.soundEffects ?? true);
        showToast(
          isAutoTimeout
            ? `Hết giờ! Đã tự động nộp bài: ${res.score10}/10.`
            : `Đã chấm điểm xong: ${res.score10}/10 (${GRADE_LABEL[res.grade] || res.grade})!`
        );
      } else if (pub) {
        const spec = resolveLocalTestSpec(testId, pub);
        if (!spec) return;
        let ok = 0;
        const weakSet = new Set<string>();
        const detailMap: Record<string, UnifiedResultDetail> = {};
        for (const q of questions) {
          const picked = currentAnswers[String(q.id)];
          const isOk = picked !== undefined && Number(picked) === Number(q.correctOptionId);
          if (isOk) ok += 1;
          else weakSet.add(q.skill);
          const correctOpt = q.options.find(o => o.id === q.correctOptionId);
          detailMap[String(q.id)] = {
            questionId: q.id,
            correctOptionId: q.correctOptionId ?? 0,
            correctText: correctOpt?.text || '',
            explanation: q.explanation || null,
            isCorrect: isOk,
          };
        }
        const spentMins = Math.max(1, Math.round((durationMins * 60 - remainingSec) / 60));
        const res = await linguagoApi.submitAssessment({
          testId: spec.id,
          title: spec.title,
          examCategory: spec.category,
          checkpointId: spec.unit?.checkpoint?.id || null,
          correctCount: ok,
          totalCount: questions.length,
          mins: spentMins,
        });
        setState(res.state);
        const grade = classifyScore(res.score10);
        setResult({
          total: questions.length,
          correctCount: ok,
          score10: res.score10,
          gradeLabel: grade.label,
          gradeTone: scoreTone(res.score10),
          passedCup: Boolean(spec.unit && res.score10 >= spec.passScore),
          weakSkills: [...weakSet],
          details: detailMap,
        });
        playSfx(res.score10 >= 5 ? 'ok' : 'err', state?.settings.soundEffects ?? true);
        showToast(
          isAutoTimeout
            ? `Hết giờ! Đã tự động chấm bài: ${res.score10}/10.`
            : `Đã chấm xong: ${res.score10}/10 (${grade.label})!`
        );
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Lỗi khi nộp bài kiểm tra.');
    } finally {
      setSubmitting(false);
    }
  };

  const jumpToQuestion = (q: UnifiedQuestion) => {
    const idx = questions.findIndex(x => x.id === q.id);
    if (idx >= 0) setActiveIdx(idx);
    if (viewMode === 'list') {
      if (sectionFilter !== 'ALL' && sectionFilter !== q.skill) setSectionFilter('ALL');
      window.setTimeout(() => {
        document.getElementById(`ex-q-${q.num}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 30);
    }
  };

  const timerTone = remainingSec <= 30 ? 'danger' : remainingSec <= 120 ? 'warning' : 'normal';

  if (loading) {
    return (
      <div className="ex-shell ex-center">
        <div className="col" style={{ width: 'min(480px, 92vw)', gap: 14, alignItems: 'center' }}>
          <GogoMascot variant="study" size={64} />
          <SkeletonCard rows={3} />
          <span className="muted" style={{ fontSize: '0.88rem' }}>Đang chuẩn bị phòng thi...</span>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="ex-shell ex-center">
        <div className="card col" style={{ padding: 28, maxWidth: 440, gap: 12 }}>
          <h3>Không thể mở bài kiểm tra</h3>
          <p className="muted">{loadError}</p>
          <button className="btn btn-primary btn-sm" onClick={handleBackExit}>
            ← Quay lại Trung tâm Kiểm tra
          </button>
        </div>
      </div>
    );
  }

  const singleQ = questions[activeIdx] || questions[0];
  const renderList = viewMode === 'single' ? (singleQ ? [singleQ] : []) : visibleQuestions;

  return (
    <div className="ex-shell">
      {/* STICKY FULL-SCREEN EXAM TOP BAR (56px, 1 clean line) */}
      <header className="ex-topbar">
        <div className="row" style={{ gap: 10, minWidth: 0 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => (result ? handleBackExit() : setShowExitModal(true))}
          >
            <Icon name="arrowLeft" size={14} /> Thoát
          </button>
          <span className={cefrPillClass(examLevel)}>{examBadge}</span>
          <strong className="ex-title-truncate">{examTitle}</strong>
        </div>

        {/* CENTER: LIVE COUNTDOWN TIMER OR PRACTICE BADGE */}
        <div className="ex-center-pill">
          {initialMode === 'practice' ? (
            <span className="badge success">Chế độ Luyện tập · Giải thích tức thì</span>
          ) : (
            <span className={`ex-timer-pill ${timerTone}`}>
              <span className="ex-timer-dot" />
              {formatCountdown(remainingSec)}
            </span>
          )}
        </div>

        {/* RIGHT: DISPLAY MODE & RAIL POSITION POPOVER */}
        <div ref={displayMenuRef} className="row" style={{ gap: 8, position: 'relative' }}>
          {railPos === 'hidden' && (
            <>
              <span className="muted ex-top-progress">
                {answeredCount}/{questions.length}
              </span>
              {!result && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={submitting}
                  onClick={() => setShowSubmitModal(true)}
                >
                  Nộp bài
                </button>
              )}
            </>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            aria-expanded={showDisplayMenu}
            onClick={() => setShowDisplayMenu(v => !v)}
          >
            <Icon name="grid" size={14} /> Chế độ hiển thị
          </button>

          {showDisplayMenu && (
            <div className="ex-display-pop">
              <div className="ex-pop-group">
                <div className="ex-pop-label">Kiểu hiển thị câu hỏi</div>
                <div className="pill-group" style={{ width: '100%' }}>
                  <button
                    type="button"
                    className={`pill-opt ${viewMode === 'list' ? 'active' : ''}`}
                    style={{ flex: 1 }}
                    onClick={() => setViewMode('list')}
                  >
                    Danh sách cuộn
                  </button>
                  <button
                    type="button"
                    className={`pill-opt ${viewMode === 'single' ? 'active' : ''}`}
                    style={{ flex: 1 }}
                    onClick={() => setViewMode('single')}
                  >
                    Từng câu
                  </button>
                </div>
              </div>

              <div className="ex-pop-group">
                <div className="ex-pop-label">Vị trí bảng câu hỏi</div>
                <div className="pill-group" style={{ width: '100%' }}>
                  {(
                    [
                      ['right', 'Phải'],
                      ['left', 'Trái'],
                      ['hidden', 'Ẩn'],
                    ] as const
                  ).map(([pos, lbl]) => (
                    <button
                      key={pos}
                      type="button"
                      className={`pill-opt ${railPos === pos ? 'active' : ''}`}
                      style={{ flex: 1 }}
                      onClick={() => setRailPosition(pos)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* BODY: INDEPENDENT SCROLL READING CANVAS + STICKY COMMAND RAIL */}
      <div className={`ex-body rail-${railPos}`}>
        {/* MAIN READING CANVAS */}
        <main className="ex-canvas" onClick={() => showDisplayMenu && setShowDisplayMenu(false)}>
          <div className="ex-canvas-inner">
            {/* POST-SUBMIT RESULT BANNER */}
            {result && (
              <div className="ex-result-card">
                <div className="row between" style={{ flexWrap: 'wrap', gap: 12 }}>
                  <div className="row" style={{ gap: 14, alignItems: 'center' }}>
                    <GogoMascot
                      variant={result.passedCup || result.score10 >= 7 ? 'celebrate' : 'welcome'}
                      size={74}
                      alt="Linh vật Gogo tổng kết kết quả thi"
                    />
                    <div className="col" style={{ gap: 6 }}>
                      <span className="badge primary">Kết quả bài làm</span>
                      <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
                        <span className="kpi-num">{result.score10} / 10</span>
                        <span className={`badge ${result.gradeTone}`}>{result.gradeLabel}</span>
                        <span className="muted" style={{ fontWeight: 600 }}>
                          Đúng {result.correctCount}/{result.total} câu · Mốc đạt ≥ {passScore}/10
                        </span>
                        {result.passedCup && <span className="badge warning">🏆 Đã đạt Cúp Unit!</span>}
                      </div>
                    </div>
                  </div>
                  <div className="row" style={{ gap: 8 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => void loadExam()}>
                      <Icon name="refresh" size={14} /> Làm lại đề này
                    </button>
                    <button className="btn btn-primary btn-sm" onClick={handleBackExit}>
                      Về Trung tâm Kiểm tra
                    </button>
                  </div>
                </div>

                {result.weakSkills.length > 0 && (
                  <div className="row" style={{ gap: 8, flexWrap: 'wrap', paddingTop: 10, borderTop: '1px solid var(--color-border-default)' }}>
                    <span className="muted" style={{ fontSize: '0.84rem', fontWeight: 700 }}>Gợi ý ôn lại phần vừa sai:</span>
                    {result.weakSkills.map(sk => {
                      const dest =
                        sk === 'Từ vựng' ? '/app/vocab' : sk === 'Ngữ pháp' ? '/app/grammar' : sk === 'Đọc hiểu' ? '/app/reading' : '/app/listen-speak';
                      return (
                        <button key={sk} className="btn btn-secondary btn-sm" onClick={() => navigate(dest)}>
                          Ôn lại {sk} →
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* HORIZONTAL SECTION TABS (Only when exam has > 1 skill section) */}
            {sections.length > 1 && viewMode === 'list' && (
              <div className="ex-section-tabs">
                <button
                  type="button"
                  className={`pill-opt ${sectionFilter === 'ALL' ? 'active' : ''}`}
                  onClick={() => setSectionFilter('ALL')}
                >
                  Tất cả ({questions.length})
                </button>
                {sections.map(sec => (
                  <button
                    key={sec}
                    type="button"
                    className={`pill-opt ${sectionFilter === sec ? 'active' : ''}`}
                    onClick={() => setSectionFilter(sec)}
                  >
                    {sec} ({questions.filter(q => q.skill === sec).length})
                  </button>
                ))}
              </div>
            )}

            {/* QUESTION CARDS */}
            <div className="col" style={{ gap: 14 }}>
              {renderList.map(q => {
                const k = String(q.id);
                const chosen = answers[k];
                const isFlagged = Boolean(flagged[k]);
                const detail = result?.details[k];
                const showInstantFeedback = initialMode === 'practice' && chosen !== undefined && q.correctOptionId !== undefined;

                return (
                  <article
                    key={k}
                    id={`ex-q-${q.num}`}
                    className={`ex-qcard ${isFlagged ? 'is-flagged' : ''}`}
                    onClick={() => setActiveIdx(q.num - 1)}
                  >
                    <div className="row between" style={{ gap: 10 }}>
                      <div className="row" style={{ gap: 8 }}>
                        <span className="ex-qnum">Câu {String(q.num).padStart(2, '0')}</span>
                        {sections.length > 1 && <span className="badge neutral">{q.skill}</span>}
                      </div>
                      <div className="row" style={{ gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          title="Nghe câu hỏi"
                          onClick={e => {
                            e.stopPropagation();
                            if (state) speakText(q.audioText || q.stem.replace(/_____/g, 'blank'), state.settings);
                          }}
                        >
                          <Icon name="volume" size={14} /> Nghe
                        </button>
                        <button
                          type="button"
                          className={`ex-flag-btn ${isFlagged ? 'flagged' : ''}`}
                          title={isFlagged ? 'Bỏ đánh dấu câu này' : 'Đánh dấu xem lại'}
                          onClick={e => {
                            e.stopPropagation();
                            setFlagged(prev => ({ ...prev, [k]: !prev[k] }));
                          }}
                        >
                          <Icon name={isFlagged ? 'flagFill' : 'flag'} size={14} />
                          <span>{isFlagged ? 'Đã gắn cờ' : 'Đánh dấu'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="ex-qstem">{q.stem}</div>

                    <div className="ex-opt-grid">
                      {q.options.map(opt => {
                        const isPicked = chosen !== undefined && String(chosen) === String(opt.id);
                        let cls = 'ex-opt-btn';
                        if (detail) {
                          if (String(opt.id) === String(detail.correctOptionId)) cls += ' correct';
                          else if (isPicked && !detail.isCorrect) cls += ' wrong';
                        } else if (showInstantFeedback) {
                          if (String(opt.id) === String(q.correctOptionId)) cls += ' correct';
                          else if (isPicked) cls += ' wrong';
                        } else if (isPicked) {
                          cls += ' selected';
                        }

                        return (
                          <button
                            key={String(opt.id)}
                            type="button"
                            disabled={Boolean(result)}
                            className={cls}
                            onClick={() => setAnswers(prev => ({ ...prev, [k]: opt.id }))}
                          >
                            <span className="ex-opt-letter">{String.fromCharCode(64 + opt.order)}</span>
                            <span className="ex-opt-text">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>

                    {(detail || showInstantFeedback) && (detail?.explanation || q.explanation) && (
                      <div className="as-explain-box">
                        <strong>
                          {detail
                            ? detail.isCorrect
                              ? '✓ Chính xác: '
                              : `✗ Đáp án đúng (${detail.correctText}): `
                            : String(chosen) === String(q.correctOptionId)
                              ? '✓ Chính xác: '
                              : '💡 Giải thích: '}
                        </strong>
                        {detail?.explanation || q.explanation}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* SINGLE QUESTION MODE NAVIGATION */}
            {viewMode === 'single' && (
              <div className="row between" style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={activeIdx <= 0}
                  onClick={() => setActiveIdx(i => Math.max(0, i - 1))}
                >
                  ← Câu trước
                </button>
                <span className="muted" style={{ fontWeight: 700 }}>
                  Câu {activeIdx + 1} / {questions.length}
                </span>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={activeIdx >= questions.length - 1}
                  onClick={() => setActiveIdx(i => Math.min(questions.length - 1, i + 1))}
                >
                  Câu tiếp →
                </button>
              </div>
            )}
          </div>
        </main>

        {/* STICKY COMMAND RAIL (Right default / Left / Hidden) */}
        {(railPos !== 'hidden' || drawerOpen) && (
          <aside className={`ex-rail ${drawerOpen ? 'drawer-open' : ''}`} aria-label="Bảng câu hỏi">
            <div className="ex-rail-body">
              <div className="col" style={{ gap: 6 }}>
                <div className="row between">
                  <strong style={{ fontSize: '0.92rem' }}>Bảng câu hỏi</strong>
                  <span className="badge primary">
                    {answeredCount}/{questions.length} đã làm
                  </span>
                </div>
                <div className="as-mini-progress">
                  <div style={{ width: `${Math.round((answeredCount / Math.max(1, questions.length)) * 100)}%` }} />
                </div>
              </div>

              {/* Quick Filter */}
              <div className="pill-group" style={{ width: '100%' }}>
                {(
                  [
                    ['all', `Tất cả (${questions.length})`],
                    ['unanswered', `Chưa làm (${questions.length - answeredCount})`],
                    ['flagged', `Cờ (${flaggedCount})`],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    className={`pill-opt ${paletteFilter === k ? 'active' : ''}`}
                    style={{ flex: 1, fontSize: '0.74rem', padding: '5px 4px' }}
                    onClick={() => setPaletteFilter(k)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              {/* 5-Column Question Number Grid */}
              <div className="ex-palette-grid" onClick={() => setDrawerOpen(false)}>
                {paletteQuestions.map(q => {
                  const k = String(q.id);
                  const isAnswered = answers[k] !== undefined;
                  const isFlag = Boolean(flagged[k]);
                  const isCurrent = activeIdx === q.num - 1;
                  const detail = result?.details[k];
                  let cls = 'ex-pcell';
                  if (detail) cls += detail.isCorrect ? ' ok' : ' bad';
                  else if (isFlag) cls += ' flagged';
                  else if (isAnswered) cls += ' answered';
                  if (isCurrent) cls += ' current';

                  return (
                    <button
                      key={k}
                      type="button"
                      className={cls}
                      onClick={() => jumpToQuestion(q)}
                    >
                      {q.num}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="ex-legend">
                <span><i className="dot answered" /> Đã làm</span>
                <span><i className="dot empty" /> Chưa làm</span>
                <span><i className="dot flagged" /> Đánh dấu</span>
              </div>
            </div>

            {/* PINNED SUBMIT FOOTER (physically separated from Top-Left Exit) */}
            <div className="ex-rail-foot">
              {!result ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={submitting}
                  onClick={() => setShowSubmitModal(true)}
                >
                  <Icon name="check" size={16} /> {submitting ? 'Đang chấm bài...' : 'Nộp bài thi'}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                  onClick={handleBackExit}
                >
                  ← Về Trung tâm Kiểm tra
                </button>
              )}
            </div>
          </aside>
        )}

        {/* MOBILE: thanh đáy 52px + Bottom Sheet bảng câu hỏi (ẩn trên desktop bằng CSS) */}
        {drawerOpen && <div className="ex-drawer-backdrop" onClick={() => setDrawerOpen(false)} aria-hidden="true" />}
        <div className="ex-mobile-bar">
          <button
            type="button"
            className="btn btn-secondary"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(o => !o)}
          >
            <Icon name="grid" size={16} /> Bảng câu hỏi ({answeredCount}/{questions.length})
          </button>
          {!result && (
            <button type="button" className="btn btn-primary" disabled={submitting} onClick={() => setShowSubmitModal(true)}>
              <Icon name="check" size={16} /> Nộp bài
            </button>
          )}
        </div>
      </div>

      {/* EXIT CONFIRM MODAL */}
      {showExitModal && (
        <div className="as-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setShowExitModal(false)}>
          <div className="as-modal-card sm" onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: 0 }}>Thoát khỏi phòng thi?</h3>
            <p className="muted" style={{ margin: 0 }}>
              Bạn đã trả lời <strong>{answeredCount}/{questions.length} câu</strong>. Nếu thoát ngay bây giờ, kết quả lượt làm này sẽ không được chấm điểm.
            </p>
            <div className="as-modal-foot">
              <button className="btn btn-secondary" onClick={() => setShowExitModal(false)}>
                Ở lại làm tiếp
              </button>
              <button className="btn btn-danger" onClick={handleBackExit}>
                Thoát phòng thi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBMIT CONFIRM MODAL (TC-11: explicitly list unanswered question numbers) */}
      {showSubmitModal && (() => {
        const unansweredNums = questions
          .map((q, idx) => (answers[String(q.id)] === undefined ? idx + 1 : null))
          .filter((n): n is number => n !== null);
        const previewNums = unansweredNums.slice(0, 10).map(n => `Câu ${n}`).join(', ');
        const extraCount = unansweredNums.length - 10;
        return (
          <div className="as-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setShowSubmitModal(false)}>
            <div className="as-modal-card sm" onClick={e => e.stopPropagation()}>
              <h3 style={{ margin: 0 }}>Xác nhận nộp bài thi</h3>
              <div className="col" style={{ gap: 6, fontSize: '0.9rem' }}>
                <div>• Đã trả lời: <strong>{answeredCount} / {questions.length} câu</strong></div>
                {unansweredNums.length > 0 && (
                  <div style={{ color: '#D97706', fontWeight: 600 }}>
                    • Còn {unansweredNums.length} câu chưa trả lời: {previewNums}
                    {extraCount > 0 ? ` và ${extraCount} câu khác` : ''}.
                  </div>
                )}
                {flaggedCount > 0 && (
                  <div style={{ color: '#EA580C', fontWeight: 600 }}>
                    • Có {flaggedCount} câu đang đánh dấu cờ xem lại.
                  </div>
                )}
              </div>
              <div className="as-modal-foot">
                <button className="btn btn-secondary" onClick={() => setShowSubmitModal(false)}>
                  Kiểm tra lại
                </button>
                <button className="btn btn-primary" onClick={() => void handleConfirmSubmit(false)}>
                  <Icon name="check" size={15} /> Xác nhận nộp bài
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
