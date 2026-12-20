import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { TopicIllustration } from '@/components/common/Illustrations';
import { linguagoApi } from '@/services/linguagoApi';
import { speakText } from '@/utils/learningUtils';

export interface ToeicSummaryData {
  totals: { decks: number; words: number; mastered: number; saved: number; due: number };
  byLevel: Array<{
    level: string;
    decks: number;
    words: number;
    mastered: number;
    saved: number;
    due: number;
  }>;
}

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

export function ToeicBankPanel({
  searchQuery,
  selectedLevel,
  onSelectLevel,
  onSummaryLoaded,
}: {
  searchQuery: string;
  selectedLevel: string;
  onSelectLevel: (lv: string) => void;
  onSummaryLoaded?: (data: ToeicSummaryData) => void;
}) {
  const { state, showToast } = useApp();
  const navigate = useNavigate();

  const [summary, setSummary] = useState<ToeicSummaryData | null>(null);
  const [decks, setDecks] = useState<ToeicDeckItem[]>([]);
  const [deckPage, setDeckPage] = useState(1);
  const [deckTotalPages, setDeckTotalPages] = useState(1);
  const [deckTotal, setDeckTotal] = useState(0);

  // Optional quick list view (for inspecting a deck's words or searching globally)
  const [previewDeck, setPreviewDeck] = useState<ToeicDeckItem | null>(null);
  const [words, setWords] = useState<ToeicVocabItem[]>([]);
  const [wordPage, setWordPage] = useState(1);
  const [wordTotalPages, setWordTotalPages] = useState(1);
  const [wordTotal, setWordTotal] = useState(0);
  const [loadingDecks, setLoadingDecks] = useState(false);
  const [loadingWords, setLoadingWords] = useState(false);

  const trimmedSearch = searchQuery.trim();

  useEffect(() => {
    linguagoApi
      .getToeicSummary()
      .then((res) => {
        setSummary(res);
        onSummaryLoaded?.(res);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setDeckPage(1);
    setPreviewDeck(null);
  }, [selectedLevel]);

  useEffect(() => {
    setLoadingDecks(true);
    linguagoApi
      .listToeicDecks({ level: selectedLevel, page: deckPage, limit: 12 })
      .then((res) => {
        setDecks(res.items);
        setDeckTotalPages(res.pagination.totalPages);
        setDeckTotal(res.pagination.total);
      })
      .finally(() => setLoadingDecks(false));
  }, [selectedLevel, deckPage]);

  useEffect(() => {
    if (!previewDeck && !trimmedSearch) return;
    setLoadingWords(true);
    linguagoApi
      .listToeicVocab({
        level: previewDeck ? 'ALL' : 'ALL',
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
  }, [previewDeck, trimmedSearch, wordPage]);

  useEffect(() => {
    setWordPage(1);
  }, [trimmedSearch, previewDeck]);

  const handleToggleSave = async (w: ToeicVocabItem) => {
    const res = await linguagoApi.toggleSaveToeicVocab(w.id);
    setWords((prev) => prev.map((x) => (x.id === w.id ? { ...x, saved: res.saved } : x)));
    showToast(res.saved ? `Đã lưu "${w.word}" vào sổ tay PostgreSQL!` : `Đã bỏ lưu "${w.word}".`);
  };

  return (
    <div className="col" style={{ gap: 18 }}>
      {/* 4 TOEIC CEFR Level Selector Cards */}
      {summary && (
        <div className="col" style={{ gap: 10 }}>
          <div className="row between wrap" style={{ gap: 8 }}>
            <div className="sec-heading">
              Chọn cấp độ TOEIC ({summary.totals.decks} bài · {summary.totals.words.toLocaleString('vi-VN')} từ)
            </div>
            <span className="muted" style={{ fontSize: '0.84rem' }}>
              Mỗi bài gồm 31–55 từ · Bấm vào bài bất kỳ để mở <strong>Flashcard 3D SM-2</strong>
            </span>
          </div>
          <div className="grid-4">
            {summary.byLevel.map((lv) => {
              const active = selectedLevel === lv.level && !trimmedSearch;
              const pct = lv.words ? Math.round((lv.mastered / lv.words) * 100) : 0;
              return (
                <button
                  key={lv.level}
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
                  onClick={() => onSelectLevel(lv.level)}
                >
                  <div className="row between" style={{ width: '100%' }}>
                    <span className="badge primary">TOEIC {lv.level}</span>
                    <span className="badge success">{lv.mastered} thuộc</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>Từ vựng TOEIC {lv.level}</div>
                  <div className="row between" style={{ width: '100%', fontSize: '0.82rem' }}>
                    <span className="muted">
                      {lv.decks} bài · <strong>{lv.words.toLocaleString('vi-VN')}</strong> từ
                    </span>
                    <strong>{pct}%</strong>
                  </div>
                  <div className="prog-track" style={{ width: '100%' }}>
                    <div className={`prog-fill ${pct === 100 ? 'success' : ''}`} style={{ width: `${pct}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE A: Live Search Results OR Deck Word-List Inspection */}
      {trimmedSearch || previewDeck ? (
        <div className="col" style={{ gap: 14 }}>
          <div className="row between wrap" style={{ gap: 10 }}>
            <div className="row wrap" style={{ gap: 10 }}>
              {previewDeck && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setPreviewDeck(null)}
                >
                  <Icon name="arrowLeft" size={14} /> Quay lại các bài {selectedLevel}
                </button>
              )}
              <strong style={{ fontSize: '1.02rem' }}>
                {previewDeck
                  ? `${previewDeck.title} (${wordTotal} từ)`
                  : `Tìm thấy ${wordTotal.toLocaleString('vi-VN')} từ khớp "${trimmedSearch}"`}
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
            <div className="card muted" style={{ padding: 24, textAlign: 'center' }}>
              Đang tải từ vựng từ PostgreSQL...
            </div>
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
                      {trimmedSearch && <span className="badge neutral">{w.level}</span>}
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
        /* MODE B: Topic Cards Grid (Matching Image 2 Sky Notebook Visual Style) */
        <div className="col" style={{ gap: 14 }}>
          <div className="row between wrap" style={{ gap: 10 }}>
            <div className="sec-heading">
              Danh sách bài học cấp độ {selectedLevel} ({deckTotal} bài · Trang {deckPage}/{deckTotalPages})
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
            <div className="card muted" style={{ padding: 24, textAlign: 'center' }}>
              Đang tải danh sách bài từ PostgreSQL...
            </div>
          ) : (
            <div className="topic-grid">
              {decks.map((d, i) => {
                const absIndex = (deckPage - 1) * 12 + i + 1;
                const numStr = String(absIndex).padStart(2, '0');
                const pct = d.word_count ? Math.round((d.mastered_count / d.word_count) * 100) : 0;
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
                        <strong>{pct}%</strong>
                      </div>
                      <div className="prog-track">
                        <div className={`prog-fill ${pct === 100 ? 'success' : ''}`} style={{ width: `${pct}%` }} />
                      </div>
                      <div className="row between" style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid var(--color-border-default)' }}>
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
