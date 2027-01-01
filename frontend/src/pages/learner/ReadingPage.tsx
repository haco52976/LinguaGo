import { activatable } from '@/components/common/a11y';
import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { UnifiedAudioPlayer } from '@/components/common/AudioPlayer';
import { Icon } from '@/components/common/Icons';
import { PgReadingPanel, type PgReadingSummaryData } from '@/features/reading/PgReadingPanel';
import { PgReadingReaderView } from '@/features/reading/PgReadingReaderView';
import { linguagoApi } from '@/services/linguagoApi';
import type { ReadingWord } from '@/types/linguago';
import {
  findLessonById,
  getPublishedSpace,
  playSfx,
  speakText,
  stopAllSpeech,
} from '@/utils/learningUtils';

export function ReadingPage() {
  const { state, setState, openModal, closeModal, showToast } = useApp();
  const navigate = useNavigate();
  const { articleId } = useParams();
  const [searchParams] = useSearchParams();

  type ReadingMainTab = 'shelves' | 'A1' | 'A2' | 'B1' | 'B2' | 'toeic_part6' | 'toeic_part7' | 'library' | 'mine';
  const [hubTab, setHubTab] = useState<ReadingMainTab>('shelves');
  const [pgSummary, setPgSummary] = useState<PgReadingSummaryData | null>(null);
  const [searchQ, setSearchQ] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');

  // Reader state
  const [activeSentence, setActiveSentence] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [loopSentence, setLoopSentence] = useState(false);
  const [showVi, setShowVi] = useState(true);
  const [selectedWord, setSelectedWord] = useState<ReadingWord | null>(null);
  const [selectedSentenceIdx, setSelectedSentenceIdx] = useState(-1);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [evidenceIdx, setEvidenceIdx] = useState(-1);

  const queryLevel = searchParams.get('level') || '';
  const lessonParam = searchParams.get('lesson') || '';
  const fromParam = searchParams.get('from') || '';

  useEffect(() => {
    if (!articleId && queryLevel && ['A1', 'A2', 'B1', 'B2'].includes(queryLevel.toUpperCase())) {
      const lv = queryLevel.toUpperCase() as 'A1' | 'A2' | 'B1' | 'B2';
      setLevelFilter(lv);
      setHubTab(lv);
    }
  }, [articleId, queryLevel]);

  useEffect(() => {
    setActiveSentence(-1);
    setPlaying(false);
    setSelectedWord(null);
    setSelectedSentenceIdx(-1);
    setQuizSubmitted(false);
    setEvidenceIdx(-1);
    return () => stopAllSpeech();
  }, [articleId]);

  if (!state) return null;
  const s = state;
  const pub = getPublishedSpace(s);
  const allReadings = [...pub.readings, ...pub.customReadings];

  // TIER 2: READING ARTICLE DETAIL
  if (articleId) {
    if (articleId.startsWith('pg-') || /^\d+$/.test(articleId)) {
      return <PgReadingReaderView articleId={Number(articleId.replace('pg-', ''))} />;
    }
    const art = allReadings.find(r => r.id === articleId);
    if (!art) {
      return (
        <div className="card col" style={{ padding: 32, alignItems: 'center', gap: 12 }}>
          <h3>Không tìm thấy bài đọc này</h3>
          <p className="muted" style={{ margin: 0 }}>Bài đọc có thể đã bị xóa hoặc đường dẫn không hợp lệ.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate('/app/reading')}>
            Quay lại Thư viện Đọc hiểu
          </button>
        </div>
      );
    }
    const relatedGrammar = (art.grammarIds || [])
      .map(id => pub.grammarPatterns.find(g => g.id === id))
      .filter(Boolean);
    const keyVocabs: ReadingWord[] = art.keyVocabIds?.length
      ? art.keyVocabIds
          .map(id => pub.vocab.find(v => v.id === id))
          .filter((v): v is NonNullable<typeof v> => Boolean(v))
      : Object.values(art.glossary || {});
    const fontPx = s.settings.readingFontPx || 16;

    const playSentenceAt = (idx: number) => {
      if (idx < 0 || idx >= art.sentences.length) {
        setActiveSentence(-1);
        setPlaying(false);
        return;
      }
      setActiveSentence(idx);
      setPlaying(true);
      speakText(art.sentences[idx].en, s.settings, s.settings.audioSpeed, () => {
        setPlaying(isNowPlaying => {
          if (isNowPlaying) {
            const nextIdx = loopSentence ? idx : idx + 1;
            if (nextIdx < art.sentences.length) {
              window.setTimeout(() => playSentenceAt(nextIdx), 150);
              return true;
            }
          }
          setActiveSentence(-1);
          return false;
        });
      });
    };

    const foundLesson = lessonParam ? findLessonById(pub, lessonParam) : null;

    return (
      <div className="col" style={{ gap: 14 }}>
        {foundLesson && (
          <div className="context-bar">
            <span>
              <strong>Đang học theo lộ trình:</strong> {foundLesson.unit.code} ({foundLesson.unit.level}) › {foundLesson.lesson.title}
            </span>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => navigate(fromParam === 'app' ? '/app' : `/app/path/${foundLesson.unit.level}`)}
            >
              <Icon name="arrowLeft" size={14} /> {fromParam === 'app' ? 'Quay lại Tổng quan' : `Quay lại Lộ trình ${foundLesson.unit.level}`}
            </button>
          </div>
        )}

        <div className="row between">
          <div className="breadcrumb">
            <button onClick={() => navigate('/app/reading')}>
              <Icon name="arrowLeft" size={14} /> Thư viện Đọc hiểu
            </button>
            <span>/</span>
            <span>{art.isCustom ? 'Bài của bạn' : `CEFR ${art.level}`}</span>
            <span>/</span>
            <strong>{art.title}</strong>
          </div>
          <div className="row">
            {art.isCustom && <span className="badge purple">{art.source === 'pasted' ? '📄 Tự dán' : '✨ AI tạo'}</span>}
            <span className="badge primary">CEFR {art.level} · {art.wordCount} từ</span>
          </div>
        </div>

        <UnifiedAudioPlayer
          segments={art.sentences}
          activeIdx={activeSentence}
          isPlaying={playing}
          speed={s.settings.audioSpeed || 1.0}
          accent={s.settings.audioAccent || 'en-US'}
          loop={loopSentence}
          variant="reading"
          showVi={showVi}
          onTogglePlay={() => {
            if (playing) {
              stopAllSpeech();
              setPlaying(false);
            } else {
              playSentenceAt(activeSentence >= 0 ? activeSentence : 0);
            }
          }}
          onPrev={() => activeSentence > 0 && playSentenceAt(activeSentence - 1)}
          onNext={() => activeSentence + 1 < art.sentences.length && playSentenceAt(activeSentence + 1)}
          onSelectSeg={i => playSentenceAt(i)}
          onToggleLoop={() => setLoopSentence(l => !l)}
          onSpeedChange={async spVal => {
            const res = await linguagoApi.updateSettings({ audioSpeed: spVal });
            setState(res.state);
          }}
          onToggleAccent={async () => {
            const next = s.settings.audioAccent === 'en-GB' ? 'en-US' : 'en-GB';
            const res = await linguagoApi.updateSettings({ audioAccent: next });
            setState(res.state);
          }}
          onFontDec={async () => {
            const res = await linguagoApi.updateSettings({ readingFontPx: Math.max(14, fontPx - 2) });
            setState(res.state);
          }}
          onFontInc={async () => {
            const res = await linguagoApi.updateSettings({ readingFontPx: Math.min(22, fontPx + 2) });
            setState(res.state);
          }}
          onToggleVi={() => setShowVi(v => !v)}
        />

        <div className="split-main">
          <div className="col" style={{ gap: 16 }}>
            <div className="card col" style={{ gap: 10 }}>
              <div>
                <h2>{art.title}</h2>
                <p className="muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
                  {art.viTitle} · Bấm nút loa để nghe từng câu, hoặc chạm bất kỳ từ nào để tra nghĩa.
                </p>
              </div>

              <div className="col" style={{ gap: 6 }}>
                {art.sentences.map((sent, sIdx) => {
                  const tokens = sent.en.split(/(\b[A-Za-z']+\b)/);
                  const isEvidence = quizSubmitted && evidenceIdx === sIdx;
                  const showPop = selectedWord && selectedSentenceIdx === sIdx;
                  const isSaved = selectedWord
                    ? pub.vocab.some(v => v.word.toLowerCase() === selectedWord.word.toLowerCase() && v.saved)
                    : false;

                  return (
                    <div
                      key={sIdx}
                      className={`rd-sentence ${activeSentence === sIdx ? 'speaking' : ''} ${isEvidence ? 'evidence' : ''}`}
                      style={{ padding: '10px 12px', borderRadius: 10 }}
                    >
                      <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap', gap: 10 }}>
                        <button
                          className="btn btn-ghost btn-icon"
                          style={{ width: 34, height: 34, flexShrink: 0 }}
                          title="Nghe câu này"
                          onClick={() => playSentenceAt(sIdx)}
                        >
                          <Icon name="volume" size={15} />
                        </button>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: fontPx, lineHeight: 1.75 }}>
                            {tokens.map((tok, ti) => {
                              if (!/^[A-Za-z']+$/.test(tok)) return <span key={ti}>{tok}</span>;
                              const key = tok.toLowerCase();
                              const gloss = art.glossary?.[key];
                              const isSel = selectedWord?.word.toLowerCase() === key && selectedSentenceIdx === sIdx;
                              return (
                                <span
                                  key={ti}
                                  className={`${gloss ? 'rd-word' : 'rd-token'} ${isSel ? 'active' : ''}`}
                                  onClick={() => {
                                    const found: ReadingWord = gloss || {
                                      word: tok,
                                      meaning: '',
                                      example: sent.en,
                                    };
                                    setSelectedWord(found);
                                    setSelectedSentenceIdx(sIdx);
                                    speakText(tok, s.settings);
                                  }}
                                >
                                  {tok}
                                </span>
                              );
                            })}
                          </div>
                          {showVi && <div className="muted" style={{ fontSize: '0.88rem', marginTop: 2 }}>{sent.vi}</div>}
                        </div>
                      </div>

                      {showPop && selectedWord && (
                        <div className="popover-card">
                          <div className="row between">
                            <div className="row">
                              <strong style={{ fontSize: '1.15rem', color: 'var(--color-brand-primary)' }}>
                                {selectedWord.word}
                              </strong>
                              {selectedWord.ipa && <span className="ipa-text muted">{selectedWord.ipa}</span>}
                              {selectedWord.pos && <span className="badge neutral">{selectedWord.pos}</span>}
                            </div>
                            <button className="btn btn-ghost btn-icon" onClick={() => setSelectedWord(null)}>
                              <Icon name="x" size={15} />
                            </button>
                          </div>
                          <div style={{ fontWeight: 700, marginTop: 6 }}>
                            {selectedWord.meaning
                              ? `Nghĩa: ${selectedWord.meaning}`
                              : 'Chưa có sẵn trong từ điển ngắn — bạn có thể nghe phát âm hoặc lưu vào Sổ tay.'}
                          </div>
                          {selectedWord.example && (
                            <div className="muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
                              Ví dụ: &quot;{selectedWord.example}&quot;
                            </div>
                          )}
                          <div className="row" style={{ marginTop: 10 }}>
                            <button className="btn btn-ghost btn-sm" onClick={() => speakText(selectedWord.word, s.settings)}>
                              <Icon name="volume" size={14} /> Nghe phát âm
                            </button>
                            <button
                              className={`btn ${isSaved ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                              onClick={async () => {
                                const res = await linguagoApi.toggleSaveWord({
                                  ...selectedWord,
                                  meaning: selectedWord.meaning || selectedWord.word,
                                  level: art.level,
                                });
                                setState(res.state);
                                showToast(res.saved ? `Đã lưu "${selectedWord.word}" vào Sổ tay từ vựng!` : `Đã bỏ lưu "${selectedWord.word}".`);
                              }}
                            >
                              <Icon name={isSaved ? 'check' : 'star'} size={14} />{' '}
                              {isSaved ? 'Đã lưu vào Sổ tay' : 'Lưu vào ôn tập'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card col" style={{ gap: 12 }}>
              <div className="sec-heading">Kiểm tra đọc hiểu ({art.questions.length} câu)</div>
              {art.questions.map((q, qi) => {
                const picked = quizAnswers[`${art.id}-${qi}`];
                return (
                  <div key={qi} className="col" style={{ gap: 8 }}>
                    <div style={{ fontWeight: 700 }}>{q.q}</div>
                    {q.opts.map((opt, oi) => {
                      let cls = 'opt-btn';
                      if (quizSubmitted) {
                        if (oi === q.ans) cls += ' correct';
                        else if (picked === oi) cls += ' wrong';
                      } else if (picked === oi) cls += ' selected';
                      return (
                        <button
                          key={oi}
                          className={cls}
                          onClick={() => {
                            setQuizAnswers(prev => ({ ...prev, [`${art.id}-${qi}`]: oi }));
                            setQuizSubmitted(false);
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                    {quizSubmitted && (
                      <div className="card subtle row between" style={{ padding: '10px 12px', fontSize: '0.84rem' }}>
                        <span><strong>Giải thích:</strong> {q.exp || 'Đối chiếu trực tiếp nội dung trong bài đọc.'}</span>
                        {Number.isInteger(q.evidenceSentenceIdx) && (
                          <button className="btn btn-ghost btn-sm" onClick={() => setEvidenceIdx(q.evidenceSentenceIdx!)}>
                            Xem câu dẫn chứng #{q.evidenceSentenceIdx! + 1}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
              <div>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={async () => {
                    setQuizSubmitted(true);
                    setEvidenceIdx(art.questions[0]?.evidenceSentenceIdx ?? 0);
                    let ok = 0;
                    art.questions.forEach((q, qi) => {
                      if (quizAnswers[`${art.id}-${qi}`] === q.ans) ok++;
                    });
                    const pct = art.questions.length ? Math.round((ok / art.questions.length) * 100) : 100;
                    if (!art.isCustom) {
                      const res = await linguagoApi.recordExercise({ exKey: `read-${art.id}`, scorePct: pct, mins: 3 });
                      setState(res.state);
                    } else {
                      const res = await linguagoApi.addStudyMinutes(3);
                      setState(res.state);
                    }
                    if (lessonParam) {
                      const lRes = await linguagoApi.markLessonSkill({ lessonId: lessonParam, skillKey: 'reading' });
                      setState(lRes.state);
                    }
                    playSfx(ok === art.questions.length ? 'ok' : 'err', s.settings.soundEffects);
                    showToast(`Đọc hiểu: đúng ${ok}/${art.questions.length} câu (${pct}%)!`);
                  }}
                >
                  <Icon name="check" size={15} /> Kiểm tra đáp án đọc hiểu
                </button>
              </div>
            </div>
          </div>

          <div className="col" style={{ gap: 16 }}>
            <div className="card col" style={{ gap: 10 }}>
              <div className="sec-heading">Mẫu ngữ pháp trong bài</div>
              {relatedGrammar.length ? (
                relatedGrammar.map(g => g && (
                  <div
                    key={g.id}
                    className="card subtle col"
                    style={{ padding: '12px 14px', gap: 4, cursor: 'pointer' }}
                    onClick={() => navigate(`/app/grammar/detail/${g.id}?from=reading-${art.id}`)}
                  >
                    <div className="row between">
                      <strong style={{ color: 'var(--color-brand-primary)', fontSize: '0.92rem' }}>{g.formula}</strong>
                      <span className="badge primary">{g.level} ↗</span>
                    </div>
                    <div className="muted" style={{ fontSize: '0.82rem' }}>{g.title}</div>
                  </div>
                ))
              ) : (
                <span className="muted" style={{ fontSize: '0.84rem' }}>Chưa có mẫu ngữ pháp gắn kèm.</span>
              )}
            </div>

            <div className="card col" style={{ gap: 10 }}>
              <div className="sec-heading">Từ vựng trọng điểm ({keyVocabs.length})</div>
              <button
                className="btn btn-warn"
                style={{ width: '100%' }}
                onClick={async () => {
                  for (const w of keyVocabs) {
                    const res = await linguagoApi.toggleSaveWord({ ...w, level: art.level });
                    setState(res.state);
                  }
                  showToast(`Đã cập nhật ${keyVocabs.length} từ trọng điểm vào lịch ôn tập!`);
                }}
              >
                <Icon name="starFill" size={15} /> Thêm tất cả vào ôn tập thông minh
              </button>
              <div className="col" style={{ gap: 8 }}>
                {keyVocabs.map(v => {
                  const isSaved = pub.vocab.some(x => x.word.toLowerCase() === v.word.toLowerCase() && x.saved);
                  return (
                    <div key={v.word} className="card subtle row between" style={{ padding: '10px 12px' }}>
                      <div>
                        <div className="row" style={{ gap: 6 }}>
                          <strong>{v.word}</strong>
                          <span className="ipa-text muted" style={{ fontSize: '0.78rem' }}>{v.ipa || ''}</span>
                        </div>
                        <div className="muted" style={{ fontSize: '0.82rem' }}>{v.meaning}</div>
                      </div>
                      <div className="row" style={{ gap: 6 }}>
                        <button className="btn btn-ghost btn-icon" onClick={() => speakText(v.word, s.settings)}>
                          <Icon name="volume" size={15} />
                        </button>
                        <button
                          className="btn btn-ghost btn-icon"
                          style={{ color: isSaved ? '#F59E0B' : 'inherit' }}
                          onClick={async () => {
                            const res = await linguagoApi.toggleSaveWord({ ...v, level: art.level });
                            setState(res.state);
                          }}
                        >
                          <Icon name={isSaved ? 'starFill' : 'star'} size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TIER 1: READING LIBRARY BY LEVEL
  const exRes = pub.progress.exerciseResults || {};

  const renderCard = (r: (typeof allReadings)[number]) => {
    const rec = exRes[`read-${r.id}`];
    return (
      <div key={r.id} className="hub-card" style={{ cursor: 'pointer' }} {...activatable(() => navigate(`/app/reading/${r.id}`))}>
        <div className="row between">
          <div className="row" style={{ gap: 6 }}>
            <span className="badge primary">CEFR {r.level}</span>
            {r.topic && <span className="badge neutral">{r.topic}</span>}
            {r.unitCode && <span className="badge accent">{r.unitCode}</span>}
            {rec && <span className="badge success">Đạt {rec.scorePct}% ✓</span>}
          </div>
          <span className="muted" style={{ fontSize: '0.8rem' }}>🔊 {r.duration} · {r.wordCount}t</span>
        </div>
        <h3>{r.title}</h3>
        <p className="muted" style={{ fontSize: '0.88rem' }}>{r.viTitle}</p>
        <div className="row between" style={{ marginTop: 4 }}>
          <span className="muted" style={{ fontSize: '0.8rem' }}>
            {r.questions.length} câu hỏi · {Object.keys(r.glossary || {}).length} từ tra nhanh
          </span>
          <div className="row">
            {r.isCustom && (
              <button
                className="btn btn-danger btn-sm"
                onClick={async e => {
                  e.stopPropagation();
                  const res = await linguagoApi.deleteCustomReading(r.id);
                  setState(res.state);
                  showToast('Đã xóa bài đọc cá nhân.');
                }}
              >
                <Icon name="trash" size={14} />
              </button>
            )}
            <span style={{ color: 'var(--color-brand-primary)', fontWeight: 700, fontSize: '0.88rem' }}>Mở bài đọc →</span>
          </div>
        </div>
      </div>
    );
  };

  const isPgTab = hubTab !== 'library' && hubTab !== 'mine';

  const openCreateReadingModal = () => {
    let titleVal = '';
    let lvVal: 'A1' | 'A2' | 'B1' | 'B2' = (['A1', 'A2', 'B1', 'B2'].includes(s.user.level) ? s.user.level : 'A2') as 'A1' | 'A2' | 'B1' | 'B2';
    let bodyVal = '';

    const submitCreate = async () => {
      const cleanTitle = titleVal.trim();
      const cleanBody = bodyVal.trim();
      if (!cleanTitle || cleanBody.length < 20) {
        showToast('Vui lòng nhập tiêu đề và đoạn văn tiếng Anh (ít nhất 20 ký tự).');
        return;
      }
      const sentences = cleanBody
        .split(/(?<=[.!?])\s+/)
        .map(x => x.trim())
        .filter(Boolean)
        .map(en => ({ en, vi: '' }));

      const wc = cleanBody.split(/\s+/).filter(Boolean).length;
      try {
        const res = await linguagoApi.saveCustomReading({
          id: `custom-read-${Date.now()}`,
          title: cleanTitle,
          viTitle: 'Bài đọc cá nhân',
          level: lvVal,
          topic: 'Cá nhân',
          wordCount: wc,
          isCustom: true,
          sentences: sentences.length ? sentences : [{ en: cleanBody, vi: '' }],
          glossary: {},
          questions: [],
        });
        setState(res.state);
        closeModal();
        setHubTab('mine');
        showToast(`Đã tạo bài đọc "${cleanTitle}"!`);
        const created = res.state.spaces?.en?.customReadings?.find(x => x.title === cleanTitle);
        if (created?.id) navigate(`/app/reading/${created.id}`);
      } catch {
        showToast('Không thể lưu bài đọc cá nhân.');
      }
    };

    openModal(
      <div className="col" style={{ gap: 14 }}>
        <div className="row between">
          <h3>Tạo bài đọc cá nhân</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal} aria-label="Đóng">
            <Icon name="x" size={18} />
          </button>
        </div>
        <div className="grid-2" style={{ gap: 10 }}>
          <div className="field">
            <label htmlFor="cr-rd-title">Tiêu đề bài đọc</label>
            <input
              id="cr-rd-title"
              className="input"
              placeholder="VD: Weekly Project Status Email"
              onChange={e => { titleVal = e.target.value; }}
            />
          </div>
          <div className="field">
            <label htmlFor="cr-rd-lv">Trình độ CEFR</label>
            <select
              id="cr-rd-lv"
              className="select"
              defaultValue={lvVal}
              onChange={e => { lvVal = e.target.value as 'A1' | 'A2' | 'B1' | 'B2'; }}
            >
              <option value="A1">CEFR A1</option>
              <option value="A2">CEFR A2</option>
              <option value="B1">CEFR B1</option>
              <option value="B2">CEFR B2</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="cr-rd-body">Nội dung tiếng Anh (hệ thống sẽ tự tách câu để luyện nghe &amp; tra từ)</label>
          <textarea
            id="cr-rd-body"
            className="textarea"
            rows={6}
            placeholder="Dán email, bài báo hoặc đoạn văn tiếng Anh bạn muốn luyện đọc..."
            onChange={e => { bodyVal = e.target.value; }}
          />
        </div>
        <div className="row" style={{ justifyContent: 'flex-end', gap: 8 }}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={closeModal}>Hủy</button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => void submitCreate()}>
            Lưu &amp; Mở bài đọc
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="col" style={{ gap: 18 }}>
      <div className="hero-card col" style={{ padding: '20px 24px', gap: 14 }}>
        <div className="row between wrap" style={{ gap: 12 }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', margin: 0 }}>Thư viện Bài đọc</h1>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '0.92rem' }}>
              {pgSummary?.totals.articles ?? 176} bài đọc phân tầng A1–B2 &amp; TOEIC Part 6–7 kèm Audio, tra từ nhanh và bài tập.
            </p>
          </div>
          <div className="row wrap" style={{ gap: 8 }}>
            <input
              className="input"
              style={{ width: 260, background: 'var(--color-bg-surface)' }}
              value={searchQ}
              onChange={(e) => {
                setSearchQ(e.target.value);
                if (!isPgTab) setHubTab('shelves');
              }}
              placeholder="Tìm bài đọc TOEIC / CEFR..."
            />
            <button type="button" className="btn btn-primary btn-sm" onClick={openCreateReadingModal}>
              <Icon name="sparkles" size={15} /> Tạo bài đọc
            </button>
          </div>
        </div>

        {/* Clean 2-level navigation: Primary tabs + Filter chips */}
        <div className="row between wrap" style={{ gap: 10 }}>
          <div className="rd-underline-tabs" style={{ borderBottom: 0 }}>
            <button
              type="button"
              className={`rd-utab ${isPgTab ? 'active' : ''}`}
              onClick={() => setHubTab('shelves')}
            >
              Thư viện ({pgSummary?.totals.articles ?? 176})
            </button>
            <button
              type="button"
              className={`rd-utab ${hubTab === 'mine' ? 'active' : ''}`}
              onClick={() => setHubTab('mine')}
            >
              Bài của bạn ({pub.customReadings.length})
            </button>
          </div>

          {isPgTab && (
            <div className="pill-group" style={{ flexWrap: 'wrap' }}>
              {(
                [
                  ['shelves', 'Tất cả'],
                  ['A1', 'A1'],
                  ['A2', 'A2'],
                  ['B1', 'B1'],
                  ['B2', 'B2'],
                  ['toeic_part6', 'Part 6'],
                  ['toeic_part7', 'Part 7'],
                ] as Array<[ReadingMainTab, string]>
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`pill-opt ${hubTab === key ? 'active' : ''}`}
                  onClick={() => setHubTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {isPgTab ? (
        <PgReadingPanel
          activeView={hubTab}
          searchQuery={searchQ}
          onSelectView={(v) => setHubTab(v)}
          onSummaryLoaded={setPgSummary}
        />
      ) : (
        <div className="grid-2">
          {pub.customReadings.filter(r => levelFilter === 'ALL' || r.level === levelFilter).length ? (
            pub.customReadings.filter(r => levelFilter === 'ALL' || r.level === levelFilter).map(renderCard)
          ) : (
            <div className="card col" style={{ gridColumn: '1/-1', textAlign: 'center', alignItems: 'center', padding: 32, gap: 10 }}>
              <h3>Bạn chưa tạo bài đọc cá nhân nào</h3>
              <p className="muted">Dán một đoạn báo hoặc email tiếng Anh để tự tạo bài đọc có âm thanh và tra từ nhanh.</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={openCreateReadingModal}>
                <Icon name="sparkles" size={15} /> Tạo bài đọc đầu tiên
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
