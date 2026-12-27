import { GrammarTimelineSvg } from '@/components/common/GrammarTimelineSvg';
import { LoadError } from '@/components/common/LoadError';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { SkeletonCard } from '@/components/common/Skeleton';
import type { PgGrammarLesson } from '@/features/grammar/PgGrammarPanel';
import { linguagoApi } from '@/services/linguagoApi';
import { playSfx, speakText } from '@/utils/learningUtils';

const CHIP_TONE_COUNT = 5;

const TOEIC_STRATEGY_BY_KEY: Record<string, { headline: string; steps: string[] }> = {
  verb_tense: {
    headline: 'Mẹo giải nhanh TOEIC Part 5–6 dạng Thì & Động từ (≤ 10 giây)',
    steps: [
      'Bước 1: Quét nhanh trạng từ chỉ mốc thời gian ở cuối/đầu câu (since, for, last quarter, by next year, currently).',
      'Bước 2: Xác định chủ ngữ chính là số ít hay số nhiều (bỏ qua cụm giới từ xen giữa of/in/with).',
      'Bước 3: Kiểm tra xem sau chỗ trống có tân ngữ trực tiếp không để loại bẫy chủ động vs bị động.',
    ],
  },
  word_form: {
    headline: 'Mẹo giải nhanh TOEIC Part 5 dạng Từ loại (Word Families — chiếm ~25% đề)',
    steps: [
      'Bước 1: Đọc 2 từ đứng ngay TRƯỚC và ngay SAU chỗ trống (không cần dịch hết cả câu).',
      'Bước 2: Áp dụng khung vàng: Mạo từ/Sở hữu + [Trạng từ] + [Tính từ] + [Danh từ]; Động từ thường + [Trạng từ]; Động từ nối (remain/become/seem) + [Tính từ].',
      'Bước 3: Nhìn hậu tố để chọn nhanh: -tion/-ment/-ity (Danh), -ive/-al/-able (Tính), -ly (Trạng), -ize/-ate (Động).',
    ],
  },
  preposition: {
    headline: 'Mẹo giải nhanh TOEIC Part 5 dạng Giới từ Công sở',
    steps: [
      'Bước 1: Phân biệt nhanh câu hỏi đang kiểm tra mốc thời gian (at/on/in/by/until), khoảng thời gian (for/during/within) hay cụm cố định (in accordance with, prior to).',
      'Bước 2: Nhớ quy tắc vàng: sau MỌI giới từ chỉ dùng Danh từ, Cụm danh từ hoặc V-ing (không dùng mệnh đề S+V).',
      'Bước 3: Đối chiếu cặp dễ nhầm nhất: by (hạn chót) vs until (kéo dài liên tục); despite (cụm N) vs although (mệnh đề).',
    ],
  },
  conjunction: {
    headline: 'Mẹo giải nhanh TOEIC Part 5–6 dạng Liên từ & Mệnh đề nối',
    steps: [
      'Bước 1: Đếm số động từ chia thì trong câu — nếu cần nối 2 mệnh đề S+V thì chọn Liên từ; nếu sau chỗ trống chỉ là cụm danh từ thì chọn Giới từ.',
      'Bước 2: Quan sát dấu câu: nếu nằm giữa dấu chấm phẩy và dấu phẩy (; _____,) → bắt buộc chọn Trạng từ liên kết (however, therefore, nevertheless).',
      'Bước 3: Xác định quan hệ logic 2 vế: Tương phản (although/whereas), Nguyên nhân (because/since), Điều kiện (unless/provided that), Hệ quả (therefore).',
    ],
  },
  passive_voice: {
    headline: 'Mẹo giải nhanh TOEIC Part 5 dạng Câu bị động & Truyền khiến',
    steps: [
      'Bước 1: Xem chủ ngữ là người hay vật — nếu chủ ngữ là vật (report, shipment, policy) thì khả năng rất cao là Bị động.',
      'Bước 2: Kiểm tra phía sau chỗ trống: nếu không có tân ngữ trực tiếp (theo sau là giới từ by/to/for/in) → chọn be + V3/ed.',
      'Bước 3: Tránh bẫy nội động từ (occur, happen, arrive, consist of) — nhóm này KHÔNG BAO GIỜ chia bị động.',
    ],
  },
  relative_clause: {
    headline: 'Mẹo giải nhanh TOEIC Part 5–6 dạng Mệnh đề quan hệ & Rút gọn',
    steps: [
      'Bước 1: Xác định danh từ đứng ngay trước chỗ trống là Người (who/whom/whose) hay Vật (which/whose) hay Nơi chốn (where + S + V).',
      'Bước 2: Nếu ngay sau chỗ trống là 1 danh từ thuộc sở hữu của danh từ trước → chọn ngay whose.',
      'Bước 3: Nếu câu đã có động từ chính và không có đại từ quan hệ → rút gọn bằng V-ing (chủ động) hoặc V3/ed (bị động).',
    ],
  },
  conditionals: {
    headline: 'Mẹo giải nhanh TOEIC Part 5 dạng Câu điều kiện & Đảo ngữ',
    steps: [
      'Bước 1: Khớp cặp thì giữa 2 vế: Loại 1 (Hiện tại – will V0), Loại 2 (V2/were – would V0), Loại 3 (had V3 – would have V3).',
      'Bước 2: Kiểm tra trạng từ thời gian ' + "'now/today'" + ' ở cuối câu để nhận diện Điều kiện hỗn hợp.',
      'Bước 3: Nếu chỗ trống đứng ĐẦU CÂU và không có If → kiểm tra Đảo ngữ: Should + S + V0 / Were + S + to V / Had + S + V3.',
    ],
  },
  inversion: {
    headline: 'Mẹo giải nhanh TOEIC 800+ dạng Đảo ngữ',
    steps: [
      'Bước 1: Nhận diện tín hiệu đứng đầu câu: Should/Were/Had (bỏ If), Trạng từ phủ định (Not only, Rarely, Seldom, Under no circumstances), hoặc Only after/when.',
      'Bước 2: Áp dụng đúng trật tự đảo trợ động từ: [Từ tín hiệu] + [do/did/have/should/can] + [Chủ ngữ] + [Động từ chính].',
      'Bước 3: Với Only after/when + mệnh đề phụ, nhớ đảo ngữ ở MỆNH ĐỀ CHÍNH phía sau.',
    ],
  },
  subjunctive: {
    headline: 'Mẹo giải nhanh TOEIC 800+ dạng Thức giả định (Subjunctive)',
    steps: [
      'Bước 1: Nhận diện từ khóa trước that: recommend, suggest, insist, request, require, essential, imperative, mandatory.',
      'Bước 2: Động từ sau that LUÔN ở dạng nguyên mẫu V0 không chia -s/-ed (kể cả chủ ngữ là he/she/the manager).',
      'Bước 3: Nếu mang nghĩa bị động, chọn ngay "be + V3/ed" (tuyệt đối không chọn is/was/being).',
    ],
  },
};

