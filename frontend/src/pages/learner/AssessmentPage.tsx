import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { PgAssessmentPanel } from '@/features/assessment/PgAssessmentPanel';
import { linguagoApi } from '@/services/linguagoApi';
import type { LanguageSpace, LearningUnit, QuestionItem } from '@/types/linguago';
import {
  classifyScore,
  getCurrentActiveLesson,
  getPublishedSpace,
  getSpace,
  getUnitProgress,
  playSfx,
  speakText,
} from '@/utils/learningUtils';

interface TestSpec {
  id: string;
  category: string;
  badge: string;
  title: string;
  sourceLabel: string;
  questions: QuestionItem[];
  unit: LearningUnit | null;
  passScore: number;
}

function resolveTestSpec(testId: string, pub: LanguageSpace): TestSpec | null {
  if (testId === 'quick5') {
    return {
      id: 'quick5',
      category: 'quick5',
      badge: 'Quiz phản xạ 5 câu',
      title: 'Quiz nhanh 5 câu tổng hợp',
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
        title: u.checkpoint?.title || `Kiểm tra ${u.code}`,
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
      badge: `Chuyên đề ${skName} · ${lv === 'ALL' ? 'A1–B2' : lv}`,
      title: `Kiểm tra chuyên sâu: ${skName} (${lv === 'ALL' ? 'Tổng hợp A1–B2' : `CEFR ${lv}`})`,
      sourceLabel: `Kỹ năng ${skName}`,
      questions: qs,
      unit: null,
      passScore: 6.5,
    };
  }
  if (testId.startsWith('cefr-')) {
    const lv = testId.replace('cefr-', '').toUpperCase();
    const qs = pub.questions.filter(q => q.level === lv);
    return {
      id: testId,
      category: 'level_full',
      badge: `Tổng hợp CEFR ${lv}`,
      title: `Đề thi Tổng hợp trình độ CEFR ${lv}`,
      sourceLabel: `Tổng hợp toàn cấp độ ${lv}`,
      questions: qs.length ? qs : pub.questions.slice(0, 6),
      unit: null,
      passScore: 6.5,
    };
  }
  return null;
}

