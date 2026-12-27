import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { UnifiedAudioPlayer } from '@/components/common/AudioPlayer';
import { Icon } from '@/components/common/Icons';
import { GogoMascot } from '@/components/common/Illustrations';
import { SkeletonCard } from '@/components/common/Skeleton';
import { linguagoApi } from '@/services/linguagoApi';
import { playAudioOrSpeak, playSfx, speakText, stopAllSpeech } from '@/utils/learningUtils';

interface PgReadingDetail {
  id: number;
  level: string;
  title: string;
  audio_url: string | null;
  image_url: string | null;
  completed: boolean;
  best_score: number | null;
  content: {
    source: string;
    category: string;
    passageType: string;
    wordCount: number;
    duration: string;
    passage: string;
    sentences: string[];
    glossary: Array<{ word: string; ipa: string; meaning: string }>;
    questions: Array<{
      question: string;
      options: string[];
      answerIndex: number;
      explanation: string;
    }>;
  };
}

export function PgReadingReaderView({ articleId }: { articleId: number }) {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();

  const [article, setArticle] = useState<PgReadingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSentence, setActiveSentence] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [loopSentence, setLoopSentence] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const nativeAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setAnswers({});
    setSubmitted(false);
    setActiveSentence(-1);
    setPlaying(false);
    stopAllSpeech();

    linguagoApi
      .getReadingArticle(articleId)
      .then((res) => {
        if (active) setArticle(res);
      })
      .catch(() => {
        if (active) showToast('Không thể tải chi tiết bài đọc.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      if (nativeAudioRef.current) {
        nativeAudioRef.current.pause();
        nativeAudioRef.current = null;
      }
      stopAllSpeech();
    };
  }, [articleId]);

  if (!state) return null;
  const s = state;

  if (loading) {
    return <SkeletonCard rows={5} />;
  }
  if (!article) {
    return (
      <div className="card col" style={{ padding: 32, alignItems: 'center', gap: 12 }}>
        <h3>Không tìm thấy bài đọc hiểu</h3>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/app/reading')}>
          Quay lại Thư viện Đọc hiểu
        </button>
      </div>
    );
  }

  const c = article.content;
  const segments = c.sentences.map((en) => ({ en, vi: '' }));
  const fontPx = s.settings.readingFontPx || 16;

  const playSentenceAt = (idx: number) => {
    if (idx < 0 || idx >= segments.length) {
      setActiveSentence(-1);
      setPlaying(false);
      return;
    }
    setActiveSentence(idx);
    setPlaying(true);
    speakText(segments[idx].en, s.settings, s.settings.audioSpeed, () => {
      setPlaying((isNowPlaying) => {
        if (isNowPlaying) {
          const nextIdx = loopSentence ? idx : idx + 1;
          if (nextIdx < segments.length) {
            window.setTimeout(() => playSentenceAt(nextIdx), 150);
            return true;
          }
        }
        setActiveSentence(-1);
        return false;
      });
    });
  };

  const handleSubmitQuiz = async () => {
    setSubmitted(true);
    const total = c.questions.length;
    const correct = c.questions.filter((q, i) => answers[i] === q.answerIndex).length;
    const pct = total ? Math.round((correct / total) * 100) : 100;
    playSfx(pct >= 60 ? 'ok' : 'err', s.settings.soundEffects);
    try {
      const res = await linguagoApi.completeReadingArticle(article.id, pct);
      setArticle((prev) => (prev ? { ...prev, completed: res.completed, best_score: res.best_score } : prev));
      showToast(`Đúng ${correct}/${total} (${pct}%) — Đã lưu kết quả!`);
    } catch {
      showToast('Không thể lưu tiến độ bài đọc.');
    }
  };

  const handleMarkRead = async () => {
    try {
      const res = await linguagoApi.completeReadingArticle(article.id, 100);
      setArticle((prev) => (prev ? { ...prev, completed: res.completed, best_score: res.best_score } : prev));
      showToast('Đã đánh dấu hoàn thành bài đọc!');
    } catch {
      showToast('Không thể cập nhật tiến độ.');
    }
  };

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div className="breadcrumb">
          <button type="button" onClick={() => navigate('/app/reading')}>
            <Icon name="arrowLeft" size={14} /> Thư viện Đọc hiểu
          </button>
          <span>/</span>
          <span className="badge primary">CEFR {article.level}</span>
          <span>/</span>
          <strong>{article.title}</strong>
        </div>
        <div className="row wrap" style={{ gap: 8 }}>
          <span className="badge accent">{c.category}</span>
          <span className="badge neutral">{c.wordCount} từ · {c.duration}</span>
          {article.completed && <span className="badge success">Hoàn thành ✓</span>}
        </div>
      </div>

      {/* Sky Blue Audio Player with Native MP3 + Sentence-by-sentence fallback */}
      <UnifiedAudioPlayer
        segments={segments}
        activeIdx={activeSentence}
        isPlaying={playing}
        speed={s.settings.audioSpeed || 1.0}
        accent={s.settings.audioAccent || 'en-US'}
        loop={loopSentence}
        variant="reading"
        showVi={false}
        audioUrl={article.audio_url}
        onTogglePlay={() => {
          if (playing) {
            if (nativeAudioRef.current) {
              nativeAudioRef.current.pause();
            }
            stopAllSpeech();
            setPlaying(false);
          } else if (article.audio_url) {
            stopAllSpeech();
            if (!nativeAudioRef.current || nativeAudioRef.current.src !== new URL(article.audio_url, window.location.origin).href) {
              nativeAudioRef.current = new Audio(article.audio_url);
            }
            const audio = nativeAudioRef.current;
            audio.playbackRate = s.settings.audioSpeed || 1.0;
            audio.loop = loopSentence;
            audio.onended = () => setPlaying(false);
            setPlaying(true);
            audio.play().catch(() => {
              playAudioOrSpeak(article.audio_url, c.passage, s.settings, s.settings.audioSpeed, () => setPlaying(false));
            });
          } else {
            playSentenceAt(activeSentence >= 0 ? activeSentence : 0);
          }
        }}
        onPrev={() => activeSentence > 0 && playSentenceAt(activeSentence - 1)}
        onNext={() => activeSentence + 1 < segments.length && playSentenceAt(activeSentence + 1)}
        onSelectSeg={(i) => playSentenceAt(i)}
        onToggleLoop={() =>
          setLoopSentence((l) => {
            if (nativeAudioRef.current) nativeAudioRef.current.loop = !l;
            return !l;
          })
        }
        onSpeedChange={async (spVal) => {
          if (nativeAudioRef.current) nativeAudioRef.current.playbackRate = spVal;
          const res = await linguagoApi.updateSettings({ audioSpeed: spVal });
          setState(res.state);
        }}
        onToggleAccent={async () => {
          const next = s.settings.audioAccent === 'en-GB' ? 'en-US' : 'en-GB';
          const res = await linguagoApi.updateSettings({ audioAccent: next });
          setState(res.state);
        }}
      />

      {/* Split Layout: Passage + Glossary (Left) & Comprehension Questions (Right) */}
      <div className={c.questions.length > 0 ? 'grid-2' : 'col'} style={{ alignItems: 'start', gap: 16 }}>
        {/* Passage Column */}
        <div className="col" style={{ gap: 14 }}>
          <div className="card col" style={{ gap: 12, padding: 20 }}>
            <div className="row between wrap" style={{ gap: 8 }}>
              <div>
                <span className="badge neutral">{c.passageType}</span>
                <h2 style={{ fontSize: '1.22rem', marginTop: 6 }}>{article.title}</h2>
              </div>
              {c.questions.length === 0 && (
                <button type="button" className="btn btn-primary btn-sm" onClick={handleMarkRead}>
                  <Icon name="check" size={14} /> {article.completed ? 'Đã đọc xong ✓' : 'Đánh dấu đã đọc'}
                </button>
              )}
            </div>

            <div className="col" style={{ gap: 8, fontSize: fontPx, lineHeight: 1.72 }}>
              {segments.map((seg, i) => {
                const isAct = i === activeSentence;
                return (
                  <p
                    key={i}
                    style={{
                      margin: 0,
                      padding: '6px 10px',
                      borderRadius: 8,
                      cursor: 'pointer',
                      background: isAct ? 'var(--color-brand-primary-soft)' : 'transparent',
                      borderLeft: isAct ? '3px solid var(--color-brand-primary)' : '3px solid transparent',
                    }}
                    title="Chạm câu để nghe phát âm"
                    onClick={() => playSentenceAt(i)}
                  >
                    {seg.en}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Enriched Glossary from 106k EN-VI Dictionary */}
          {c.glossary.length > 0 && (
            <div className="card col" style={{ gap: 10, padding: 18 }}>
              <div className="row between">
                <strong>Từ vựng trọng tâm trong bài ({c.glossary.length} từ)</strong>
                <span className="muted" style={{ fontSize: '0.78rem' }}>Tự động tra nghĩa Anh–Việt &amp; IPA</span>
              </div>
              <div className="grid-2" style={{ gap: 8 }}>
                {c.glossary.map((g, gi) => (
                  <div key={gi} className="card subtle row between" style={{ padding: '8px 12px', gap: 8 }}>
                    <div>
                      <div className="row" style={{ gap: 6 }}>
                        <strong>{g.word}</strong>
                        {g.ipa && <span className="mono muted" style={{ fontSize: '0.78rem' }}>{g.ipa}</span>}
                      </div>
                      <div className="muted" style={{ fontSize: '0.8rem' }}>{g.meaning}</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-icon"
                      onClick={() => speakText(g.word, s.settings)}
                      title="Nghe phát âm"
                    >
                      <Icon name="volume" size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* TOEIC Part 6 / Part 7 Questions Column */}
        {c.questions.length > 0 && (
          <div className="card col" style={{ gap: 14, padding: 20 }}>
            <div className="row between wrap" style={{ gap: 8 }}>
              <strong>Câu hỏi Đọc hiểu ({c.questions.length} câu)</strong>
              {submitted && (
                <div className="row" style={{ gap: 8, alignItems: 'center' }}>
                  <GogoMascot variant="celebrate" size={48} alt="Gogo chúc mừng hoàn thành bài đọc" />
                  <span className="badge success">
                    Đúng {c.questions.filter((q, i) => answers[i] === q.answerIndex).length}/{c.questions.length} câu
                  </span>
                </div>
              )}
            </div>

            {c.questions.map((q, qi) => {
              const picked = answers[qi];
              return (
                <div key={qi} className="card subtle col" style={{ gap: 8, padding: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                    Câu {qi + 1}. {q.question}
                  </div>
                  <div className="col" style={{ gap: 6 }}>
                    {q.options.map((opt, oi) => {
                      let cls = 'opt-btn';
                      if (submitted) {
                        if (oi === q.answerIndex) cls += ' correct';
                        else if (picked === oi) cls += ' wrong';
                      } else if (picked === oi) {
                        cls += ' selected';
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          className={cls}
                          style={
                            !submitted && picked === oi
                              ? { border: '2px solid var(--color-brand-primary)' }
                              : undefined
                          }
                          onClick={() => {
                            if (!submitted) setAnswers((prev) => ({ ...prev, [qi]: oi }));
                          }}
                        >
                          <strong>{String.fromCharCode(65 + oi)}.</strong> {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && q.explanation && (
                    <div className="muted" style={{ fontSize: '0.82rem', lineHeight: 1.45 }}>
                      <strong>{picked === q.answerIndex ? '✓ Chính xác: ' : '✗ Giải thích: '}</strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="row between">
              <span className="muted" style={{ fontSize: '0.84rem' }}>
                Đã chọn {Object.keys(answers).length}/{c.questions.length} câu
              </span>
              {!submitted ? (
                <button type="button" className="btn btn-primary" onClick={handleSubmitQuiz}>
                  Chấm bài &amp; Lưu kết quả
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                >
                  Làm lại bài này
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