const DEFAULT_STRATEGY = {
  headline: 'Chiến lược áp dụng nhanh trong bài thi TOEIC Part 5–6',
  steps: [
    'Bước 1: Đọc nhanh 4 đáp án A/B/C/D trước để nhận diện ngay câu hỏi đang kiểm tra ngữ pháp hay từ vựng.',
    'Bước 2: Gạch chân dấu hiệu nhận biết (mốc thời gian, giới từ, dấu câu, danh từ liền kề) quanh chỗ trống.',
    'Bước 3: Loại trừ 2 phương án sai cấu trúc trước khi chọn đáp án hợp ngữ cảnh công sở nhất.',
  ],
};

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
  const [loadFailed, setLoadFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [detailView, setDetailView] = useState<'bento' | 'mindmap' | 'flashcard'>('bento');
  const [cardFlipped, setCardFlipped] = useState(false);
  const [quizChoice, setQuizChoice] = useState<Record<number, number>>({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadFailed(false);
    setPracticeAnswers({});
    setCardFlipped(false);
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
        if (active) setLoadFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [lessonId, reloadKey]);

  if (!state) return null;
  const s = state;

  if (loading) {
    return <SkeletonCard rows={5} />;
  }
  if (loadFailed) {
    return <LoadError title="Không tải được chuyên đề Ngữ pháp" onRetry={() => setReloadKey(k => k + 1)} />;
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
  const formulaBranches = (c.formula || '')
    .split('|')
    .map((x) => x.trim())
    .filter(Boolean);
  const gkey = lesson.grammar_key || c.grammarKey || '';
  const strategy = TOEIC_STRATEGY_BY_KEY[gkey] || DEFAULT_STRATEGY;

  const sameLevel = allLessons.filter((x) => x.level === lesson.level);
  const curIdx = sameLevel.findIndex((x) => x.id === lesson.id);
  const prevLesson = curIdx > 0 ? sameLevel[curIdx - 1] : null;
  const nextLesson = curIdx >= 0 && curIdx + 1 < sameLevel.length ? sameLevel[curIdx + 1] : null;
  const related = sameLevel.filter((x) => x.id !== lesson.id && (x.category === lesson.category || true)).slice(0, 3);

  const mq = c.miniQuiz;
  const picked = quizChoice[lesson.id];
  const isAnswered = picked !== undefined;
  const isCorrect = mq ? picked === mq.ans : false;

  const practiceDone = Object.keys(practiceAnswers).length;
  const practiceCorrect = practiceQs.filter((pq) => {
    const pick = practiceAnswers[pq.id];
    const rightOpt = pq.options.find((o) => o.is_correct);
    return pick !== undefined && rightOpt?.id === pick;
  }).length;

  const handleToggleComplete = async (forceComplete?: boolean) => {
    if (forceComplete && lesson.completed) return;
    try {
      const res = await linguagoApi.toggleGrammarComplete(lesson.id);
      setAllLessons((prev) => prev.map((x) => (x.id === lesson.id ? { ...x, completed: res.completed } : x)));
      showToast(
        res.completed
          ? `Đã lưu hoàn thành "${lesson.title}"!`
          : 'Đã chuyển sang trạng thái đang học.'
      );
    } catch {
      showToast('Không thể cập nhật tiến độ ngữ pháp.');
    }
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* Breadcrumb & 3-Mode Toolbar */}
      <div className="card row between wrap" style={{ padding: '12px 18px', gap: 10 }}>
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
            <button
              type="button"
              className={`pill-opt ${detailView === 'flashcard' ? 'active' : ''}`}
              onClick={() => setDetailView('flashcard')}
            >
              Thẻ lật 3D
            </button>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleToggleComplete()}>
            <Icon name={lesson.completed ? 'check' : 'star'} size={15} />{' '}
            {lesson.completed ? 'Đã nắm vững' : 'Đánh dấu thuộc'}
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => document.getElementById('pg-g-mini-quiz')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Icon name="pen" size={15} /> Làm bài tập
          </button>
        </div>
      </div>

      {/* Hero Banner with Metadata & Formula Branches */}
      <div className="hero-card col" style={{ padding: '22px 24px', gap: 12 }}>
        <div className="row between wrap" style={{ gap: 8 }}>
          <div className="row wrap" style={{ gap: 8 }}>
            <span className="badge primary">CEFR {lesson.level}</span>
            {(lesson.category || c.category) && <span className="badge accent">{lesson.category || c.category}</span>}
            {c.cefrjRef && <span className="badge neutral mono">CEFR-J: {c.cefrjRef}</span>}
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
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate('/app/assessment')}>
              Thi thử Đề TOEIC {lesson.level} →
            </button>
          </div>
        </div>

        <h1 style={{ fontSize: '1.52rem', lineHeight: 1.35 }}>{lesson.title}</h1>
        <p className="muted" style={{ fontSize: '0.94rem', margin: 0 }}>{c.summary}</p>

        {/* Structured Formula Breakdown Branches */}
        {formulaBranches.length > 0 && (
          <div className="col" style={{ gap: 6, marginTop: 4 }}>
            <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase' }}>
              Công thức cấu trúc chuẩn ({formulaBranches.length} nhánh)
            </span>
            <div className="row wrap" style={{ gap: 8 }}>
              {formulaBranches.map((br, bi) => (
                <div
                  key={bi}
                  className="card subtle mono"
                  style={{
                    padding: '8px 14px',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: 'var(--color-brand-primary)',
                    borderLeft: '3px solid var(--color-brand-primary)',
                  }}
                >
                  {br}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <GrammarTimelineSvg
        grammarKey={gkey}
        title={lesson.title}
        category={lesson.category || c.category}
        cefrRef={c.cefrjRef}
        formula={c.formula}
      />

      {/* View Mode: 4-Bento vs Mindmap vs Optional Inside 3D Flip Review */}
      {detailView === 'bento' ? (
        <div className="gram-bento-2x2">
          <div className="gram-bento-box tone-blue">
            <span className="badge primary" style={{ width: 'fit-content' }}>📈 Cấu trúc &amp; Dấu hiệu nhận biết</span>
            <div className="col" style={{ gap: 6 }}>
              {formulaBranches.map((br, i) => (
                <div key={i} className="mono" style={{ fontSize: '0.96rem', fontWeight: 800 }}>
                  • {br}
                </div>
              ))}
            </div>
            {c.signalWords && c.signalWords.length > 0 && (
              <div className="row wrap" style={{ gap: 6, marginTop: 4 }}>
                {c.signalWords.map((sw, i) => (
                  <span key={i} className={`f-chip tone-${i % CHIP_TONE_COUNT}`} style={{ fontSize: '0.78rem' }}>
                    {sw}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="gram-bento-box tone-teal">
            <span className="badge accent" style={{ width: 'fit-content' }}>📖 Bản chất ngữ pháp</span>
            <ul>
              <li>{c.summary}</li>
              {c.cefrjRef && (
                <li>
                  Đối chiếu khung chuẩn học thuật: <strong className="mono">{c.cefrjRef}</strong> (CEFR {lesson.level}).
                </li>
              )}
            </ul>
          </div>

          <div className="gram-bento-box tone-green">
            <span className="badge success" style={{ width: 'fit-content' }}>🎯 Cách dùng trọng tâm trong TOEIC</span>
            <ul>
              {(c.usage || []).map((u, i) => (
                <li key={i}>{u}</li>
              ))}
            </ul>
          </div>

          <div className="gram-bento-box tone-amber">
            <span className="badge warning" style={{ width: 'fit-content' }}>⚠️ Lỗi sai &amp; Bẫy hay gặp trong đề thi</span>
            <ul>
              <li>{c.commonMistake || 'Kiểm tra kỹ chủ ngữ, thì và loại từ đứng trước/sau chỗ trống.'}</li>
            </ul>
            {related.length > 0 && (
              <div className="row wrap" style={{ paddingTop: 6, borderTop: '1px solid var(--color-border-default)', gap: 6 }}>
                <span className="muted" style={{ fontSize: '0.78rem' }}>Liên quan ({lesson.level}):</span>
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
      ) : detailView === 'mindmap' ? (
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
              <div style={{ fontSize: '1.08rem', fontWeight: 800, marginTop: 6 }}>{c.formula}</div>
              {c.signalWords && c.signalWords.length > 0 && (
                <div className="row wrap" style={{ justifyContent: 'center', gap: 6, marginTop: 10 }}>
                  {c.signalWords.slice(0, 4).map((sw, i) => (
                    <span key={i} className={`f-chip tone-${i % CHIP_TONE_COUNT}`} style={{ fontSize: '0.74rem' }}>
                      {sw}
                    </span>
                  ))}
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
      ) : (
        /* Optional 3D Flashcard Self-Test INSIDE Detail View */
        <div className="flip3d-scene flip3d-gram" style={{ maxWidth: 720, margin: '0 auto', width: '100%' }}>
          <div
            className={`flip3d-card ${cardFlipped ? 'is-flipped' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => setCardFlipped((f) => !f)}
          >
            <div className="flip3d-face flip3d-front">
              <div className="row between" style={{ width: '100%' }}>
                <span className="badge primary">Thẻ ôn nhanh · Mặt trước</span>
                <span className="badge neutral">Chạm để lật 3D ↻</span>
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-brand-primary)', marginTop: 14 }}>
                {c.formula}
              </div>
              <div style={{ fontWeight: 700, marginTop: 8 }}>{lesson.title}</div>
              <p className="muted" style={{ fontSize: '0.88rem', marginTop: 8 }}>{c.summary}</p>
            </div>
            <div className="flip3d-face flip3d-back">
              <div className="row between" style={{ width: '100%' }}>
                <span className="badge accent">Mặt sau · Ví dụ &amp; Bẫy hay sai</span>
                {c.examples?.[0]?.en && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(c.examples![0].en, s.settings);
                    }}
                  >
                    <Icon name="volume" size={16} />
                  </button>
                )}
              </div>
              {c.examples?.[0] && (
                <>
                  <div style={{ fontWeight: 700, fontSize: '1rem', marginTop: 12 }}>{c.examples[0].en}</div>
                  <div className="muted" style={{ fontSize: '0.88rem', marginTop: 4 }}>→ {c.examples[0].vi}</div>
                </>
              )}
              {c.commonMistake && (
                <div className="card subtle" style={{ padding: '10px 12px', fontSize: '0.84rem', marginTop: 12 }}>
                  ⚠️ {c.commonMistake}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TOEIC Part 5-6 Rapid Solving Strategy Box */}
      <div className="card col" style={{ gap: 10, padding: '18px 20px', borderLeft: '4px solid var(--color-brand-primary)' }}>
        <div className="row between wrap" style={{ gap: 8 }}>
          <strong style={{ fontSize: '1rem' }}>⚡ {strategy.headline}</strong>
          <span className="badge primary">Chiến lược thi TOEIC</span>
        </div>
        <div className="col" style={{ gap: 6 }}>
          {strategy.steps.map((st, si) => (
            <div key={si} style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
              {st}
            </div>
          ))}
        </div>
      </div>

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
            <div className="sec-heading">Bài tập kiểm tra nhanh tại chỗ</div>
            {isAnswered && (
              <span className={`badge ${isCorrect ? 'success' : 'danger'}`}>
                {isCorrect ? 'Chính xác! Đã lưu tiến độ học' : 'Chưa đúng — xem giải thích bên dưới'}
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
              <div className="sec-heading">Luyện tập thực chiến TOEIC Part 5 ({practiceQs.length} câu)</div>
              <div className="muted" style={{ fontSize: '0.84rem' }}>
                Chọn đáp án từng câu để chấm ngay &amp; xem giải thích chuẩn.
              </div>
            </div>
            <div className="row" style={{ gap: 8 }}>
              {practiceDone > 0 && (
                <span className="badge success">
                  Đúng {practiceCorrect}/{practiceDone}
                </span>
              )}
              <span className="badge primary">
                Đã làm {practiceDone}/{practiceQs.length} câu
              </span>
            </div>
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
