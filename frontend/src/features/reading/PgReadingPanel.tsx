import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { linguagoApi } from '@/services/linguagoApi';

export interface PgReadingSummaryData {
  totals: { articles: number; completed: number };
  bySource: Array<{ source: string; count: number; completed: number }>;
  byLevel: Array<{ level: string; count: number; completed: number }>;
}

interface PgReadingCard {
  id: number;
  level: string;
  title: string;
  source: string;
  category: string;
  passage_type: string;
  word_count: number;
  duration: string;
  question_count: number;
  glossary_count: number;
  completed: boolean;
  best_score: number | null;
}

const SOURCE_META: Record<string, { label: string; desc: string; badge: string }> = {
  toeic_part7: {
    label: 'TOEIC Part 7 · Đọc hiểu',
    desc: 'Email, Quảng cáo, Bài báo, Double/Triple Passages kèm câu hỏi',
    badge: 'Part 7',
  },
  toeic_part6: {
    label: 'TOEIC Part 6 · Điền đoạn văn',
    desc: 'Điền từ/câu vào đoạn văn công sở có giải thích chi tiết',
    badge: 'Part 6',
  },
  cefr_leveled: {
    label: 'Đọc hiểu phân cấp CEFR',
    desc: 'Bài đọc phân cấp chuẩn A1–B2 kèm Audio Player & từ điển tra nhanh',
    badge: 'CEFR',
  },
};

export function PgReadingPanel({
  levelFilter,
  onSummaryLoaded,
}: {
  levelFilter: string;
  onSummaryLoaded?: (data: PgReadingSummaryData) => void;
}) {
  const { showToast } = useApp();
  const navigate = useNavigate();

  const [summary, setSummary] = useState<PgReadingSummaryData | null>(null);
  const [sourceFilter, setSourceFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<PgReadingCard[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    linguagoApi
      .getReadingSummary()
      .then((res) => {
        setSummary(res);
        onSummaryLoaded?.(res);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setPage(1);
  }, [sourceFilter, levelFilter, search]);

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(true);
      linguagoApi
        .listReadingArticles({
          source: sourceFilter,
          level: levelFilter,
          q: search.trim(),
          page,
          limit: 12,
        })
        .then((res) => {
          setItems(res.items);
          setTotal(res.pagination.total);
          setTotalPages(res.pagination.totalPages);
        })
        .catch(() => showToast('Không thể tải kho Đọc hiểu từ PostgreSQL.'))
        .finally(() => setLoading(false));
    }, 180);
    return () => clearTimeout(t);
  }, [sourceFilter, levelFilter, search, page]);

  const orderedSources = ['toeic_part7', 'toeic_part6', 'cefr_leveled'];

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* 3 Reading Collection Cards (Part 7, Part 6, CEFR Leveled) */}
      {summary && (
        <div className="grid-3">
          {orderedSources.map((srcKey) => {
            const stat = summary.bySource.find((x) => x.source === srcKey) || { count: 0, completed: 0 };
            const meta = SOURCE_META[srcKey];
            const active = sourceFilter === srcKey;
            const pct = stat.count ? Math.round((stat.completed / stat.count) * 100) : 0;
            return (
              <button
                key={srcKey}
                type="button"
                className="card col"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  gap: 8,
                  padding: '16px 18px',
                  border: active
                    ? '2px solid var(--color-brand-primary)'
                    : '1px solid var(--color-border-default)',
                  background: active ? 'var(--color-bg-focus)' : 'var(--color-bg-surface)',
                }}
                onClick={() => setSourceFilter(active ? 'ALL' : srcKey)}
              >
                <div className="row between" style={{ width: '100%' }}>
                  <span className="badge primary">{meta.badge}</span>
                  <span className="badge success">{stat.completed}/{stat.count} xong</span>
                </div>
                <strong style={{ fontSize: '1.02rem' }}>{meta.label}</strong>
                <div className="muted" style={{ fontSize: '0.82rem' }}>{meta.desc}</div>
                <div className="prog-track" style={{ width: '100%' }}>
                  <div className={`prog-fill ${pct === 100 ? 'success' : ''}`} style={{ width: `${pct}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Search & Pagination Toolbar */}
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="row wrap" style={{ gap: 10 }}>
          <input
            className="input"
            style={{ width: 320, background: 'var(--color-bg-surface)' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm trong 176 bài đọc TOEIC Part 6–7 & CEFR..."
          />
          {sourceFilter !== 'ALL' && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSourceFilter('ALL')}>
              ✕ Bỏ lọc {SOURCE_META[sourceFilter]?.badge}
            </button>
          )}
          <span className="muted" style={{ fontSize: '0.84rem' }}>
            Hiển thị <strong>{total}</strong> bài đọc
          </span>
        </div>
        {totalPages > 1 && (
          <div className="row" style={{ gap: 6 }}>
            <span className="muted" style={{ fontSize: '0.84rem' }}>
              Trang {page}/{totalPages}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              ← Trước
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Sau →
            </button>
          </div>
        )}
      </div>

      {/* Article Cards Grid */}
      {loading ? (
        <div className="card muted" style={{ padding: 28, textAlign: 'center' }}>
          Đang tải thư viện Đọc hiểu từ PostgreSQL...
        </div>
      ) : items.length === 0 ? (
        <div className="card muted" style={{ padding: 28, textAlign: 'center' }}>
          Không tìm thấy bài đọc nào khớp bộ lọc.
        </div>
      ) : (
        <div className="grid-2">
          {items.map((r) => (
            <div
              key={r.id}
              className="hub-card"
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/app/reading/pg-${r.id}`)}
            >
              <div className="row between wrap" style={{ gap: 6 }}>
                <div className="row wrap" style={{ gap: 6 }}>
                  <span className="badge primary">CEFR {r.level}</span>
                  <span className="badge accent">{SOURCE_META[r.source]?.badge || r.source}</span>
                  <span className="badge neutral">{r.passage_type}</span>
                  {r.completed && (
                    <span className="badge success">
                      {r.best_score !== null ? `Đạt ${Math.round(r.best_score)}% ✓` : 'Đã đọc ✓'}
                    </span>
                  )}
                </div>
                <span className="muted" style={{ fontSize: '0.8rem' }}>
                  🔊 {r.duration} · {r.word_count}t
                </span>
              </div>

              <h3 style={{ fontSize: '1rem', lineHeight: 1.38 }}>{r.title}</h3>

              <div className="row between" style={{ marginTop: 'auto', paddingTop: 6 }}>
                <span className="muted" style={{ fontSize: '0.8rem' }}>
                  {r.question_count > 0 ? `${r.question_count} câu hỏi · ` : ''}
                  {r.glossary_count} từ vựng tra nhanh
                </span>
                <span style={{ color: 'var(--color-brand-primary)', fontWeight: 700, fontSize: '0.86rem' }}>
                  Mở bài đọc →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
