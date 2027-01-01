import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@/components/common/Icons';
import { SkeletonCard, SkeletonLine } from '@/components/common/Skeleton';
import { linguagoApi } from '@/services/linguagoApi';
import { createDefaultSTTAdapter, resolveBestSTTAdapter } from '@/services/sttAdapter';
import { playSfx } from '@/utils/learningUtils';

interface ReadingListItem {
  id: number;
  level: string;
  title: string;
  source: string;
  category: string;
  word_count: number;
  duration: string;
}

interface ActiveArticle {
  id: number;
  level: string;
  title: string;
  sentences: string[];
  glossary: Array<{ word: string; ipa: string; meaning: string }>;
}

interface BR04Word {
  word: string;
  spoken: string | null;
  status: 'matched' | 'wrong' | 'missing';
  ok: boolean;
}

interface BR04Score {
  score: number;
  matched: number;
  total: number;
  wrongCount: number;
  missingCount: number;
  words: BR04Word[];
}

interface ParagraphShadowingStudioProps {
  initialLevel: string;
  soundEffects: boolean;
  onBack: () => void;
  showToast: (msg: string) => void;
}

function speakEn(text: string, rate = 1.0) {
  if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore
  }
}

export function ParagraphShadowingStudio({
  initialLevel,
  soundEffects,
  onBack,
  showToast,
}: ParagraphShadowingStudioProps) {
  const [level, setLevel] = useState(initialLevel || 'A2');
  const [search, setSearch] = useState('');
  const [articles, setArticles] = useState<ReadingListItem[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [article, setArticle] = useState<ActiveArticle | null>(null);
  const [loadingArticle, setLoadingArticle] = useState(false);

  // Sentence-level Shadowing & BR-04 states
  const [activeIdx, setActiveIdx] = useState(0);
  const [playRate, setPlayRate] = useState<0.75 | 1.0>(1.0);
  const [recording, setRecording] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [spokenInputs, setSpokenInputs] = useState<Record<number, string>>({});
  const [scores, setScores] = useState<Record<number, BR04Score>>({});
  const [scoring, setScoring] = useState(false);
  const [showManualInput, setShowManualInput] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);

  const adapterRef = useRef(createDefaultSTTAdapter());

  // Resolve best STT Adapter dynamically (Browser Web Speech vs Whisper Server Adapter)
  useEffect(() => {
    let alive = true;
    resolveBestSTTAdapter()
      .then(({ adapter }) => {
        if (!alive) return;
        adapterRef.current = adapter;
      })
      .catch(() => {});
    return () => {
      alive = false;
      adapterRef.current.stop();
    };
  }, []);

  // Load articles from PostgreSQL Reading Bank (176 articles)
  useEffect(() => {
    let alive = true;
    setLoadingList(true);
    linguagoApi
      .listReadingArticles({
        level: level === 'ALL' ? '' : level,
        q: search.trim(),
        page: 1,
        limit: 30,
      })
      .then(res => {
        if (!alive) return;
        const raw = res.items || [];
        // Prefer complete passages (CEFR graded & Part 7) over Part 6 cloze blanks
        const clean = raw.filter(x => x.source !== 'toeic_part6');
        const items = clean.length ? clean : raw;
        setArticles(items);
        if (items.length > 0 && (!selectedId || !items.some(x => x.id === selectedId))) {
          setSelectedId(items[0].id);
        }
      })
      .catch(() => showToast('Không thể tải danh sách đoạn văn luyện nói.'))
      .finally(() => {
        if (alive) setLoadingList(false);
      });
    return () => {
      alive = false;
    };
  }, [level, search]);

  // Load full paragraph & sentences when selectedId changes
  useEffect(() => {
    if (!selectedId) return;
    let alive = true;
    setLoadingArticle(true);
    linguagoApi
      .getReadingArticle(selectedId)
      .then(res => {
        if (!alive) return;
        const sents = (res.content.sentences || [])
          .map(s => s.trim())
          .filter(s => s.length >= 8)
          .slice(0, 12);
        setArticle({
          id: res.id,
          level: res.level,
          title: res.title,
          sentences: sents.length ? sents : [res.content.passage.slice(0, 180)],
          glossary: res.content.glossary || [],
        });
        setActiveIdx(0);
        setSpokenInputs({});
        setScores({});
        setInterimText('');
      })
      .catch(() => showToast('Không thể tải chi tiết đoạn văn.'))
      .finally(() => {
        if (alive) setLoadingArticle(false);
      });
    return () => {
      alive = false;
    };
  }, [selectedId]);

  const sentences = article?.sentences || [];
  const currentSentence = sentences[activeIdx] || '';
  const currentSpoken = spokenInputs[activeIdx] || '';
  const currentScore = scores[activeIdx] || null;

  const passedCount = useMemo(
    () => Object.values(scores).filter(s => s.score >= 80).length,
    [scores]
  );

  const avgScore = useMemo(() => {
    const vals = Object.values(scores);
    if (!vals.length) return null;
    return Math.round(vals.reduce((a, b) => a + b.score, 0) / vals.length);
  }, [scores]);

  const wordsToFix = useMemo(() => {
    if (!currentScore) return [];
    return currentScore.words.filter(w => w.status !== 'matched');
  }, [currentScore]);

  const runScore = async (spokenText: string) => {
    const clean = spokenText.trim();
    if (!clean || !currentSentence) return;
    setScoring(true);
    try {
      const res = await linguagoApi.scorePronunciationBR04({
        targetText: currentSentence,
        spokenText: clean,
      });
      setScores(prev => ({ ...prev, [activeIdx]: res }));
      playSfx(res.score >= 80 ? 'ok' : 'err', soundEffects);
    } catch {
      showToast('Không thể chấm điểm phát âm lúc này.');
    } finally {
      setScoring(false);
    }
  };

  const handleToggleRecord = () => {
    const adapter = adapterRef.current;
    if (recording) {
      adapter.stop();
      setRecording(false);
      return;
    }
    setInterimText('');
    setMicError(null);
    setRecording(true);
    adapter.start({
      onInterim: txt => setInterimText(txt),
      onFinal: txt => {
        setInterimText('');
        setMicError(null);
        setSpokenInputs(prev => ({ ...prev, [activeIdx]: txt }));
        void runScore(txt);
      },
      onError: msg => {
        setRecording(false);
        setMicError(msg);
        setShowManualInput(true);
        showToast(msg);
      },
      onEnd: () => setRecording(false),
    });
  };

  const scoreColor =
    !currentScore
      ? 'var(--color-brand-primary)'
      : currentScore.score >= 80
        ? '#16A34A'
        : currentScore.score >= 60
          ? '#D97706'
          : '#DC2626';

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* Top Breadcrumb + Article Selector Strip */}
      <div className="card col" style={{ gap: 12, padding: '14px 18px' }}>
        <div className="row between" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div className="breadcrumb">
            <button onClick={onBack}>
              <Icon name="arrowLeft" size={14} /> Hub Nghe &amp; Nói
            </button>
            <span>/</span>
            <strong>Shadowing theo Đoạn văn</strong>
          </div>
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            <div className="pill-group">
              {['A1', 'A2', 'B1', 'B2'].map(lv => (
                <button key={lv} className={`pill-opt ${level === lv ? 'active' : ''}`} onClick={() => setLevel(lv)}>
                  {lv}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Horizontal Article Switcher from 176 PG Readings */}
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <input
            className="input"
            style={{ maxWidth: 240, minHeight: 36, padding: '6px 12px', fontSize: '0.84rem' }}
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Tìm chủ đề đoạn văn..."
          />
          <div className="sp-article-pills">
            {loadingList ? (
              <SkeletonLine width="260px" height={28} />
            ) : (
              articles.slice(0, 6).map(art => {
                const cleanTitle = art.title.replace(/^(?:CEFR\s+[A-Z]\d|Part\s+[67])\s*#\d+\s*·\s*/i, '').trim();
                return (
                <button
                  key={art.id}
                  type="button"
                  className={`pill-opt ${selectedId === art.id ? 'active' : ''}`}
                  onClick={() => setSelectedId(art.id)}
                >
                  {cleanTitle.length > 32 ? `${cleanTitle.slice(0, 32)}…` : cleanTitle}
                </button>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* MAIN 2-COLUMN SHADOWING STUDIO (65% / 35%) */}
      {loadingArticle || !article ? (
        <SkeletonCard rows={5} />
      ) : (
        <div className="sp-studio">
          {/* LEFT COLUMN: FULL CONTEXT PARAGRAPH + RECORDING STUDIO + BR-04 WORD DIFF */}
          <div className="col" style={{ gap: 14 }}>
            <div className="card col" style={{ gap: 14, padding: 20 }}>
              <div className="row between" style={{ flexWrap: 'wrap', gap: 8 }}>
                <div className="row" style={{ gap: 8 }}>
                  <span className="badge primary">{article.level}</span>
                  <strong style={{ fontSize: '1.05rem' }}>
                    {article.title.replace(/^(?:CEFR\s+[A-Z]\d|Part\s+[67])\s*#\d+\s*·\s*/i, '').trim()}
                  </strong>
                </div>
                <span className="badge success">
                  Đạt {passedCount}/{sentences.length} câu
                </span>
              </div>

              {/* Full Context Paragraph — click any sentence to shadow it */}
              <div className="sp-paragraph-box">
                {sentences.map((sent, idx) => {
                  const isActive = idx === activeIdx;
                  const sc = scores[idx];
                  const isPassed = sc && sc.score >= 80;
                  return (
                    <span
                      key={idx}
                      role="button"
                      tabIndex={0}
                      className={`sp-sent-span ${isActive ? 'active' : ''} ${isPassed ? 'passed' : ''}`}
                      onClick={() => setActiveIdx(idx)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') setActiveIdx(idx);
                      }}
                    >
                      {isPassed && <span className="sp-sent-check">✓ </span>}
                      {sent}{' '}
                    </span>
                  );
                })}
              </div>

              {/* Active Sentence Focus Card + Audio & Mic Controls */}
              <div className="sp-focus-box">
                <div className="row between" style={{ flexWrap: 'wrap', gap: 8 }}>
                  <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                    CÂU ĐANG LUYỆN ({activeIdx + 1}/{sentences.length})
                  </span>
                  <div className="row" style={{ gap: 6 }}>
                    <button
                      type="button"
                      className={`pill-opt ${playRate === 0.75 ? 'active' : ''}`}
                      onClick={() => setPlayRate(0.75)}
                    >
                      0.75x Chậm
                    </button>
                    <button
                      type="button"
                      className={`pill-opt ${playRate === 1.0 ? 'active' : ''}`}
                      onClick={() => setPlayRate(1.0)}
                    >
                      1.0x Chuẩn
                    </button>
                  </div>
                </div>

                {/* Either raw sentence OR BR-04 3-Color Interactive Diff */}
                {currentScore ? (
                  <div className="sp-br04-line" aria-label="Kết quả đối chiếu phát âm từng từ">
                    {currentScore.words.map((w, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`sp-word-chip ${w.status}`}
                        title={
                          w.status === 'matched'
                            ? 'Phát âm khớp chuẩn — bấm để nghe lại'
                            : w.status === 'wrong'
                              ? `Bạn đọc: "${w.spoken}" — bấm để nghe phát âm chậm 0.7x`
                              : 'Bỏ sót từ này — bấm để nghe phát âm chậm 0.7x'
                        }
                        onClick={() => speakEn(w.word.replace(/[^A-Za-z'-]/g, ''), 0.7)}
                      >
                        {w.word}
                        {w.status === 'wrong' && w.spoken && (
                          <span className="sp-word-sub">({w.spoken})</span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="sp-target-text">{currentSentence}</div>
                )}

                {/* Action Controls + Waveform */}
                <div className="row between sp-thumb-bar" style={{ flexWrap: 'wrap', gap: 10, paddingTop: 6 }}>
                  <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => speakEn(currentSentence, playRate)}
                    >
                      <Icon name="volume" size={15} /> Nghe câu mẫu ({playRate}x)
                    </button>
                    <button
                      type="button"
                      className={`btn ${recording ? 'btn-danger' : 'btn-primary'} btn-sm thumb-mic`}
                      aria-pressed={recording}
                      onClick={handleToggleRecord}
                    >
                      <Icon name="mic" size={15} /> {recording ? 'Dừng thu âm' : 'Bấm để đọc (Mic)'}
                    </button>
                    {recording && (
                      <div className="sp-waveform" aria-label="Đang thu âm">
                        <span /><span /><span /><span /><span />
                      </div>
                    )}
                  </div>

                  <div className="row" style={{ gap: 6 }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm thumb-desktop-only"
                      onClick={() => setShowManualInput(v => !v)}
                    >
                      {showManualInput ? 'Ẩn ô nhập tay' : 'Nhập tay dự phòng'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={activeIdx >= sentences.length - 1}
                      onClick={() => setActiveIdx(i => Math.min(sentences.length - 1, i + 1))}
                    >
                      Câu tiếp →
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-ghost btn-sm thumb-mobile-only"
                  onClick={() => setShowManualInput(v => !v)}
                >
                  {showManualInput ? 'Ẩn ô nhập tay' : 'Nhập tay dự phòng'}
                </button>

                {micError && (
                  <div
                    role="alert"
                    className="row between"
                    style={{
                      gap: 10,
                      padding: '10px 14px',
                      borderRadius: 12,
                      background: 'var(--color-status-warning-soft)',
                      border: '1px solid var(--color-status-warning)',
                      color: 'var(--color-status-warning-text)',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                    }}
                  >
                    <span>🎙️ {micError}</span>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ minHeight: 28, padding: '2px 8px' }}
                      onClick={() => setMicError(null)}
                    >
                      Đóng
                    </button>
                  </div>
                )}

                {interimText && (
                  <div className="muted" style={{ fontSize: '0.84rem', fontStyle: 'italic' }}>
                    Đang nghe: &ldquo;{interimText}&rdquo;...
                  </div>
                )}

                {showManualInput && (
                  <div className="row" style={{ gap: 8, paddingTop: 4 }}>
                    <input
                      className="input sp-manual-input"
                      style={{ flex: 1 }}
                      value={currentSpoken}
                      onChange={e => setSpokenInputs(prev => ({ ...prev, [activeIdx]: e.target.value }))}
                      placeholder="Nhập câu bạn vừa đọc để kiểm tra phát âm..."
                    />
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={scoring || !currentSpoken.trim()}
                      onClick={() => void runScore(currentSpoken)}
                    >
                      {scoring ? 'Đang chấm...' : 'Chấm phát âm'}
                    </button>
                  </div>
                )}

                <div className="muted" style={{ fontSize: '0.76rem' }}>
                  🔒 Âm thanh xử lý riêng tư trên trình duyệt, không lưu trữ tệp ghi âm của bạn. Bấm vào bất kỳ từ đỏ/vàng nào để nghe đọc chậm 0.7x.
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: SCORE RING + WORDS TO FIX + GLOSSARY */}
          <div className="col" style={{ gap: 14 }}>
            <div className="card col" style={{ gap: 14, padding: 18 }}>
              <div className="row between">
                <strong style={{ fontSize: '0.96rem' }}>Đánh giá phát âm</strong>
                {avgScore !== null && <span className="badge primary">TB đoạn: {avgScore}/100</span>}
              </div>

              {/* Circular Score Gauge */}
              <div className="sp-score-wrap" role="status" aria-live="polite">
                <div
                  className="sp-score-ring"
                  style={{
                    borderColor: scoreColor,
                    color: scoreColor,
                  }}
                >
                  <span className="sp-score-num">{currentScore ? currentScore.score : '--'}</span>
                  <span className="sp-score-den">/100</span>
                </div>
                <div className="col" style={{ gap: 4, flex: 1 }}>
                  <strong>
                    {!currentScore
                      ? 'Chưa chấm câu này'
                      : currentScore.score >= 80
                        ? 'Phát âm rất tốt!'
                        : currentScore.score >= 60
                          ? 'Khá ổn — sửa vài từ dưới'
                          : 'Cần luyện chậm lại'}
                  </strong>
                  {currentScore ? (
                    <div className="row" style={{ gap: 6, flexWrap: 'wrap', fontSize: '0.78rem' }}>
                      <span className="badge success">Khớp {currentScore.matched}/{currentScore.total}</span>
                      {currentScore.wrongCount > 0 && (
                        <span className="badge danger">Sai {currentScore.wrongCount}</span>
                      )}
                      {currentScore.missingCount > 0 && (
                        <span className="badge warning">Thiếu {currentScore.missingCount}</span>
                      )}
                    </div>
                  ) : (
                    <span className="muted" style={{ fontSize: '0.82rem' }}>
                      Bấm <strong>Nghe câu mẫu</strong> rồi bấm <strong>Mic</strong> đọc theo để chấm điểm 0–100.
                    </span>
                  )}
                </div>
              </div>

              {/* Words to Fix List */}
              {wordsToFix.length > 0 && (
                <div className="col" style={{ gap: 8 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                    TỪ CẦN SỬA (Bấm loa nghe chậm 0.7x)
                  </div>
                  <div className="col" style={{ gap: 6 }}>
                    {wordsToFix.slice(0, 6).map((w, idx) => (
                      <div key={idx} className="sp-fix-row">
                        <div>
                          <strong style={{ color: w.status === 'wrong' ? '#DC2626' : '#D97706' }}>
                            {w.word}
                          </strong>
                          <span className="muted" style={{ fontSize: '0.8rem', marginLeft: 8 }}>
                            {w.status === 'wrong' ? `Bạn đọc: "${w.spoken}"` : 'Bỏ sót chưa đọc'}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ minHeight: 30, padding: '3px 9px' }}
                          onClick={() => speakEn(w.word.replace(/[^A-Za-z'-]/g, ''), 0.7)}
                        >
                          <Icon name="volume" size={13} /> 0.7x
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Glossary & IPA from this Reading Article */}
              {article.glossary.length > 0 && (
                <div className="col" style={{ gap: 8, paddingTop: 8, borderTop: '1px solid var(--color-border-default)' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                    TỪ KHÓA &amp; PHIÊN ÂM IPA TRONG BÀI
                  </div>
                  <div className="col" style={{ gap: 6 }}>
                    {article.glossary.slice(0, 4).map((g, idx) => (
                      <div key={idx} className="sp-fix-row">
                        <div className="col" style={{ gap: 1 }}>
                          <span>
                            <strong>{g.word}</strong>{' '}
                            <span className="ipa-text muted" style={{ fontSize: '0.8rem' }}>
                              {g.ipa}
                            </span>
                          </span>
                          <span className="muted" style={{ fontSize: '0.8rem' }}>{g.meaning}</span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ minHeight: 30, padding: '3px 8px' }}
                          onClick={() => speakEn(g.word, 0.8)}
                        >
                          <Icon name="volume" size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
