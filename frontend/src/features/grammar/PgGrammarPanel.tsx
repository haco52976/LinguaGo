import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { GrammarBookIllustration } from '@/components/common/Illustrations';
import { linguagoApi } from '@/services/linguagoApi';
import { speakText } from '@/utils/learningUtils';

export interface PgGrammarSummaryData {
  totals: { lessons: number; completed: number };
  byLevel: Array<{ level: string; course_title: string; lessons: number; completed: number }>;
}

export interface PgGrammarLesson {
  id: number;
  level: string;
  course_title: string;
  title: string;
  category?: string;
  grammar_key?: string;
  sort_order: number;
  audio_url: string | null;
  image_url: string | null;
  completed: boolean;
  content: {
    category?: string;
    grammarKey?: string;
    cefrjRef?: string;
    formula?: string;
    summary?: string;
    usage?: string[];
    signalWords?: string[];
    commonMistake?: string;
    examples?: Array<{ en: string; vi: string }>;
    miniQuiz?: { q: string; opts: string[]; ans: number; exp: string };
  };
}

const CHIP_PALETTE: Array<[string, string]> = [
  ['#DBEAFE', '#1D4ED8'],
  ['#CCFBF1', '#0F766E'],
  ['#E0E7FF', '#4338CA'],
  ['#FEF3C7', '#B45309'],
  ['#F3E8FF', '#7E22CE'],
];

