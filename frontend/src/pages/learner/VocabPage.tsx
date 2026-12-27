import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import {
  GogoMascot,
  pickDistinctCovers,
  pickVocabCoverUrl,
  VocabCoverIllustration,
} from '@/components/common/Illustrations';
import { PgFlashcardRoom } from '@/features/vocab-sm2/PgFlashcardRoom';
import { PgVocabLevelPage } from '@/features/vocab-sm2/PgVocabLevelPage';
import { ToeicBankPanel, type ToeicSummaryData } from '@/features/vocab-sm2/ToeicBankPanel';
import { linguagoApi } from '@/services/linguagoApi';
import {
  findLessonById,
  getPublishedSpace,
  playSfx,
  previewSM2Labels,
  speakText,
} from '@/utils/learningUtils';

export function VocabPage() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();
  const { mode, id } = useParams();
  const [searchParams] = useSearchParams();

  const [hubTab, setHubTab] = useState<'toeic' | 'topics' | 'due' | 'saved'>('toeic');
  const [toeicSummary, setToeicSummary] = useState<ToeicSummaryData | null>(null);
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [dueLevel, setDueLevel] = useState('');
  const [search, setSearch] = useState('');

  // Flashcard 3D state
  const [queue, setQueue] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [fcMode, setFcMode] = useState<'sm2' | 'quick'>('sm2');
  const [cardContent, setCardContent] = useState<'word' | 'example'>('word');
  const [dir, setDir] = useState<'en-vi' | 'vi-en'>('en-vi');
  const [focusMode, setFocusMode] = useState(false);
  const [knownCount, setKnownCount] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const [done, setDone] = useState(false);

  const isReview = mode === 'review';
  const deckId = isReview ? id || 'due' : '';
  const queryLevel = searchParams.get('level') || '';
  const lessonParam = searchParams.get('lesson') || '';
  const fromParam = searchParams.get('from') || '';

  useEffect(() => {
    if (mode === 'level' && id && ['A1', 'A2', 'B1', 'B2'].includes(id.toUpperCase())) {
      setLevelFilter(id.toUpperCase());
      setHubTab('topics');
    }
  }, [mode, id]);

  useEffect(() => {
    if (!state || !isReview) return;
    const pub = getPublishedSpace(state);
    const activeDueLv = queryLevel || (deckId === 'due' ? dueLevel || state.user.level : 'ALL');
    let items = pub.vocab;
    if (deckId === 'due') items = pub.vocab.filter(v => v.due && (activeDueLv === 'ALL' || v.level === activeDueLv));
    else if (deckId === 'saved') items = pub.vocab.filter(v => v.saved);
    else items = pub.vocab.filter(v => v.deckId === deckId);

    setQueue(items.map(v => v.id));
    setIdx(0);
    setFlipped(false);
    setKnownCount(0);
    setRetryCount(0);
    setDone(false);
  }, [isReview, deckId, queryLevel]);

  // Keyboard shortcuts for Flashcard 3D (Space, 1-4, Z/X, R)
  useEffect(() => {
    if (!isReview || done || !state) return;
    const pub = getPublishedSpace(state);
    const cur = pub.vocab.find(v => v.id === queue[idx]);
    if (!cur) return;

    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped(f => !f);
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        speakText(cardContent === 'example' ? cur.exampleEn : cur.word, state.settings);
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        e.preventDefault();
        setIdx(i => i - 1);
        setFlipped(false);
      } else if (e.key === 'ArrowRight' && idx + 1 < queue.length) {
        e.preventDefault();
        setIdx(i => i + 1);
        setFlipped(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isReview, done, state, queue, idx, cardContent]);

  if (!state) return null;
  const s = state;
  const pub = getPublishedSpace(s);
  const effDueLevel = dueLevel || s.user.level || 'A2';

  const renderContextBar = () => {
    if (!lessonParam) return null;
    const found = findLessonById(pub, lessonParam);
    if (!found) return null;
    const backPath = fromParam.startsWith('path-')
      ? `/app/path/${fromParam.replace('path-', '')}`
      : fromParam === 'app'
      ? '/app'
      : `/app/path/${found.unit.level}`;
    const backLabel = fromParam === 'app' ? 'Quay lại Tổng quan' : `Quay lại Lộ trình ${found.unit.level}`;
    return (
      <div className="context-bar">
        <span>
          <strong>Đang học theo lộ trình:</strong> {found.unit.code} ({found.unit.level}) › {found.lesson.title}
        </span>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate(backPath)}>
          <Icon name="arrowLeft" size={14} /> {backLabel}
        </button>
      </div>
    );
  };

  // TIER 1.5-PG: DEDICATED TOEIC VOCAB BOOK PAGE (/app/vocab/pg-level/:level)
  if (mode === 'pg-level' && id) {
    return <PgVocabLevelPage level={id} />;
  }

  // TIER 2: FLASHCARD 3D REVIEW ROOM
  if (isReview) {
    if (deckId.startsWith('pg-')) {
      const pgMode = deckId === 'pg-due' ? 'due' : deckId === 'pg-saved' ? 'saved' : 'deck';
      const pgDeckId = pgMode === 'deck' ? Number(deckId.replace('pg-', '')) || null : null;
      return (
        <PgFlashcardRoom
          pgMode={pgMode}
          pgDeckId={pgDeckId}
          levelParam={queryLevel || effDueLevel}
        />
      );
    }

    const dueLv = queryLevel || (deckId === 'due' ? effDueLevel : 'ALL');
    const deckMeta = pub.vocabDecks.find(d => d.id === deckId) || {
      id: deckId,
      level: dueLv === 'ALL' ? 'A1–B2' : dueLv,
      title:
        deckId === 'due'
          ? `Từ đến hạn (${dueLv === 'ALL' ? 'Tất cả' : `Cấp ${dueLv}`})`
          : deckId === 'saved'
          ? 'Sổ tay từ đã lưu'
          : 'Bộ từ vựng',
    };
    const cur = pub.vocab.find(v => v.id === queue[idx]);
    const isFrontEn = dir === 'en-vi';
    const sm2Lbl = cur ? previewSM2Labels(cur) : { 1: '< 1 phút', 3: '1 ngày', 4: '3 ngày', 5: '6 ngày' };
    const totalEval = knownCount + retryCount;
    const retentionPct = totalEval ? Math.round((knownCount / totalEval) * 100) : 100;
    const friendlyMemory = cur ? (cur.n === 0 ? 'Từ mới · Chưa ôn' : `Đã ôn ${cur.n} lần · Chu kỳ ${cur.iv} ngày`) : '';

    const handleRate = async (q: 1 | 3 | 4 | 5) => {
      if (!cur || !flipped) {
        showToast('Hãy lật mặt sau để kiểm tra đáp án trước khi đánh giá thẻ.');
        return;
      }
      const res = await linguagoApi.rateVocabSM2(cur.id, q);
      setState(res.state);
      playSfx(q === 1 ? 'err' : 'ok', s.settings.soundEffects);

      let nextQueue = queue;
      if (q === 1) {
        nextQueue = [...queue, cur.id];
        setQueue(nextQueue);
        setRetryCount(c => c + 1);
        showToast(`"${cur.word}" sẽ lặp lại trong phiên này (< 1 phút).`);
      } else {
        setKnownCount(c => c + 1);
      }

      setFlipped(false);
      if (idx + 1 >= nextQueue.length) {
        setDone(true);
        const minRes = await linguagoApi.addStudyMinutes(3);
        setState(minRes.state);
        if (lessonParam) {
          const lRes = await linguagoApi.markLessonSkill({ lessonId: lessonParam, skillKey: 'vocab' });
          setState(lRes.state);
        }
      } else {
        setIdx(i => i + 1);
      }
    };

    const handleRestart = () => {
      const items =
        deckId === 'due'
          ? pub.vocab.filter(v => v.due && (dueLv === 'ALL' || v.level === dueLv))
          : deckId === 'saved'
          ? pub.vocab.filter(v => v.saved)
          : pub.vocab.filter(v => v.deckId === deckId);
      setQueue(items.map(v => v.id));
      setIdx(0);
      setFlipped(false);
      setKnownCount(0);
      setRetryCount(0);
      setDone(false);
    };

    return (
      <div className="col" style={{ gap: 14 }}>
        {renderContextBar()}
        <div className="row between">
          <div className="breadcrumb">
            <button onClick={() => navigate('/app/vocab')}>
              <Icon name="arrowLeft" size={14} /> Chủ đề từ vựng
            </button>
            {['A1', 'A2', 'B1', 'B2'].includes(deckMeta.level) && (
              <>
                <span>/</span>
                <button onClick={() => navigate(`/app/vocab/level/${deckMeta.level}`)}>CEFR {deckMeta.level}</button>
              </>
            )}
            <span>/</span>
            <strong>{deckMeta.title}</strong>
          </div>
          <div className="row">
            <div className="pill-group">
              <button className={`pill-opt ${fcMode === 'sm2' ? 'active' : ''}`} onClick={() => setFcMode('sm2')}>
                Ôn tập thông minh (4 mức)
              </button>
              <button className={`pill-opt ${fcMode === 'quick' ? 'active' : ''}`} onClick={() => setFcMode('quick')}>
                Học nhanh (✕/✓)
              </button>
            </div>
            <button
              className="btn btn-ghost btn-sm"
              onClick={async () => {
                const res = await linguagoApi.updateSettings({ showIPA: !s.settings.showIPA });
                setState(res.state);
              }}
            >
              <Icon name="eye" size={15} /> {s.settings.showIPA ? 'Ẩn IPA' : 'Hiện IPA'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setFocusMode(f => !f)}>
              <Icon name="expand" size={15} /> {focusMode ? 'Hiện danh sách' : 'Tập trung'}
            </button>
          </div>
        </div>

        <div className={focusMode ? 'col' : 'split-vocab'}>
          {!queue.length ? (
            <div className="card col" style={{ padding: '36px 28px', textAlign: 'center', alignItems: 'center', gap: 12 }}>
              <GogoMascot variant="empty" size={76} />
              <h2>
                {deckId === 'due'
                  ? `Hôm nay bạn đã ôn xong toàn bộ từ đến hạn (${dueLv === 'ALL' ? 'A1–B2' : `Cấp ${dueLv}`})!`
                  : 'Sổ tay từ đã lưu đang trống'}
              </h2>
              <p className="muted" style={{ maxWidth: 460 }}>
                Tuyệt vời! Bạn có thể chọn ôn toàn bộ các cấp độ khác hoặc quay về bản đồ Lộ trình để học bài mới.
              </p>
              <div className="row" style={{ marginTop: 6 }}>
                {dueLv !== 'ALL' && deckId === 'due' && (
                  <button className="btn btn-primary" onClick={() => navigate('/app/vocab/review/due?level=ALL')}>
                    Ôn từ đến hạn mọi cấp độ
                  </button>
                )}
                <button className="btn btn-secondary" onClick={() => navigate(`/app/path/${s.user.level}`)}>
                  Mở bản đồ {s.user.level}
                </button>
              </div>
            </div>
          ) : done ? (
            <div className="fc-shell" style={{ padding: '36px 28px', textAlign: 'center' }}>
              <GogoMascot variant="celebrate" size={80} />
              <h2 style={{ marginTop: 8, color: '#fff' }}>Hoàn thành phiên ôn tập!</h2>
              <p style={{ color: '#94A3B8', marginTop: 6 }}>
                Đã cộng +3 phút vào mục tiêu hằng ngày và cập nhật lịch ôn tập thông minh.
              </p>
              <div className="row" style={{ justifyContent: 'center', margin: '20px 0' }}>
                <span className="badge primary">Tỷ lệ nhớ: {retentionPct}%</span>
                <span className="badge success">Đã thuộc: {knownCount} lượt</span>
                <span className="badge warning">Ôn lại trong phiên: {retryCount} lượt</span>
              </div>
              <div className="row" style={{ justifyContent: 'center' }}>
                <button className="btn btn-primary" onClick={handleRestart}>
                  <Icon name="refresh" size={16} /> Ôn lại bộ này
                </button>
                <button className="btn btn-secondary" onClick={() => navigate(`/app/path/${s.user.level}`)}>
                  Quay lại lộ trình <Icon name="arrowRight" size={15} />
                </button>
                <button className="btn btn-ghost" onClick={() => navigate('/app')}>Về Tổng quan</button>
              </div>
            </div>
          ) : cur ? (
            <div className="fc-shell">
              <div className="fc-stage">
                <div className="row between" style={{ width: '100%' }}>
                  <div className="row">
                    <span className="badge" id="fc-face-badge" style={{ background: '#263452', color: '#93C5FD' }}>
                      {flipped ? 'Mặt sau · Đáp án & Ví dụ' : 'Mặt trước · Chạm thẻ để lật 3D'}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: '#CBD5E1' }} title={`Chu kỳ ôn tập: Độ dễ ${cur.ef} · ${cur.n} lượt nhớ · Lặp lại sau ${cur.iv} ngày`}>
                      {friendlyMemory} ⓘ
                    </span>
                  </div>
                  <div className="row">
                    <button
                      className="btn btn-icon"
                      style={{ background: '#263452', color: cur.saved ? '#FBBF24' : '#94A3B8' }}
                      title="Lưu vào sổ tay (C)"
                      onClick={async () => {
                        const res = await linguagoApi.toggleSaveWord(cur);
                        setState(res.state);
                        showToast(res.saved ? `Đã lưu "${cur.word}" vào sổ tay.` : `Đã bỏ lưu "${cur.word}".`);
                      }}
                    >
                      <Icon name={cur.saved ? 'starFill' : 'star'} size={18} />
                    </button>
                    {(isFrontEn || flipped) && (
                      <button
                        className="btn btn-icon"
                        style={{ background: '#263452', color: '#E2E8F0' }}
                        title="Nghe phát âm (R)"
                        onClick={() => speakText(cur.word, s.settings)}
                      >
                        <Icon name="volume" size={18} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="row between" style={{ width: '100%', margin: '16px 0', gap: 14 }}>
                  <button
                    className="fc-arrow"
                    disabled={idx === 0}
                    onClick={() => { setIdx(i => i - 1); setFlipped(false); }}
                  >
                    <Icon name="chevLeft" size={20} />
                  </button>

                  <div className="flip3d-scene flip3d-sm2" style={{ flex: 1 }}>
                    <div
                      className={`flip3d-card ${flipped ? 'is-flipped' : ''}`}
                      id="fc-3d-card"
                      role="button"
                      tabIndex={0}
                      aria-label="Lật thẻ từ vựng"
                      onClick={() => setFlipped(f => !f)}
                    >
                      <div className="flip3d-face flip3d-front">
                        {cardContent === 'word' ? (
                          <>
                            <div style={{ fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 800, color: '#fff' }}>
                              {isFrontEn ? cur.word : cur.meaning}
                            </div>
                            {isFrontEn && s.settings.showIPA && (
                              <div className="mono" style={{ color: '#93C5FD', fontSize: '1.05rem', marginTop: 6 }}>
                                {cur.ipa}
                              </div>
                            )}
                            <div style={{ marginTop: 10 }}>
                              <span className="badge" style={{ background: '#263452', color: '#CBD5E1' }}>
                                {cur.pos} · {cur.level}
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
                            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', maxWidth: 520, margin: '0 auto' }}>
                              &quot;{isFrontEn ? cur.exampleEn : cur.exampleVi || cur.meaning}&quot;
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
                        {s.settings.showIPA && (
                          <div className="mono" style={{ color: '#93C5FD', fontSize: '0.95rem', marginTop: 2 }}>
                            {cur.ipa} · {cur.pos}
                          </div>
                        )}
                        <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#38BDF8', marginTop: 10 }}>
                          {cur.meaning}
                        </div>
                        {cur.collocation && (
                          <div style={{ color: '#CBD5E1', fontSize: '0.84rem', marginTop: 6 }}>
                            Cụm từ: <em>{cur.collocation}</em>
                          </div>
                        )}
                        {cur.exampleEn && (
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
                            <div className="row between">
                              <strong style={{ color: '#F8FAFC', fontSize: '0.94rem' }}>{cur.exampleEn}</strong>
                              <button
                                type="button"
                                className="btn btn-icon"
                                style={{ width: 36, height: 36, background: '#263452', color: '#E2E8F0' }}
                                onClick={e => { e.stopPropagation(); speakText(cur.exampleEn, s.settings); }}
                              >
                                <Icon name="volume" size={15} />
                              </button>
                            </div>
                            {s.settings.showVi && cur.exampleVi && (
                              <div style={{ color: '#94A3B8', fontSize: '0.86rem', marginTop: 4 }}>{cur.exampleVi}</div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    className="fc-arrow"
                    disabled={idx + 1 >= queue.length}
                    onClick={() => { setIdx(i => i + 1); setFlipped(false); }}
                  >
                    <Icon name="chevRight" size={20} />
                  </button>
                </div>

                {!flipped ? (
                  <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: 6 }}>
                    <button className="btn btn-primary" id="fc-reveal-btn" style={{ minWidth: 220 }} onClick={() => setFlipped(true)}>
                      Lật thẻ xem đáp án (Space)
                    </button>
                  </div>
                ) : (
                  <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: 6 }}>
                    {fcMode === 'sm2' ? (
                      <div className="sm2-bar">
                        <button className="sm2-btn q1" onClick={() => handleRate(1)}>
                          <span>1 · Quên</span>
                          <small>{sm2Lbl[1]} (lặp lại)</small>
                        </button>
                        <button className="sm2-btn q3" onClick={() => handleRate(3)}>
                          <span>2 · Khó</span>
                          <small>{sm2Lbl[3]}</small>
                        </button>
                        <button className="sm2-btn q4" onClick={() => handleRate(4)}>
                          <span>3 · Tốt</span>
                          <small>{sm2Lbl[4]}</small>
                        </button>
                        <button className="sm2-btn q5" onClick={() => handleRate(5)}>
                          <span>4 · Dễ</span>
                          <small>{sm2Lbl[5]}</small>
                        </button>
                      </div>
                    ) : (
                      <div className="row" style={{ gap: 16 }}>
                        <button
                          className="fc-x-btn"
                          style={{ width: 'auto', padding: '0 20px', gap: 8, display: 'inline-flex' }}
                          onClick={() => handleRate(1)}
                        >
                          <Icon name="x" size={20} /> <span style={{ fontSize: '0.92rem' }}>Chưa nhớ (X)</span>
                        </button>
                        <button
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

              <div className="fc-shortcut-bar">
                Phím tắt: <kbd>Space</kbd> lật 3D ·{' '}
                {fcMode === 'sm2' ? (
                  <>
                    <kbd>1</kbd>–<kbd>4</kbd> chọn mức độ nhớ ·{' '}
                  </>
                ) : (
                  <>
                    <kbd>Z</kbd> nhớ · <kbd>X</kbd> chưa nhớ ·{' '}
                  </>
                )}
                <kbd>C</kbd> lưu · <kbd>R</kbd> nghe audio
              </div>

              <div className="fc-dock">
                <div className="pill-group" style={{ background: '#263452', borderColor: '#3B4C70' }}>
                  <button className={`pill-opt ${cardContent === 'word' ? 'active' : ''}`} onClick={() => setCardContent('word')}>
                    Từ đơn
                  </button>
                  <button className={`pill-opt ${cardContent === 'example' ? 'active' : ''}`} onClick={() => setCardContent('example')}>
                    Ví dụ
                  </button>
                </div>
                <span className="mono" style={{ fontWeight: 700, color: '#E2E8F0' }}>
                  {idx + 1} / {queue.length}
                </span>
                <div className="row" style={{ gap: 6 }}>
                  <button
                    className="btn btn-sm"
                    style={{ background: '#263452', color: '#E2E8F0' }}
                    onClick={() => { setDir(d => (d === 'en-vi' ? 'vi-en' : 'en-vi')); setFlipped(false); }}
                  >
                    ⇄ {isFrontEn ? 'EN→VI' : 'VI→EN'}
                  </button>
                  <button className="btn btn-icon" style={{ background: '#263452', color: '#E2E8F0' }} title="Học lại" onClick={handleRestart}>
                    <Icon name="refresh" size={16} />
                  </button>
                  <button
                    className="btn btn-icon"
                    style={{ background: '#263452', color: '#E2E8F0' }}
                    title="Trộn thẻ"
                    onClick={() => {
                      setQueue(q => [...q].sort(() => Math.random() - 0.5));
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
                <strong style={{ fontSize: '0.94rem' }}>Chuyển nhanh chủ đề</strong>
                <span className="badge primary">{pub.vocabDecks.length - 1} chủ đề</span>
              </div>
              <div className="col" style={{ gap: 6 }}>
                {pub.vocabDecks
                  .filter(d => d.id !== 'deck-saved')
                  .map(d => {
                    const cnt = pub.vocab.filter(v => v.deckId === d.id).length;
                    return (
                      <button
                        key={d.id}
                        className={`lesson-tile ${d.id === deckId ? 'active' : ''}`}
                        style={{ textAlign: 'left', padding: '9px 12px' }}
                        onClick={() => navigate(`/app/vocab/review/${d.id}`)}
                      >
                        <div className="row between">
                          <strong style={{ fontSize: '0.84rem' }}>{d.level} · {d.title}</strong>
                          <span className="muted" style={{ fontSize: '0.74rem' }}>{cnt} từ</span>
                        </div>
                        <div className="muted" style={{ fontSize: '0.76rem', marginTop: 2 }}>{d.topic}</div>
                      </button>
                    );
                  })}
              </div>
              <div className="col" style={{ gap: 6, paddingTop: 6, borderTop: '1px solid var(--color-border-default)' }}>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app/vocab/review/due')}>
                  Từ đến hạn ({pub.vocab.filter(v => v.due).length})
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/app/vocab/review/saved')}>
                  Sổ tay đã lưu ({pub.vocab.filter(v => v.saved).length})
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // TIER 1: VOCABULARY TOPIC SVG GRID HUB
  const dueInTarget = pub.vocab.filter(v => v.due && (effDueLevel === 'ALL' || v.level === effDueLevel)).length;
  const curatedDecks = pub.vocabDecks.filter(d => d.id !== 'deck-saved');
  const q = search.trim().toLowerCase();

  return (
    <div className="col" style={{ gap: 18 }}>
      <div className="hero-card col" style={{ padding: 24, gap: 14 }}>
        <div className="row between">
          <div>
            <span className="badge primary">Từ vựng Tiếng Anh CEFR A1–B2 · Lật thẻ 3D</span>
            <h1 style={{ fontSize: '1.65rem', marginTop: 6 }}>Sổ tay Từ vựng theo Chủ đề</h1>
            <p className="muted" style={{ fontSize: '0.92rem', marginTop: 4 }}>
              Chọn một chủ đề bên dưới để mở Flashcard lật 3D hoặc ôn ngay các từ đến hạn trình độ {s.user.level}.
            </p>
          </div>
          {hubTab === 'toeic' ? (
            <button
              className="btn btn-primary"
              onClick={() => navigate(`/app/vocab/review/pg-due?level=${s.user.level || 'A2'}`)}
            >
              <Icon name="play" size={16} /> Ôn từ TOEIC {s.user.level || 'A2'} (
              {(toeicSummary?.byLevel.find(x => x.level === (s.user.level || 'A2'))?.due ?? 795).toLocaleString('vi-VN')} đến hạn)
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={() => navigate(`/app/vocab/review/due?level=${effDueLevel}`)}
            >
              <Icon name="play" size={16} /> Ôn {dueInTarget} từ đến hạn ({effDueLevel === 'ALL' ? 'A1–B2' : effDueLevel})
            </button>
          )}
        </div>
        <div className="row between">
          <input
            className="input"
            style={{ maxWidth: 420, background: 'var(--color-bg-surface)' }}
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={
              hubTab === 'toeic'
                ? 'Tìm trực tiếp trong 3.563 từ TOEIC (tiếng Anh / tiếng Việt)...'
                : 'Tìm từ tiếng Anh hoặc nghĩa tiếng Việt...'
            }
          />
          <div className="tabs" style={{ border: 0, padding: 0 }}>
            <button className={`tab-btn ${hubTab === 'toeic' ? 'active' : ''}`} onClick={() => setHubTab('toeic')}>
              Bộ TOEIC ({toeicSummary?.totals.words.toLocaleString('vi-VN') || '3.563'} từ)
            </button>
            <button className={`tab-btn ${hubTab === 'topics' ? 'active' : ''}`} onClick={() => setHubTab('topics')}>
              Chủ đề mẫu ({curatedDecks.length})
            </button>
            <button className={`tab-btn ${hubTab === 'due' ? 'active' : ''}`} onClick={() => setHubTab('due')}>
              Cần ôn hôm nay ({pub.vocab.filter(v => v.due).length})
            </button>
            <button className={`tab-btn ${hubTab === 'saved' ? 'active' : ''}`} onClick={() => setHubTab('saved')}>
              Từ đã lưu ({pub.vocab.filter(v => v.saved).length})
            </button>
          </div>
        </div>
      </div>

      {hubTab === 'toeic' ? (
        <ToeicBankPanel
          searchQuery={search}
          userLevel={s.user.level || 'A2'}
          onSummaryLoaded={setToeicSummary}
        />
      ) : hubTab === 'topics' && !q ? (
        <div className="col" style={{ gap: 14 }}>
          <div className="row between">
            <div className="sec-heading">
              Chủ đề từ vựng ({curatedDecks.filter(d => levelFilter === 'ALL' || d.level === levelFilter).length} chủ đề)
            </div>
            <div className="pill-group">
              {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
                <button key={lv} className={`pill-opt ${levelFilter === lv ? 'active' : ''}`} onClick={() => setLevelFilter(lv)}>
                  {lv === 'ALL' ? 'Tất cả' : `CEFR ${lv}`}
                </button>
              ))}
            </div>
          </div>
          <div className="topic-grid">
            {(() => {
              const filteredDecks = curatedDecks.filter(d => levelFilter === 'ALL' || d.level === levelFilter);
              const deckCovers = pickDistinctCovers(
                filteredDecks,
                (dk, idx) =>
                  pickVocabCoverUrl({
                    deckId: dk.id,
                    title: dk.title,
                    topic: `${dk.topic} ${dk.art || ''}`,
                    index: idx,
                  }),
                3
              );
              return filteredDecks.map((d, i) => {
                const dWords = pub.vocab.filter(v => v.deckId === d.id);
                const mCnt = dWords.filter(v => v.mastered).length;
                const dDue = dWords.filter(v => v.due).length;
                const pct = dWords.length ? Math.round((mCnt / dWords.length) * 100) : 0;
                const numStr = String(d.lessonNo || i + 1).padStart(2, '0');
                return (
                  <button key={d.id} className="topic-card" onClick={() => navigate(`/app/vocab/review/${d.id}`)}>
                    <div className="topic-art-wrap">
                      <VocabCoverIllustration coverUrl={deckCovers[i]} alt={`Minh họa ${d.title}`} />
                      <span className="topic-num-badge">{numStr}</span>
                      <span className="badge primary topic-lv-badge">{d.level}</span>
                    </div>
                    <div className="topic-body">
                      <div className="row between">
                        <span className="muted" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                          {d.unitCode || ''} · {d.topic}
                        </span>
                        {dDue > 0 ? <span className="badge warning">{dDue} đến hạn</span> : <span className="badge success">Xong ✓</span>}
                      </div>
                      <h3 style={{ fontSize: '1rem' }}>{d.title}</h3>
                      <div className="row between" style={{ fontSize: '0.8rem', marginTop: 'auto' }}>
                        <span className="muted">{dWords.length} từ · đã thuộc {mCnt}</span>
                        <strong>{pct}%</strong>
                      </div>
                      <div className="prog-track">
                        <div className={`prog-fill ${pct === 100 ? 'success' : ''}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </button>
                );
              });
            })()}
          </div>
        </div>
      ) : (
        <div className="col" style={{ gap: 14 }}>
          <div className="row between">
            <div className="sec-heading">
              {hubTab === 'saved' ? 'Sổ tay từ đã lưu' : hubTab === 'due' ? `Từ đến hạn (${effDueLevel === 'ALL' ? 'Mọi cấp' : `Cấp ${effDueLevel}`})` : 'Kết quả tìm kiếm'}
            </div>
            {hubTab === 'due' && (
              <div className="pill-group">
                {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
                  <button key={lv} className={`pill-opt ${effDueLevel === lv ? 'active' : ''}`} onClick={() => setDueLevel(lv)}>
                    {lv === 'ALL' ? 'Tất cả' : lv}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="grid-2">
            {pub.vocab
              .filter(v => {
                if (hubTab === 'saved' && !v.saved) return false;
                if (hubTab === 'due' && (!v.due || (effDueLevel !== 'ALL' && v.level !== effDueLevel))) return false;
                if (q && !(v.word.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q))) return false;
                return true;
              })
              .map(v => (
                <div key={v.id} className="card row between" style={{ padding: '14px 16px' }}>
                  <div className="col" style={{ gap: 3 }}>
                    <div className="row">
                      <strong style={{ fontSize: '1.05rem' }}>{v.word}</strong>
                      <span className="mono muted" style={{ fontSize: '0.82rem' }}>{v.ipa}</span>
                      <span className="badge neutral">{v.level}</span>
                      {v.due ? <span className="badge warning">Đến hạn</span> : <span className="badge success">Đã thuộc</span>}
                    </div>
                    <div style={{ fontWeight: 600, color: 'var(--color-brand-primary)' }}>{v.meaning}</div>
                    <div className="muted" style={{ fontSize: '0.82rem' }}>{v.exampleEn}</div>
                  </div>
                  <div className="row">
                    <button className="btn btn-ghost btn-icon" onClick={() => speakText(v.word, s.settings)}>
                      <Icon name="volume" size={16} />
                    </button>
                    <button
                      className="btn btn-ghost btn-icon"
                      style={{ color: v.saved ? '#F59E0B' : 'inherit' }}
                      onClick={async () => {
                        const res = await linguagoApi.toggleSaveWord(v);
                        setState(res.state);
                      }}
                    >
                      <Icon name={v.saved ? 'starFill' : 'star'} size={16} />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