export function AssessmentPage() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();
  const { testId: routeTestId } = useParams();
  const [searchParams] = useSearchParams();

  const [testSkillFilterLevel, setTestSkillFilterLevel] = useState('ALL');
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizMissingNums, setQuizMissingNums] = useState<number[]>([]);

  if (!state) return null;
  const sp = getSpace(state);
  const pub = getPublishedSpace(state);
  const activeTestId = routeTestId || (searchParams.get('unit') ? `unit-${searchParams.get('unit')}` : null);

  // TIER 2: FOCUSED EXAM ROOM
  if (activeTestId) {
    const spec = resolveTestSpec(activeTestId, pub);
    if (!spec) {
      return (
        <div className="card col">
          <p>Đề kiểm tra này không tồn tại.</p>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/app/assessment')}>
            Quay lại Trung tâm Kiểm tra
          </button>
        </div>
      );
    }

    const drafts = sp.progress.quizDrafts || {};
    const quizAnswers = drafts[spec.id] || {};
    const activeQuestions = spec.questions;
    const answeredCount = activeQuestions.filter(q => quizAnswers[q.id] !== undefined).length;

    let correctCount = 0;
    const weakSkills = new Set<string>();
    if (quizSubmitted) {
      activeQuestions.forEach(q => {
        if (quizAnswers[q.id] === q.ans) correctCount++;
        else weakSkills.add(q.skill);
      });
    }
    const score10 = activeQuestions.length ? +((correctCount / activeQuestions.length) * 10).toFixed(1) : 0;
    const grade = classifyScore(score10);
    const fromParam = searchParams.get('from');
    const backHref = fromParam?.startsWith('path-') ? `/app/path/${fromParam.replace('path-', '')}` : '/app/assessment';
    const backLabel = fromParam?.startsWith('path-') ? `Quay lại Lộ trình ${fromParam.replace('path-', '')}` : 'Trung tâm Kiểm tra';

    const handlePick = async (qId: string, optIdx: number) => {
      const nextDrafts = { ...drafts, [spec.id]: { ...quizAnswers, [qId]: optIdx } };
      setQuizMissingNums([]);
      const res = await linguagoApi.updateProgressMeta({ quizDrafts: nextDrafts });
      setState(res.state);
    };

    const handleSubmit = async () => {
      const missing: number[] = [];
      activeQuestions.forEach((q, idx) => {
        if (quizAnswers[q.id] === undefined) missing.push(idx + 1);
      });
      if (missing.length) {
        setQuizMissingNums(missing);
        document.getElementById(`q-card-${missing[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      let ok = 0;
      activeQuestions.forEach(q => {
        if (quizAnswers[q.id] === q.ans) ok++;
      });
      setQuizSubmitted(true);
      setQuizMissingNums([]);
      const res = await linguagoApi.submitAssessment({
        testId: spec.id,
        title: spec.title,
        examCategory: spec.category,
        checkpointId: spec.unit?.checkpoint?.id || null,
        correctCount: ok,
        totalCount: activeQuestions.length,
        mins: 4,
      });
      setState(res.state);
      playSfx(res.score10 >= 5 ? 'ok' : 'err', state.settings.soundEffects);
      showToast(`Đã chấm xong: ${res.score10}/10 (${res.grade.label})!`);
    };

    const handleReset = async () => {
      const nextDrafts = { ...drafts, [spec.id]: {} };
      setQuizSubmitted(false);
      setQuizMissingNums([]);
      const res = await linguagoApi.updateProgressMeta({ quizDrafts: nextDrafts });
      setState(res.state);
    };

    return (
      <div className="col" style={{ gap: 16 }}>
        <div className="card row between" style={{ padding: '12px 18px' }}>
          <div className="breadcrumb">
            <button onClick={() => { setQuizSubmitted(false); setQuizMissingNums([]); navigate(backHref); }}>
              <Icon name="arrowLeft" size={14} /> {backLabel}
            </button>
            <span>/</span>
            <strong>{spec.title}</strong>
          </div>
          <span className="badge primary">{spec.badge} · {activeQuestions.length} câu</span>
        </div>

        <div className="split-main">
          <div className="col" style={{ gap: 14 }}>
            {quizSubmitted && (
              <div className="card col" style={{ borderColor: 'var(--color-brand-primary)', background: 'var(--color-brand-primary-soft)', gap: 12 }}>
                <div className="row between">
                  <div>
                    <div className="muted" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                      Kết quả chấm điểm tức thì · {spec.sourceLabel}
                    </div>
                    <div className="row" style={{ marginTop: 4 }}>
                      <span className="kpi-num">{score10} / 10</span>
                      <span className={`badge ${grade.tone}`}>{grade.label}</span>
                      <span className="muted">Đúng {correctCount}/{activeQuestions.length} câu</span>
                      {spec.unit && score10 >= spec.passScore && <span className="badge warning">🏆 Đã đạt Cúp Unit!</span>}
                    </div>
                  </div>
                  <div className="row">
                    <button className="btn btn-ghost btn-sm" onClick={handleReset}>
                      <Icon name="refresh" size={15} /> Làm lại
                    </button>
                    <button className="btn btn-primary btn-sm" onClick={() => { setQuizSubmitted(false); navigate('/app/progress'); }}>
                      Xem bảng Tiến độ →
                    </button>
                  </div>
                </div>
                {weakSkills.size > 0 && (
                  <div className="row" style={{ paddingTop: 8, borderTop: '1px solid rgba(29,122,252,0.2)', fontSize: '0.84rem' }}>
                    <strong>Gợi ý ôn lại phần vừa sai:</strong>
                    {[...weakSkills].map(sk => {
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

            {quizMissingNums.length > 0 && !quizSubmitted && (
              <div className="banner-warn">
                <div>
                  <strong>Còn {quizMissingNums.length} câu chưa chọn đáp án:</strong> Câu {quizMissingNums.join(', ')}. Vui lòng hoàn thành đầy đủ trước khi nộp bài.
                </div>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => document.getElementById(`q-card-${quizMissingNums[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                >
                  Đi tới Câu {quizMissingNums[0]}
                </button>
              </div>
            )}

            {activeQuestions.map((q, idx) => {
              const chosen = quizAnswers[q.id];
              const isMissing = quizMissingNums.includes(idx + 1);
              return (
                <div
                  key={q.id}
                  className="card col"
                  id={`q-card-${idx + 1}`}
                  style={{ gap: 12, borderColor: isMissing ? 'var(--color-status-warning)' : 'var(--color-border-default)' }}
                >
                  <div className="row between">
                    <div className="row">
                      <span className={`badge ${isMissing ? 'warning' : 'primary'}`}>Câu {idx + 1}</span>
                      <span className="badge neutral">{q.skill} · {q.level}</span>
                    </div>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => speakText(q.audioText || q.q.replace(/_____/g, 'blank'), state.settings)}
                    >
                      <Icon name="volume" size={14} /> {q.audioText ? 'Nghe đoạn audio' : 'Nghe câu'}
                    </button>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{q.q}</div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    {q.opts.map((opt, oi) => {
                      let cls = 'opt-btn';
                      if (quizSubmitted) {
                        if (oi === q.ans) cls += ' correct';
                        else if (chosen === oi && oi !== q.ans) cls += ' wrong';
                      } else if (chosen === oi) {
                        cls += ' selected';
                      }
                      return (
                        <button
                          key={oi}
                          className={cls}
                          disabled={quizSubmitted}
                          onClick={() => handlePick(q.id, oi)}
                        >
                          <strong>{String.fromCharCode(65 + oi)}.</strong> {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="card subtle" style={{ padding: '10px 14px', fontSize: '0.86rem' }}>
                      <strong>Giải thích:</strong> {q.exp}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="card col" style={{ position: 'sticky', top: 86, gap: 14 }}>
            <h3>Bảng câu hỏi</h3>
            <div className="muted" style={{ fontSize: '0.84rem' }}>
              Đã trả lời: <strong>{answeredCount}/{activeQuestions.length}</strong> (tự động lưu nháp)
            </div>
            <div className="palette">
              {activeQuestions.map((q, i) => {
                let cls = 'pal-btn';
                if (quizSubmitted) cls += quizAnswers[q.id] === q.ans ? ' ok' : ' bad';
                else if (quizMissingNums.includes(i + 1)) cls += ' cur';
                else if (quizAnswers[q.id] !== undefined) cls += ' done';
                return (
                  <button
                    key={q.id}
                    className={cls}
                    onClick={() => document.getElementById(`q-card-${i + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <div className="card subtle col" style={{ padding: 12, gap: 4, fontSize: '0.8rem' }}>
              <strong>Thang xếp loại năng lực:</strong>
              <span className="muted">• Giỏi: ≥ 8.0 · Khá: ≥ 6.5</span>
              <span className="muted">• Trung bình: ≥ 5.0 · Cần ôn: &lt; 5.0</span>
            </div>
            {!quizSubmitted ? (
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleSubmit}>
                <Icon name="check" size={16} /> Nộp bài &amp; Chấm điểm
              </button>
            ) : (
              <>
                <button className="btn btn-secondary" style={{ width: '100%' }} onClick={handleReset}>
                  <Icon name="refresh" size={16} /> Làm lại (giữ lịch sử)
                </button>
                <button className="btn btn-ghost" style={{ width: '100%' }} onClick={() => { setQuizSubmitted(false); navigate(backHref); }}>
                  ← {backLabel}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // TIER 1: TEST CENTER HUB
  const active = getCurrentActiveLesson(state);
  const curUnit = active?.unit;
  const curLesson = active?.lesson;
  const drafts = sp.progress.quizDrafts || {};
  const inProgressId = Object.keys(drafts).find(k => Object.keys(drafts[k] || {}).length > 0);
  const inProgressSpec = inProgressId ? resolveTestSpec(inProgressId, pub) : null;

  const skillCards = [
    { key: 'vocab', icon: 'layers', name: 'Kiểm tra Từ vựng', map: 'Từ vựng', desc: 'Nghĩa từ, ngữ cảnh & cụm từ cố định' },
    { key: 'grammar', icon: 'git', name: 'Kiểm tra Ngữ pháp', map: 'Ngữ pháp', desc: 'Cấu trúc thì, câu điều kiện & bị động' },
    { key: 'reading', icon: 'book', name: 'Kiểm tra Đọc hiểu', map: 'Đọc hiểu', desc: 'Đọc đoạn ngắn & suy luận ý chính' },
    { key: 'listening', icon: 'headphones', name: 'Kiểm tra Nghe hiểu', map: 'Nghe hiểu', desc: 'Nghe audio bản xứ & chọn thông tin đúng' },
  ];

  const startTest = (id: string) => {
    setQuizSubmitted(false);
    setQuizMissingNums([]);
    navigate(`/app/assessment/take/${id}`);
  };

  return (
    <div className="col" style={{ gap: 22 }}>
      <div className="hero-card col" style={{ padding: 24, gap: 12 }}>
        <div className="row between">
          <div>
            <span className="badge primary">Đánh giá năng lực có sẵn · Chấm tức thì</span>
            <h1 style={{ fontSize: '1.6rem', marginTop: 6 }}>Trung tâm Kiểm tra Kiến thức</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Chọn đúng loại bài kiểm tra bạn muốn làm: theo Unit đang học trên Lộ trình, theo từng Kỹ năng riêng biệt
              hoặc Đề tổng hợp theo cấp độ CEFR.
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app/progress')}>
            <Icon name="chart" size={15} /> Xem Tiến độ &amp; Báo cáo PDF
          </button>
        </div>
        {curUnit && (
          <div className="card row between" style={{ padding: '14px 16px', borderColor: 'var(--color-brand-primary)' }}>
            <div className="row">
              <span className="badge warning">🏆 Gợi ý theo Lộ trình</span>
              <div>
                <strong>Bạn đang học {curUnit.code} ({curUnit.level}) · {curLesson?.shortTitle || curUnit.title}</strong>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  Tiến độ {curUnit.code}: {getUnitProgress(curUnit, pub.progress)}% — Sẵn sàng thi Cúp tổng hợp!
                </div>
              </div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => startTest(`unit-${curUnit.id}`)}>
              Bắt đầu thi {curUnit.code} →
            </button>
          </div>
        )}
        {inProgressSpec && inProgressId && (
          <div className="banner-info row between" style={{ padding: '10px 14px' }}>
            <span>
              📝 Bạn đang làm dở <strong>{inProgressSpec.title}</strong> ({Object.keys(drafts[inProgressId]).length}/
              {inProgressSpec.questions.length} câu đã chọn).
            </span>
            <button className="btn btn-primary btn-sm" onClick={() => startTest(inProgressId)}>
              Làm tiếp →
            </button>
          </div>
        )}
      </div>

      {/* SECTION 0: PostgreSQL TOEIC Part 5-6 Assessment Bank */}
      <PgAssessmentPanel />

      {/* SECTION 1: Unit Checkpoints */}
      <section className="col" style={{ gap: 12 }}>
        <div className="row between">
          <div className="sec-heading">1. Kiểm tra Cột mốc theo Unit trên Lộ trình</div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/app/path')}>Mở Lộ trình →</button>
        </div>
        <div className="grid-3">
          {pub.units.map(u => {
            const cp = u.checkpoint;
            const cpState = cp ? pub.progress.checkpoints[cp.id] : null;
            const uPct = getUnitProgress(u, pub.progress);
            const qCount =
              (cp?.questionIds || []).filter(id => pub.questions.some(q => q.id === id)).length ||
              pub.questions.filter(q => q.level === u.level).length;
            return (
              <div key={u.id} className={`hub-card ${curUnit?.id === u.id ? 'highlight' : ''}`}>
                <div className="row between">
                  <span className="badge primary">{u.code} · {u.level}</span>
                  {cpState?.passed ? (
                    <span className="badge success">🏆 Đạt {cpState.bestScore ?? cpState.score}/10</span>
                  ) : (
                    <span className="badge neutral">Chưa thi</span>
                  )}
                </div>
                <h3 style={{ fontSize: '1rem' }}>{u.title}</h3>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  Đã học {uPct}% Unit · {qCount} câu hỏi · Đạt ≥ {cp?.passScore || 6.5}/10
                </div>
                <div className="prog-track">
                  <div className={`prog-fill ${uPct === 100 ? 'success' : ''}`} style={{ width: `${uPct}%` }} />
                </div>
                <button
                  className={`btn ${cpState?.passed ? 'btn-ghost' : 'btn-primary'} btn-sm`}
                  style={{ width: '100%', marginTop: 4 }}
                  onClick={() => startTest(`unit-${u.id}`)}
                >
                  {cpState?.passed ? 'Thi lại cải thiện điểm' : 'Bắt đầu làm bài →'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: Dedicated Skill Tests */}
      <section className="col" style={{ gap: 12 }}>
        <div className="row between">
          <div className="sec-heading">2. Kiểm tra chuyên sâu từng Kỹ năng riêng biệt</div>
          <div className="pill-group">
            {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
              <button
                key={lv}
                className={`pill-opt ${testSkillFilterLevel === lv ? 'active' : ''}`}
                onClick={() => setTestSkillFilterLevel(lv)}
              >
                {lv === 'ALL' ? 'Mọi cấp độ' : lv}
              </button>
            ))}
          </div>
        </div>
        <div className="grid-4">
          {skillCards.map(sc => {
            const cnt = pub.questions.filter(
              q => q.skill === sc.map && (testSkillFilterLevel === 'ALL' || q.level === testSkillFilterLevel)
            ).length;
            const fallbackCnt = pub.questions.filter(q => q.skill === sc.map).length;
            const actualLv = cnt > 0 ? testSkillFilterLevel : 'ALL';
            return (
              <div key={sc.key} className="hub-card">
                <div className="row between">
                  <span className="badge accent"><Icon name={sc.icon} size={15} /></span>
                  <span className="badge neutral">{cnt || fallbackCnt} câu</span>
                </div>
                <h3 style={{ fontSize: '0.98rem' }}>{sc.name}</h3>
                <p className="muted" style={{ fontSize: '0.82rem', flex: 1 }}>{sc.desc}</p>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => startTest(`skill-${sc.key}-${actualLv}`)}
                >
                  Làm đề {sc.name.replace('Kiểm tra ', '')} →
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: CEFR Tests & Quick 5-Q Quiz */}
      <section className="col" style={{ gap: 12 }}>
        <div className="sec-heading">3. Đề thi Tổng hợp theo Cấp độ CEFR &amp; Quiz nhanh</div>
        <div className="grid-3">
          {['A1', 'A2', 'B1', 'B2'].map(lv => {
            const cnt = pub.questions.filter(q => q.level === lv).length;
            return (
              <div key={lv} className="hub-card">
                <div className="row between">
                  <span className="badge primary">Tổng hợp CEFR {lv}</span>
                  <span className="badge neutral">{cnt} câu</span>
                </div>
                <h3 style={{ fontSize: '1rem' }}>Đề tổng hợp Tiếng Anh {lv}</h3>
                <p className="muted" style={{ fontSize: '0.82rem' }}>
                  Trộn đủ Từ vựng, Ngữ pháp, Đọc hiểu &amp; Nghe hiểu chuẩn {lv}.
                </p>
                <button className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={() => startTest(`cefr-${lv}`)}>
                  Bắt đầu thi {lv} →
                </button>
              </div>
            );
          })}
          <div className="hub-card highlight">
            <div className="row between">
              <span className="badge warning">⚡ Quiz nhanh</span>
              <span className="badge neutral">5 câu · ~2 phút</span>
            </div>
            <h3 style={{ fontSize: '1rem' }}>Quiz phản xạ nhanh 5 câu</h3>
            <p className="muted" style={{ fontSize: '0.82rem' }}>
              Kiểm tra ngắn gọn mỗi ngày để giữ nhịp ôn tập nhanh.
            </p>
            <button className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={() => startTest('quick5')}>
              Làm ngay 5 câu →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
