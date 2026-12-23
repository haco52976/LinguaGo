import { LoadError } from '@/components/common/LoadError';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { TopicIllustration } from '@/components/common/Illustrations';
import { SkeletonGrid } from '@/components/common/Skeleton';
import type { ToeicSummaryData } from '@/features/vocab-sm2/ToeicBankPanel';
import { linguagoApi } from '@/services/linguagoApi';
import { speakText } from '@/utils/learningUtils';

interface ToeicDeckItem {
  id: number;
  title: string;
  level: string;
  topic: string;
  word_count: number;
  mastered_count: number;
  due_count: number;
}

interface ToeicVocabItem {
  id: number;
  deck_id: number;
  deck_title: string;
  level: string;
  topic: string;
  word: string;
  ipa: string;
  meaning: string;
  example: string;
  ef: number;
  n: number;
  iv: number;
  saved: boolean;
  due: boolean;
  mastered: boolean;
}

const CORE_ARTS = ['office', 'schedule', 'greeting', 'analytics', 'negotiate', 'travel', 'cafe', 'tech'];

function pickArtKey(topic: string, idx: number): string {
  const t = (topic || '').toLowerCase();
  if (t.includes('part 1-2')) return 'greeting';
  if (t.includes('part 3-4')) return 'schedule';
  if (t.includes('part 5-6')) return 'office';
  if (t.includes('part 7')) return 'tech';
  if (t.includes('kinh doanh')) return 'negotiate';
  if (t.includes('tài chính')) return 'analytics';
  if (t.includes('du lịch')) return 'travel';
  if (t.includes('đời sống')) return 'cafe';
  if (t.includes('công sở') || t.includes('văn phòng')) return 'office';
  return CORE_ARTS[idx % CORE_ARTS.length];
}

const LEVEL_SUBTITLE: Record<string, string> = {
  A1: 'Nền tảng cơ bản · Từ vựng sinh hoạt & văn phòng cốt lõi TOEIC A1',
  A2: 'Giao tiếp công việc · Luyện nghe Part 1–4, Công sở & Nền tảng CEFR A2',
  B1: 'Kinh doanh & Đàm phán · Dự án, Hợp đồng & TOEIC Part 5–7 trình độ B1',
  B2: 'Chuyên ngành & Phân tích · Tài chính, Báo cáo & Từ vựng TOEIC 800+ B2',
};