export function PgGrammarPanel({
  searchQuery,
  selectedLevel,
  onSelectLevel,
  onSummaryLoaded,
  onFirstUncompleted,
}: {
  searchQuery: string;
  selectedLevel: string;
  onSelectLevel: (lv: string) => void;
  onSummaryLoaded?: (data: PgGrammarSummaryData) => void;
  onFirstUncompleted?: (lesson: PgGrammarLesson | null) => void;
}) {
  const { state, showToast } = useApp();
  const navigate = useNavigate();

  const [summary, setSummary] = useState<PgGrammarSummaryData | null>(null);
  const [lessons, setLessons] = useState<PgGrammarLesson[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [flippedMap, setFlippedMap] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(true);

  const trimmedSearch = searchQuery.trim();

  useEffect(() => {
    setSelectedCategory('ALL');
  }, [selectedLevel]);

  useEffect(() => {
    linguagoApi
      .getGrammarSummary()
      .then((res) => {
        setSummary(res);
        onSummaryLoaded?.(res);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(true);
      linguagoApi
        .listGrammarLessons({
          level: trimmedSearch ? 'ALL' : selectedLevel,
          category: trimmedSearch ? 'ALL' : selectedCategory,
          q: trimmedSearch,
        })
        .then((res) => {
          setLessons(res.items);
          setCategories(res.categories || []);
          if (!trimmedSearch && selectedCategory === 'ALL') {
            const next = res.items.find((x) => !x.completed) || res.items[0] || null;
            onFirstUncompleted?.(next);
          }
        })
        .catch(() => showToast('Không thể tải chuyên đề Ngữ pháp từ PostgreSQL.'))
        .finally(() => setLoading(false));
    }, 180);
    return () => clearTimeout(t);
  }, [selectedLevel, selectedCategory, trimmedSearch]);

  const totalCompleted = summary?.totals.completed ?? 0;
  const totalLessons = summary?.totals.lessons ?? 64;
  const overallPct = totalLessons ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  return (
    <div className="col" style={{ gap: 18 }}>
      {/* Overall PostgreSQL Grammar Progress */}
      <div className="card col" style={{ gap: 8 }}>
        <div className="row between">
          <strong>Tiến độ tổng Ngữ pháp TOEIC (PostgreSQL)</strong>
          <span>
            {totalCompleted}/{totalLessons} chuyên đề · <strong>{overallPct}%</strong>
          </span>
        </div>
        <div className="prog-track">
          <div className={`prog-fill ${overallPct === 100 ? 'success' : ''}`} style={{ width: `${overallPct}%` }} />
        </div>
      </div>

      {/* 4 CEFR Book Cover Selector Cards (Matching Sky Notebook Screenshot) */}
      {summary && (
        <div className="col" style={{ gap: 12 }}>
          <div className="row between wrap" style={{ gap: 8 }}>
            <div className="sec-heading">Chọn cuốn Sổ tay Ngữ pháp TOEIC (CEFR A1–B2)</div>
            <span className="muted" style={{ fontSize: '0.84rem' }}>
              Mỗi cấp gồm <strong>16 chuyên đề chia theo nhóm chủ điểm</strong> · Chạm thẻ lật 3D hoặc mở <strong>4 ô Bento &amp; Mindmap</strong>
            </span>
          </div>
          <div className="grid-4">
            {summary.byLevel.map((row) => {
              const lpct = row.lessons ? Math.round((row.completed / row.lessons) * 100) : 0;
              const active = !trimmedSearch && selectedLevel === row.level;
              return (
                <button
                  key={row.level}
                  type="button"
                  className={`book-cover-card ${active ? 'active-lv' : ''}`}
                  onClick={() => onSelectLevel(row.level)}
                >
                  <GrammarBookIllustration level={row.level} />
                  <div className="book-cover-meta">
                    <div className="row between">
                      <strong>Ngữ pháp {row.level}</strong>
                      <span className="badge primary">{lpct}%</span>
                    </div>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>
                      {row.lessons} chuyên đề · {row.completed}/{row.lessons} đã thuộc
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

      {/* 3D Flip Grammar Cards Grid */}
      <div className="col" style={{ gap: 12 }}>
        <div className="row between wrap" style={{ gap: 8 }}>
          <div className="sec-heading">
            {trimmedSearch
              ? `Kết quả tìm kiếm "${trimmedSearch}" (${lessons.length} chuyên đề)`
              : `Chuyên đề Ngữ pháp cấp độ ${selectedLevel} (${lessons.length} bài)`}
          </div>
          <span className="badge primary">Chạm thẻ để lật 3D xem ví dụ &amp; lỗi hay sai</span>
        </div>

        {/* Category Filter Pills inside the selected CEFR level */}
        {!trimmedSearch && categories.length > 1 && (
          <div className="pill-group" style={{ flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`pill-opt ${selectedCategory === 'ALL' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('ALL')}
            >
              Tất cả ({summary?.byLevel.find((x) => x.level === selectedLevel)?.lessons ?? lessons.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-opt ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="card muted" style={{ padding: 28, textAlign: 'center' }}>
            Đang tải chuyên đề ngữ pháp từ PostgreSQL...
          </div>
        ) : lessons.length === 0 ? (
          <div className="card muted" style={{ padding: 28, textAlign: 'center' }}>
            Không tìm thấy chuyên đề ngữ pháp phù hợp.
          </div>
        ) : (
          <div className="grid-2" style={{ gap: 16 }}>
            {lessons.map((lesson, idx) => {
              const c = lesson.content;
              const ex0 = c.examples?.[0] || { en: '', vi: '' };
              const isFlipped = Boolean(flippedMap[lesson.id]);
              const numStr = String(idx + 1).padStart(2, '0');
              return (
                <div key={lesson.id} className="flip3d-scene flip3d-gram">
                  <div
                    className={`flip3d-card ${isFlipped ? 'is-flipped' : ''}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => setFlippedMap((prev) => ({ ...prev, [lesson.id]: !prev[lesson.id] }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setFlippedMap((prev) => ({ ...prev, [lesson.id]: !prev[lesson.id] }));
                      }
                    }}
                  >
                    {/* FRONT FACE */}
                    <div className="flip3d-face flip3d-front">
                      <div className="row between" style={{ width: '100%', gap: 6 }}>
                        <div className="row wrap" style={{ gap: 6 }}>
                          <span className="badge primary">
                            Chuyên đề {numStr}
                            {trimmedSearch ? ` · ${lesson.level}` : ''}
                          </span>
                          {(lesson.category || c.category) && (
                            <span className="muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                              {lesson.category || c.category}
                            </span>
                          )}
                        </div>
                        {lesson.completed ? (
                          <span className="badge success">Đã thuộc ✓</span>
                        ) : (
                          <span className="badge neutral">Chạm để lật ↻</span>
                        )}
                      </div>

                      <div
                        style={{
                          fontSize: '1.08rem',
                          fontWeight: 800,
                          color: 'var(--color-brand-primary)',
                          marginTop: 10,
                          lineHeight: 1.35,
                        }}
                      >
                        {c.formula || lesson.title}
                      </div>

                      <div style={{ fontWeight: 700, fontSize: '0.94rem', marginTop: 6 }}>{lesson.title}</div>

                      {c.signalWords && c.signalWords.length > 0 && (
                        <div className="row wrap" style={{ gap: 6, marginTop: 8 }}>
                          {c.signalWords.slice(0, 4).map((sw, ci) => {
                            const [bg, fg] = CHIP_PALETTE[ci % CHIP_PALETTE.length];
                            return (
                              <span
                                key={ci}
                                className="f-chip"
                                style={{ background: bg, color: fg, fontSize: '0.74rem' }}
                              >
                                {sw}
                              </span>
                            );
                          })}
                        </div>
                      )}

                      <div className="row between" style={{ width: '100%', marginTop: 'auto', paddingTop: 10, gap: 10 }}>
                        <span
                          className="muted"
                          style={{
                            fontSize: '0.78rem',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {c.summary}
                        </span>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ flexShrink: 0 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/app/grammar/pg/${lesson.id}`);
                          }}
                        >
                          4 ô Bento →
                        </button>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div className="flip3d-face flip3d-back">
                      <div className="row between" style={{ width: '100%' }}>
                        <span className="badge accent">Ví dụ &amp; Bẫy TOEIC hay sai</span>
                        {ex0.en && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-icon"
                            title="Nghe câu ví dụ"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakText(ex0.en, state?.settings);
                            }}
                          >
                            <Icon name="volume" size={16} />
                          </button>
                        )}
                      </div>

                      {ex0.en && (
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginTop: 10, lineHeight: 1.4 }}>
                          {ex0.en}
                        </div>
                      )}
                      {ex0.vi && (
                        <div className="muted" style={{ fontSize: '0.84rem', marginTop: 4 }}>
                          → {ex0.vi}
                        </div>
                      )}

                      {c.commonMistake && (
                        <div className="card subtle" style={{ padding: '8px 10px', fontSize: '0.8rem', marginTop: 10 }}>
                          ⚠️ {c.commonMistake}
                        </div>
                      )}

                      <div className="row between" style={{ width: '100%', marginTop: 'auto', paddingTop: 10 }}>
                        <span className="muted" style={{ fontSize: '0.76rem' }}>Chạm để lật lại ↺</span>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/app/grammar/pg/${lesson.id}`);
                          }}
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
        )}
      </div>
    </div>
  );
}
