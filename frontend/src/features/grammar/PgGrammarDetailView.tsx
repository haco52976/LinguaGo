import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import type { PgGrammarLesson } from '@/features/grammar/PgGrammarPanel';
import { linguagoApi } from '@/services/linguagoApi';
import { playSfx, speakText } from '@/utils/learningUtils';

const CHIP_PALETTE: Array<[string, string]> = [
  ['#DBEAFE', '#1D4ED8'],
  ['#CCFBF1', '#0F766E'],
  ['#E0E7FF', '#4338CA'],
  ['#FEF3C7', '#B45309'],
  ['#F3E8FF', '#7E22CE'],
];

export function PgGrammarDetailView({ lessonId }: { lessonId: number }) {
  const { state, showToast } = useApp();
  const navigate = useNavigate();

  const [allLessons, setAllLessons] = useState<PgGrammarLesson[]>([]);
  const [practiceQs, setPracticeQs] = useState<
    Array<{
      id: number;
      level: string;
      stem: string;
      explanation: string | null;
      options: Array<{ id: number; order: number; text: string; is_correct: boolean }>;
    }>
  >([]);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [detailView, setDetailView] = useState<'bento' | 'mindmap'>('bento');
  const [quizChoice, setQuizChoice] = useState<Record<number, number>>({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    setPracticeAnswers({});
    Promise.all([
      linguagoApi.listGrammarLessons({ level: 'ALL' }),
      linguagoApi.getGrammarPracticeQuestions(lessonId, 8).catch(() => ({ items: [] })),
    ])
      .then(([res, pRes]) => {
        if (active) {
          setAllLessons(res.items);
          setPracticeQs(pRes.items || []);
        }
      })
      .catch(() => {
        if (active) showToast('Không thể tải chi tiết bài Ngữ pháp từ PostgreSQL.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [lessonId]);

  if (!state) return null;
  const s = state;

  if (loading) {
    return (
      <div className="card muted" style={{ padding: 36, textAlign: 'center' }}>
        Đang tải bài Ngữ pháp từ PostgreSQL...
      </div>
    );
  }

  const lesson = allLessons.find((x) => x.id === lessonId) || allLessons[0];
  if (!lesson) {
    return (
      <div className="card col" style={{ padding: 32, alignItems: 'center', gap: 12 }}>
        <h3>Không tìm thấy chuyên đề ngữ pháp</h3>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/app/grammar')}>
          Quay lại Sổ tay Ngữ pháp
        </button>
      </div>
    );
  }

  const c = lesson.content;
  const sameLevel = allLessons.filter((x) => x.level === lesson.level);
  const curIdx = sameLevel.findIndex((x) => x.id === lesson.id);
  const prevLesson = curIdx > 0 ? sameLevel[curIdx - 1] : null;
  const nextLesson = curIdx >= 0 && curIdx + 1 < sameLevel.length ? sameLevel[curIdx + 1] : null;
  const related = sameLevel.filter((x) => x.id !== lesson.id).slice(0, 3);

  const mq = c.miniQuiz;
  const picked = quizChoice[lesson.id];
  const isAnswered = picked !== undefined;
  const isCorrect = mq ? picked === mq.ans : false;

  const handleToggleComplete = async (forceComplete?: boolean) => {
    if (forceComplete && lesson.completed) return;
    try {
      const res = await linguagoApi.toggleGrammarComplete(lesson.id);
      setAllLessons((prev) => prev.map((x) => (x.id === lesson.id ? { ...x, completed: res.completed } : x)));
      showToast(
        res.completed
          ? `Đã lưu hoàn thành "${lesson.title}" vào PostgreSQL (TIEN_DO_BAI_HOC)!`
          : 'Đã chuyển sang trạng thái đang học.'
      );
    } catch {
      showToast('Không thể cập nhật tiến độ ngữ pháp.');
    }
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* Breadcrumb & Action Toolbar */}
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="breadcrumb">
          <button type="button" onClick={() => navigate('/app/grammar')}>
            <Icon name="arrowLeft" size={14} /> Sổ tay Ngữ pháp
          </button>
          <span>/</span>
          <button type="button" onClick={() => navigate(`/app/grammar/pg-level/${lesson.level}`)}>
            Ngữ pháp {lesson.level}
          </button>
          <span>/</span>
          <strong>Chuyên đề {String(curIdx + 1).padStart(2, '0')}</strong>
        </div>

        <div className="row wrap" style={{ gap: 8 }}>
          <div className="pill-group">
            <button
              type="button"
              className={`pill-opt ${detailView === 'bento' ? 'active' : ''}`}
              onClick={() => setDetailView('bento')}
            >
              4 ô Bento
            </button>
            <button
              type="button"
              className={`pill-opt ${detailView === 'mindmap' ? 'active' : ''}`}
              onClick={() => setDetailView('mindmap')}
            >
              Sơ đồ Mindmap
            </button>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => handleToggleComplete()}
          >
            <Icon name={lesson.completed ? 'check' : 'star'} size={15} />{' '}
            {lesson.completed ? 'Đã nắm vững (DB)' : 'Đánh dấu thuộc'}
          </button>
          {mq && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => document.getElementById('pg-g-mini-quiz')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Icon name="pen" size={15} /> Làm bài tập
            </button>
          )}
        </div>
      </div>

      {/* Hero Banner */}
      <div className="hero-card col" style={{ padding: '20px 24px', gap: 10 }}>
        <div className="row between wrap" style={{ gap: 8 }}>
          <div className="row" style={{ gap: 8 }}>
            <span className="badge primary">CEFR {lesson.level}</span>
            <span className="badge accent">{lesson.course_title}</span>
            {lesson.completed && <span className="badge success">Đã thuộc ✓</span>}
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button
              type="button"
              className="btn btn-warn btn-sm"
              onClick={() => speakText(`${c.formula || ''}. ${c.examples?.[0]?.en || ''}`, s.settings)}
            >
              <Icon name="volume" size={15} /> Audio ví dụ
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => navigate('/app/assessment')}
            >
              Thi thử Đề TOEIC {lesson.level} →
            </button>
          </div>
        </div>
        <h1 style={{ fontSize: '1.48rem', color: 'var(--color-brand-primary)' }}>{c.formula || lesson.title}</h1>
        <p className="muted" style={{ fontSize: '0.94rem' }}>{lesson.title}</p>
      </div>

      {/* 4-Bento vs Mindmap View */}
      {detailView === 'bento' ? (
        <div className="gram-bento-2x2">
          <div className="gram-bento-box tone-blue">
            <span className="badge primary" style={{ width: 'fit-content' }}>📈 Cấu trúc &amp; Dấu hiệu</span>
            <div style={{ fontSize: '1.08rem', fontWeight: 800 }}>{c.formula}</div>
            {c.signalWords && c.signalWords.length > 0 && (
              <div className="row wrap" style={{ gap: 6 }}>
                {c.signalWords.map((sw, i) => {
                  const [bg, fg] = CHIP_PALETTE[i % CHIP_PALETTE.length];
                  return (
                    <span key={i} className="f-chip" style={{ background: bg, color: fg, fontSize: '0.78rem' }}>
                      {sw}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          <div className="gram-bento-box tone-teal">
            <span className="badge accent" style={{ width: 'fit-content' }}>📖 Định nghĩa &amp; Bản chất</span>
            <ul>
              <li>{c.summary}</li>
            </ul>
          </div>

          <div className="gram-bento-box tone-green">
            <span className="badge success" style={{ width: 'fit-content' }}>🎯 Cách dùng trọng tâm TOEIC</span>
            <ul>
              {(c.usage || []).map((u, i) => (
                <li key={i}>{u}</li>
              ))}
            </ul>
          </div>

          <div className="gram-bento-box tone-amber">
            <span className="badge warning" style={{ width: 'fit-content' }}>⚠️ Lỗi sai hay gặp trong bài thi</span>
            <ul>
              <li>{c.commonMistake || 'Kiểm tra kỹ chủ ngữ, thì và loại từ đứng trước/sau chỗ trống.'}</li>
            </ul>
            {related.length > 0 && (
              <div className="row wrap" style={{ paddingTop: 6, borderTop: '1px solid var(--color-border-default)', gap: 6 }}>
                <span className="muted" style={{ fontSize: '0.78rem' }}>Cùng cấp {lesson.level}:</span>
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ minHeight: 28, padding: '2px 8px', fontSize: '0.76rem' }}
                    onClick={() => navigate(`/app/grammar/pg/${rel.id}`)}
                  >
                    {rel.title.split('(')[0].trim()} →
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="mindmap-stage">
          <div className="mindmap-grid">
            <div className="mindmap-col">
              <div className="mindmap-branch left">
                <div style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.06em', color: '#38BDF8' }}>
                  1 · ĐỊNH NGHĨA &amp; BẢN CHẤT
                </div>
                <ul>
                  <li>{c.summary}</li>
                </ul>
              </div>
              <div className="mindmap-branch left">
                <div style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.06em', color: '#34D399' }}>
                  2 · CÁCH DÙNG TRỌNG TÂM TOEIC
                </div>
                <ul>
                  {(c.usage || []).map((u, i) => (
                    <li key={i}>{u}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mindmap-center">
              <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', opacity: 0.9 }}>
                CÔNG THỨC TRUNG TÂM ({lesson.level})
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, marginTop: 6 }}>{c.formula}</div>
              {c.signalWords && c.signalWords.length > 0 && (
                <div className="row wrap" style={{ justifyContent: 'center', gap: 6, marginTop: 10 }}>
                  {c.signalWords.slice(0, 4).map((sw, i) => {
                    const [bg, fg] = CHIP_PALETTE[i % CHIP_PALETTE.length];
                    return (
                      <span key={i} className="f-chip" style={{ background: bg, color: fg, fontSize: '0.74rem' }}>
                        {sw}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mindmap-col">
              <div className="mindmap-branch right">
                <div style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.06em', color: '#FBBF24' }}>
                  3 · BẪY HAY SAI TRONG TOEIC
                </div>
                <ul>
                  <li>{c.commonMistake}</li>
                </ul>
              </div>
              <div className="mindmap-branch right">
                <div style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.06em', color: '#C4B5FD' }}>
                  4 · CHUYÊN ĐỀ CÙNG CẤP {lesson.level}
                </div>
                <div className="row wrap" style={{ marginTop: 10, gap: 6 }}>
                  {related.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      className="btn btn-sm"
                      style={{ background: '#334155', color: '#E2E8F0', minHeight: 30, padding: '4px 10px', fontSize: '0.78rem' }}
                      onClick={() => navigate(`/app/grammar/pg/${rel.id}`)}
                    >
                      {rel.title.split('(')[0].trim()} →
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Numbered Examples with Speech */}
      {c.examples && c.examples.length > 0 && (
        <div className="col" style={{ gap: 10 }}>
          <div className="sec-heading">Ví dụ ngữ cảnh công sở TOEIC ({c.examples.length})</div>
          <div className="grid-2">
            {c.examples.map((ex, ei) => (
              <div key={ei} className="gram-ex-card">
                <div className="row between" style={{ alignItems: 'flex-start' }}>
                  <div className="row" style={{ alignItems: 'flex-start', gap: 10, flex: 1 }}>
                    <span className="badge primary" style={{ fontFamily: 'var(--font-mono)' }}>
                      {ei + 1}
                    </span>
                    <strong style={{ fontSize: '0.96rem', lineHeight: 1.45 }}>{ex.en}</strong>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-icon"
                    style={{ flexShrink: 0 }}
                    title="Nghe câu ví dụ"
                    onClick={() => speakText(ex.en, s.settings)}
                  >
                    <Icon name="volume" size={16} />
                  </button>
                </div>
                <div
                  className="muted"
                  style={{ fontSize: '0.86rem', paddingTop: 6, borderTop: '1px solid var(--color-border-default)' }}
                >
                  → {ex.vi}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mini-Quiz persisting to PostgreSQL */}
      {mq && (
        <div className="card col" id="pg-g-mini-quiz" style={{ gap: 12 }}>
          <div className="row between wrap" style={{ gap: 8 }}>
            <div className="sec-heading">Bài tập củng cố nhanh (TOEIC Part 5)</div>
            {isAnswered && (
              <span className={`badge ${isCorrect ? 'success' : 'danger'}`}>
                {isCorrect ? 'Chính xác! Đã lưu tiến độ PostgreSQL' : 'Chưa đúng — xem giải thích bên dưới'}
              </span>
            )}
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{mq.q}</div>
          <div className="grid-2" style={{ gap: 10 }}>
            {mq.opts.map((opt, oi) => {
              let cls = 'opt-btn';
              if (isAnswered) {
                if (oi === mq.ans) cls += ' correct';
                else if (picked === oi) cls += ' wrong';
              }
              return (
                <button
                  key={oi}
                  type="button"
                  className={cls}
                  onClick={async () => {
                    setQuizChoice((prev) => ({ ...prev, [lesson.id]: oi }));
                    if (oi === mq.ans) {
                      playSfx('ok', s.settings.soundEffects);
                      await handleToggleComplete(true);
                    } else {
                      playSfx('err', s.settings.soundEffects);
                    }
                  }}
                >
                  <strong>{String.fromCharCode(65 + oi)}.</strong> {opt}
                </button>
              );
            })}
          </div>
          {isAnswered && (
            <div className="card subtle" style={{ padding: '12px 14px', fontSize: '0.88rem' }}>
              <strong>Giải thích:</strong> {mq.exp}
            </div>
          )}
        </div>
      )}

      {/* Real TOEIC Part 5 Practice Drill from PostgreSQL (8 questions) */}
      {practiceQs.length > 0 && (
        <div className="card col" style={{ gap: 14 }}>
          <div className="row between wrap" style={{ gap: 8 }}>
            <div>
              <div className="sec-heading">Luyện tập thực chiến TOEIC Part 5 ({practiceQs.length} câu từ PostgreSQL)</div>
              <div className="muted" style={{ fontSize: '0.84rem' }}>
                Chọn đáp án từng câu để chấm ngay &amp; xem giải thích chuẩn.
              </div>
            </div>
            <span className="badge primary">
              Đã làm {Object.keys(practiceAnswers).length}/{practiceQs.length} câu
            </span>
          </div>

          <div className="col" style={{ gap: 12 }}>
            {practiceQs.map((pq, pIdx) => {
              const pickedOptId = practiceAnswers[pq.id];
              const answered = pickedOptId !== undefined;
              const correctOpt = pq.options.find((o) => o.is_correct);
              const right = answered && correctOpt?.id === pickedOptId;
              return (
                <div key={pq.id} className="card subtle col" style={{ gap: 10, padding: 14 }}>
                  <div className="row between" style={{ gap: 8 }}>
                    <strong style={{ fontSize: '0.94rem' }}>
                      Câu {pIdx + 1}. {pq.stem}
                    </strong>
                    <span className="badge neutral">{pq.level}</span>
                  </div>
                  <div className="grid-2" style={{ gap: 8 }}>
                    {pq.options.map((opt) => {
                      let cls = 'opt-btn';
                      if (answered) {
                        if (opt.is_correct) cls += ' correct';
                        else if (pickedOptId === opt.id) cls += ' wrong';
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={cls}
                          onClick={() => {
                            if (answered) return;
                            setPracticeAnswers((prev) => ({ ...prev, [pq.id]: opt.id }));
                            playSfx(opt.is_correct ? 'ok' : 'err', s.settings.soundEffects);
                          }}
                        >
                          <strong>{String.fromCharCode(64 + opt.order)}.</strong> {opt.text}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="muted" style={{ fontSize: '0.84rem' }}>
                      <strong>{right ? '✓ Chính xác! ' : `✗ Đáp án đúng (${correctOpt?.text}): `}</strong>
                      {pq.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Prev / Next Lesson Footer */}
      <div className="row between wrap" style={{ gap: 10 }}>
        {prevLesson ? (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => navigate(`/app/grammar/pg/${prevLesson.id}`)}
          >
            ← Bài trước: {prevLesson.title.split('(')[0].trim()}
          </button>
        ) : (
          <span />
        )}
        {nextLesson && (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => navigate(`/app/grammar/pg/${nextLesson.id}`)}
          >
            Bài tiếp theo: {nextLesson.title.split('(')[0].trim()} →
          </button>
        )}
      </div>
    </div>
  );
}
