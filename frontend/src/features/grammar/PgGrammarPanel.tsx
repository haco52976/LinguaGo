import { useEffect, useState } from 'react';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';
import { speakText } from '@/utils/learningUtils';

interface PgGrammarLesson {
  id: number;
  level: string;
  course_title: string;
  title: string;
  sort_order: number;
  audio_url: string | null;
  image_url: string | null;
  completed: boolean;
  content: {
    formula?: string;
    summary?: string;
    usage?: string[];
    signalWords?: string[];
    commonMistake?: string;
    examples?: Array<{ en: string; vi: string }>;
    miniQuiz?: { q: string; opts: string[]; ans: number; exp: string };
  };
}

export function PgGrammarPanel() {
  const { state, showToast } = useApp();
  const [summary, setSummary] = useState<{
    totals: { lessons: number; completed: number };
    byLevel: Array<{ level: string; course_title: string; lessons: number; completed: number }>;
  } | null>(null);
  const [level, setLevel] = useState('ALL');
  const [search, setSearch] = useState('');
  const [lessons, setLessons] = useState<PgGrammarLesson[]>([]);
  const [activeLesson, setActiveLesson] = useState<PgGrammarLesson | null>(null);
  const [quizChoice, setQuizChoice] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);

  const loadAll = async (lv = level, q = search) => {
    setLoading(true);
    try {
      const [sRes, lRes] = await Promise.all([
        linguagoApi.getGrammarSummary(),
        linguagoApi.listGrammarLessons({ level: lv, q: q.trim() }),
      ]);
      setSummary(sRes);
      setLessons(lRes.items);
      if (activeLesson) {
        const updated = lRes.items.find((x) => x.id === activeLesson.id);
        if (updated) setActiveLesson(updated);
      }
    } catch {
      showToast('Không thể tải dữ liệu Ngữ pháp từ PostgreSQL.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      loadAll(level, search);
    }, 200);
    return () => clearTimeout(t);
  }, [level, search]);

  const handleToggleComplete = async (lesson: PgGrammarLesson) => {
    try {
      const res = await linguagoApi.toggleGrammarComplete(lesson.id);
      setLessons((prev) => prev.map((x) => (x.id === lesson.id ? { ...x, completed: res.completed } : x)));
      setActiveLesson((prev) => (prev && prev.id === lesson.id ? { ...prev, completed: res.completed } : prev));
      const sRes = await linguagoApi.getGrammarSummary();
      setSummary(sRes);
      showToast(res.completed ? `Đã lưu hoàn thành "${lesson.title}" vào PostgreSQL!` : 'Đã bỏ đánh dấu hoàn thành.');
    } catch {
      showToast('Không thể cập nhật tiến độ ngữ pháp.');
    }
  };

  if (activeLesson) {
    const c = activeLesson.content;
    const picked = quizChoice[activeLesson.id];
    const mq = c.miniQuiz;
    return (
      <div className="col" style={{ gap: 16 }}>
        <div className="row between wrap" style={{ gap: 10 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setActiveLesson(null)}>
            <Icon name="arrowLeft" size={14} /> Quay lại danh sách Ngữ pháp TOEIC (PostgreSQL)
          </button>
          <button
            className={`btn btn-sm ${activeLesson.completed ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => handleToggleComplete(activeLesson)}
          >
            {activeLesson.completed ? '✓ Đã thuộc (Lưu DB)' : 'Đánh dấu đã thuộc'}
          </button>
        </div>

        <div className="hero-card col" style={{ padding: 22, gap: 10 }}>
          <div className="row" style={{ gap: 8 }}>
            <span className="badge primary">CEFR {activeLesson.level}</span>
            <span className="badge neutral">{activeLesson.course_title}</span>
          </div>
          <h2 style={{ fontSize: '1.35rem' }}>{activeLesson.title}</h2>
          {c.formula && (
            <div className="card subtle mono" style={{ padding: '10px 14px', fontWeight: 700, fontSize: '0.96rem' }}>
              {c.formula}
            </div>
          )}
          {c.summary && <p className="muted">{c.summary}</p>}
        </div>

        <div className="grid-2">
          <div className="card col" style={{ gap: 8 }}>
            <strong>Cách dùng trọng tâm TOEIC</strong>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(c.usage || []).map((u, idx) => (
                <li key={idx} style={{ fontSize: '0.9rem' }}>{u}</li>
              ))}
            </ul>
            {c.signalWords && c.signalWords.length > 0 && (
              <div className="row wrap" style={{ gap: 6, marginTop: 6 }}>
                {c.signalWords.map((sw, i) => (
                  <span key={i} className="pill">{sw}</span>
                ))}
              </div>
            )}
          </div>

          <div className="card col" style={{ gap: 8 }}>
            <strong>Lỗi sai thường gặp cần tránh</strong>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-danger, #dc2626)', margin: 0 }}>
              {c.commonMistake || 'Chú ý chia đúng thì và xác định đúng loại từ trong câu.'}
            </p>
          </div>
        </div>

        {c.examples && c.examples.length > 0 && (
          <div className="card col" style={{ gap: 10 }}>
            <strong>Ví dụ ngữ cảnh công sở TOEIC</strong>
            {c.examples.map((ex, idx) => (
              <div key={idx} className="card subtle row between" style={{ padding: '10px 14px', gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{ex.en}</div>
                  <div className="muted" style={{ fontSize: '0.84rem' }}>{ex.vi}</div>
                </div>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => speakText(ex.en, state?.settings)}
                  title="Nghe phát âm"
                >
                  <Icon name="volume" size={15} />
                </button>
              </div>
            ))}
          </div>
        )}

        {mq && (
          <div className="card col" style={{ gap: 10 }}>
            <strong>Bài tập áp dụng nhanh (TOEIC Part 5)</strong>
            <div style={{ fontWeight: 600 }}>{mq.q}</div>
            <div className="grid-2">
              {mq.opts.map((opt, idx) => {
                const isPicked = picked === idx;
                const isRight = idx === mq.ans;
                let border = '1px solid var(--color-border-default)';
                if (picked !== undefined) {
                  if (isRight) border = '2px solid #16a34a';
                  else if (isPicked) border = '2px solid #dc2626';
                }
                return (
                  <button
                    key={idx}
                    className="btn btn-ghost"
                    style={{ justifyContent: 'flex-start', border, padding: '10px 14px' }}
                    onClick={() => setQuizChoice((prev) => ({ ...prev, [activeLesson.id]: idx }))}
                  >
                    <strong style={{ marginRight: 8 }}>{String.fromCharCode(65 + idx)}.</strong> {opt}
                  </button>
                );
              })}
            </div>
            {picked !== undefined && (
              <div className="card subtle" style={{ padding: '10px 14px', fontSize: '0.88rem' }}>
                <strong>{picked === mq.ans ? '✓ Chính xác! ' : '✗ Chưa đúng. '}</strong>
                {mq.exp}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <section className="col" style={{ gap: 14 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div>
          <div className="sec-heading">
            Ngân hàng Ngữ pháp TOEIC A1–B2 (PostgreSQL · {summary?.totals.lessons ?? lessons.length} bài)
          </div>
          <div className="muted" style={{ fontSize: '0.84rem' }}>
            Đã hoàn thành {summary?.totals.completed ?? 0}/{summary?.totals.lessons ?? lessons.length} chuyên đề · Lưu trực tiếp vào bảng TIEN_DO_BAI_HOC.
          </div>
        </div>
        <div className="row wrap" style={{ gap: 8 }}>
          <input
            className="input"
            style={{ width: 240 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm chuyên đề ngữ pháp..."
          />
          <div className="pill-group">
            {['ALL', 'A1', 'A2', 'B1', 'B2'].map((lv) => (
              <button
                key={lv}
                className={`pill-opt ${level === lv ? 'active' : ''}`}
                onClick={() => setLevel(lv)}
              >
                {lv === 'ALL' ? 'Tất cả' : lv}
              </button>
            ))}
          </div>
        </div>
      </div>

      {summary && (
        <div className="grid-4">
          {summary.byLevel.map((row) => {
            const pct = row.lessons ? Math.round((row.completed / row.lessons) * 100) : 0;
            return (
              <button
                key={row.level}
                className="card col"
                style={{
                  gap: 6,
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: level === row.level ? 'var(--color-brand-primary)' : undefined,
                }}
                onClick={() => setLevel(level === row.level ? 'ALL' : row.level)}
              >
                <div className="row between" style={{ width: '100%' }}>
                  <span className="badge primary">TOEIC {row.level}</span>
                  <span className="muted" style={{ fontSize: '0.8rem' }}>{pct}%</span>
                </div>
                <strong>{row.lessons} bài ngữ pháp</strong>
                <div className="muted" style={{ fontSize: '0.8rem' }}>
                  {row.completed}/{row.lessons} đã thuộc
                </div>
                <div className="prog-track" style={{ width: '100%' }}>
                  <div className="prog-fill" style={{ width: `${pct}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {loading ? (
        <div className="card muted" style={{ textAlign: 'center', padding: 20 }}>
          Đang tải chuyên đề ngữ pháp từ PostgreSQL...
        </div>
      ) : (
        <div className="grid-2">
          {lessons.map((l) => (
            <div
              key={l.id}
              className="card col"
              style={{ gap: 8, cursor: 'pointer' }}
              onClick={() => setActiveLesson(l)}
            >
              <div className="row between">
                <span className="badge primary">CEFR {l.level}</span>
                {l.completed ? (
                  <span className="badge success">✓ Đã thuộc</span>
                ) : (
                  <span className="badge neutral">Chưa học</span>
                )}
              </div>
              <strong style={{ fontSize: '0.98rem' }}>{l.title}</strong>
              {l.content.formula && (
                <div className="mono muted" style={{ fontSize: '0.82rem' }}>{l.content.formula}</div>
              )}
              <div className="muted" style={{ fontSize: '0.84rem' }}>{l.content.summary}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
