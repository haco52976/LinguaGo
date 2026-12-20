import { useEffect, useState } from 'react';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';
import { speakText } from '@/utils/learningUtils';

interface ToeicSummaryLevel {
  level: string;
  decks: number;
  words: number;
  mastered: number;
  saved: number;
  due: number;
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

export function ToeicBankPanel() {
  const { state, showToast } = useApp();
  const [summary, setSummary] = useState<{ totals: { decks: number; words: number; mastered: number }; byLevel: ToeicSummaryLevel[] } | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string>('A2');
  const [selectedDeck, setSelectedDeck] = useState<ToeicDeckItem | null>(null);
  const [decks, setDecks] = useState<ToeicDeckItem[]>([]);
  const [deckPage, setDeckPage] = useState(1);
  const [deckTotalPages, setDeckTotalPages] = useState(1);

  const [words, setWords] = useState<ToeicVocabItem[]>([]);
  const [wordPage, setWordPage] = useState(1);
  const [wordTotalPages, setWordTotalPages] = useState(1);
  const [wordTotal, setWordTotal] = useState(0);
  const [searchQ, setSearchQ] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    linguagoApi.getToeicSummary().then(setSummary).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    linguagoApi
      .listToeicDecks({ level: selectedLevel, page: deckPage, limit: 12 })
      .then(res => {
        setDecks(res.items);
        setDeckTotalPages(res.pagination.totalPages);
      })
      .finally(() => setLoading(false));
  }, [selectedLevel, deckPage]);

  useEffect(() => {
    if (!selectedDeck && !searchQ.trim()) return;
    setLoading(true);
    linguagoApi
      .listToeicVocab({
        level: selectedDeck ? 'ALL' : selectedLevel,
        deckId: selectedDeck?.id ?? null,
        q: searchQ.trim(),
        page: wordPage,
        limit: 20,
      })
      .then(res => {
        setWords(res.items);
        setWordTotal(res.pagination.total);
        setWordTotalPages(res.pagination.totalPages);
      })
      .finally(() => setLoading(false));
  }, [selectedDeck, selectedLevel, searchQ, wordPage]);

  const handleToggleSave = async (w: ToeicVocabItem) => {
    const res = await linguagoApi.toggleSaveToeicVocab(w.id);
    setWords(prev => prev.map(x => (x.id === w.id ? { ...x, saved: res.saved } : x)));
    showToast(res.saved ? `Đã lưu "${w.word}" vào PostgreSQL SM-2!` : `Đã bỏ lưu "${w.word}".`);
  };

  const handleQuickRate = async (w: ToeicVocabItem, q: 1 | 3 | 4 | 5) => {
    const res = await linguagoApi.rateToeicVocab(w.id, q);
    setWords(prev =>
      prev.map(x =>
        x.id === w.id ? { ...x, ef: res.ef, n: res.n, iv: res.iv, mastered: res.iv >= 3, due: q === 1 } : x
      )
    );
    showToast(`SM-2 PostgreSQL: "${w.word}" → chu kỳ ${res.label} (EF=${res.ef})`);
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* 4 TOEIC CEFR Cards (Inspired by Bộ TOEIC A1-B2) */}
      {summary && (
        <div className="col" style={{ gap: 10 }}>
          <div className="row between">
            <div className="sec-heading">
              Bộ Từ Vựng TOEIC PostgreSQL ({summary.totals.decks} chủ đề · {summary.totals.words.toLocaleString()} từ)
            </div>
            <input
              className="input"
              style={{ maxWidth: 320, background: 'var(--color-bg-surface)' }}
              value={searchQ}
              onChange={e => {
                setSearchQ(e.target.value);
                setSelectedDeck(null);
                setWordPage(1);
              }}
              placeholder="Tìm trực tiếp trong 3.563 từ TOEIC..."
            />
          </div>

          <div className="grid-4">
            {summary.byLevel.map(lv => {
              const active = selectedLevel === lv.level && !selectedDeck;
              return (
                <button
                  key={lv.level}
                  className="card col"
                  style={{
                    textAlign: 'left',
                    gap: 8,
                    cursor: 'pointer',
                    borderColor: active ? 'var(--color-brand-primary)' : undefined,
                    boxShadow: active ? '0 0 0 2px var(--color-brand-primary-soft)' : undefined,
                  }}
                  onClick={() => {
                    setSelectedLevel(lv.level);
                    setSelectedDeck(null);
                    setDeckPage(1);
                    setSearchQ('');
                  }}
                >
                  <div className="row between" style={{ width: '100%' }}>
                    <span className="badge primary">TOEIC {lv.level}</span>
                    <span className="badge success">{lv.mastered} thuộc</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>Từ vựng TOEIC {lv.level}</div>
                  <div className="muted" style={{ fontSize: '0.84rem' }}>
                    {lv.decks} chủ đề · <strong>{lv.words.toLocaleString()} từ</strong>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Word List View (when a deck is clicked or searching) */}
      {selectedDeck || searchQ.trim() ? (
        <div className="col" style={{ gap: 12 }}>
          <div className="card row between" style={{ padding: '12px 16px' }}>
            <div className="row">
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setSelectedDeck(null);
                  setSearchQ('');
                }}
              >
                <Icon name="arrowLeft" size={14} /> Quay lại danh sách chủ đề {selectedLevel}
              </button>
              <strong>
                {selectedDeck ? `${selectedDeck.title} (${wordTotal} từ)` : `Kết quả tìm kiếm "${searchQ}" (${wordTotal} từ)`}
              </strong>
            </div>
            <div className="row">
              <button className="btn btn-ghost btn-sm" disabled={wordPage <= 1} onClick={() => setWordPage(p => p - 1)}>
                ← Trước
              </button>
              <span className="muted" style={{ fontSize: '0.84rem' }}>
                Trang {wordPage}/{wordTotalPages}
              </span>
              <button
                className="btn btn-ghost btn-sm"
                disabled={wordPage >= wordTotalPages}
                onClick={() => setWordPage(p => p + 1)}
              >
                Sau →
              </button>
            </div>
          </div>

          <div className="grid-2">
            {words.map(w => (
              <div key={w.id} className="card col" style={{ padding: '14px 16px', gap: 6 }}>
                <div className="row between">
                  <div className="row" style={{ gap: 6 }}>
                    <strong style={{ fontSize: '1.05rem' }}>{w.word}</strong>
                    {w.ipa && <span className="mono muted" style={{ fontSize: '0.82rem' }}>{w.ipa}</span>}
                    <span className="badge primary">{w.level}</span>
                    {w.mastered ? <span className="badge success">Thuộc · {w.iv}d</span> : null}
                  </div>
                  <div className="row" style={{ gap: 4 }}>
                    <button className="btn btn-ghost btn-icon" onClick={() => speakText(w.word, state?.settings)}>
                      <Icon name="volume" size={15} />
                    </button>
                    <button
                      className="btn btn-ghost btn-icon"
                      style={{ color: w.saved ? '#F59E0B' : 'inherit' }}
                      onClick={() => handleToggleSave(w)}
                    >
                      <Icon name={w.saved ? 'starFill' : 'star'} size={15} />
                    </button>
                  </div>
                </div>
                <div style={{ fontWeight: 600, color: 'var(--color-brand-primary)' }}>{w.meaning}</div>
                {w.example && <div className="muted" style={{ fontSize: '0.82rem' }}>{w.example}</div>}
                <div className="row" style={{ gap: 6, marginTop: 4 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => handleQuickRate(w, 1)}>Quên</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => handleQuickRate(w, 3)}>Khó</button>
                  <button className="btn btn-secondary btn-sm" onClick={() => handleQuickRate(w, 4)}>Tốt</button>
                  <button className="btn btn-primary btn-sm" onClick={() => handleQuickRate(w, 5)}>Dễ</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Paginated Deck Grid */
        <div className="col" style={{ gap: 12 }}>
          <div className="row between">
            <div className="muted" style={{ fontSize: '0.86rem' }}>
              {loading ? 'Đang tải từ PostgreSQL...' : `Chủ đề TOEIC cấp độ ${selectedLevel} · Trang ${deckPage}/${deckTotalPages}`}
            </div>
            <div className="row">
              <button className="btn btn-ghost btn-sm" disabled={deckPage <= 1} onClick={() => setDeckPage(p => p - 1)}>
                ← Trước
              </button>
              <button
                className="btn btn-ghost btn-sm"
                disabled={deckPage >= deckTotalPages}
                onClick={() => setDeckPage(p => p + 1)}
              >
                Sau →
              </button>
            </div>
          </div>

          <div className="grid-3">
            {decks.map(d => (
              <button
                key={d.id}
                className="hub-card"
                style={{ textAlign: 'left', cursor: 'pointer' }}
                onClick={() => {
                  setSelectedDeck(d);
                  setWordPage(1);
                }}
              >
                <div className="row between" style={{ width: '100%' }}>
                  <span className="badge primary">{d.level}</span>
                  <span className="badge neutral">{d.word_count} từ</span>
                </div>
                <h3 style={{ fontSize: '0.98rem' }}>{d.title}</h3>
                <div className="muted" style={{ fontSize: '0.8rem' }}>
                  {d.topic} · Đã thuộc {d.mastered_count}/{d.word_count}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
