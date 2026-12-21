import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { GrammarBookIllustration } from '@/components/common/Illustrations';
import { PgGrammarDetailView } from '@/features/grammar/PgGrammarDetailView';
import { PgGrammarLevelPage } from '@/features/grammar/PgGrammarLevelPage';
import {
  PgGrammarPanel,
  type PgGrammarLesson,
  type PgGrammarSummaryData,
} from '@/features/grammar/PgGrammarPanel';
import { linguagoApi } from '@/services/linguagoApi';
import { findLessonById, getPublishedSpace, getSpace, playSfx, speakText } from '@/utils/learningUtils';

export function GrammarPage() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();
  const { mode, id } = useParams();
  const [searchParams] = useSearchParams();

  const [gramTab, setGramTab] = useState<'toeic' | 'mock'>('toeic');
  const [pgSummary, setPgSummary] = useState<PgGrammarSummaryData | null>(null);
  const [nextPgLesson, setNextPgLesson] = useState<PgGrammarLesson | null>(null);
  const [gramSearch, setGramSearch] = useState('');
  const [detailView, setDetailView] = useState<'bento' | 'mindmap'>('bento');
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [quizChoice, setQuizChoice] = useState<Record<string, number>>({});

  if (!state) return null;
  const s = state;
  const sp = getSpace(s);
  const pub = getPublishedSpace(s);
  const patterns = pub.grammarPatterns;
  const lessonParam = searchParams.get('lesson') || '';
  const fromParam = searchParams.get('from') || '';
  const lq = lessonParam ? `?lesson=${lessonParam}&from=${fromParam}` : '';

  const renderContextBar = () => {
    if (!lessonParam) return null;
    const found = findLessonById(pub, lessonParam);
    if (!found) return null;
    const backPath = fromParam.startsWith('path-')
      ? `/app/path/${fromParam.replace('path-', '')}`
      : fromParam === 'app'
      ? '/app'
      : `/app/path/${found.unit.level}`;
    const backLabel = fromParam === 'app' ? 'Quay lại Tổng quan' : `Quay lại Lộ trình ${found.unit.level}`;
    return (
      <div className="context-bar">
        <span>
          <strong>Đang học theo lộ trình:</strong> {found.unit.code} ({found.unit.level}) › {found.lesson.title}
        </span>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate(backPath)}>
          <Icon name="arrowLeft" size={14} /> {backLabel}
        </button>
      </div>
    );
  };

  // TIER 2-PG: DEDICATED CEFR BOOK PAGE (16 topics + category pills + 3D Flip)
  if (mode === 'pg-level' && id) {
    return <PgGrammarLevelPage level={id} />;
  }

  // TIER 4-PG: POSTGRESQL GRAMMAR DETAIL (4-Bento ⇄ Mindmap + Mini-Quiz + 8 Part 5)
  if (mode === 'pg' && id) {
    return <PgGrammarDetailView lessonId={Number(id)} />;
  }

  // TIER 4: PATTERN DETAIL — 2x2 Bento ⇄ Mindmap + Numbered Examples + Mini-Quiz
  if (mode === 'detail') {
    const p = patterns.find(x => x.id === id) || patterns[0];
    const lessonObj = pub.grammarLessons.find(l => l.id === p.lessonId);
    const picked = quizChoice[p.id];
    const isAnswered = picked !== undefined;
    const isCorrect = picked === p.miniQuiz.ans;
    const backHref = fromParam.startsWith('reading-')
      ? `/app/reading/${fromParam.replace('reading-', '')}`
      : lessonObj
      ? `/app/grammar/lesson/${lessonObj.id}${lq}`
      : `/app/grammar/level/${p.level}`;
    const backLabel = fromParam.startsWith('reading-')
      ? 'Quay lại bài Đọc hiểu'
      : lessonObj
      ? `Bài ${lessonObj.order || ''} · ${lessonObj.title}`
      : `CEFR ${p.level}`;

    return (
      <div className="col" style={{ gap: 16 }}>
        {renderContextBar()}
        <div className="row between">
          <div className="breadcrumb">
            <button onClick={() => navigate('/app/grammar')}>Sổ tay Ngữ pháp</button>
            <span>/</span>
            <button onClick={() => navigate(`/app/grammar/level/${p.level}`)}>Ngữ pháp {p.level}</button>
            <span>/</span>
            <button onClick={() => navigate(backHref)}>{backLabel}</button>
            <span>/</span>
            <strong>{p.formula}</strong>
          </div>
          <div className="row">
            <div className="pill-group">
              <button className={`pill-opt ${detailView === 'bento' ? 'active' : ''}`} data-gdview="bento" onClick={() => setDetailView('bento')}>
                4 ô Bento
              </button>
              <button className={`pill-opt ${detailView === 'mindmap' ? 'active' : ''}`} data-gdview="mindmap" onClick={() => setDetailView('mindmap')}>
                Sơ đồ Mindmap
              </button>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              onClick={async () => {
                const res = await linguagoApi.toggleGrammarMastered(p.id);
                setState(res.state);
                showToast(!p.mastered ? 'Đã đánh dấu nắm vững!' : 'Đã chuyển sang đang học.');
              }}
            >
              <Icon name={p.mastered ? 'check' : 'star'} size={15} /> {p.mastered ? 'Đã nắm vững' : 'Đánh dấu thuộc'}
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => document.getElementById('g-mini-quiz')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Icon name="pen" size={15} /> Làm bài tập
            </button>
          </div>
        </div>

        <div className="hero-card col" style={{ padding: '20px 24px', gap: 10 }}>
          <div className="row between">
            <div className="row" style={{ gap: 8 }}>
              <span className="badge primary">CEFR {p.level}</span>
              {lessonObj?.unit && <span className="badge accent">{lessonObj.unit}</span>}
              {p.mastered && <span className="badge success">Đã thuộc ✓</span>}
            </div>
            <div className="row">
              <button
                className="btn btn-warn btn-sm"
                onClick={() => speakText(`${p.formula}. ${p.examples[0]?.en || ''}`, s.settings)}
              >
                <Icon name="volume" size={15} /> Audio giải thích
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => navigate(`/app/assessment/take/skill-grammar-${p.level}`)}
              >
                Thi thử Ngữ pháp {p.level} →
              </button>
            </div>
          </div>
          <h1 style={{ fontSize: '1.55rem', color: 'var(--color-brand-primary)' }}>{p.formula}</h1>
          <p className="muted" style={{ fontSize: '0.94rem' }}>{p.title}</p>
        </div>

        {detailView === 'bento' ? (
          <div className="gram-bento-2x2">
            <div className="gram-bento-box tone-blue">
              <span className="badge primary" style={{ width: 'fit-content' }}>📈 Cấu trúc</span>
              <div style={{ fontSize: '1.12rem', fontWeight: 800 }}>{p.formula}</div>
              <div className="row" style={{ gap: 6 }}>
                {p.chips.map(([txt, bg, fg], i) => (
                  <span key={i} className="f-chip" style={{ background: bg, color: fg, fontSize: '0.78rem' }}>
                    {txt}
                  </span>
                ))}
              </div>
            </div>

            <div className="gram-bento-box tone-teal">
              <span className="badge accent" style={{ width: 'fit-content' }}>📖 Định nghĩa &amp; Bản chất</span>
              <ul>
                {p.meaning.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            </div>

            <div className="gram-bento-box tone-green">
              <span className="badge success" style={{ width: 'fit-content' }}>🎯 Phạm vi sử dụng</span>
              <ul>
                {p.scope.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            </div>

            <div className="gram-bento-box tone-amber">
              <span className="badge warning" style={{ width: 'fit-content' }}>⚠️ Ghi chú &amp; Lỗi hay gặp</span>
              <ul>
                {p.notes.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
              {p.related && p.related.length > 0 && (
                <div className="row" style={{ paddingTop: 6, borderTop: '1px solid var(--color-border-default)' }}>
                  <span className="muted" style={{ fontSize: '0.78rem' }}>Liên quan:</span>
                  {p.related.map(rid => {
                    const rel = patterns.find(x => x.id === rid);
                    return rel ? (
                      <button
                        key={rid}
                        className="btn btn-ghost btn-sm"
                        style={{ minHeight: 30, padding: '3px 9px' }}
                        onClick={() => navigate(`/app/grammar/detail/${rel.id}${lq}`)}
                      >
                        {rel.formula} →
                      </button>
                    ) : null;
                  })}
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
                  <ul>{p.meaning.map((m, i) => <li key={i}>{m}</li>)}</ul>
                </div>
                <div className="mindmap-branch left">
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.06em', color: '#34D399' }}>
                    2 · PHẠM VI SỬ DỤNG
                  </div>
                  <ul>{p.scope.map((m, i) => <li key={i}>{m}</li>)}</ul>
                </div>
              </div>
              <div className="mindmap-center">
                <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', opacity: 0.9 }}>
                  CÔNG THỨC TRUNG TÂM
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: 6 }}>{p.formula}</div>
                <div className="row" style={{ justifyContent: 'center', gap: 6, marginTop: 10 }}>
                  {p.chips.map(([txt, bg, fg], i) => (
                    <span key={i} className="f-chip" style={{ background: bg, color: fg, fontSize: '0.74rem' }}>
                      {txt}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mindmap-col">
                <div className="mindmap-branch right">
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.06em', color: '#FBBF24' }}>
                    3 · GHI CHÚ &amp; BẪY HAY SAI
                  </div>
                  <ul>{p.notes.map((m, i) => <li key={i}>{m}</li>)}</ul>
                </div>
                <div className="mindmap-branch right">
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.06em', color: '#C4B5FD' }}>
                    4 · MẪU LIÊN QUAN
                  </div>
                  <div className="row" style={{ marginTop: 10 }}>
                    {p.related?.length ? (
                      p.related.map(rid => {
                        const rel = patterns.find(x => x.id === rid);
                        return rel ? (
                          <button
                            key={rid}
                            className="btn btn-sm"
                            style={{ background: '#334155', color: '#E2E8F0', minHeight: 32, padding: '4px 10px' }}
                            onClick={() => navigate(`/app/grammar/detail/${rel.id}${lq}`)}
                          >
                            {rel.formula} →
                          </button>
                        ) : null;
                      })
                    ) : (
                      <span style={{ color: '#94A3B8', fontSize: '0.84rem' }}>Chưa có mẫu liên kết thêm.</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="col" style={{ gap: 10 }}>
          <div className="sec-heading">Ví dụ ngữ cảnh thực tế ({p.examples.length})</div>
          <div className="grid-2">
            {p.examples.map((ex, ei) => (
              <div key={ei} className="gram-ex-card">
                <div className="row between" style={{ alignItems: 'flex-start' }}>
                  <div className="row" style={{ alignItems: 'flex-start', gap: 10, flex: 1 }}>
                    <span className="badge primary" style={{ fontFamily: 'var(--font-mono)' }}>{ei + 1}</span>
                    <strong style={{ fontSize: '0.96rem', lineHeight: 1.45 }}>{ex.en}</strong>
                  </div>
                  <button
                    className="btn btn-ghost btn-icon"
                    style={{ flexShrink: 0 }}
                    title="Nghe câu ví dụ"
                    onClick={() => speakText(ex.en, s.settings)}
                  >
                    <Icon name="volume" size={16} />
                  </button>
                </div>
                <div className="muted" style={{ fontSize: '0.86rem', paddingTop: 6, borderTop: '1px solid var(--color-border-default)' }}>
                  → {ex.vi}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card col" id="g-mini-quiz" style={{ gap: 12 }}>
          <div className="row between">
            <div className="sec-heading">Bài tập củng cố nhanh</div>
            {isAnswered && (
              <span className={`badge ${isCorrect ? 'success' : 'danger'}`}>
                {isCorrect ? 'Chính xác! Đã cập nhật tiến độ' : 'Chưa đúng — xem giải thích'}
              </span>
            )}
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{p.miniQuiz.q}</div>
          <div className="grid-2" style={{ gap: 10 }}>
            {p.miniQuiz.opts.map((opt, oi) => {
              let cls = 'opt-btn';
              if (isAnswered) {
                if (oi === p.miniQuiz.ans) cls += ' correct';
                else if (picked === oi) cls += ' wrong';
              }
              return (
                <button
                  key={oi}
                  className={cls}
                  onClick={async () => {
                    setQuizChoice(prev => ({ ...prev, [p.id]: oi }));
                    if (oi === p.miniQuiz.ans) {
                      if (!p.mastered) {
                        const mRes = await linguagoApi.toggleGrammarMastered(p.id);
                        setState(mRes.state);
                      }
                      const rRes = await linguagoApi.recordExercise({ exKey: `gram-${p.id}`, scorePct: 100, mins: 2 });
                      setState(rRes.state);
                      if (lessonParam) {
                        const lRes = await linguagoApi.markLessonSkill({ lessonId: lessonParam, skillKey: 'grammar' });
                        setState(lRes.state);
                      }
                      playSfx('ok', s.settings.soundEffects);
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
              <strong>Giải thích:</strong> {p.miniQuiz.exp}
            </div>
          )}
        </div>
      </div>
    );
  }

  // TIER 3: LESSON PATTERNS WITH 3D CARD FLIP
  if (mode === 'lesson') {
    const ls = pub.grammarLessons.find(l => l.id === id) || pub.grammarLessons[0];
    const items = patterns.filter(p => p.lessonId === ls.id);
    const doneCnt = items.filter(p => p.mastered).length;
    const pct = items.length ? Math.round((doneCnt / items.length) * 100) : 0;

    return (
      <div className="col" style={{ gap: 16 }}>
        {renderContextBar()}
        <div className="row between">
          <div className="breadcrumb">
            <button onClick={() => navigate('/app/grammar')}>Sổ tay Ngữ pháp</button>
            <span>/</span>
            <button onClick={() => navigate(`/app/grammar/level/${ls.level}`)}>Ngữ pháp {ls.level}</button>
            <span>/</span>
            <strong>{ls.title}</strong>
          </div>
          <span className="badge primary">Chạm thẻ để lật 3D xem ví dụ &amp; ghi chú</span>
        </div>

        <div className="hero-card col" style={{ padding: '20px 24px', gap: 10 }}>
          <div className="row between">
            <div className="row" style={{ gap: 8 }}>
              <span className="badge primary">Bài {ls.order || 1} · CEFR {ls.level}</span>
              <span className="muted" style={{ fontSize: '0.84rem' }}>
                {ls.category || ls.unit} · {items.length} mẫu ngữ pháp
              </span>
            </div>
            <strong>{doneCnt}/{items.length} mẫu ({pct}%)</strong>
          </div>
          <h1 style={{ fontSize: '1.5rem' }}>{ls.title}</h1>
          {ls.summary && <p className="muted" style={{ fontStyle: 'italic', fontSize: '0.88rem' }}>{ls.summary}</p>}
          <div className="prog-track">
            <div className={`prog-fill ${pct === 100 ? 'success' : ''}`} style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="grid-2" style={{ gap: 16 }}>
          {items.map((p, idx) => {
            const ex0 = p.examples[0] || { en: '', vi: '' };
            const isFlipped = Boolean(flippedMap[p.id]);
            return (
              <div key={p.id} className="flip3d-scene flip3d-gram">
                <div
                  className={`flip3d-card ${isFlipped ? 'is-flipped' : ''}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => setFlippedMap(prev => ({ ...prev, [p.id]: !prev[p.id] }))}
                >
                  <div className="flip3d-face flip3d-front">
                    <div className="row between" style={{ width: '100%' }}>
                      <span className="badge primary">Mẫu {idx + 1} · {p.level}</span>
                      {p.mastered ? <span className="badge success">Đã thuộc ✓</span> : <span className="badge neutral">Chạm để lật ↻</span>}
                    </div>
                    <div style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--color-brand-primary)', marginTop: 12 }}>
                      {p.formula}
                    </div>
                    <div style={{ fontWeight: 700, marginTop: 6 }}>{p.title}</div>
                    <div className="row" style={{ gap: 6, marginTop: 10 }}>
                      {p.chips.map(([txt, bg, fg], ci) => (
                        <span key={ci} className="f-chip" style={{ background: bg, color: fg, fontSize: '0.75rem' }}>
                          {txt}
                        </span>
                      ))}
                    </div>
                    <div className="row between" style={{ width: '100%', marginTop: 'auto', paddingTop: 12 }}>
                      <span className="muted" style={{ fontSize: '0.78rem' }}>{p.meaning[0]}</span>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={e => { e.stopPropagation(); navigate(`/app/grammar/detail/${p.id}${lq}`); }}
                      >
                        4 ô Bento →
                      </button>
                    </div>
                  </div>

                  <div className="flip3d-face flip3d-back">
                    <div className="row between" style={{ width: '100%' }}>
                      <span className="badge accent">Ví dụ &amp; Ghi chú nhanh</span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        onClick={e => { e.stopPropagation(); speakText(ex0.en, s.settings); }}
                      >
                        <Icon name="volume" size={16} />
                      </button>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: 10 }}>{ex0.en}</div>
                    <div className="muted" style={{ fontSize: '0.84rem', marginTop: 4 }}>→ {ex0.vi}</div>
                    {p.notes[0] && (
                      <div className="card subtle" style={{ padding: '8px 10px', fontSize: '0.8rem', marginTop: 10 }}>
                        ⚠️ {p.notes[0]}
                      </div>
                    )}
                    <div className="row between" style={{ width: '100%', marginTop: 'auto', paddingTop: 10 }}>
                      <span className="muted" style={{ fontSize: '0.76rem' }}>Chạm để lật lại ↺</span>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={e => { e.stopPropagation(); navigate(`/app/grammar/detail/${p.id}${lq}`); }}
                      >
                        Chi tiết &amp; Bài tập →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // TIER 2: LEVEL LESSONS
  if (mode === 'level') {
    const lv = (id || 'A2').toUpperCase();
    const lsList = pub.grammarLessons.filter(l => l.level === lv);
    const lvPatterns = patterns.filter(p => p.level === lv);
    const doneTotal = lvPatterns.filter(p => p.mastered).length;
    const lvPct = lvPatterns.length ? Math.round((doneTotal / lvPatterns.length) * 100) : 0;

    return (
      <div className="col" style={{ gap: 16 }}>
        <div className="card row between" style={{ padding: '12px 18px' }}>
          <div className="breadcrumb">
            <button onClick={() => navigate('/app/grammar')}>
              <Icon name="arrowLeft" size={14} /> Sổ tay Ngữ pháp
            </button>
            <span>/</span>
            <strong>Ngữ pháp CEFR {lv}</strong>
          </div>
          <div className="pill-group">
            {['A1', 'A2', 'B1', 'B2'].map(x => (
              <button key={x} className={`pill-opt ${lv === x ? 'active' : ''}`} onClick={() => navigate(`/app/grammar/level/${x}`)}>
                {x}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-card col" style={{ padding: '20px 24px', gap: 10 }}>
          <div className="row between">
            <div>
              <span className="badge primary">Sổ tay Ngữ pháp CEFR {lv}</span>
              <h1 style={{ fontSize: '1.5rem', marginTop: 6 }}>Danh sách bài học Ngữ pháp {lv}</h1>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 800, fontSize: '1.2rem' }}>{lvPct}%</div>
              <div className="muted" style={{ fontSize: '0.8rem' }}>{doneTotal}/{lvPatterns.length} mẫu thuộc</div>
            </div>
          </div>
          <div className="prog-track">
            <div className={`prog-fill ${lvPct === 100 ? 'success' : ''}`} style={{ width: `${lvPct}%` }} />
          </div>
        </div>

        <div className="grid-2">
          {lsList.map(ls => {
            const items = patterns.filter(p => p.lessonId === ls.id);
            const done = items.filter(p => p.mastered).length;
            return (
              <div
                key={ls.id}
                className="hub-card"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/app/grammar/lesson/${ls.id}`)}
              >
                <div className="row between">
                  <span className="badge primary">Bài {ls.order || 1} · {ls.level}</span>
                  <span className="muted" style={{ fontSize: '0.8rem' }}>{ls.category || ls.unit}</span>
                </div>
                <h3 style={{ fontSize: '1.08rem' }}>{ls.title}</h3>
                {ls.summary && <p className="muted" style={{ fontSize: '0.84rem', flex: 1 }}>{ls.summary}</p>}
                <div className="row between" style={{ marginTop: 6 }}>
                  <span className="badge neutral">
                    <Icon name="book" size={13} /> {items.length} mẫu ngữ pháp ({done}/{items.length})
                  </span>
                  <span style={{ color: 'var(--color-brand-primary)', fontWeight: 700, fontSize: '0.84rem' }}>
                    Mở thẻ lật 3D →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // TIER 1: GRAMMAR HANDBOOK HUB — 4 Book Covers A1-B2
  const mastered = patterns.filter(p => p.mastered).length;
  const pct = Math.round((mastered / Math.max(1, patterns.length)) * 100);
  const lastLesson =
    pub.grammarLessons.find(l => l.id === sp.progress.lastGrammarLessonId) ||
    pub.grammarLessons.find(l => l.level === s.user.level) ||
    pub.grammarLessons[0];
  const q = gramSearch.trim().toLowerCase();

  return (
    <div className="col" style={{ gap: 18 }}>
      <div className="hero-card col" style={{ padding: 24, gap: 14 }}>
        <div className="row between">
          <div>
            <span className="badge primary">Sổ tay Ngữ pháp Tiếng Anh CEFR A1–B2</span>
            <h1 style={{ fontSize: '1.65rem', marginTop: 6 }}>Sổ tay Ngữ pháp – Lật thẻ 3D &amp; Mindmap</h1>
            <p className="muted">
              Mỗi bài gồm các mẫu câu lật thẻ 3D trực quan, chi tiết 4 ô Bento, sơ đồ nhánh Mindmap và bài tập củng cố.
            </p>
          </div>
          {gramTab === 'toeic' && nextPgLesson ? (
            <button className="btn btn-primary" onClick={() => navigate(`/app/grammar/pg/${nextPgLesson.id}`)}>
              Học tiếp: {nextPgLesson.level} · {nextPgLesson.title.split('(')[0].trim()} →
            </button>
          ) : gramTab === 'mock' && lastLesson ? (
            <button className="btn btn-primary" onClick={() => navigate(`/app/grammar/lesson/${lastLesson.id}`)}>
              Tiếp tục: {lastLesson.level} · Bài {lastLesson.order || 1} →
            </button>
          ) : null}
        </div>
        <div className="row between wrap" style={{ gap: 10 }}>
          <input
            className="input"
            style={{ maxWidth: 460, background: 'var(--color-bg-surface)' }}
            value={gramSearch}
            onChange={e => setGramSearch(e.target.value)}
            placeholder={
              gramTab === 'toeic'
                ? 'Tìm chuyên đề Ngữ pháp TOEIC (vd: bị động, đảo ngữ, giả định, if)...'
                : 'Tìm mẫu ngữ pháp (vd: to be, have/has, since, if, bị động)...'
            }
          />
          <div className="tabs" style={{ border: 0, padding: 0 }}>
            <button className={`tab-btn ${gramTab === 'toeic' ? 'active' : ''}`} onClick={() => setGramTab('toeic')}>
              Bộ TOEIC ({pgSummary?.totals.lessons ?? 64} chuyên đề · DB)
            </button>
            <button className={`tab-btn ${gramTab === 'mock' ? 'active' : ''}`} onClick={() => setGramTab('mock')}>
              Sổ tay mẫu ({patterns.length} mẫu)
            </button>
          </div>
        </div>
      </div>

      {gramTab === 'toeic' ? (
        <PgGrammarPanel
          searchQuery={gramSearch}
          userLevel={s.user.level || 'A2'}
          onSummaryLoaded={setPgSummary}
          onFirstUncompleted={setNextPgLesson}
        />
      ) : (
        <>
          <div className="card col" style={{ gap: 8 }}>
            <div className="row between">
              <strong>Tiến độ tổng Ngữ pháp</strong>
              <span>
                {mastered}/{patterns.length} mẫu · <strong>{pct}%</strong>
              </span>
            </div>
            <div className="prog-track">
              <div className="prog-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          {q ? (
            <div className="grid-2">
              {patterns
                .filter(p => p.formula.toLowerCase().includes(q) || p.title.toLowerCase().includes(q))
                .map(p => (
                  <div
                    key={p.id}
                    className="card row between"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/app/grammar/detail/${p.id}`)}
                  >
                    <div>
                      <strong>{p.formula}</strong>
                      <div className="muted" style={{ fontSize: '0.84rem' }}>{p.title}</div>
                    </div>
                    <span className="badge primary">{p.level} →</span>
                  </div>
                ))}
            </div>
          ) : (
            <div className="col" style={{ gap: 14 }}>
              <div className="sec-heading">Chọn cuốn Sổ tay Ngữ pháp (CEFR A1–B2)</div>
              <div className="grid-4">
                {['A1', 'A2', 'B1', 'B2'].map(lv => {
                  const lsList = pub.grammarLessons.filter(l => l.level === lv);
                  const items = patterns.filter(p => p.level === lv);
                  const done = items.filter(p => p.mastered).length;
                  const lpct = items.length ? Math.round((done / items.length) * 100) : 0;
                  return (
                    <button
                      key={lv}
                      className={`book-cover-card ${lv === s.user.level ? 'active-lv' : ''}`}
                      onClick={() => navigate(`/app/grammar/level/${lv}`)}
                    >
                      <GrammarBookIllustration level={lv} />
                      <div className="book-cover-meta">
                        <div className="row between">
                          <strong>Ngữ pháp {lv}</strong>
                          <span className="badge primary">{lpct}%</span>
                        </div>
                        <div className="muted" style={{ fontSize: '0.8rem' }}>
                          {lsList.length} bài · {done}/{items.length} mẫu thuộc
                        </div>
                        <div className="prog-track">
                          <div className={`prog-fill ${lpct === 100 ? 'success' : ''}`} style={{ width: `${lpct}%` }} />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
