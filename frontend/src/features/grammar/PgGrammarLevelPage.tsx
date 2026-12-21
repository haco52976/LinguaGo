import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import type { PgGrammarLesson, PgGrammarSummaryData } from '@/features/grammar/PgGrammarPanel';
import { linguagoApi } from '@/services/linguagoApi';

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
  const { showToast } = useApp();
  const navigate = useNavigate();

  const lv = ['A1', 'A2', 'B1', 'B2'].includes(level.toUpperCase()) ? level.toUpperCase() : 'A2';

  const [summary, setSummary] = useState<PgGrammarSummaryData | null>(null);
  const [lessons, setLessons] = useState<PgGrammarLesson[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSelectedCategory('ALL');
    setSearch('');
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
          <span className="muted" style={{ fontSize: '0.84rem' }}>
            Bấm vào bất kỳ chuyên đề nào để mở <strong>bài học chi tiết, 4 ô Bento, Mindmap &amp; 8 câu Part 5</strong>
          </span>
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

      {/* Clean Uniform Overview Cards (Clicking anywhere opens full Lesson Detail) */}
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
            const numStr = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={lesson.id}
                className="hub-card pg-gram-overview-card"
                role="button"
                tabIndex={0}
                style={{ cursor: 'pointer', gap: 10, padding: '18px 20px' }}
                onClick={() => navigate(`/app/grammar/pg/${lesson.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/app/grammar/pg/${lesson.id}`);
                  }
                }}
              >
                <div className="row between" style={{ gap: 8 }}>
                  <div className="row wrap" style={{ gap: 6 }}>
                    <span className="badge primary">Chuyên đề {numStr}</span>
                    {(lesson.category || c.category) && (
                      <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                        {lesson.category || c.category}
                      </span>
                    )}
                  </div>
                  {lesson.completed ? (
                    <span className="badge success">Đã thuộc ✓</span>
                  ) : (
                    <span className="badge neutral">Chưa học</span>
                  )}
                </div>

                <h3 style={{ fontSize: '1.05rem', lineHeight: 1.38 }}>{lesson.title}</h3>

                {c.formula && (
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      color: 'var(--color-brand-primary)',
                      background: 'var(--color-bg-subtle, rgba(29,122,252,0.06))',
                      padding: '7px 10px',
                      borderRadius: 8,
                      lineHeight: 1.4,
                    }}
                  >
                    {c.formula}
                  </div>
                )}

                <p className="muted" style={{ fontSize: '0.86rem', lineHeight: 1.48, margin: 0 }}>
                  {c.summary}
                </p>

                {c.signalWords && c.signalWords.length > 0 && (
                  <div className="row wrap" style={{ gap: 6 }}>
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

                <div
                  className="row between"
                  style={{
                    marginTop: 'auto',
                    paddingTop: 10,
                    borderTop: '1px solid var(--color-border-default)',
                    fontSize: '0.82rem',
                  }}
                >
                  <span className="muted">
                    {(c.examples || []).length} ví dụ · Mini-Quiz + 8 câu Part 5
                  </span>
                  <span style={{ color: 'var(--color-brand-primary)', fontWeight: 700 }}>
                    Học chi tiết →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
