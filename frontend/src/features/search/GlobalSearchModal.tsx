import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '@/components/common/Icons';
import { apiClient } from '@/services/apiClient';

interface SearchHit {
  id: number;
  deck_id?: number;
  title: string;
  subtitle: string;
  level: string;
}

type GroupKey = 'vocab' | 'grammar' | 'reading' | 'exams';
type SearchResponse = { q: string } & Record<GroupKey, SearchHit[]>;

interface Row {
  key: string;
  group: string;
  title: string;
  subtitle: string;
  level?: string;
  run: () => void;
}

const GROUPS: Array<{ key: GroupKey; label: string; to: (hit: SearchHit) => string }> = [
  // Từ vựng: mở phòng flashcard của bộ chứa từ đó
  { key: 'vocab', label: 'Từ vựng', to: (h) => `/app/vocab/review/pg-${h.deck_id}` },
  { key: 'grammar', label: 'Ngữ pháp', to: (h) => `/app/grammar/pg/${h.id}` },
  { key: 'reading', label: 'Bài đọc', to: (h) => `/app/reading/pg-${h.id}` },
  // Đề thi: vào chế độ luyện tập để không bị tính giờ ngoài ý muốn
  { key: 'exams', label: 'Bộ đề thi', to: (h) => `/exam/pg/${h.id}?mode=practice` },
];

export function GlobalSearchModal() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [data, setData] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [active, setActive] = useState(0);
  const [retry, setRetry] = useState(0);
  const [topbar, setTopbar] = useState<Element | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  // Gắn nút kính lúp vào Topbar
  useEffect(() => {
    setTopbar(document.querySelector('.topbar .tb-right'));
  }, [pathname]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setData(null);
    setError('');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const term = query.trim();

  // Debounce 250ms + hủy request cũ
  useEffect(() => {
    setActive(0);
    setError('');
    setData(null);
    if (!open || term.length < 2) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await apiClient.get<SearchResponse>('/features/search', {
          params: { q: term },
          signal: controller.signal,
        });
        setData(res.data);
        setLoading(false);
      } catch {
        if (controller.signal.aborted) return;
        setError('Không tìm kiếm được. Kiểm tra backend rồi thử lại.');
        setLoading(false);
      }
    }, 250);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [term, open, retry]);

  const go = (path: string) => {
    close();
    navigate(path);
  };

  const rows: Row[] =
    term.length < 2
      ? [
          {
            key: 'mistakes',
            group: 'Lối tắt',
            title: 'Sổ lỗi sai',
            subtitle: 'Làm lại các câu đã trả lời sai',
            run: () => go('/app/assessment/mistakes'),
          },
          {
            key: 'placement',
            group: 'Lối tắt',
            title: 'Kiểm tra xếp lớp',
            subtitle: '8 câu, đề xuất trình độ CEFR',
            run: () => {
              close();
              window.dispatchEvent(new Event('linguago:open-placement'));
            },
          },
        ]
      : GROUPS.flatMap((g) =>
          (data?.[g.key] || []).map((hit) => ({
            key: `${g.key}-${hit.id}`,
            group: g.label,
            title: hit.title,
            subtitle: hit.subtitle,
            level: hit.level,
            run: () => go(g.to(hit)),
          }))
        );

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [open, close]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      close();
    } else if (e.key === 'ArrowDown' && rows.length) {
      e.preventDefault();
      setActive((i) => (i + 1) % rows.length);
    } else if (e.key === 'ArrowUp' && rows.length) {
      e.preventDefault();
      setActive((i) => (i - 1 + rows.length) % rows.length);
    } else if (e.key === 'Enter' && rows[active]) {
      e.preventDefault();
      rows[active].run();
    }
  };

  return (
    <>
      {topbar &&
        createPortal(
          <button
            type="button"
            className="btn btn-ghost btn-icon fv-search-trigger"
            title="Tìm kiếm (Ctrl+K / ⌘K)"
            aria-label="Tìm kiếm"
            onClick={() => setOpen(true)}
          >
            <Icon name="search" size={17} />
          </button>,
          topbar
        )}

      {open &&
        createPortal(
          <div className="fv-overlay fv-top" onMouseDown={(e) => e.target === e.currentTarget && close()}>
            <div className="fv-dialog fv-search" role="dialog" aria-modal="true" aria-label="Tìm kiếm toàn cục">
              <div className="row" style={{ gap: 8, flexWrap: 'nowrap' }}>
                <input
                  autoFocus
                  className="input"
                  value={query}
                  maxLength={80}
                  placeholder="Tìm từ vựng, ngữ pháp, bài đọc, bộ đề..."
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKey}
                />
                <button type="button" className="btn btn-ghost btn-icon" aria-label="Đóng" onClick={close}>
                  <Icon name="x" size={17} />
                </button>
              </div>

              <div className="fv-results" role="listbox" ref={listRef}>
                {loading && <div className="fv-state">Đang tìm...</div>}
                {error && (
                  <div className="fv-state fv-error">
                    {error}{' '}
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRetry((n) => n + 1)}>
                      Thử lại
                    </button>
                  </div>
                )}
                {!loading && !error && data && rows.length === 0 && (
                  <div className="fv-state">Không có kết quả cho “{term}”.</div>
                )}
                {rows.map((row, i) => (
                  <div key={row.key}>
                    {row.group !== rows[i - 1]?.group && <div className="fv-group">{row.group}</div>}
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === active}
                      className="fv-hit"
                      onMouseEnter={() => setActive(i)}
                      onClick={row.run}
                    >
                      <span className="fv-hit-text">
                        <strong>{row.title}</strong>
                        <span className="muted">{row.subtitle}</span>
                      </span>
                      {row.level && <span className="badge primary">{row.level}</span>}
                    </button>
                  </div>
                ))}
              </div>
              <div className="muted fv-hint">↑ ↓ để chọn · Enter để mở · Esc để đóng</div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
