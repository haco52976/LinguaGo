import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import type { PgGrammarLesson, PgGrammarSummaryData } from '@/features/grammar/PgGrammarPanel';
import { linguagoApi } from '@/services/linguagoApi';
import { speakText } from '@/utils/learningUtils';

const CHIP_PALETTE: Array<[string, string]> = [
  ['#DBEAFE', '#1D4ED8'],
  ['#CCFBF1', '#0F766E'],
  ['#E0E7FF', '#4338CA'],
  ['#FEF3C7', '#B45309'],
  ['#F3E8FF', '#7E22CE'],
];

const LEVEL_SUBTITLE: Record<string, string> = {
  A1: 'Nền tảng cơ bản · Các thì cốt lõi, Danh từ, Đại từ & Giới từ',
  A2: 'Giao tiếp công việc · Word Families, So sánh, V-ing/To-V & Hòa hợp S–V',
  B1: 'Thảo luận & Đàm phán · Bị động, Điều kiện, Mệnh đề quan hệ & Bẫy liên từ',
  B2: 'Chuyên ngành & Trang trọng · Đảo ngữ, Thức giả định, Rút gọn & Part 6',
};

export function PgGrammarLevelPage({ level }: { level: string }) {
  const { state, showToast } = useApp();
  const navigate = useNavigate();

  const lv = (['A1', 'A2', 'B1', 'B2'].includes(level.toUpperCase()) ? level.toUpperCase() : 'A2');

  const [summary, setSummary] = useState<PgGrammarSummaryData | null>(null);
  const [lessons, setLessons] = useState<PgGrammarLesson[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [search, setSearch] = useState('');
  const [flippedMap, setFlippedMap] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSelectedCategory('ALL');
    setSearch('');
    setFlippedMap({});
  }, [lv]);

  useEffect(() => {
    linguagoApi.getGrammarSummary().then(setSummary).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(true);
      linguagoApi
        .listGrammarLessons({ level: lv, category: selectedCategory, q: search.trim() })
        .then((res) => {
          setLessons(res.items);
          setCategories(res.categories || []);
        })
        .catch(() => showToast('Không thể tải chuyên đề Ngữ pháp từ PostgreSQL.'))
        .finally(() => setLoading(false));
    }, 150);
    return () => clearTimeout(t);
  }, [lv, selectedCategory, search]);

  const lvStat = summary?.byLevel.find((x) => x.level === lv);
  const totalInLv = lvStat?.lessons ?? 16;
  const doneInLv = lvStat?.completed ?? lessons.filter((x) => x.completed).length;
  const pct = totalInLv ? Math.round((doneInLv / totalInLv) * 100) : 0;

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* Breadcrumb & Quick CEFR Book Switcher */}
      <div className="card row between wrap" style={{ padding: '12px 18px', gap: 10 }}>
        <div className="breadcrumb">
          <button type="button" onClick={() => navigate('/app/grammar')}>
            <Icon name="arrowLeft" size={14} /> Sổ tay Ngữ pháp
          </button>
          <span>/</span>
          <strong>Ngữ pháp TOEIC CEFR {lv}</strong>
        </div>
        <div className="pill-group">
          {['A1', 'A2', 'B1', 'B2'].map((x) => (
            <button
              key={x}
              type="button"
              className={`pill-opt ${lv === x ? 'active' : ''}`}
              onClick={() => navigate(`/app/grammar/pg-level/${x}`)}
            >
              Sổ tay {x}
            </button>
          ))}
        </div>
      </div>

      {/* Dedicated Book Hero */}
      <div className="hero-card col" style={{ padding: '20px 24px', gap: 12 }}>
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <span className="badge primary">Sổ tay Ngữ pháp TOEIC · CEFR {lv}</span>
            <h1 style={{ fontSize: '1.55rem', marginTop: 6 }}>Ngữ pháp {lv} ({totalInLv} chuyên đề)</h1>
            <p className="muted" style={{ fontSize: '0.9rem', marginTop: 2 }}>
              {LEVEL_SUBTITLE[lv]}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>{pct}%</div>
            <div className="muted" style={{ fontSize: '0.82rem' }}>
              {doneInLv}/{totalInLv} chuyên đề đã thuộc
            </div>
          </div>
        </div>
        <div className="prog-track">
          <div className={`prog-fill ${pct === 100 ? 'success' : ''}`} style={{ width: `${pct}%` }} />
        </div>
        <div className="row between wrap" style={{ gap: 10 }}>
          <input
            className="input"
            style={{ maxWidth: 420, background: 'var(--color-bg-surface)' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Tìm nhanh trong ${totalInLv} chuyên đề ${lv}...`}
          />
          <span className="badge primary">Chạm thẻ để lật 3D · Bấm 4 ô Bento xem chi tiết &amp; 8 câu Part 5</span>
        </div>
      </div>

      {/* Category Filter Pills inside this CEFR Book */}
      {categories.length > 1 && (
        <div className="pill-group" style={{ flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`pill-opt ${selectedCategory === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('ALL')}
          >
            Tất cả ({totalInLv})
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

      {/* 3D Flip Grammar Cards */}
      {loading ? (
        <div className="card muted" style={{ padding: 28, textAlign: 'center' }}>
          Đang tải chuyên đề Ngữ pháp {lv} từ PostgreSQL...
        </div>
      ) : lessons.length === 0 ? (
        <div className="card muted" style={{ padding: 28, textAlign: 'center' }}>
          Không tìm thấy chuyên đề phù hợp.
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
                  {/* FRONT */}
                  <div className="flip3d-face flip3d-front">
                    <div className="row between" style={{ width: '100%', gap: 6 }}>
                      <div className="row wrap" style={{ gap: 6 }}>
                        <span className="badge primary">Chuyên đề {numStr}</span>
                        {(lesson.category || c.category) && (
                          <span className="muted" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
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
                            <span key={ci} className="f-chip" style={{ background: bg, color: fg, fontSize: '0.74rem' }}>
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

                  {/* BACK */}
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
                        Chi tiết &amp; 8 câu Part 5 →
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
  );
}
