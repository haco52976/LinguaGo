import { LoadError } from '@/components/common/LoadError';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@/components/common/Icons';
import {
  pickDistinctCovers,
  pickReadingCoverUrl,
  ReadingCoverIllustration,
} from '@/components/common/Illustrations';
import { SkeletonGrid } from '@/components/common/Skeleton';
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
  image_url?: string | null;
}

const SOURCE_BADGE: Record<string, string> = {
  toeic_part7: 'TOEIC Part 7',
  toeic_part6: 'TOEIC Part 6',
  cefr_leveled: 'Chuẩn CEFR',
};

const LEVEL_SUBTITLE: Record<string, string> = {
  A1: 'Khởi đầu · Đời sống & Công sở cơ bản',
  A2: 'Sơ cấp · Email, Thông báo & Giao tiếp văn phòng',
  B1: 'Trung cấp · Hội thoại, Memo & Hợp đồng',
  B2: 'Chuyên sâu · Báo cáo, Double & Triple Passages',
};

function cleanDisplayTitle(raw: string): string {
  const stripped = raw
    .replace(/^(CEFR\s+[A-Z]\d|Part\s+[67])\s*#\d+\s*·\s*/i, '')
    .trim();
  if (!stripped) return stripped;
  return stripped.charAt(0).toUpperCase() + stripped.slice(1);
}

function formatDurationPill(wordCount: number): string {
  const secs = Math.max(25, Math.round((wordCount / 145) * 60));
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function ReadingMediaCard({
  item,
  index,
  coverUrl,
  onOpen,
}: {
  item: PgReadingCard;
  index: number;
  coverUrl: string;
  onOpen: () => void;
}) {
  const shortTitle = cleanDisplayTitle(item.title);
  const srcLbl = SOURCE_BADGE[item.source] || item.source;
  const subLine =
    item.source === 'cefr_leveled' || /chuẩn cefr/i.test(item.passage_type)
      ? 'Bài đọc chuẩn CEFR'
      : `${item.passage_type} · ${srcLbl}`;

  return (
    <button type="button" className="rd-media-card" onClick={onOpen}>
      <div className="rd-thumb">
        <ReadingCoverIllustration
          articleId={item.id}
          title={item.title}
          category={item.category}
          passageType={item.passage_type}
          source={item.source}
          index={index}
          coverUrl={coverUrl}
          imageUrl={item.image_url || null}
        />
        <span className={`rd-thumb-lv lv-${item.level}`}>CEFR {item.level}</span>
        {item.completed && <span className="rd-thumb-done">✓ Đã đọc</span>}
        <span className="rd-thumb-dur">{formatDurationPill(item.word_count)}</span>
      </div>
      <div className="rd-media-title" title={shortTitle}>
        {shortTitle}
      </div>
      <div className="rd-media-sub">
        {subLine}
      </div>
      <div className="rd-media-meta">
        {item.word_count} từ
        {item.question_count > 0 ? ` · ${item.question_count} câu hỏi` : ` · ${item.glossary_count} từ tra nhanh`}
      </div>
    </button>
  );
}

function HorizontalLevelShelf({
  level,
  totalCount,
  items,
  onSeeAll,
  onOpenArticle,
}: {
  level: string;
  totalCount: number;
  items: PgReadingCard[];
  onSeeAll: () => void;
  onOpenArticle: (id: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const slideBy = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.82));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const covers = pickDistinctCovers(
    items,
    (it, idx) =>
      pickReadingCoverUrl({
        articleId: it.id,
        title: it.title,
        category: it.category,
        passageType: it.passage_type,
        index: idx,
      }),
    3
  );

  return (
    <section className="rd-level-group">
      <div className="rd-shelf-header">
        <div className="rd-shelf-title">
          <span className="rd-shelf-bar" />
          <span>CEFR {level}</span>
          <span className="muted" style={{ fontSize: '0.86rem', fontWeight: 500 }}>
            ({totalCount} bài)
          </span>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 400 }}>
            · {LEVEL_SUBTITLE[level]}
          </span>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onSeeAll}>
          Xem tất cả <Icon name="chevRight" size={14} />
        </button>
      </div>

      <div className="rd-shelf-wrap">
        <button
          type="button"
          className="rd-shelf-arrow left"
          aria-label={`Trượt trái CEFR ${level}`}
          onClick={() => slideBy(-1)}
        >
          <Icon name="chevLeft" size={18} />
        </button>

        <div ref={trackRef} className="rd-shelf-track">
          {items.map((item, idx) => (
            <ReadingMediaCard
              key={item.id}
              item={item}
              index={idx}
              coverUrl={covers[idx]}
              onOpen={() => onOpenArticle(item.id)}
            />
          ))}
        </div>

        <button
          type="button"
          className="rd-shelf-arrow right"
          aria-label={`Trượt phải CEFR ${level}`}
          onClick={() => slideBy(1)}
        >
          <Icon name="chevRight" size={18} />
        </button>
      </div>
    </section>
  );
}

