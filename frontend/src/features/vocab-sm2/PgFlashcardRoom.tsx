import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { GogoMascot } from '@/components/common/Illustrations';
import { SkeletonCard } from '@/components/common/Skeleton';
import { linguagoApi } from '@/services/linguagoApi';
import { playSfx, previewSM2Labels, speakText } from '@/utils/learningUtils';

interface PgWordCard {
  id: number;
  deck_id: number;
  deck_title: string;
  level: string;
  topic: string;
  word: string;
  ipa: string;
  meaning: string;
  example: string;
  audio_url?: string | null;
  ef: number;
  n: number;
  iv: number;
  saved: boolean;
  due: boolean;
  mastered: boolean;
}

interface SiblingDeck {
  id: number;
  title: string;
  level: string;
  topic: string;
  word_count: number;
}

export function PgFlashcardRoom({
  pgMode,
  pgDeckId,
  levelParam,
}: {
  pgMode: 'deck' | 'due' | 'saved';
  pgDeckId: number | null;
  levelParam: string;
}) {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();

  const [allWords, setAllWords] = useState<PgWordCard[]>([]);
  const [siblingDecks, setSiblingDecks] = useState<SiblingDeck[]>([]);
  const [loading, setLoading] = useState(true);

  const [sessionLimit, setSessionLimit] = useState<'20' | 'all'>('20');
  const [queue, setQueue] = useState<PgWordCard[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [fcMode, setFcMode] = useState<'sm2' | 'quick'>('sm2');
  const [cardContent, setCardContent] = useState<'word' | 'example'>('word');
  const [dir, setDir] = useState<'en-vi' | 'vi-en'>('en-vi');
  const [focusMode, setFocusMode] = useState(false);
  const [showList, setShowList] = useState(false);
  const [knownCount, setKnownCount] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const [done, setDone] = useState(false);
  // Vuốt cảm ứng: dx là độ lệch ngang đang kéo, swipedRef chặn click lật thẻ ngay sau khi vuốt
  const [dragX, setDragX] = useState(0);
  const touchRef = useRef<{ x: number; y: number; locked: boolean } | null>(null);
  const swipedRef = useRef(false);

  const buildQueue = (source: PgWordCard[], limitMode: '20' | 'all') => {
    // Prioritize due words first so learners study unmastered words first
    const ordered = [...source].sort((a, b) => Number(b.due) - Number(a.due));
    return limitMode === '20' ? ordered.slice(0, 20) : ordered;
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    setDone(false);
    setFlipped(false);
    setIdx(0);
    setKnownCount(0);
    setRetryCount(0);

    const params =
      pgMode === 'deck' && pgDeckId
        ? { deckId: pgDeckId, page: 1, limit: 80 }
        : pgMode === 'saved'
        ? { filter: 'saved', page: 1, limit: 60 }
        : { level: levelParam || 'ALL', filter: 'due', page: 1, limit: 40 };

    linguagoApi
      .listToeicVocab(params)
      .then((res) => {
        if (!active) return;
        const loaded = res.items as PgWordCard[];
        setAllWords(loaded);
        setQueue(buildQueue(loaded, sessionLimit));
        const deckLevel = loaded[0]?.level || levelParam || 'A2';
        return linguagoApi.listToeicDecks({ level: deckLevel, page: 1, limit: 12 });
      })
      .then((dRes) => {
        if (active && dRes) setSiblingDecks(dRes.items);
      })
      .catch(() => {
        if (active) showToast('Không thể tải bộ thẻ từ vựng.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pgMode, pgDeckId, levelParam]);

  const handleSessionLimitChange = (next: '20' | 'all') => {
    setSessionLimit(next);
    setQueue(buildQueue(allWords, next));
    setIdx(0);
    setFlipped(false);
    setKnownCount(0);
    setRetryCount(0);
    setDone(false);
  };

  const cur = queue[idx];

  const playWordAudio = (card: PgWordCard) => {
    if (card.audio_url) {
      const a = new Audio(card.audio_url);
      a.play().catch(() => speakText(card.word, state?.settings));
    } else {
      speakText(card.word, state?.settings);
    }
  };

  const handleToggleSave = async (card: PgWordCard) => {
    const res = await linguagoApi.toggleSaveToeicVocab(card.id);
    setQueue((prev) => prev.map((x) => (x.id === card.id ? { ...x, saved: res.saved } : x)));
    setAllWords((prev) => prev.map((x) => (x.id === card.id ? { ...x, saved: res.saved } : x)));
    showToast(res.saved ? `Đã lưu "${card.word}" vào sổ tay từ vựng.` : `Đã bỏ lưu "${card.word}".`);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchRef.current = { x: t.clientX, y: t.clientY, locked: false };
    swipedRef.current = false;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const st = touchRef.current;
    if (!st) return;
    const t = e.touches[0];
    const dx = t.clientX - st.x;
    const dy = t.clientY - st.y;
    // Vuốt dọc là cuộn trang, không phải vuốt thẻ
    if (!st.locked && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
      touchRef.current = null;
      setDragX(0);
      return;
    }
    if (Math.abs(dx) > 8) st.locked = true;
    if (st.locked) setDragX(Math.max(-160, Math.min(160, dx)));
  };
  const onTouchEnd = () => {
    const dx = dragX;
    touchRef.current = null;
    setDragX(0);
    if (Math.abs(dx) < 90) return;
    swipedRef.current = true;
    if (!flipped) {
      setFlipped(true);
      return;
    }
    void handleRate(dx < 0 ? 1 : 4);
  };

  const handleRate = async (q: 1 | 3 | 4 | 5) => {
    if (!cur || !flipped) {
      showToast('Hãy lật mặt sau để kiểm tra đáp án trước khi đánh giá thẻ.');
      return;
    }
    const res = await linguagoApi.rateToeicVocab(cur.id, q);
    playSfx(q === 1 ? 'err' : 'ok', state?.settings.soundEffects ?? true);

    const updatedCard: PgWordCard = {
      ...cur,
      ef: res.ef,
      n: res.n,
      iv: res.iv,
      due: q === 1,
      mastered: res.iv >= 3,
    };
    setAllWords((prev) => prev.map((x) => (x.id === cur.id ? updatedCard : x)));

    let nextQueue = queue.map((x, i) => (i === idx ? updatedCard : x));
    if (q === 1) {
      nextQueue = [...nextQueue, updatedCard];
      setQueue(nextQueue);
      setRetryCount((c) => c + 1);
      showToast(`"${cur.word}" sẽ lặp lại trong phiên này (< 1 phút).`);
    } else {
      setQueue(nextQueue);
      setKnownCount((c) => c + 1);
    }

    setFlipped(false);
    if (idx + 1 >= nextQueue.length) {
      setDone(true);
    } else {
      setIdx((i) => i + 1);
    }
  };

  // Keyboard shortcuts: Space (flip), 1-4 (SM-2), Z/X (quick), C (save), R (audio), Arrows
  useEffect(() => {
    if (loading || done || !cur || showList) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        playWordAudio(cur);
      } else if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        handleToggleSave(cur);
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        e.preventDefault();
        setIdx((i) => i - 1);
        setFlipped(false);
      } else if (e.key === 'ArrowRight' && idx + 1 < queue.length) {
        e.preventDefault();
        setIdx((i) => i + 1);
        setFlipped(false);
      } else if (flipped) {
        if (fcMode === 'sm2') {
          if (e.key === '1') handleRate(1);
          else if (e.key === '2') handleRate(3);
          else if (e.key === '3') handleRate(4);
          else if (e.key === '4') handleRate(5);
        } else {
          if (e.key.toLowerCase() === 'x') handleRate(1);
          else if (e.key.toLowerCase() === 'z') handleRate(4);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [loading, done, cur, flipped, fcMode, idx, queue.length, showList]);

  if (!state) return null;
  const s = state;

  const deckTitle =
    pgMode === 'due'
      ? `Ôn từ TOEIC đến hạn (${levelParam || 'A1–B2'})`
      : pgMode === 'saved'
      ? 'Sổ tay từ TOEIC đã lưu'
      : allWords[0]?.deck_title || 'Bộ từ vựng TOEIC';
  const deckLevel = allWords[0]?.level || levelParam || 'A2';

  const isFrontEn = dir === 'en-vi';
  const sm2Lbl = cur
    ? previewSM2Labels({ ef: cur.ef, n: cur.n, iv: cur.iv } as never)
    : { 1: '< 1 phút', 3: '1 ngày', 4: '3 ngày', 5: '6 ngày' };
  const totalEval = knownCount + retryCount;
  const retentionPct = totalEval ? Math.round((knownCount / totalEval) * 100) : 100;
  const friendlyMemory = cur
    ? cur.n === 0
      ? 'Từ mới · Chưa ôn'
      : `Đã ôn ${cur.n} lần · Chu kỳ ${cur.iv} ngày`
    : '';

  const splitEx = (raw: string) => {
    const parts = (raw || '').split(' — ');
    return { en: parts[0] || '', vi: parts.slice(1).join(' — ') };
  };

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="breadcrumb">
          <button type="button" onClick={() => navigate('/app/vocab')}>
            <Icon name="arrowLeft" size={14} /> Sổ tay Từ vựng
          </button>
          <span>/</span>
          <button type="button" onClick={() => navigate(`/app/vocab/pg-level/${deckLevel}`)}>
            TOEIC {deckLevel}
          </button>
          <span>/</span>
          <strong>{deckTitle}</strong>
        </div>

        <div className="row wrap" style={{ gap: 8 }}>
          {allWords.length > 20 && (
            <div className="pill-group">
              <button
                type="button"
                className={`pill-opt ${sessionLimit === '20' ? 'active' : ''}`}
                onClick={() => handleSessionLimitChange('20')}
              >
                Phiên 20 thẻ
              </button>
              <button
                type="button"
                className={`pill-opt ${sessionLimit === 'all' ? 'active' : ''}`}
                onClick={() => handleSessionLimitChange('all')}
              >
                Cả bài ({allWords.length} từ)
              </button>
            </div>
          )}
          <div className="pill-group">
            <button
              type="button"
              className={`pill-opt ${fcMode === 'sm2' ? 'active' : ''}`}
              onClick={() => setFcMode('sm2')}
            >
              Ôn tập thông minh (4 mức)
            </button>
            <button
              type="button"
              className={`pill-opt ${fcMode === 'quick' ? 'active' : ''}`}
              onClick={() => setFcMode('quick')}
            >
              Học nhanh
            </button>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowList((v) => !v)}
          >
            {showList ? 'Quay lại Flashcard 3D' : `Xem danh sách (${allWords.length})`}
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={async () => {
              const res = await linguagoApi.updateSettings({ showIPA: !s.settings.showIPA });
              setState(res.state);
            }}
          >
            <Icon name="eye" size={15} /> {s.settings.showIPA ? 'Ẩn IPA' : 'Hiện IPA'}
          </button>
          {!showList && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFocusMode((f) => !f)}>
              <Icon name="expand" size={15} /> {focusMode ? 'Hiện cột bài học' : 'Tập trung'}
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <SkeletonCard rows={4} />
      ) : showList ? (
        <div className="grid-2">
          {allWords.map((w) => {
            const ex = splitEx(w.example);
            return (
              <div key={w.id} className="card col" style={{ gap: 6, padding: '14px 16px' }}>
                <div className="row between">
                  <div className="row wrap" style={{ gap: 6 }}>
                    <strong style={{ fontSize: '1.05rem' }}>{w.word}</strong>
                    {w.ipa && <span className="mono muted" style={{ fontSize: '0.82rem' }}>{w.ipa}</span>}
                    {w.mastered ? (
                      <span className="badge success">Đã thuộc</span>
                    ) : (
                      <span className="badge warning">Cần ôn</span>
                    )}
                  </div>
                  <div className="row" style={{ gap: 4 }}>
                    <button type="button" className="btn btn-ghost btn-icon" onClick={() => playWordAudio(w)}>
                      <Icon name="volume" size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-icon"
                      style={{ color: w.saved ? '#F59E0B' : 'inherit' }}
                      onClick={() => handleToggleSave(w)}
                    >
                      <Icon name={w.saved ? 'starFill' : 'star'} size={16} />
                    </button>
                  </div>
                </div>
                <div style={{ fontWeight: 600, color: 'var(--color-brand-primary)' }}>{w.meaning}</div>
                {ex.en && <div className="muted" style={{ fontSize: '0.82rem' }}>{ex.en}</div>}
                {ex.vi && <div className="muted" style={{ fontSize: '0.8rem' }}>{ex.vi}</div>}
              </div>
            );
          })}
        </div>
      ) : (
        <div className={focusMode ? 'col' : 'split-vocab'}>
          {!queue.length ? (
            <div className="card col" style={{ padding: '36px 28px', textAlign: 'center', alignItems: 'center', gap: 12 }}>
              <GogoMascot variant="empty" size={76} />
              <h2>Không có thẻ nào trong danh sách này!</h2>
              <button type="button" className="btn btn-primary" onClick={() => navigate('/app/vocab')}>
                Quay về Kho TOEIC
              </button>
            </div>
          ) : done ? (
            <div className="fc-shell" style={{ padding: '36px 28px', textAlign: 'center' }}>
              <GogoMascot variant="celebrate" size={80} />
              <h2 style={{ marginTop: 8, color: '#fff' }}>Hoàn thành phiên Flashcard 3D!</h2>
              <p style={{ color: '#94A3B8', marginTop: 6 }}>
                Tiến độ ôn tập và hoạt động học ngày hôm nay đã được lưu lại.
              </p>
              <div className="row" style={{ justifyContent: 'center', margin: '20px 0' }}>
                <span className="badge primary">Tỷ lệ nhớ: {retentionPct}%</span>
                <span className="badge success">Đã thuộc: {knownCount} lượt</span>
                <span className="badge warning">Ôn lại trong phiên: {retryCount} lượt</span>
              </div>
              <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleSessionLimitChange(sessionLimit)}
                >
                  <Icon name="refresh" size={16} /> Học phiên tiếp theo
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => navigate('/app/vocab')}>
                  Chọn bài khác
                </button>
              </div>
            </div>
          ) : cur ? (
            <div className="fc-shell">
              <div className="fc-stage">
                <div className="row between" style={{ width: '100%' }}>
                  <div className="row">
                    <span className="badge" style={{ background: '#263452', color: '#93C5FD' }}>
                      {flipped ? 'Mặt sau · Nghĩa & Ví dụ' : 'Mặt trước · Chạm thẻ để lật 3D'}
                    </span>
                    <span
                      style={{ fontSize: '0.8rem', color: '#CBD5E1' }}
                      title={`Lịch ôn tập thông minh: Độ dễ ${cur.ef} · ${cur.n} lượt nhớ · Lặp lại sau ${cur.iv} ngày`}
                    >
                      {friendlyMemory} ⓘ
                    </span>
                  </div>
                  <div className="row">
                    <button
                      type="button"
                      className="btn btn-icon"
                      style={{ background: '#263452', color: cur.saved ? '#FBBF24' : '#94A3B8' }}
                      title="Lưu vào sổ tay (C)"
                      onClick={() => handleToggleSave(cur)}
                    >
                      <Icon name={cur.saved ? 'starFill' : 'star'} size={18} />
                    </button>
                    {(isFrontEn || flipped) && (
                      <button
                        type="button"
                        className="btn btn-icon"
                        style={{ background: '#263452', color: '#E2E8F0' }}
                        title="Nghe phát âm (R)"
                        onClick={() => playWordAudio(cur)}
                      >
                        <Icon name="volume" size={18} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="row between" style={{ width: '100%', margin: '16px 0', gap: 14 }}>
                  <button
                    type="button"
                    className="fc-arrow"
                    disabled={idx === 0}
                    onClick={() => {
                      setIdx((i) => i - 1);
                      setFlipped(false);
                    }}
                  >
                    <Icon name="chevLeft" size={20} />
                  </button>

                  <div
                    className="flip3d-scene flip3d-sm2"
                    style={{
                      flex: 1,
                      touchAction: 'pan-y',
                      transform: dragX ? `translateX(${dragX}px) rotate(${dragX / 14}deg)` : undefined,
                      transition: dragX ? 'none' : 'transform 0.22s ease',
                    }}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                    onTouchCancel={onTouchEnd}
                  >
                    {dragX !== 0 && flipped && (
                      <span className={`fc-swipe-hint ${dragX < 0 ? 'left' : 'right'}`} aria-hidden="true">
                        {dragX < 0 ? '✗ Quên' : '✓ Tốt'}
                      </span>
                    )}
                    <div
                      className={`flip3d-card ${flipped ? 'is-flipped' : ''}`}
                      role="button"
                      tabIndex={0}
                      aria-label="Lật thẻ từ vựng"
                      onClick={() => {
                        if (swipedRef.current) {
                          swipedRef.current = false;
                          return;
                        }
                        setFlipped((f) => !f);
                      }}
                    >
                      <div className="flip3d-face flip3d-front">
                        {cardContent === 'word' ? (
                          <>
                            <div style={{ fontSize: 'clamp(1.9rem,4vw,2.7rem)', fontWeight: 800, color: '#fff' }}>
                              {isFrontEn ? cur.word : cur.meaning}
                            </div>
                            {isFrontEn && s.settings.showIPA && cur.ipa && (
                              <div className="mono" style={{ color: '#93C5FD', fontSize: '1.05rem', marginTop: 6 }}>
                                {cur.ipa}
                              </div>
                            )}
                            <div style={{ marginTop: 10 }}>
                              <span className="badge" style={{ background: '#263452', color: '#CBD5E1' }}>
                                {cur.topic} · {cur.level}
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
                            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', maxWidth: 520, margin: '0 auto' }}>
                              &quot;{isFrontEn ? splitEx(cur.example).en || cur.word : splitEx(cur.example).vi || cur.meaning}&quot;
                            </div>
                            {isFrontEn && (
                              <div style={{ color: '#94A3B8', fontSize: '0.84rem', marginTop: 8 }}>
                                Từ trọng tâm: <strong style={{ color: '#38BDF8' }}>{cur.word}</strong>
                              </div>
                            )}
                          </>
                        )}
                        <div style={{ color: '#94A3B8', fontSize: '0.82rem', marginTop: 18 }}>
                          Chạm thẻ hoặc nhấn <strong style={{ color: '#E2E8F0' }}>Space</strong> để lật 3D ↻
                        </div>
                      </div>

                      <div className="flip3d-face flip3d-back">
                        <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#fff' }}>{cur.word}</div>
                        {s.settings.showIPA && cur.ipa && (
                          <div className="mono" style={{ color: '#93C5FD', fontSize: '0.95rem', marginTop: 2 }}>
                            {cur.ipa}
                          </div>
                        )}
                        <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#38BDF8', marginTop: 10 }}>
                          {cur.meaning}
                        </div>
                        {cur.example && (
                          <div
                            style={{
                              margin: '14px auto 0',
                              width: '100%',
                              maxWidth: 540,
                              background: 'rgba(15,23,42,0.55)',
                              borderRadius: 12,
                              padding: '12px 16px',
                              textAlign: 'left',
                            }}
                          >
                            <div className="row between" style={{ gap: 8 }}>
                              <strong style={{ color: '#F8FAFC', fontSize: '0.92rem' }}>
                                {splitEx(cur.example).en}
                              </strong>
                              <button
                                type="button"
                                className="btn btn-icon"
                                style={{ width: 34, height: 34, background: '#263452', color: '#E2E8F0' }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speakText(splitEx(cur.example).en, s.settings);
                                }}
                              >
                                <Icon name="volume" size={15} />
                              </button>
                            </div>
                            {s.settings.showVi && splitEx(cur.example).vi && (
                              <div style={{ color: '#94A3B8', fontSize: '0.84rem', marginTop: 4 }}>
                                {splitEx(cur.example).vi}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="fc-arrow"
                    disabled={idx + 1 >= queue.length}
                    onClick={() => {
                      setIdx((i) => i + 1);
                      setFlipped(false);
                    }}
                  >
                    <Icon name="chevRight" size={20} />
                  </button>
                </div>

                {!flipped ? (
                  <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: 6 }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ minWidth: 220 }}
                      onClick={() => setFlipped(true)}
                    >
                      Lật thẻ xem đáp án (Space)
                    </button>
                  </div>
                ) : (
                  <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: 6 }}>
                    {fcMode === 'sm2' ? (
                      <div className="sm2-bar">
                        <button type="button" className="sm2-btn q1" onClick={() => handleRate(1)}>
                          <span>1 · Quên</span>
                          <small>{sm2Lbl[1]} (lặp lại)</small>
                        </button>
                        <button type="button" className="sm2-btn q3" onClick={() => handleRate(3)}>
                          <span>2 · Khó</span>
                          <small>{sm2Lbl[3]}</small>
                        </button>
                        <button type="button" className="sm2-btn q4" onClick={() => handleRate(4)}>
                          <span>3 · Tốt</span>
                          <small>{sm2Lbl[4]}</small>
                        </button>
                        <button type="button" className="sm2-btn q5" onClick={() => handleRate(5)}>
                          <span>4 · Dễ</span>
                          <small>{sm2Lbl[5]}</small>
                        </button>
                      </div>
                    ) : (
                      <div className="row" style={{ gap: 16 }}>
                        <button
                          type="button"
                          className="fc-x-btn"
                          style={{ width: 'auto', padding: '0 20px', gap: 8, display: 'inline-flex' }}
                          onClick={() => handleRate(1)}
                        >
                          <Icon name="x" size={20} /> <span style={{ fontSize: '0.92rem' }}>Chưa nhớ (X)</span>
                        </button>
                        <button
                          type="button"
                          className="fc-ok-btn"
                          style={{ width: 'auto', padding: '0 20px', gap: 8, display: 'inline-flex' }}
                          onClick={() => handleRate(4)}
                        >
                          <Icon name="check" size={20} /> <span style={{ fontSize: '0.92rem' }}>Đã nhớ (Z)</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="fc-shortcut-bar" aria-hidden="true">
                Phím tắt: <kbd>Space</kbd> lật 3D · <kbd>1</kbd>–<kbd>4</kbd> chọn mức độ nhớ · <kbd>C</kbd> lưu ·{' '}
                <kbd>R</kbd> nghe audio
              </div>

              <div className="fc-dock">
                <div className="pill-group" style={{ background: '#263452', borderColor: '#3B4C70' }}>
                  <button
                    type="button"
                    className={`pill-opt ${cardContent === 'word' ? 'active' : ''}`}
                    onClick={() => setCardContent('word')}
                  >
                    Từ đơn
                  </button>
                  <button
                    type="button"
                    className={`pill-opt ${cardContent === 'example' ? 'active' : ''}`}
                    onClick={() => setCardContent('example')}
                  >
                    Ví dụ
                  </button>
                </div>
                <span className="mono" style={{ fontWeight: 700, color: '#E2E8F0' }}>
                  {idx + 1} / {queue.length}
                </span>
                <div className="row" style={{ gap: 6 }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ background: '#263452', color: '#E2E8F0' }}
                    onClick={() => {
                      setDir((d) => (d === 'en-vi' ? 'vi-en' : 'en-vi'));
                      setFlipped(false);
                    }}
                  >
                    ⇄ {isFrontEn ? 'EN→VI' : 'VI→EN'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-icon"
                    style={{ background: '#263452', color: '#E2E8F0' }}
                    title="Học lại"
                    onClick={() => handleSessionLimitChange(sessionLimit)}
                  >
                    <Icon name="refresh" size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-icon"
                    style={{ background: '#263452', color: '#E2E8F0' }}
                    title="Trộn thẻ"
                    onClick={() => {
                      setQueue((q) => [...q].sort(() => Math.random() - 0.5));
                      setIdx(0);
                      setFlipped(false);
                      showToast('Đã trộn ngẫu nhiên thứ tự thẻ!');
                    }}
                  >
                    <Icon name="shuffle" size={16} />
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {!focusMode && (
            <div className="card col" style={{ gap: 10 }}>
              <div className="row between">
                <strong style={{ fontSize: '0.94rem' }}>Chuyển nhanh bài {deckLevel}</strong>
                <span className="badge primary">{siblingDecks.length} bài</span>
              </div>
              <div className="col" style={{ gap: 6, maxHeight: 460, overflowY: 'auto' }}>
                {siblingDecks.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className={`lesson-tile ${d.id === pgDeckId ? 'active' : ''}`}
                    style={{ textAlign: 'left', padding: '9px 12px' }}
                    onClick={() => navigate(`/app/vocab/review/pg-${d.id}`)}
                  >
                    <div className="row between">
                      <strong style={{ fontSize: '0.84rem' }}>{d.title}</strong>
                      <span className="muted" style={{ fontSize: '0.74rem', whiteSpace: 'nowrap' }}>
                        {d.word_count} từ
                      </span>
                    </div>
                    <div className="muted" style={{ fontSize: '0.75rem', marginTop: 2 }}>{d.topic}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
