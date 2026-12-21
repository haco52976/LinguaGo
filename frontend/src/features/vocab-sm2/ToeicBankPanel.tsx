import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { VocabBookIllustration } from '@/components/common/Illustrations';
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

export function ToeicBankPanel({
  searchQuery,
  userLevel,
  onSummaryLoaded,
}: {
  searchQuery: string;
  userLevel: string;
  onSummaryLoaded?: (data: ToeicSummaryData) => void;
}) {
  const { state, showToast } = useApp();
  const navigate = useNavigate();

  const [summary, setSummary] = useState<ToeicSummaryData | null>(null);
  const [words, setWords] = useState<ToeicVocabItem[]>([]);
  const [wordPage, setWordPage] = useState(1);
  const [wordTotalPages, setWordTotalPages] = useState(1);
  const [wordTotal, setWordTotal] = useState(0);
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
    setWordPage(1);
  }, [trimmedSearch]);

  useEffect(() => {
    if (!trimmedSearch) {
      setWords([]);
      return;
    }
    const t = setTimeout(() => {
      setLoadingWords(true);
      linguagoApi
        .listToeicVocab({ level: 'ALL', q: trimmedSearch, page: wordPage, limit: 20 })
        .then((res) => {
          setWords(res.items);
          setWordTotal(res.pagination.total);
          setWordTotalPages(res.pagination.totalPages);
        })
        .finally(() => setLoadingWords(false));
    }, 180);
    return () => clearTimeout(t);
  }, [trimmedSearch, wordPage]);

  const handleToggleSave = async (w: ToeicVocabItem) => {
    const res = await linguagoApi.toggleSaveToeicVocab(w.id);
    setWords((prev) => prev.map((x) => (x.id === w.id ? { ...x, saved: res.saved } : x)));
    showToast(res.saved ? `Đã lưu "${w.word}" vào sổ tay PostgreSQL!` : `Đã bỏ lưu "${w.word}".`);
  };

  const totalWords = summary?.totals.words ?? 3563;
  const totalMastered = summary?.totals.mastered ?? 0;
  const overallPct = totalWords ? Math.round((totalMastered / totalWords) * 100) : 0;

  return (
    <div className="col" style={{ gap: 18 }}>
      {/* Overall Vocabulary Progress Bar */}
      <div className="card col" style={{ gap: 8 }}>
        <div className="row between">
          <strong>Tiến độ tổng Từ vựng TOEIC (PostgreSQL · {summary?.totals.decks ?? 81} bài)</strong>
          <span>
            {totalMastered.toLocaleString('vi-VN')}/{totalWords.toLocaleString('vi-VN')} từ · <strong>{overallPct}%</strong>
          </span>
        </div>
        <div className="prog-track">
          <div className={`prog-fill ${overallPct === 100 ? 'success' : ''}`} style={{ width: `${overallPct}%` }} />
        </div>
      </div>

      {/* Live Search Results vs Clean 4 Vocab Book Covers Hub */}
      {trimmedSearch ? (
        <div className="col" style={{ gap: 14 }}>
          <div className="row between wrap" style={{ gap: 10 }}>
            <strong style={{ fontSize: '1.02rem' }}>
              Tìm thấy {wordTotal.toLocaleString('vi-VN')} từ khớp &quot;{trimmedSearch}&quot;
            </strong>
            <div className="row" style={{ gap: 8 }}>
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
              Đang tìm trong 3.563 từ TOEIC...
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
                      <span className="badge primary">{w.level}</span>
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
        /* Clean Tier 1 Hub: ONLY 4 Distinct Vocab Book Covers (clicking opens /app/vocab/pg-level/:lv) */
        <div className="col" style={{ gap: 14 }}>
          <div className="row between wrap" style={{ gap: 8 }}>
            <div className="sec-heading">
              Chọn bộ Sổ tay Từ vựng TOEIC (A1–B2 · {summary?.totals.decks ?? 81} bài · {totalWords.toLocaleString('vi-VN')} từ)
            </div>
            <span className="muted" style={{ fontSize: '0.84rem' }}>
              Bấm vào một cuốn Sổ tay để mở danh sách bài học &amp; <strong>Flashcard 3D SM-2</strong>
            </span>
          </div>

          <div className="grid-4">
            {(
              summary?.byLevel || [
                { level: 'A1', decks: 11, words: 521, mastered: 0, saved: 0, due: 521 },
                { level: 'A2', decks: 18, words: 795, mastered: 0, saved: 0, due: 795 },
                { level: 'B1', decks: 25, words: 1061, mastered: 0, saved: 0, due: 1061 },
                { level: 'B2', decks: 27, words: 1186, mastered: 0, saved: 0, due: 1186 },
              ]
            ).map((lv) => {
              const pct = lv.words ? Math.round((lv.mastered / lv.words) * 100) : 0;
              return (
                <button
                  key={lv.level}
                  type="button"
                  className={`book-cover-card ${lv.level === userLevel ? 'active-lv' : ''}`}
                  onClick={() => navigate(`/app/vocab/pg-level/${lv.level}`)}
                >
                  <VocabBookIllustration level={lv.level} />
                  <div className="book-cover-meta">
                    <div className="row between">
                      <strong>Từ vựng TOEIC {lv.level}</strong>
                      <span className="badge primary">{pct}%</span>
                    </div>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>
                      {lv.decks} bài · {lv.mastered}/{lv.words.toLocaleString('vi-VN')} từ thuộc
                    </div>
                    <div className="prog-track">
                      <div className={`prog-fill ${pct === 100 ? 'success' : ''}`} style={{ width: `${pct}%` }} />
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