export function PgReadingPanel({
  activeView,
  searchQuery,
  onSelectView,
  onSummaryLoaded,
}: {
  activeView: 'shelves' | 'A1' | 'A2' | 'B1' | 'B2' | 'toeic_part6' | 'toeic_part7';
  searchQuery: string;
  onSelectView: (v: 'shelves' | 'A1' | 'A2' | 'B1' | 'B2' | 'toeic_part6' | 'toeic_part7') => void;
  onSummaryLoaded?: (data: PgReadingSummaryData) => void;
}) {
  const navigate = useNavigate();

  const [summary, setSummary] = useState<PgReadingSummaryData | null>(null);
  const [shelves, setShelves] = useState<Record<string, PgReadingCard[]>>({});
  const [loadingShelves, setLoadingShelves] = useState(true);
  const [shelvesFailed, setShelvesFailed] = useState(false);
  const [gridFailed, setGridFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  // Full grid mode (when viewing a single level, Part 6, Part 7, or searching)
  const [gridItems, setGridItems] = useState<PgReadingCard[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingGrid, setLoadingGrid] = useState(false);

  const trimmedSearch = searchQuery.trim();
  const isShelfMode = activeView === 'shelves' && !trimmedSearch;

  useEffect(() => {
    linguagoApi
      .getReadingSummary()
      .then((res) => {
        setSummary(res);
        onSummaryLoaded?.(res);
      })
      .catch(() => {});
  }, []);

  // Load 4 horizontal shelves (up to 16 articles per level for smooth horizontal sliding)
  useEffect(() => {
    if (!isShelfMode) return;
    let active = true;
    setLoadingShelves(true);
    setShelvesFailed(false);
    Promise.all(
      (['A1', 'A2', 'B1', 'B2'] as const).map((lv) =>
        linguagoApi.listReadingArticles({ level: lv, page: 1, limit: 16 }).then((r) => [lv, r.items] as const)
      )
    )
      .then((pairs) => {
        if (!active) return;
        const map: Record<string, PgReadingCard[]> = {};
        for (const [lv, arr] of pairs) map[lv] = arr;
        setShelves(map);
      })
      .catch(() => {
        if (active) setShelvesFailed(true);
      })
      .finally(() => {
        if (active) setLoadingShelves(false);
      });
    return () => {
      active = false;
    };
  }, [isShelfMode, reloadKey]);

  useEffect(() => {
    setPage(1);
  }, [activeView, trimmedSearch]);

  // Load paginated 4-column grid when user clicks "Xem tất cả", level tab, Part 6/7, or searches
  useEffect(() => {
    if (isShelfMode) return;
    const t = setTimeout(() => {
      setLoadingGrid(true);
      setGridFailed(false);
      const isLevel = ['A1', 'A2', 'B1', 'B2'].includes(activeView);
      const isSource = activeView === 'toeic_part6' || activeView === 'toeic_part7';
      linguagoApi
        .listReadingArticles({
          level: isLevel ? activeView : 'ALL',
          source: isSource ? activeView : 'ALL',
          q: trimmedSearch,
          page,
          limit: 16,
        })
        .then((res) => {
          setGridItems(res.items);
          setTotal(res.pagination.total);
          setTotalPages(res.pagination.totalPages);
        })
        .catch(() => setGridFailed(true))
        .finally(() => setLoadingGrid(false));
    }, 150);
    return () => clearTimeout(t);
  }, [isShelfMode, activeView, trimmedSearch, page, reloadKey]);

  const retry = () => setReloadKey(k => k + 1);

  if (isShelfMode) {
    if (loadingShelves) {
      return <SkeletonGrid count={4} columns={4} />;
    }
    if (shelvesFailed) {
      return <LoadError title="Không tải được kệ bài đọc" onRetry={retry} />;
    }

    return (
      <div className="col" style={{ gap: 26 }}>
        {(['A1', 'A2', 'B1', 'B2'] as const).map((lv) => {
          const items = shelves[lv] || [];
          if (!items.length) return null;
          const cnt = summary?.byLevel.find((x) => x.level === lv)?.count ?? items.length;
          return (
            <HorizontalLevelShelf
              key={lv}
              level={lv}
              totalCount={cnt}
              items={items}
              onSeeAll={() => onSelectView(lv)}
              onOpenArticle={(id) => navigate(`/app/reading/pg-${id}`)}
            />
          );
        })}
      </div>
    );
  }

  // Full 4-column illustrated grid (Filtered by Level / Part 6 / Part 7 / Search)
  const headingLabel = trimmedSearch
    ? `Kết quả tìm kiếm "${trimmedSearch}" (${total} bài)`
    : activeView === 'toeic_part6'
    ? `TOEIC Part 6 · Điền đoạn văn (${total} bài)`
    : activeView === 'toeic_part7'
    ? `TOEIC Part 7 · Đọc hiểu văn bản (${total} bài)`
    : `Thư viện Đọc hiểu CEFR ${activeView} (${total} bài)`;

  if (gridFailed && !loadingGrid) {
    return <LoadError title="Không tải được danh sách bài đọc" onRetry={retry} />;
  }

  return (
    <div className="col" style={{ gap: 16 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="rd-shelf-title">
          <span className="rd-shelf-bar" />
          <span>{headingLabel}</span>
        </div>
        <div className="row wrap" style={{ gap: 8 }}>
          {!trimmedSearch && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onSelectView('shelves')}>
              <Icon name="arrowLeft" size={14} /> Xem theo từng tầng A1–B2
            </button>
          )}
          {totalPages > 1 && (
            <>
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
            </>
          )}
        </div>
      </div>

      {loadingGrid ? (
        <SkeletonGrid count={8} columns={4} />
      ) : gridItems.length === 0 ? (
        <div className="card muted" style={{ padding: 28, textAlign: 'center' }}>
          Không tìm thấy bài đọc phù hợp.
        </div>
      ) : (
        <div className="rd-media-grid">
          {(() => {
            const gridCovers = pickDistinctCovers(
              gridItems,
              (it, idx) =>
                pickReadingCoverUrl({
                  articleId: it.id,
                  title: it.title,
                  category: it.category,
                  passageType: it.passage_type,
                  index: (page - 1) * 16 + idx,
                }),
              3
            );
            return gridItems.map((item, idx) => (
              <ReadingMediaCard
                key={item.id}
                item={item}
                index={(page - 1) * 16 + idx}
                coverUrl={gridCovers[idx]}
                onOpen={() => navigate(`/app/reading/pg-${item.id}`)}
              />
            ));
          })()}
        </div>
      )}
    </div>
  );
}
