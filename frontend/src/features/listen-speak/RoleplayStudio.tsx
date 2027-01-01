import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@/components/common/Icons';
import { useDismissiblePopover } from '@/hooks/useDismissiblePopover';
import { getRoleplayAvatar, GogoMascot } from '@/components/common/Illustrations';
import { linguagoApi } from '@/services/linguagoApi';
import { createDefaultSTTAdapter, resolveBestSTTAdapter } from '@/services/sttAdapter';
import { playSfx } from '@/utils/learningUtils';
import { ROLEPLAY_SCENARIOS, type RoleplayScenario } from './roleplayScenarios';

interface ChatMessage {
  who: 'partner' | 'user';
  role?: string;
  text: string;
  ipa?: string;
  vi?: string;
  br04?: {
    score: number;
    words: Array<{ word: string; spoken: string | null; status: 'matched' | 'wrong' | 'missing' }>;
  };
}

interface RoleplayStudioProps {
  initialLevel: string;
  soundEffects: boolean;
  onBack: () => void;
  showToast: (msg: string) => void;
}

function speakEn(text: string, rate = 0.95) {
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

export function RoleplayStudio({
  initialLevel,
  soundEffects,
  onBack,
  showToast,
}: RoleplayStudioProps) {
  const [levelFilter, setLevelFilter] = useState(initialLevel || 'ALL');
  const [scenarioId, setScenarioId] = useState(() => {
    const match = ROLEPLAY_SCENARIOS.find(s => !initialLevel || initialLevel === 'ALL' || s.level === initialLevel);
    return match ? match.id : ROLEPLAY_SCENARIOS[0].id;
  });
  const [turnIdx, setTurnIdx] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [recording, setRecording] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [showOpts, setShowOpts] = useState(false);
  const optsRef = useRef<HTMLDivElement | null>(null);
  const closeOpts = useCallback(() => setShowOpts(false), []);
  useDismissiblePopover(showOpts, closeOpts, optsRef);
  const [opts, setOpts] = useState({ ipa: true, vi: true, hints: true, colorWords: true });

  const adapterRef = useRef(createDefaultSTTAdapter());

  const filteredScenarios = useMemo(
    () => ROLEPLAY_SCENARIOS.filter(s => levelFilter === 'ALL' || s.level === levelFilter),
    [levelFilter]
  );

  const scenario: RoleplayScenario =
    ROLEPLAY_SCENARIOS.find(s => s.id === scenarioId) || ROLEPLAY_SCENARIOS[0];

  const resetScenario = (sc: RoleplayScenario) => {
    setTurnIdx(0);
    setDraft('');
    setMessages([
      {
        who: 'partner',
        role: sc.turns[0].partnerRole,
        text: sc.turns[0].partner,
        ipa: sc.turns[0].ipa,
        vi: sc.turns[0].vi,
      },
    ]);
  };

  useEffect(() => {
    let alive = true;
    resolveBestSTTAdapter()
      .then(({ adapter }) => {
        if (alive) adapterRef.current = adapter;
      })
      .catch(() => {});
    return () => {
      alive = false;
      adapterRef.current.stop();
    };
  }, []);

  useEffect(() => {
    resetScenario(scenario);
    return () => adapterRef.current.stop();
  }, [scenario.id]);

  const currentTurn = scenario.turns[turnIdx] || null;
  const completed = turnIdx >= scenario.turns.length;

  const userScores = useMemo(
    () => messages.filter(m => m.who === 'user' && m.br04).map(m => m.br04!.score),
    [messages]
  );

  const avgScore = useMemo(() => {
    if (!userScores.length) return null;
    return Math.round(userScores.reduce((a, b) => a + b, 0) / userScores.length);
  }, [userScores]);

  const practiceWords = useMemo(() => {
    const map = new Map<string, string>();
    for (const m of messages) {
      if (m.who === 'user' && m.br04) {
        for (const w of m.br04.words) {
          if (w.status !== 'matched') map.set(w.word, w.status);
        }
      }
    }
    return Array.from(map.entries()).slice(0, 8);
  }, [messages]);

  const handleSend = async (spokenRaw?: string) => {
    const text = (spokenRaw ?? draft).trim();
    if (!text || !currentTurn) return;

    let br04: ChatMessage['br04'];
    try {
      const res = await linguagoApi.scorePronunciationBR04({
        targetText: currentTurn.targetEn,
        spokenText: text,
      });
      br04 = { score: res.score, words: res.words };
      playSfx(res.score >= 70 ? 'ok' : 'err', soundEffects);
    } catch {
      // ignore
    }

    const nextMsgs: ChatMessage[] = [...messages, { who: 'user', text, br04 }];
    const nextIdx = turnIdx + 1;
    if (nextIdx < scenario.turns.length) {
      const nt = scenario.turns[nextIdx];
      nextMsgs.push({
        who: 'partner',
        role: nt.partnerRole,
        text: nt.partner,
        ipa: nt.ipa,
        vi: nt.vi,
      });
      speakEn(nt.partner, 0.95);
    } else {
      showToast('Chúc mừng! Bạn đã hoàn thành trọn vẹn kịch bản hội thoại!');
    }
    setMessages(nextMsgs);
    setTurnIdx(nextIdx);
    setDraft('');
  };

  const handleMic = () => {
    const adapter = adapterRef.current;
    if (recording) {
      adapter.stop();
      setRecording(false);
      return;
    }
    setMicError(null);
    setRecording(true);
    adapter.start({
      onInterim: txt => setDraft(txt),
      onFinal: txt => {
        setMicError(null);
        setDraft(txt);
      },
      onError: msg => {
        setRecording(false);
        setMicError(msg);
        showToast(msg);
      },
      onEnd: () => setRecording(false),
    });
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      {/* Top Bar + Scenario Pills */}
      <div className="card col" style={{ gap: 12, padding: '14px 18px' }}>
        <div className="row between" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div className="breadcrumb">
            <button onClick={onBack}>
              <Icon name="arrowLeft" size={14} /> Hub Nghe &amp; Nói
            </button>
            <span>/</span>
            <strong>Hội thoại Nhập vai ({ROLEPLAY_SCENARIOS.length} kịch bản A1–B2)</strong>
          </div>

          <div ref={optsRef} className="row" style={{ gap: 8, position: 'relative' }}>
            <div className="pill-group">
              {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
                <button
                  key={lv}
                  className={`pill-opt ${levelFilter === lv ? 'active' : ''}`}
                  onClick={() => {
                    setLevelFilter(lv);
                    if (lv !== 'ALL' && scenario.level !== lv) {
                      const firstInLv = ROLEPLAY_SCENARIOS.find(s => s.level === lv);
                      if (firstInLv) setScenarioId(firstInLv.id);
                    }
                  }}
                >
                  {lv === 'ALL' ? 'Tất cả' : lv}
                </button>
              ))}
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setShowOpts(v => !v)}>
              <Icon name="grid" size={14} /> Tùy chọn hiển thị
            </button>
            {showOpts && (
              <div className="ex-display-pop" style={{ width: 240 }}>
                {(
                  [
                    ['ipa', 'Hiện phiên âm IPA'],
                    ['vi', 'Hiện dịch tiếng Việt'],
                    ['hints', 'Hiện gợi ý câu trả lời'],
                    ['colorWords', 'Tô màu đối chiếu từng từ'],
                  ] as const
                ).map(([k, lbl]) => (
                  <label key={k} className="row between" style={{ fontSize: '0.84rem', cursor: 'pointer' }}>
                    <span>{lbl}</span>
                    <input
                      type="checkbox"
                      checked={opts[k]}
                      onChange={e => setOpts(prev => ({ ...prev, [k]: e.target.checked }))}
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="sp-article-pills">
          {filteredScenarios.map(sc => (
            <button
              key={sc.id}
              type="button"
              className={`pill-opt ${scenario.id === sc.id ? 'active' : ''}`}
              onClick={() => setScenarioId(sc.id)}
            >
              {sc.level} · {sc.title}
            </button>
          ))}
        </div>
      </div>

      {/* 2-COLUMN ROLEPLAY STUDIO */}
      <div className="sp-studio">
        {/* LEFT: INTERACTIVE CHAT BUBBLES + MIC INPUT */}
        <div className="card col" style={{ gap: 14, padding: 20 }}>
          <div className="row between" style={{ flexWrap: 'wrap', gap: 8 }}>
            <div>
              <div className="row" style={{ gap: 8 }}>
                <span className="badge primary">CEFR {scenario.level}</span>
                <span className="badge neutral">{scenario.category}</span>
              </div>
              <h2 style={{ fontSize: '1.16rem', margin: '6px 0 2px' }}>{scenario.title}</h2>
              <div className="muted" style={{ fontSize: '0.84rem' }}>
                Vai của bạn: <strong>{scenario.yourRole}</strong> · Nhiệm vụ: {scenario.mission}
              </div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => resetScenario(scenario)}>
              <Icon name="refresh" size={14} /> Hội thoại mới
            </button>
          </div>

          {/* Chat Thread */}
          <div className="sp-chat-thread">
            {messages.map((m, idx) => (
              <div key={idx} className={`sp-chat-bubble ${m.who}`}>
                <div className="row between" style={{ gap: 8 }}>
                  <div className="row" style={{ gap: 8 }}>
                    {m.who === 'partner' && (
                      <img src={getRoleplayAvatar(scenario.id)} alt="" className="sp-rp-avatar" />
                    )}
                    <strong style={{ fontSize: '0.8rem', opacity: 0.85 }}>
                      {m.who === 'partner' ? m.role || 'Đối tác' : `Bạn (${scenario.yourRole})`}
                    </strong>
                  </div>
                  {m.who === 'partner' ? (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ minHeight: 26, padding: '2px 7px' }}
                      onClick={() => speakEn(m.text, 0.95)}
                    >
                      <Icon name="volume" size={14} />
                    </button>
                  ) : m.br04 ? (
                    <span className={`badge ${m.br04.score >= 80 ? 'success' : m.br04.score >= 60 ? 'warning' : 'danger'}`}>
                      Phát âm: {m.br04.score}/100
                    </span>
                  ) : null}
                </div>

                {m.who === 'user' && opts.colorWords && m.br04 ? (
                  <div className="sp-br04-line compact">
                    {m.br04.words.map((w, wi) => (
                      <span key={wi} className={`sp-word-chip sm ${w.status}`}>
                        {w.word}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div style={{ fontWeight: 600, fontSize: '0.95rem', lineHeight: 1.5 }}>{m.text}</div>
                )}

                {m.who === 'partner' && opts.ipa && m.ipa && (
                  <div className="ipa-text muted" style={{ fontSize: '0.82rem' }}>
                    {m.ipa}
                  </div>
                )}
                {m.who === 'partner' && opts.vi && m.vi && (
                  <div className="muted" style={{ fontSize: '0.83rem' }}>{m.vi}</div>
                )}
              </div>
            ))}
          </div>

          {/* Suggestions + Mic / Input Bar */}
          {!completed && currentTurn ? (
            <div className="col" style={{ gap: 10 }}>
              {opts.hints && (
                <div className="col" style={{ gap: 6 }}>
                  <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                    Gợi ý câu trả lời ({currentTurn.targetVi}):
                  </span>
                  <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                    {currentTurn.altSuggestions.map((sg, i) => (
                      <button
                        key={i}
                        type="button"
                        className="as-btn-soft sm"
                        onClick={() => setDraft(sg)}
                      >
                        {sg}
                      </button>
                    ))}
                  </div>
                </div>
              )}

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

              <div className="row sp-thumb-bar" style={{ gap: 8 }}>
                <button
                  type="button"
                  className={`btn ${recording ? 'btn-danger' : 'btn-primary'} btn-sm thumb-mic`}
                  aria-pressed={recording}
                  onClick={handleMic}
                >
                  <Icon name="mic" size={15} /> {recording ? 'Dừng' : 'Nói (Mic)'}
                </button>
                <input
                  className="input"
                  style={{ flex: 1 }}
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') void handleSend();
                  }}
                  placeholder="Nói qua Micro hoặc nhập phản hồi tiếng Anh rồi bấm Gửi..."
                />
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={!draft.trim()}
                  onClick={() => void handleSend()}
                >
                  Gửi →
                </button>
              </div>
            </div>
          ) : (
            <div className="card subtle row between" style={{ padding: '12px 16px', gap: 12 }}>
              <div className="row" style={{ gap: 12, alignItems: 'center' }}>
                <GogoMascot variant="celebrate" size={64} alt="Gogo chúc mừng hoàn thành hội thoại" />
                <strong>Đã hoàn thành kịch bản {scenario.title}!</strong>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => resetScenario(scenario)}>
                Luyện lại kịch bản
              </button>
            </div>
          )}
        </div>

        {/* RIGHT: SESSION PROGRESS, AVG BR-04 SCORE & PRACTICE WORDS */}
        <div className="card col" style={{ gap: 14, padding: 18 }}>
          <div className="row between">
            <strong style={{ fontSize: '0.96rem' }}>Tiến độ Hội thoại</strong>
            <span className="badge primary">
              {Math.min(turnIdx, scenario.turns.length)}/{scenario.turns.length} lượt
            </span>
          </div>

          <div className="as-mini-progress">
            <div style={{ width: `${Math.round((Math.min(turnIdx, scenario.turns.length) / scenario.turns.length) * 100)}%` }} />
          </div>

          <div className="card subtle col" style={{ padding: 14, gap: 6 }}>
            <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 700 }}>ĐIỂM PHÁT ÂM TRUNG BÌNH</span>
            <div className="row" style={{ gap: 8, alignItems: 'baseline' }}>
              <span className="kpi-num" style={{ fontSize: '1.6rem' }}>{avgScore ?? '--'}</span>
              <span className="muted">/ 100 điểm</span>
            </div>
          </div>

          <div className="col" style={{ gap: 8 }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
              TỪ CẦN LUYỆN THÊM TRONG PHIÊN
            </span>
            {practiceWords.length > 0 ? (
              <div className="col" style={{ gap: 6 }}>
                {practiceWords.map(([word, st]) => (
                  <div key={word} className="sp-fix-row">
                    <strong style={{ color: st === 'wrong' ? '#DC2626' : '#D97706' }}>{word}</strong>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ minHeight: 28, padding: '2px 8px' }}
                      onClick={() => speakEn(word.replace(/[^A-Za-z'-]/g, ''), 0.7)}
                    >
                      <Icon name="volume" size={13} /> 0.7x
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card subtle row" style={{ padding: 14, gap: 12, alignItems: 'center' }}>
                <GogoMascot
                  variant={completed ? 'celebrate' : 'mic'}
                  size={84}
                  alt={completed ? 'Gogo chúc mừng hoàn thành hội thoại' : 'Gogo cầm micro cổ vũ bạn luyện nói'}
                />
                <span className="muted" style={{ fontSize: '0.84rem', lineHeight: 1.45 }}>
                  {completed
                    ? 'Tuyệt vời! Bạn đã hoàn tất toàn bộ lượt hội thoại mà không có lỗi phát âm nổi bật.'
                    : 'Bấm Nói (Micro) hoặc nhập câu trả lời — các từ cần chỉnh sẽ tổng hợp tại đây để bạn nghe chậm 0.7x.'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