export function PgVocabLevelPage({ level }: { level: string }) {
  const { state, showToast } = useApp();
  const navigate = useNavigate();

  const lv = ['A1', 'A2', 'B1', 'B2'].includes(level.toUpperCase()) ? level.toUpperCase() : 'A2';

  const [summary, setSummary] = useState<ToeicSummaryData | null>(null);
  const [decks, setDecks] = useState<ToeicDeckItem[]>([]);
  const [deckPage, setDeckPage] = useState(1);
  const [deckTotalPages, setDeckTotalPages] = useState(1);
  const [deckTotal, setDeckTotal] = useState(0);

  const [search, setSearch] = useState('');
  const [previewDeck, setPreviewDeck] = useState<ToeicDeckItem | null>(null);
  const [words, setWords] = useState<ToeicVocabItem[]>([]);
  const [wordPage, setWordPage] = useState(1);
  const [wordTotalPages, setWordTotalPages] = useState(1);
  const [wordTotal, setWordTotal] = useState(0);
  const [loadingDecks, setLoadingDecks] = useState(true);
  const [decksFailed, setDecksFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [loadingWords, setLoadingWords] = useState(false);

  const trimmedSearch = search.trim();

  useEffect(() => {
    setDeckPage(1);
    setPreviewDeck(null);
    setSearch('');
  }, [lv]);

  useEffect(() => {
    linguagoApi.getToeicSummary().then(setSummary).catch(() => {});
  }, []);

  useEffect(() => {
    setLoadingDecks(true);
    setDecksFailed(false);
    linguagoApi
      .listToeicDecks({ level: lv, page: deckPage, limit: 12 })
      .then((res) => {
        setDecks(res.items);
        setDeckTotalPages(res.pagination.totalPages);
        setDeckTotal(res.pagination.total);
      })
      .catch(() => setDecksFailed(true))
      .finally(() => setLoadingDecks(false));
  }, [lv, deckPage, reloadKey]);

  useEffect(() => {
    setWordPage(1);
  }, [trimmedSearch, previewDeck]);

  useEffect(() => {
    if (!previewDeck && !trimmedSearch) return;
    setLoadingWords(true);
    linguagoApi
      .listToeicVocab({
        level: previewDeck ? 'ALL' : lv,
        deckId: previewDeck?.id ?? null,
        q: trimmedSearch,
        page: wordPage,
        limit: 20,
      })
      .then((res) => {
        setWords(res.items);
        setWordTotal(res.pagination.total);
        setWordTotalPages(res.pagination.totalPages);
      })
      .finally(() => setLoadingWords(false));
  }, [previewDeck, trimmedSearch, wordPage, lv]);

  const handleToggleSave = async (w: ToeicVocabItem) => {
    const res = await linguagoApi.toggleSaveToeicVocab(w.id);
    setWords((prev) => prev.map((x) => (x.id === w.id ? { ...x, saved: res.saved } : x)));
    showToast(res.saved ? `Đã lưu "${w.word}" vào sổ tay từ vựng!` : `Đã bỏ lưu "${w.word}".`);
  };

  const lvStat = summary?.byLevel.find((x) => x.level === lv);
  const totalWords = lvStat?.words ?? 0;
  const masteredWords = lvStat?.mastered ?? 0;
  const dueWords = lvStat?.due ?? totalWords;
  const pct = totalWords ? Math.round((masteredWords / totalWords) * 100) : 0;

  if (decksFailed && !loadingDecks) {
    return <LoadError title="Không tải được bộ từ vựng" onRetry={() => setReloadKey(k => k + 1)} />;
  }

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* Breadcrumb & Quick Book Switcher */}
      <div className="card row between wrap" style={{ padding: '12px 18px', gap: 10 }}>
        <div className="breadcrumb">
          <button type="button" onClick={() => navigate('/app/vocab')}>
            <Icon name="arrowLeft" size={14} /> Sổ tay Từ vựng
          </button>
          <span>/</span>
          <strong>Bộ Từ vựng TOEIC {lv}</strong>
        </div>
        <div className="pill-group">
          {['A1', 'A2', 'B1', 'B2'].map((x) => (
            <button
              key={x}
              type="button"
              className={`pill-opt ${lv === x ? 'active' : ''}`}
              onClick={() => navigate(`/app/vocab/pg-level/${x}`)}
            >
              TOEIC {x}
            </button>
          ))}
        </div>
      </div>

      {/* Dedicated Level Hero */}
      <div className="hero-card col" style={{ padding: '20px 24px', gap: 12 }}>
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <span className="badge primary">Sổ tay Từ vựng TOEIC · CEFR {lv}</span>
            <h1 style={{ fontSize: '1.55rem', marginTop: 6 }}>
              Từ vựng TOEIC {lv} ({deckTotal || lvStat?.decks || 0} bài · {totalWords.toLocaleString('vi-VN')} từ)
            </h1>
            <p className="muted" style={{ fontSize: '0.9rem', marginTop: 2 }}>
              {LEVEL_SUBTITLE[lv]}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate(`/app/vocab/review/pg-due?level=${lv}`)}
          >
            <Icon name="play" size={16} /> Ôn {dueWords.toLocaleString('vi-VN')} từ đến hạn ({lv})
          </button>
        </div>

        <div className="row between" style={{ fontSize: '0.84rem' }}>
          <span className="muted">Tiến độ đã thuộc trong cuốn {lv}</span>
          <span>
            {masteredWords}/{totalWords.toLocaleString('vi-VN')} từ · <strong>{pct}%</strong>
          </span>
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
            placeholder={`Tìm từ vựng trong cuốn TOEIC ${lv}...`}
          />
          <span className="muted" style={{ fontSize: '0.84rem' }}>
            Mỗi bài 31–55 từ · Bấm vào bài bất kỳ để mở <strong>Flashcard 3D</strong>
          </span>
        </div>
      </div>

      {/* Mode A: Word List / Search Results */}
      {trimmedSearch || previewDeck ? (
        <div className="col" style={{ gap: 14 }}>
          <div className="row between wrap" style={{ gap: 10 }}>
            <div className="row wrap" style={{ gap: 10 }}>
              {previewDeck && (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPreviewDeck(null)}>
                  <Icon name="arrowLeft" size={14} /> Quay lại danh sách bài {lv}
                </button>
              )}
              <strong style={{ fontSize: '1.02rem' }}>
                {previewDeck
                  ? `${previewDeck.title} (${wordTotal} từ)`
                  : `Tìm thấy ${wordTotal.toLocaleString('vi-VN')} từ trong TOEIC ${lv} khớp "${trimmedSearch}"`}
              </strong>
            </div>
            <div className="row" style={{ gap: 8 }}>
              {previewDeck && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate(`/app/vocab/review/pg-${previewDeck.id}`)}
                >
                  <Icon name="play" size={14} /> Học Flashcard 3D bài này
                </button>
              )}
              <span className="muted" style={{ fontSize: '0.84rem' }}>
                Trang {wordPage}/{wordTotalPages}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={wordPage <= 1}
                onClick={() => setWordPage((p) => p - 1)}
              >
                ← Trước
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={wordPage >= wordTotalPages}
                onClick={() => setWordPage((p) => p + 1)}
              >
                Sau →
              </button>
            </div>
          </div>

          {loadingWords ? (
            <SkeletonGrid count={6} columns={2} />
          ) : words.length === 0 ? (
            <div className="card muted" style={{ padding: 24, textAlign: 'center' }}>
              Không tìm thấy từ vựng phù hợp.
            </div>
          ) : (
            <div className="grid-2">
              {words.map((w) => (
                <div key={w.id} className="card col" style={{ gap: 8, padding: '14px 16px' }}>
                  <div className="row between" style={{ gap: 8 }}>
                    <div className="row wrap" style={{ gap: 6 }}>
                      <strong style={{ fontSize: '1.08rem' }}>{w.word}</strong>
                      {w.ipa && <span className="mono muted" style={{ fontSize: '0.82rem' }}>{w.ipa}</span>}
                      {w.mastered ? (
                        <span className="badge success">Đã thuộc</span>
                      ) : (
                        <span className="badge warning">Chưa thuộc</span>
                      )}
                    </div>
                    <div className="row" style={{ gap: 4 }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        title="Nghe phát âm"
                        onClick={() => speakText(w.word, state?.settings)}
                      >
                        <Icon name="volume" size={16} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        style={{ color: w.saved ? '#F59E0B' : 'inherit' }}
                        title="Lưu vào sổ tay"
                        onClick={() => handleToggleSave(w)}
                      >
                        <Icon name={w.saved ? 'starFill' : 'star'} size={16} />
                      </button>
                    </div>
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--color-brand-primary)' }}>{w.meaning}</div>
                  {w.example && (
                    <div className="muted" style={{ fontSize: '0.82rem', lineHeight: 1.45 }}>
                      {w.example}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Mode B: Paginated SVG Topic Cards for this CEFR Book */
        <div className="col" style={{ gap: 14 }}>
          <div className="row between wrap" style={{ gap: 10 }}>
            <div className="sec-heading">
              Danh sách bài học trong cuốn {lv} ({deckTotal} bài · Trang {deckPage}/{deckTotalPages})
            </div>
            {deckTotalPages > 1 && (
              <div className="row" style={{ gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={deckPage <= 1}
                  onClick={() => setDeckPage((p) => p - 1)}
                >
                  ← Trang trước
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={deckPage >= deckTotalPages}
                  onClick={() => setDeckPage((p) => p + 1)}
                >
                  Trang sau →
                </button>
              </div>
            )}
          </div>

          {loadingDecks ? (
            <SkeletonGrid count={6} columns={3} />
          ) : (
            <div className="topic-grid">
              {decks.map((d, i) => {
                const absIndex = (deckPage - 1) * 12 + i + 1;
                const numStr = String(absIndex).padStart(2, '0');
                const dpct = d.word_count ? Math.round((d.mastered_count / d.word_count) * 100) : 0;
                const artKey = pickArtKey(d.topic, absIndex - 1);
                return (
                  <div
                    key={d.id}
                    className="topic-card"
                    role="button"
                    tabIndex={0}
                    style={{ cursor: 'pointer', textAlign: 'left' }}
                    onClick={() => navigate(`/app/vocab/review/pg-${d.id}`)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(`/app/vocab/review/pg-${d.id}`);
                      }
                    }}
                  >
                    <div className="topic-art-wrap">
                      <TopicIllustration artKey={artKey} />
                      <span className="topic-num-badge">{numStr}</span>
                      <span className="badge primary topic-lv-badge">{d.word_count} từ</span>
                    </div>
                    <div className="topic-body">
                      <div className="row between" style={{ gap: 6 }}>
                        <span className="muted" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                          {d.topic}
                        </span>
                        {d.due_count > 0 ? (
                          <span className="badge warning">{d.due_count} cần ôn</span>
                        ) : (
                          <span className="badge success">Xong ✓</span>
                        )}
                      </div>
                      <h3 style={{ fontSize: '0.98rem', lineHeight: 1.35 }}>{d.title}</h3>
                      <div className="row between" style={{ fontSize: '0.8rem', marginTop: 'auto' }}>
                        <span className="muted">
                          {d.word_count} từ · đã thuộc {d.mastered_count}
                        </span>
                        <strong>{dpct}%</strong>
                      </div>
                      <div className="prog-track">
                        <div className={`prog-fill ${dpct === 100 ? 'success' : ''}`} style={{ width: `${dpct}%` }} />
                      </div>
                      <div
                        className="row between"
                        style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid var(--color-border-default)' }}
                      >
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-brand-primary)' }}>
                          Lật thẻ 3D →
                        </span>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ padding: '2px 8px', fontSize: '0.76rem', height: 'auto' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewDeck(d);
                          }}
                        >
                          Xem danh sách
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
