import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@/components/common/Icons';
import { useDismissiblePopover } from '@/hooks/useDismissiblePopover';
import { linguagoApi } from '@/services/linguagoApi';
import { playSfx } from '@/utils/learningUtils';
import type { TranslationScenario } from './translationScenarios';

interface SentenceEval {
  score10: number;
  status: 'excellent' | 'good' | 'needs_work';
  statusLabel: string;
  overview: string;
  structureHint: string;
  improvements: string[];
  improvedSentence: string;
}

interface TranslationStudioProps {
  scenario: TranslationScenario;
  soundEffects: boolean;
  onBack: () => void;
  onSavedToPg?: () => void;
  showToast: (msg: string) => void;
}

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function speakEn(text: string) {
  if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore speech errors
  }
}

export function TranslationStudio({
  scenario,
  soundEffects,
  onBack,
  onSavedToPg,
  showToast,
}: TranslationStudioProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [evals, setEvals] = useState<Record<number, SentenceEval>>({});
  const [rightMode, setRightMode] = useState<'idle' | 'hint' | 'eval'>('idle');
  const [checking, setChecking] = useState(false);
  const [savingPg, setSavingPg] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const shortcutsRef = useRef<HTMLDivElement | null>(null);
  const closeShortcuts = useCallback(() => setShowShortcuts(false), []);
  useDismissiblePopover(showShortcuts, closeShortcuts, shortcutsRef);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [listening, setListening] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const recognitionRef = useRef<any>(null);

  const total = scenario.sentences.length;
  const current = scenario.sentences[activeIdx] || scenario.sentences[0];
  const currentInput = inputs[activeIdx] ?? '';
  const currentEval = evals[activeIdx] ?? null;

  // Reset state when scenario changes
  useEffect(() => {
    setActiveIdx(0);
    setInputs({});
    setEvals({});
    setRightMode('idle');
    setElapsedSec(0);
  }, [scenario.id]);

  // Live session timer
  useEffect(() => {
    const iv = window.setInterval(() => setElapsedSec(s => s + 1), 1000);
    return () => window.clearInterval(iv);
  }, [scenario.id]);

  const completedCount = useMemo(
    () => Object.values(evals).filter(e => e.score10 >= 6).length,
    [evals]
  );

  const avgScore = useMemo(() => {
    const list = Object.values(evals);
    if (!list.length) return null;
    const sum = list.reduce((acc, e) => acc + e.score10, 0);
    return (sum / list.length).toFixed(1);
  }, [evals]);

  const combinedTranslation = useMemo(() => {
    return scenario.sentences
      .map((_, i) => (inputs[i] || '').trim())
      .filter(Boolean)
      .join(' ');
  }, [inputs, scenario.sentences]);

  const combinedWords = useMemo(() => {
    const clean = combinedTranslation.trim();
    return clean ? clean.split(/\s+/).length : 0;
  }, [combinedTranslation]);

  const selectSentence = (idx: number) => {
    if (idx < 0 || idx >= total) return;
    setActiveIdx(idx);
    setRightMode(evals[idx] ? 'eval' : 'idle');
    setTimeout(() => textareaRef.current?.focus(), 40);
  };

  const handleCheck = async () => {
    if (!current) return;
    setChecking(true);
    try {
      const result = await linguagoApi.evaluateTranslationSentence({
        userText: currentInput,
        refEn: current.refEn || '',
        structureHint: current.structure,
        vocabHints: current.vocab,
        speakerEn: current.speakerEn || '',
      });
      setEvals(prev => ({ ...prev, [activeIdx]: result }));
      setRightMode('eval');
      playSfx(result.score10 >= 7 ? 'ok' : 'err', soundEffects);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Không thể chấm bản dịch lúc này.');
    } finally {
      setChecking(false);
    }
  };

  const handleSkip = () => {
    if (activeIdx < total - 1) {
      selectSentence(activeIdx + 1);
    } else {
      showToast('Bạn đang ở câu cuối cùng của bài luyện dịch!');
    }
  };

  const handleApplyAndNext = () => {
    if (!currentEval) return;
    const cleanImproved = currentEval.improvedSentence.replace(/^[A-Za-z\s]+:\s*/, '');
    setInputs(prev => ({ ...prev, [activeIdx]: cleanImproved }));
    if (activeIdx < total - 1) {
      selectSentence(activeIdx + 1);
    } else {
      showToast('Đã áp dụng câu cải thiện cho câu cuối cùng!');
    }
  };

  const handleToggleMic = () => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Trình duyệt hiện tại chưa hỗ trợ nhập giọng nói.');
      return;
    }
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (e: any) => {
        const transcript = e.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          setInputs(prev => ({
            ...prev,
            [activeIdx]: prev[activeIdx] ? `${prev[activeIdx].trim()} ${transcript}` : transcript,
          }));
        }
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      recognitionRef.current = rec;
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const handleSaveToPostgres = async () => {
    if (!combinedTranslation.trim()) {
      showToast('Hãy dịch ít nhất 1 câu trước khi lưu bài viết.');
      return;
    }
    setSavingPg(true);
    try {
      const status = combinedWords >= 50 ? 'DaNop' : 'BanNhap';
      const suggestions = Object.values(evals)
        .flatMap(e =>
          e.improvements.slice(0, 1).map(imp => ({
            type: 'NguPhap',
            original: imp.slice(0, 140),
            fix: e.improvedSentence.slice(0, 140),
          }))
        )
        .slice(0, 6);

      const saved = await linguagoApi.savePgWriting({
        title: `Luyện dịch · ${scenario.title}`,
        content: combinedTranslation,
        status,
        suggestions,
      });
      showToast(
        status === 'DaNop'
          ? `Đã nộp bài viết (${saved.word_count} từ · #${saved.id})!`
          : `Đã lưu bản nháp (${saved.word_count} từ · cần ≥ 50 từ để nộp chính thức).`
      );
      onSavedToPg?.();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Không thể lưu bài viết lúc này.');
    } finally {
      setSavingPg(false);
    }
  };

  // Keyboard shortcuts: Ctrl+Enter = Check, Alt+H = Hint, Alt+N = Next
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        void handleCheck();
      } else if (e.altKey && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setRightMode('hint');
      } else if (e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const insertVocab = (en: string) => {
    setInputs(prev => ({
      ...prev,
      [activeIdx]: prev[activeIdx] ? `${prev[activeIdx].trim()} ${en}` : en,
    }));
    textareaRef.current?.focus();
  };

  return (
    <div className="col" style={{ gap: 14 }}>
      {/* TOP STATUS BAR — mirrors reference pill metadata bar */}
      <div className="tr-topbar">
        <div className="tr-pills-row">
          <button className="btn btn-secondary btn-sm" onClick={onBack}>
            <Icon name="arrowLeft" size={14} /> Quay lại
          </button>
          <span className="tr-meta-pill emerald">
            Chủ đề: <strong>{scenario.title}</strong>
          </span>
          <span className="tr-meta-pill indigo">
            CEFR {scenario.level} · Độ khó {scenario.difficulty}
          </span>
          <span className="tr-meta-pill amber">
            Đạt chuẩn: <strong>{completedCount}/{total} câu</strong>
            {avgScore ? ` · TB ${avgScore}/10` : ''}
          </span>
        </div>

        <div ref={shortcutsRef} className="row" style={{ gap: 8, position: 'relative' }}>
          <button
            className="btn btn-secondary btn-sm"
            disabled={savingPg || combinedWords === 0}
            onClick={handleSaveToPostgres}
          >
            <Icon name="check" size={14} />{' '}
            {savingPg
              ? 'Đang lưu...'
              : combinedWords >= 50
                ? `Nộp bài (${combinedWords} từ)`
                : `Lưu bản nháp (${combinedWords}/50 từ)`}
          </button>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setShowShortcuts(v => !v)}
          >
            <Icon name="fileText" size={14} /> Phím tắt
          </button>
          {showShortcuts && (
            <div className="tr-shortcut-pop">
              <strong>Phím tắt luyện dịch</strong>
              <div><code>Ctrl + Enter</code> — Kiểm tra bản dịch</div>
              <div><code>Alt + H</code> — Mở gợi ý từ vựng</div>
              <div><code>Alt + N</code> — Bỏ qua / Sang câu tiếp</div>
            </div>
          )}
        </div>
      </div>

      {/* MAIN 2-COLUMN TRANSLATION STUDIO */}
      <div className="tr-studio">
        {/* LEFT PANEL: Bilingual Source + Translation Input */}
        <div className="tr-panel">
          <div className="tr-panel-head">
            <div className="row" style={{ gap: 10 }}>
              <strong>{scenario.mode === 'dialogue' ? 'Hội thoại song ngữ' : 'Đoạn văn song ngữ'}</strong>
              <span className="tr-timer-chip">
                <Icon name="clock" size={13} /> {formatTimer(elapsedSec)}
              </span>
            </div>
            <span className="tr-counter-chip">
              Câu {activeIdx + 1}/{total}
            </span>
          </div>

          {/* Source text container */}
          <div className="tr-source-box">
            {scenario.mode === 'dialogue' ? (
              <div className="tr-dialogue-list">
                {scenario.sentences.map((s, idx) => {
                  const isActive = idx === activeIdx;
                  const ev = evals[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`tr-dlg-row ${isActive ? 'is-active' : ''} ${ev ? `is-${ev.status}` : ''}`}
                      onClick={() => selectSentence(idx)}
                    >
                      <span className="tr-dlg-speaker">
                        {s.speakerVi ? `${s.speakerVi}:` : `Câu ${idx + 1}:`}
                      </span>
                      <span className="tr-dlg-text">
                        {s.vi}
                        {ev && (
                          <span className={`tr-mini-score ${ev.status}`}>
                            {ev.score10}/10
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="tr-passage-flow">
                {scenario.sentences.map((s, idx) => {
                  const isActive = idx === activeIdx;
                  const ev = evals[idx];
                  return (
                    <span
                      key={idx}
                      role="button"
                      tabIndex={0}
                      className={`tr-inline-sent ${isActive ? 'is-active' : ''} ${ev ? `is-${ev.status}` : ''}`}
                      onClick={() => selectSentence(idx)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') selectSentence(idx);
                      }}
                    >
                      {s.vi}{' '}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Translation Input Box + Mic Button */}
          <div className="tr-input-area">
            <div className="tr-input-wrap">
              <textarea
                ref={textareaRef}
                className="tr-textarea"
                value={currentInput}
                onChange={e => setInputs(prev => ({ ...prev, [activeIdx]: e.target.value }))}
                placeholder="Nhập bản dịch tiếng Anh của bạn tại đây... (Nhấn Ctrl + Enter để kiểm tra)"
              />
              <button
                type="button"
                className={`tr-mic-btn ${listening ? 'recording' : ''}`}
                title={listening ? 'Dừng ghi âm' : 'Nói tiếng Anh để điền bản dịch'}
                onClick={handleToggleMic}
              >
                <Icon name="mic" size={16} />
              </button>
            </div>

            <div className="tr-actions sp-thumb-bar">
              <div className="tr-progress-dots" aria-label="Tiến độ các câu">
                {scenario.sentences.map((_, idx) => {
                  const ev = evals[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`tr-dot ${idx === activeIdx ? 'active' : ''} ${ev ? ev.status : ''}`}
                      title={`Câu ${idx + 1}${ev ? ` (${ev.score10}/10)` : ''}`}
                      onClick={() => selectSentence(idx)}
                    />
                  );
                })}
              </div>

              <div className="row" style={{ gap: 8 }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleSkip}>
                  <Icon name="play" size={13} /> Bỏ qua
                </button>
                <button
                  type="button"
                  className="btn tr-btn-hint btn-sm"
                  onClick={() => setRightMode(m => (m === 'hint' ? (currentEval ? 'eval' : 'idle') : 'hint'))}
                >
                  <Icon name="sparkles" size={14} /> Xem gợi ý
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={checking}
                  onClick={() => void handleCheck()}
                >
                  <Icon name="check" size={14} /> {checking ? 'Đang chấm...' : 'Kiểm tra'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Smart Assistant / Hints / Evaluation */}
        <div className="tr-panel tr-panel-right">
          <div className="tr-panel-head">
            <strong>
              {rightMode === 'eval'
                ? 'Đánh giá bản dịch'
                : rightMode === 'hint'
                  ? 'Gợi ý từ vựng & Cấu trúc'
                  : 'Trợ lý học tập'}
            </strong>
            {current?.refEn && (rightMode === 'eval' || rightMode === 'hint') && (
              <button
                type="button"
                className="tr-head-btn"
                onClick={() => speakEn(current.refEn || '')}
              >
                <Icon name="volume" size={14} /> Nghe mẫu
              </button>
            )}
          </div>

          <div className="tr-right-body">
            {rightMode === 'idle' && (
              <div className="tr-guide-card">
                <div className="tr-guide-title">
                  <Icon name="sparkles" size={16} /> Hướng dẫn luyện tập
                </div>
                <p>
                  Bấm nút <strong>&quot;Xem gợi ý&quot;</strong> nếu bạn cần từ vựng chuyên ngành hoặc khung cấu trúc câu tiếng Anh.
                </p>
                <p>
                  Nhập bản dịch rồi bấm <strong>&quot;Kiểm tra&quot;</strong> (hoặc <code>Ctrl + Enter</code>) để hệ thống chấm điểm thang 10, bắt lỗi chính tả/ngữ pháp và đề xuất câu cải thiện.
                </p>
                <div className="tr-quote-box">
                  &ldquo;Một câu dịch chuẩn hôm nay là nền tảng cho sự tự tin trong kỳ thi TOEIC ngày mai.&rdquo;
                </div>
              </div>
            )}

            {rightMode === 'hint' && current && (
              <div className="col" style={{ gap: 12 }}>
                <div className="tr-section-label">Từ vựng gợi ý (chạm để chèn nhanh)</div>
                {current.vocab.length > 0 ? (
                  <div className="col" style={{ gap: 8 }}>
                    {current.vocab.map((v, i) => (
                      <div key={i} className="tr-vocab-card">
                        <div className="col" style={{ gap: 2 }}>
                          <strong style={{ color: 'var(--color-brand-primary)' }}>{v.en}</strong>
                          <span className="muted" style={{ fontSize: '0.84rem' }}>{v.vi}</span>
                        </div>
                        <div className="row" style={{ gap: 6 }}>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            style={{ minHeight: 30, padding: '4px 8px' }}
                            title="Nghe phát âm"
                            onClick={() => speakEn(v.en)}
                          >
                            <Icon name="volume" size={14} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ minHeight: 30, padding: '4px 10px' }}
                            onClick={() => insertVocab(v.en)}
                          >
                            + Chèn
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="card subtle" style={{ padding: 12, fontSize: '0.86rem' }}>
                    Đây là đoạn văn bản bạn tự dán — hãy tập trung giữ đúng thì, chủ ngữ và từ nối logic của câu gốc.
                  </div>
                )}

                <div className="tr-structure-box">
                  <div className="tr-structure-title">💡 Gợi ý cấu trúc câu:</div>
                  <div className="tr-structure-code">{current.structure}</div>
                </div>
              </div>
            )}

            {rightMode === 'eval' && currentEval && (
              <div className="col" style={{ gap: 12 }}>
                {/* Score & Status Header */}
                <div className="tr-eval-head">
                  <span className={`tr-eval-status ${currentEval.status}`}>
                    {currentEval.status === 'excellent'
                      ? '★ '
                      : currentEval.status === 'good'
                        ? '✓ '
                        : '✕ '}
                    {currentEval.statusLabel}
                  </span>
                  <span className={`tr-eval-score ${currentEval.status}`}>
                    {currentEval.score10}/10
                  </span>
                </div>

                {/* Overview + Structure Hint */}
                <div className="tr-eval-box">
                  <div className="tr-eval-subhead">Nhận xét tổng quan</div>
                  <p style={{ fontSize: '0.88rem', lineHeight: 1.55, margin: 0 }}>
                    {currentEval.overview}
                  </p>
                  <div className="tr-structure-box" style={{ marginTop: 10 }}>
                    <div className="tr-structure-title">💡 Gợi ý cấu trúc câu:</div>
                    <div className="tr-structure-code">{currentEval.structureHint}</div>
                  </div>
                </div>

                {/* Bullet Improvements */}
                <div className="tr-eval-box">
                  <div className="tr-eval-subhead">✎ Điểm cần cải thiện</div>
                  <ul className="tr-imp-list">
                    {currentEval.improvements.map((imp, idx) => (
                      <li key={idx}>{imp}</li>
                    ))}
                  </ul>
                </div>

                {/* Soft Rose Improved Sentence Box */}
                <div className="tr-improved-box">
                  <div className="row between" style={{ marginBottom: 6 }}>
                    <strong className="tr-improved-title">📚 Gợi ý câu cải thiện</strong>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ minHeight: 28, padding: '2px 8px' }}
                      onClick={() => speakEn(currentEval.improvedSentence.replace(/^[A-Za-z\s]+:\s*/, ''))}
                    >
                      <Icon name="volume" size={14} /> Nghe
                    </button>
                  </div>
                  <div className="tr-improved-text">{currentEval.improvedSentence}</div>
                  <div className="row between" style={{ marginTop: 10 }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setRightMode('hint')}
                    >
                      Xem từ vựng
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={handleApplyAndNext}
                    >
                      {activeIdx < total - 1 ? 'Áp dụng & Câu tiếp →' : 'Áp dụng câu mẫu ✓'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
