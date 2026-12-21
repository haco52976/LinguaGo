import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { GrammarBookIllustration } from '@/components/common/Illustrations';
import { linguagoApi } from '@/services/linguagoApi';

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

export function PgGrammarPanel({
  searchQuery,
  userLevel,
  onSummaryLoaded,
  onFirstUncompleted,
}: {
  searchQuery: string;
  userLevel: string;
  onSummaryLoaded?: (data: PgGrammarSummaryData) => void;
  onFirstUncompleted?: (lesson: PgGrammarLesson | null) => void;
}) {
  const { showToast } = useApp();
  const navigate = useNavigate();

  const [summary, setSummary] = useState<PgGrammarSummaryData | null>(null);
  const [searchResults, setSearchResults] = useState<PgGrammarLesson[]>([]);
  const [searching, setSearching] = useState(false);

  const trimmedSearch = searchQuery.trim();

  useEffect(() => {
    linguagoApi
      .getGrammarSummary()
      .then((res) => {
        setSummary(res);
        onSummaryLoaded?.(res);
      })
      .catch(() => {});

    // Fetch next uncompleted lesson in learner's target level for the Hero CTA button
    linguagoApi
      .listGrammarLessons({ level: userLevel || 'A2' })
      .then((res) => {
        const next = res.items.find((x) => !x.completed) || res.items[0] || null;
        onFirstUncompleted?.(next);
      })
      .catch(() => {});
  }, [userLevel]);

  useEffect(() => {
    if (!trimmedSearch) {
      setSearchResults([]);
      return;
    }
    const t = setTimeout(() => {
      setSearching(true);
      linguagoApi
        .listGrammarLessons({ level: 'ALL', q: trimmedSearch })
        .then((res) => setSearchResults(res.items))
        .catch(() => showToast('Không thể tìm kiếm chuyên đề Ngữ pháp.'))
        .finally(() => setSearching(false));
    }, 180);
    return () => clearTimeout(t);
  }, [trimmedSearch]);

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

      {/* Live Search Results Mode vs Clean 4 CEFR Books Hub */}
      {trimmedSearch ? (
        <div className="col" style={{ gap: 12 }}>
          <div className="sec-heading">
            Kết quả tìm kiếm &quot;{trimmedSearch}&quot; ({searchResults.length} chuyên đề)
          </div>
          {searching ? (
            <div className="card muted" style={{ padding: 24, textAlign: 'center' }}>
              Đang tìm trong 64 chuyên đề Ngữ pháp...
            </div>
          ) : searchResults.length === 0 ? (
            <div className="card muted" style={{ padding: 24, textAlign: 'center' }}>
              Không tìm thấy chuyên đề ngữ pháp phù hợp.
            </div>
          ) : (
            <div className="grid-2">
              {searchResults.map((l) => (
                <div
                  key={l.id}
                  className="card row between"
                  style={{ cursor: 'pointer', gap: 12 }}
                  onClick={() => navigate(`/app/grammar/pg/${l.id}`)}
                >
                  <div>
                    <div className="row" style={{ gap: 6, marginBottom: 4 }}>
                      <span className="badge primary">CEFR {l.level}</span>
                      {(l.category || l.content.category) && (
                        <span className="muted" style={{ fontSize: '0.78rem' }}>
                          {l.category || l.content.category}
                        </span>
                      )}
                    </div>
                    <strong>{l.content.formula || l.title}</strong>
                    <div className="muted" style={{ fontSize: '0.84rem', marginTop: 2 }}>{l.title}</div>
                  </div>
                  <span style={{ color: 'var(--color-brand-primary)', fontWeight: 700, whiteSpace: 'nowrap' }}>
                    Mở →
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Clean Tier 1 Hub: ONLY the 4 CEFR Book Covers (clicking opens dedicated /app/grammar/pg-level/:lv) */
        <div className="col" style={{ gap: 14 }}>
          <div className="row between wrap" style={{ gap: 8 }}>
            <div className="sec-heading">Chọn cuốn Sổ tay Ngữ pháp TOEIC (CEFR A1–B2)</div>
            <span className="muted" style={{ fontSize: '0.84rem' }}>
              Bấm vào một cuốn Sổ tay để mở trang riêng gồm <strong>16 chuyên đề</strong>, bộ lọc nhóm &amp; thẻ lật 3D
            </span>
          </div>
          <div className="grid-4">
            {(summary?.byLevel || [
              { level: 'A1', course_title: '', lessons: 16, completed: 0 },
              { level: 'A2', course_title: '', lessons: 16, completed: 0 },
              { level: 'B1', course_title: '', lessons: 16, completed: 0 },
              { level: 'B2', course_title: '', lessons: 16, completed: 0 },
            ]).map((row) => {
              const lpct = row.lessons ? Math.round((row.completed / row.lessons) * 100) : 0;
              return (
                <button
                  key={row.level}
                  type="button"
                  className={`book-cover-card ${row.level === userLevel ? 'active-lv' : ''}`}
                  onClick={() => navigate(`/app/grammar/pg-level/${row.level}`)}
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
    </div>
  );
}
