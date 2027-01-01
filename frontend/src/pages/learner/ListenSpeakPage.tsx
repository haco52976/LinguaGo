import { activatable } from '@/components/common/a11y';
import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { UnifiedAudioPlayer } from '@/components/common/AudioPlayer';
import { Icon } from '@/components/common/Icons';
import { GogoMascot } from '@/components/common/Illustrations';
import { ParagraphShadowingStudio } from '@/features/listen-speak/ParagraphShadowingStudio';
import { RoleplayStudio } from '@/features/listen-speak/RoleplayStudio';
import { ROLEPLAY_SCENARIOS } from '@/features/listen-speak/roleplayScenarios';
import { linguagoApi } from '@/services/linguagoApi';
import {
  classifyScore,
  findLessonById,
  getPublishedSpace,
  playSfx,
  speakText,
  stopAllSpeech,
} from '@/utils/learningUtils';

function fmtMMSS(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function ListenSpeakPage() {
  const { state, setState, openSheet, closeModal, showToast } = useApp();
  const navigate = useNavigate();
  const { mode: rawMode, id: subId } = useParams();
  const [searchParams] = useSearchParams();

  const [lsLevel, setLsLevel] = useState('');

  // PostgreSQL 12 TOEIC Listening Part 1-4 Lessons (with native MP3 audio!)
  const [pgLessons, setPgLessons] = useState<
    Array<{
      id: number;
      level: string;
      part: string;
      topic: string;
      title: string;
      instruction: string;
      audio_url: string | null;
      question_count: number;
    }>
  >([]);
  const [pgLessonDetail, setPgLessonDetail] = useState<{
    id: number;
    level: string;
    part: string;
    topic: string;
    title: string;
    instruction: string;
    audio_url: string | null;
    segments: Array<{ speaker?: string; en: string; vi?: string }>;
    questions: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
  } | null>(null);

  // Listening Unit state (Transcript ALWAYS hidden by default per UC-19!)
  const [luMode, setLuMode] = useState<'practice' | 'exam'>('practice');
  const [luActiveSeg, setLuActiveSeg] = useState(-1);
  const [luPlaying, setLuPlaying] = useState(false);
  const [luLoop, setLuLoop] = useState(false);
  const [luShowTranscript, setLuShowTranscript] = useState(false);
  const [luAnswers, setLuAnswers] = useState<Record<string, number>>({});
  const [luFlagged, setLuFlagged] = useState<Record<string, boolean>>({});
  const [luSubmitted, setLuSubmitted] = useState(false);
  const [luWarnMissing, setLuWarnMissing] = useState<number[]>([]);
  const [luElapsedSec, setLuElapsedSec] = useState(0);

  // Dictation state
  const [dictIdx, setDictIdx] = useState(0);
  const [dictSpeed, setDictSpeed] = useState(1.0);
  const [dictAutoPlay, setDictAutoPlay] = useState(true);
  const [dictInput, setDictInput] = useState('');
  const [dictRevealed, setDictRevealed] = useState<Record<string, boolean>>({});
  const [dictChecked, setDictChecked] = useState<{ score: number; matched: number; total: number; words: Array<{ word: string; ok: boolean }> } | null>(null);
  const [dictShowAns, setDictShowAns] = useState(false);
  const [dictResults, setDictResults] = useState<Record<string, number>>({});

  // STT Speaking state
  const [sttIdx, setSttIdx] = useState(0);
  const [sttSpoken, setSttSpoken] = useState('');
  const [sttResult, setSttResult] = useState<{ score: number; matched: number; total: number; words: Array<{ word: string; ok: boolean }> } | null>(null);

  // Roleplay state
  const [rpScenarioId, setRpScenarioId] = useState('rp1');
  const [rpTurnIdx, setRpTurnIdx] = useState(0);
  const [rpMessages, setRpMessages] = useState<Array<{ who: 'partner' | 'user'; text: string; ipa?: string; vi?: string }>>([]);
  const [rpToggles, setRpToggles] = useState({ ipa: true, hints: true, vi: true, colorWords: true });
  const [rpDraft, setRpDraft] = useState('');

  const mode = rawMode === 'quiz' ? 'unit' : rawMode || '';
  const queryLevel = searchParams.get('level') || '';
  const lessonParam = searchParams.get('lesson') || '';
  const fromParam = searchParams.get('from') || '';

  useEffect(() => {
    if (queryLevel && ['A1', 'A2', 'B1', 'B2', 'ALL'].includes(queryLevel.toUpperCase())) {
      setLsLevel(queryLevel.toUpperCase());
    }
  }, [queryLevel]);

  useEffect(() => {
    setLuActiveSeg(-1);
    setLuPlaying(false);
    setLuShowTranscript(false);
    setLuSubmitted(false);
    setLuWarnMissing([]);
    setLuElapsedSec(0);
    return () => stopAllSpeech();
  }, [mode, subId]);

  // Load 12 PostgreSQL TOEIC Listening Part 1-4 lessons once
  useEffect(() => {
    let active = true;
    linguagoApi
      .listListeningLessons({ level: 'ALL' })
      .then(res => {
        if (active) setPgLessons(res.items || []);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  // Load selected PG listening lesson detail when in unit mode
  useEffect(() => {
    if (mode !== 'unit' || !pgLessons.length) return;
    const lvNow = lsLevel || state?.user.level || 'ALL';
    const numericSub = subId && subId.startsWith('pg-') ? Number(subId.replace('pg-', '')) : subId && /^\d+$/.test(subId) ? Number(subId) : null;
    const target =
      (numericSub ? pgLessons.find(x => x.id === numericSub) : null) ||
      pgLessons.find(x => lvNow === 'ALL' || x.level === lvNow) ||
      pgLessons[0];
    if (!target) return;
    let active = true;
    linguagoApi
      .getListeningLesson(target.id)
      .then(d => {
        if (active) setPgLessonDetail(d);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [mode, subId, pgLessons, lsLevel, state?.user.level]);

  // Real Ctrl+Enter replay & auto-play on sentence change in Dictation mode
  useEffect(() => {
    if (mode !== 'dictation' || !state) return;
    const pubNow = getPublishedSpace(state);
    const lvNow = lsLevel || state.user.level || 'A2';
    const dList = pubNow.dictationItems.filter(d => lvNow === 'ALL' || d.level === lvNow);
    const activeList = dList.length ? dList : pubNow.dictationItems;
    const item = activeList[dictIdx % Math.max(1, activeList.length)];
    if (!item) return;

    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        speakText(item.text, state.settings, dictSpeed);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, state, lsLevel, dictIdx, dictSpeed]);

  useEffect(() => {
    if (mode !== 'dictation' || !dictAutoPlay || !state) return;
    const pubNow = getPublishedSpace(state);
    const lvNow = lsLevel || state.user.level || 'A2';
    const dList = pubNow.dictationItems.filter(d => lvNow === 'ALL' || d.level === lvNow);
    const activeList = dList.length ? dList : pubNow.dictationItems;
    const item = activeList[dictIdx % Math.max(1, activeList.length)];
    if (!item) return;
    const t = window.setTimeout(() => speakText(item.text, state.settings, dictSpeed), 220);
    return () => window.clearTimeout(t);
  }, [mode, dictIdx, dictAutoPlay, lsLevel, dictSpeed, state]);

  useEffect(() => {
    if (mode !== 'unit' || luSubmitted) return;
    const iv = window.setInterval(() => setLuElapsedSec(sec => sec + 1), 1000);
    return () => window.clearInterval(iv);
  }, [mode, luSubmitted, subId]);

  useEffect(() => {
    if (!state || mode !== 'roleplay') return;
    const pub = getPublishedSpace(state);
    const sc = pub.roleplayScenarios.find(x => x.id === rpScenarioId) || pub.roleplayScenarios[0];
    if (sc && rpMessages.length === 0) {
      setRpMessages([{ who: 'partner', text: sc.turns[0].partner, ipa: sc.turns[0].ipa, vi: sc.turns[0].vi }]);
    }
  }, [state, mode, rpScenarioId, rpMessages.length]);

  if (!state) return null;
  const s = state;
  const pub = getPublishedSpace(s);
  const effLevel = lsLevel || s.user.level || 'A2';

  // TIER 2A: CONTEXT-FIRST PARAGRAPH SHADOWING STUDIO (176 PG Readings + BR-04)
  if (mode === 'stt') {
    return (
      <ParagraphShadowingStudio
        initialLevel={effLevel === 'ALL' ? 'A2' : effLevel}
        soundEffects={s.settings.soundEffects}
        onBack={() => navigate('/app/listen-speak')}
        showToast={showToast}
      />
    );
  }

  // TIER 2B: INTERACTIVE ROLEPLAY STUDIO (8 Scenarios A1-B2 + BR-04 per turn)
  if (mode === 'roleplay') {
    return (
      <RoleplayStudio
        initialLevel={effLevel}
        soundEffects={s.settings.soundEffects}
        onBack={() => navigate('/app/listen-speak')}
        showToast={showToast}
      />
    );
  }

  // TIER 1: CONTEXT-FIRST SPEAKING & LISTENING HUB (3 STUDIO CARDS)
  if (!['unit', 'dictation', 'stt', 'roleplay'].includes(mode)) {
    const pgLuCnt = pgLessons.filter(u => effLevel === 'ALL' || u.level === effLevel).length;
    const luCnt = pgLuCnt || (pub.listeningUnits || []).filter(u => effLevel === 'ALL' || u.level === effLevel).length;
    const dCnt = pub.dictationItems.filter(d => effLevel === 'ALL' || d.level === effLevel).length;
    const lastMode = pub.progress.lastListenMode === 'quiz' ? 'unit' : pub.progress.lastListenMode || 'stt';
    const modeNames: Record<string, string> = {
      unit: 'Bài nghe TOEIC',
      dictation: 'Nghe chép chính tả',
      stt: 'Shadowing theo Đoạn văn',
      roleplay: 'Hội thoại Nhập vai',
    };

    return (
      <div className="col" style={{ gap: 20 }}>
        <div className="hero-card col" style={{ padding: 24, gap: 14 }}>
          <div className="row between" style={{ flexWrap: 'wrap', gap: 12 }}>
            <div className="row" style={{ gap: 14, alignItems: 'center', flex: '1 1 420px' }}>
              <GogoMascot variant="headphones" size={84} alt="Linh vật Gogo đeo tai nghe luyện nghe nói" />
              <div>
                <h1 style={{ fontSize: '1.58rem', margin: 0 }}>Phòng Luyện Nghe &amp; Nói</h1>
                <p className="muted" style={{ marginTop: 4 }}>
                  Luyện nói Shadowing từ 176 đoạn văn, đóng vai hội thoại 2 chiều và luyện nghe TOEIC Part 1–4 với audio bản xứ.
                </p>
              </div>
            </div>
            <button className="btn btn-primary" onClick={() => navigate(`/app/listen-speak/${lastMode}`)}>
              Tiếp tục: {modeNames[lastMode] || 'Shadowing theo Đoạn văn'} →
            </button>
          </div>
          <div className="row" style={{ flexWrap: 'wrap', gap: 10 }}>
            <span style={{ fontWeight: 600, fontSize: '0.86rem' }}>Trình độ luyện tập:</span>
            <div className="pill-group">
              {['A1', 'A2', 'B1', 'B2', 'ALL'].map(lv => (
                <button key={lv} className={`pill-opt ${effLevel === lv ? 'active' : ''}`} onClick={() => setLsLevel(lv)}>
                  {lv === 'ALL' ? 'Tất cả' : `CEFR ${lv}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="sp-hub-grid">
          {/* STUDIO 1: PARAGRAPH SHADOWING (176 PG ARTICLES) */}
          <div className="as-portal-card sp-studio-card" {...activatable(() => navigate('/app/listen-speak/stt'))}>
            <div className="row between" style={{ width: '100%' }}>
              <span className="as-icon-tile sky"><Icon name="mic" size={22} /></span>
              <span className="badge primary">176 bài đọc thực tế</span>
            </div>
            <div className="col" style={{ gap: 6, width: '100%' }}>
              <h3>Shadowing theo Đoạn văn</h3>
              <p className="muted">
                Đọc từng câu ngay trong mạch đoạn văn đầy đủ ngữ cảnh. Nghe mẫu 0.75x/1.0x, thu âm Micro sóng âm trực tiếp và chấm phát âm tô màu 3 trạng thái (Khớp / Sai / Bỏ sót).
              </p>
            </div>
            <div className="as-portal-foot">
              <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Nhận dạng giọng nói · Bấm từ sai nghe 0.7x</span>
              <span className="as-portal-link">Vào luyện nói →</span>
            </div>
          </div>

          {/* STUDIO 2: INTERACTIVE ROLEPLAY (8 SCENARIOS) */}
          <div className="as-portal-card sp-studio-card" {...activatable(() => navigate('/app/listen-speak/roleplay'))}>
            <div className="row between" style={{ width: '100%' }}>
              <span className="as-icon-tile indigo"><Icon name="sparkles" size={22} /></span>
              <span className="badge purple">{ROLEPLAY_SCENARIOS.length} kịch bản A1–B2</span>
            </div>
            <div className="col" style={{ gap: 6, width: '100%' }}>
              <h3>Hội thoại Nhập vai Thực tế</h3>
              <p className="muted">
                Đóng vai công sở &amp; đời sống (họp nhóm, đặt lịch, đàm phán, phỏng vấn). Đối tác tự đọc tiếng Anh, bạn trả lời bằng Micro và nhận điểm phát âm ngay trên từng lượt thoại.
              </p>
            </div>
            <div className="as-portal-foot">
              <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 600 }}>IPA · Dịch VI · Tổng hợp từ cần sửa</span>
              <span className="as-portal-link">Vào đóng vai →</span>
            </div>
          </div>

          {/* STUDIO 3: LISTENING & DICTATION (UC-18/19) */}
          <div className="as-portal-card sp-studio-card" {...activatable(() => navigate('/app/listen-speak/unit'))}>
            <div className="row between" style={{ width: '100%' }}>
              <span className="as-icon-tile emerald"><Icon name="headphones" size={22} /></span>
              <span className="badge success">Ẩn lời thoại mặc định</span>
            </div>
            <div className="col" style={{ gap: 6, width: '100%' }}>
              <h3>Nghe hiểu TOEIC &amp; Chép chính tả</h3>
              <p className="muted">
                Luyện nghe {pgLessons.length || 12} bài TOEIC Part 1–4 có audio bản xứ (ẩn lời thoại mặc định) hoặc luyện nghe chép chính tả tốc độ 0.6×–1.25×.
              </p>
            </div>
            <div className="as-portal-foot">
              <div className="row" style={{ gap: 8 }}>
                <button
                  type="button"
                  className="as-btn-soft sm"
                  onClick={e => {
                    e.stopPropagation();
                    navigate('/app/listen-speak/unit');
                  }}
                >
                  Bài nghe TOEIC ({pgLessons.length || luCnt})
                </button>
                <button
                  type="button"
                  className="as-btn-soft sm"
                  onClick={e => {
                    e.stopPropagation();
                    navigate('/app/listen-speak/dictation');
                  }}
                >
                  Chép chính tả ({dCnt || pub.dictationItems.length})
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const foundLesson = lessonParam ? findLessonById(pub, lessonParam) : null;
  const lqSuffix = lessonParam ? `?lesson=${lessonParam}&from=${fromParam}` : '';

  // MODE 1: 2-COLUMN LISTENING STUDIO (12 PostgreSQL TOEIC Part 1-4 MP3 Lessons primary, fallback to pub)
  if (mode === 'unit') {
    const pgMappedUnits = pgLessons.map((item, idx) => {
      const detail = pgLessonDetail && pgLessonDetail.id === item.id ? pgLessonDetail : null;
      return {
        id: `pg-${item.id}`,
        pgId: item.id,
        partNo: idx + 1,
        partLabel: item.part || `Part ${(idx % 4) + 1}`,
        level: item.level,
        title: item.title,
        instruction: detail?.instruction || item.instruction || 'Nghe audio bản xứ và chọn đáp án đúng nhất.',
        audioUrl: detail?.audio_url || item.audio_url || null,
        segments: (detail?.segments || []).map(seg => ({
          speaker: seg.speaker || 'Speaker',
          en: seg.en,
          vi: seg.vi || '',
        })),
        questions: (detail?.questions || []).map((q, qi) => ({
          id: `pg-${item.id}-q${qi + 1}`,
          q: q.q,
          opts: q.opts,
          ans: q.ans,
          exp: q.exp,
          evidenceSegIdx: undefined as number | undefined,
        })),
        questionCount: detail ? detail.questions.length : item.question_count,
      };
    });

    const fallbackUnits = (pub.listeningUnits || []).map(u => ({
      ...u,
      pgId: null as number | null,
      partLabel: `Phần ${u.partNo}`,
      audioUrl: null as string | null,
      questionCount: (u.questions || []).length,
    }));

    const allUnits = pgMappedUnits.length ? pgMappedUnits : fallbackUnits;
    const normalizedSub = subId && /^\d+$/.test(subId) ? `pg-${subId}` : subId;
    const targetUnit = normalizedSub ? allUnits.find(u => u.id === normalizedSub) : null;
    const activeLv = targetUnit && !queryLevel && lsLevel !== 'ALL' ? targetUnit.level : effLevel;
    const luList = allUnits.filter(u => activeLv === 'ALL' || u.level === activeLv);
    const listToUse = luList.length ? luList : allUnits;
    const curLu = targetUnit || listToUse[0];

    const qs = curLu.questions || [];
    const answeredCount = qs.filter(q => luAnswers[q.id] !== undefined).length;
    let correctCnt = 0;
    if (luSubmitted) qs.forEach(q => { if (luAnswers[q.id] === q.ans) correctCnt++; });
    const score10 = qs.length ? +((correctCnt / qs.length) * 10).toFixed(1) : 0;
    const grade = classifyScore(score10);
    const transcriptLocked = luMode === 'exam' && !luSubmitted;

    const playSegAt = (idx: number) => {
      if (idx < 0 || idx >= curLu.segments.length) {
        setLuActiveSeg(-1);
        setLuPlaying(false);
        return;
      }
      setLuActiveSeg(idx);
      setLuPlaying(true);
      speakText(curLu.segments[idx].en, s.settings, s.settings.audioSpeed, () => {
        setLuPlaying(nowPlaying => {
          if (nowPlaying) {
            const next = luLoop ? idx : idx + 1;
            if (next < curLu.segments.length) {
              window.setTimeout(() => playSegAt(next), 150);
              return true;
            }
          }
          setLuActiveSeg(-1);
          return false;
        });
      });
    };

    const renderSidebarInner = () => (
      <>
        <div className="col" style={{ gap: 8 }}>
          <div className="muted" style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Phần nghe ({activeLv === 'ALL' ? 'A1–B2' : `CEFR ${activeLv}`})
          </div>
          {listToUse.map(u => {
            return (
              <button
                key={u.id}
                type="button"
                className={`ls-part-btn ${u.id === curLu.id ? 'active' : ''}`}
                onClick={() => {
                  closeModal();
                  navigate(`/app/listen-speak/unit/${u.id}${lqSuffix}`);
                }}
              >
                <div className="row between">
                  <strong style={{ fontSize: '0.86rem' }}>{u.partLabel} · {u.level}</strong>
                  <span className="muted" style={{ fontSize: '0.76rem' }}>{u.questionCount} câu</span>
                </div>
                <div className="muted" style={{ fontSize: '0.78rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {u.title.replace(/^Phần \d+\s*·\s*/, '')}
                </div>
              </button>
            );
          })}
        </div>

        <div className="col" style={{ gap: 8, paddingTop: 10, borderTop: '1px solid var(--color-border-default)' }}>
          <div className="row between">
            <span className="muted" style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Câu hỏi · {answeredCount}/{qs.length}
            </span>
          </div>
          <div className="ls-qgrid">
            {qs.map((q, idx) => {
              let cls = 'ls-qcell';
              if (luSubmitted) cls += luAnswers[q.id] === q.ans ? ' ok' : ' bad';
              else if (luFlagged[q.id]) cls += ' flagged';
              else if (luAnswers[q.id] !== undefined) cls += ' answered';
              return (
                <button
                  key={q.id}
                  type="button"
                  className={cls}
                  onClick={() => {
                    closeModal();
                    document.getElementById(`lu-q-${idx + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="row" style={{ gap: 10, fontSize: '0.74rem', marginTop: 4 }}>
            <span className="row" style={{ gap: 4 }}>
              <span style={{ width: 9, height: 9, borderRadius: 999, background: 'var(--color-brand-primary)', display: 'inline-block' }} /> Đã làm
            </span>
            <span className="row" style={{ gap: 4 }}>
              <span style={{ width: 9, height: 9, borderRadius: 999, border: '1.5px solid var(--color-border-default)', display: 'inline-block' }} /> Chưa làm
            </span>
            <span className="row" style={{ gap: 4 }}>
              <span style={{ width: 9, height: 9, borderRadius: 999, background: 'var(--color-status-warning)', display: 'inline-block' }} /> Đánh dấu
            </span>
          </div>
        </div>
      </>
    );

    const handleLuSubmit = async () => {
      const missing: number[] = [];
      qs.forEach((q, idx) => { if (luAnswers[q.id] === undefined) missing.push(idx + 1); });
      if (missing.length) {
        setLuWarnMissing(missing);
        document.getElementById(`lu-q-${missing[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      setLuSubmitted(true);
      setLuWarnMissing([]);
      let ok = 0;
      qs.forEach(q => { if (luAnswers[q.id] === q.ans) ok++; });
      const pct = qs.length ? Math.round((ok / qs.length) * 100) : 0;
      const res = await linguagoApi.recordExercise({ exKey: `lu-${curLu.id}`, scorePct: pct, mins: 3 });
      setState(res.state);
      if (lessonParam) {
        const lRes = await linguagoApi.markLessonSkill({ lessonId: lessonParam, skillKey: 'listen-speak' });
        setState(lRes.state);
      }
      playSfx(pct >= 50 ? 'ok' : 'err', s.settings.soundEffects);
      showToast(`Hoàn thành ${curLu.title}: ${ok}/${qs.length} câu!`);
    };

    return (
      <div className="col" style={{ gap: 14 }}>
        {foundLesson && (
          <div className="context-bar">
            <span><strong>Đang học theo lộ trình:</strong> {foundLesson.unit.code} ({foundLesson.unit.level}) › {foundLesson.lesson.title}</span>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/app/path/${foundLesson.unit.level}`)}>
              <Icon name="arrowLeft" size={14} /> Quay lại Lộ trình {foundLesson.unit.level}
            </button>
          </div>
        )}

        <div className="ls-topbar">
          <div className="row" style={{ gap: 10 }}>
            <strong>Nghe hiểu TOEIC</strong>
            <select
              className="select"
              style={{ width: 'auto', padding: '5px 10px', minHeight: 36 }}
              value={activeLv}
              onChange={e => {
                const lv = e.target.value;
                setLsLevel(lv);
                const nextFirst = allUnits.find(u => lv === 'ALL' || u.level === lv) || allUnits[0];
                if (nextFirst) navigate(`/app/listen-speak/unit/${nextFirst.id}`);
              }}
            >
              {['A1', 'A2', 'B1', 'B2', 'ALL'].map(lv => (
                <option key={lv} value={lv}>{lv === 'ALL' ? 'Mọi cấp' : `CEFR ${lv}`}</option>
              ))}
            </select>
          </div>

          <div className="ls-timer-pill" title="Thời gian làm bài">
            <span className="ls-timer-dot" />
            <span>{fmtMMSS(luElapsedSec)}</span>
          </div>

          <div className="row" style={{ gap: 8 }}>
            <div className="pill-group">
              <button className={`pill-opt ${luMode === 'practice' ? 'active' : ''}`} onClick={() => setLuMode('practice')}>
                Luyện tập
              </button>
              <button
                className={`pill-opt ${luMode === 'exam' ? 'active' : ''}`}
                onClick={() => { setLuMode('exam'); if (!luSubmitted) setLuShowTranscript(false); }}
              >
                Làm đề
              </button>
            </div>
            {!luSubmitted ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={handleLuSubmit}>
                <Icon name="check" size={15} /> Nộp bài
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  const nextAns = { ...luAnswers };
                  qs.forEach(q => { delete nextAns[q.id]; });
                  setLuAnswers(nextAns);
                  setLuSubmitted(false);
                  setLuElapsedSec(0);
                }}
              >
                <Icon name="refresh" size={15} /> Làm lại
              </button>
            )}
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate('/app/listen-speak')}>Thoát</button>
          </div>
        </div>

        <div className="card row between ls-mob-bar" style={{ padding: '10px 14px' }}>
          <div>
            <strong style={{ fontSize: '0.88rem' }}>{curLu.title}</strong>
            <div className="muted" style={{ fontSize: '0.76rem' }}>
              Đã làm {answeredCount}/{qs.length} · {Object.values(luFlagged).filter(Boolean).length} câu cắm cờ
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() =>
              openSheet(
                <div className="col" style={{ gap: 14 }}>
                  <div className="row between">
                    <h3>Phần nghe &amp; Danh sách câu</h3>
                    <button className="btn btn-ghost btn-icon" onClick={closeModal}><Icon name="x" size={17} /></button>
                  </div>
                  {renderSidebarInner()}
                </div>
              )
            }
          >
            Danh sách Phần &amp; Câu
          </button>
        </div>

        <div className="listening-studio">
          <aside className="ls-sidebar">{renderSidebarInner()}</aside>

          <div className="col" style={{ gap: 14 }}>
            <UnifiedAudioPlayer
              audioUrl={curLu.audioUrl}
              segments={curLu.segments}
              activeIdx={luActiveSeg}
              isPlaying={luPlaying}
              speed={s.settings.audioSpeed || 1.0}
              accent={s.settings.audioAccent || 'en-US'}
              loop={luLoop}
              variant="listening"
              showTranscript={luShowTranscript}
              transcriptLocked={transcriptLocked}
              onTogglePlay={() => {
                if (luPlaying) { stopAllSpeech(); setLuPlaying(false); }
                else playSegAt(luActiveSeg >= 0 ? luActiveSeg : 0);
              }}
              onPrev={() => luActiveSeg > 0 && playSegAt(luActiveSeg - 1)}
              onNext={() => luActiveSeg + 1 < curLu.segments.length && playSegAt(luActiveSeg + 1)}
              onSelectSeg={i => playSegAt(i)}
              onToggleLoop={() => setLuLoop(l => !l)}
              onSpeedChange={async spVal => {
                const res = await linguagoApi.updateSettings({ audioSpeed: spVal });
                setState(res.state);
              }}
              onToggleAccent={async () => {
                const next = s.settings.audioAccent === 'en-GB' ? 'en-US' : 'en-GB';
                const res = await linguagoApi.updateSettings({ audioAccent: next });
                setState(res.state);
              }}
              onToggleTranscript={() => !transcriptLocked && setLuShowTranscript(v => !v)}
            />

            {luSubmitted && (
              <div className="card row between" style={{ borderColor: 'var(--color-brand-primary)', background: 'var(--color-brand-primary-soft)' }}>
                <div>
                  <div className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Kết quả {curLu.title}</div>
                  <div className="row" style={{ marginTop: 4 }}>
                    <span className="kpi-num">{score10} / 10</span>
                    <span className={`badge ${grade.tone}`}>{grade.label}</span>
                    <span className="muted">Đúng {correctCnt}/{qs.length} câu</span>
                  </div>
                </div>
                <div className="row">
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setLuShowTranscript(v => !v)}>
                    <Icon name="fileText" size={14} /> {luShowTranscript ? 'Ẩn lời thoại' : 'Xem lời thoại đối chiếu'}
                  </button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate('/app/progress')}>
                    Xem Tiến độ →
                  </button>
                </div>
              </div>
            )}

            {luWarnMissing.length > 0 && !luSubmitted && (
              <div className="banner-warn">
                <span><strong>Còn {luWarnMissing.length} câu chưa chọn đáp án:</strong> Câu {luWarnMissing.join(', ')}.</span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => document.getElementById(`lu-q-${luWarnMissing[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                >
                  Đi tới Câu {luWarnMissing[0]}
                </button>
              </div>
            )}

            <div className="card subtle" style={{ padding: '12px 16px', fontSize: '0.88rem' }}>
              <strong>{curLu.title}:</strong> <span className="muted">{curLu.instruction}</span>
            </div>

            {qs.map((q, qi) => {
              const picked = luAnswers[q.id];
              const isFlagged = Boolean(luFlagged[q.id]);
              return (
                <div key={q.id} className={`ls-qcard ${isFlagged ? 'is-flagged' : ''}`} id={`lu-q-${qi + 1}`}>
                  <div className="row between" style={{ alignItems: 'flex-start' }}>
                    <div className="row" style={{ alignItems: 'flex-start', gap: 10, flex: 1 }}>
                      <span className="badge primary" style={{ fontFamily: 'var(--font-mono)' }}>{qi + 1}</span>
                      <strong style={{ fontSize: '1rem', lineHeight: 1.45 }}>{q.q}</strong>
                    </div>
                    <button
                      type="button"
                      className={`ls-flag-btn ${isFlagged ? 'flagged' : ''}`}
                      title={isFlagged ? 'Bỏ đánh dấu' : 'Cắm cờ xem lại'}
                      onClick={() => setLuFlagged(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                    >
                      <Icon name={isFlagged ? 'flagFill' : 'flag'} size={16} />
                    </button>
                  </div>

                  <div className="ls-opt-grid">
                    {q.opts.map((opt, oi) => {
                      let cls = 'opt-btn';
                      if (luSubmitted) {
                        if (oi === q.ans) cls += ' correct';
                        else if (picked === oi && oi !== q.ans) cls += ' wrong';
                      } else if (picked === oi) cls += ' selected';
                      return (
                        <button
                          key={oi}
                          type="button"
                          className={cls}
                          disabled={luSubmitted}
                          onClick={() => {
                            setLuAnswers(prev => ({ ...prev, [q.id]: oi }));
                            setLuWarnMissing([]);
                          }}
                        >
                          <strong>{String.fromCharCode(65 + oi)}.</strong> {opt}
                        </button>
                      );
                    })}
                  </div>

                  {luSubmitted && (
                    <div className="card subtle row between" style={{ padding: '10px 14px', fontSize: '0.84rem' }}>
                      <span><strong>Giải thích:</strong> {q.exp}</span>
                      {Number.isInteger(q.evidenceSegIdx) && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => { setLuShowTranscript(true); playSegAt(q.evidenceSegIdx!); }}
                        >
                          <Icon name="volume" size={14} /> Nghe đoạn dẫn chứng #{q.evidenceSegIdx! + 1}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // OTHER MODES: DICTATION, STT, ROLEPLAY
  const dictItems = pub.dictationItems.filter(d => effLevel === 'ALL' || d.level === effLevel);
  const dictList = dictItems.length ? dictItems : pub.dictationItems;
  const curDict = dictList[dictIdx % dictList.length];
  const dictWords = curDict.text.split(/\s+/);

  const spItems = pub.speakingSentences.filter(x => effLevel === 'ALL' || x.level === effLevel);
  const spList = spItems.length ? spItems : pub.speakingSentences;
  const spSent = spList[sttIdx % spList.length];

  const curRp = pub.roleplayScenarios.find(x => x.id === rpScenarioId) || pub.roleplayScenarios[0];
  const activeTurn = curRp.turns[Math.min(rpTurnIdx, curRp.turns.length - 1)];

  const modeLabels: Record<string, string> = {
    unit: 'Bài nghe Unit',
    dictation: 'Chép chính tả',
    stt: 'Nhại giọng STT',
    roleplay: 'Hội thoại',
  };

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="card row between" style={{ padding: '12px 18px' }}>
        <div className="breadcrumb">
          <button onClick={() => navigate('/app/listen-speak')}>
            <Icon name="arrowLeft" size={14} /> Hub Nghe &amp; Nói
          </button>
          <span>/</span>
          <strong>{modeLabels[mode]}</strong>
        </div>
        <div className="row">
          <div className="pill-group">
            {Object.entries(modeLabels).map(([k, lbl]) => (
              <button key={k} className={`pill-opt ${mode === k ? 'active' : ''}`} onClick={() => navigate(`/app/listen-speak/${k}${lqSuffix}`)}>
                {lbl}
              </button>
            ))}
          </div>
          <select className="select" style={{ width: 'auto', padding: '6px 10px' }} value={effLevel} onChange={e => setLsLevel(e.target.value)}>
            {['A1', 'A2', 'B1', 'B2', 'ALL'].map(lv => (
              <option key={lv} value={lv}>{lv === 'ALL' ? 'Mọi cấp' : `CEFR ${lv}`}</option>
            ))}
          </select>
        </div>
      </div>

      {mode === 'dictation' ? (
        <div className="card col" style={{ gap: 16 }}>
          <div className="row between">
            <div>
              <span className="badge success">CEFR {curDict.level} · {curDict.topic || 'Chính tả'}</span>
              <h2 style={{ marginTop: 4 }}>Câu {(dictIdx % dictList.length) + 1}/{dictList.length}</h2>
            </div>
            <span className="muted" style={{ fontSize: '0.86rem' }}>Phím tắt: <strong>Ctrl + Enter</strong> nghe lại</span>
          </div>

          <div className="lg-audio-player">
            <div className="lg-player-controls">
              <div className="row">
                <button className="lg-play-circle" onClick={() => speakText(curDict.text, s.settings, dictSpeed)}>
                  <Icon name="play" size={18} />
                </button>
                <button className="btn btn-ghost btn-sm" disabled={dictIdx === 0} onClick={() => { setDictIdx(i => i - 1); setDictInput(''); setDictChecked(null); }}>
                  ← Câu trước
                </button>
                <button className="btn btn-ghost btn-sm" disabled={dictIdx + 1 >= dictList.length} onClick={() => { setDictIdx(i => i + 1); setDictInput(''); setDictChecked(null); }}>
                  Câu tiếp →
                </button>
              </div>
              <div className="pill-group">
                {[0.6, 0.75, 1.0, 1.25].map(spVal => (
                  <button key={spVal} className={`pill-opt ${dictSpeed === spVal ? 'active' : ''}`} onClick={() => setDictSpeed(spVal)}>
                    {spVal}×
                  </button>
                ))}
              </div>
            </div>
            <label className="row" style={{ fontSize: '0.84rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={dictAutoPlay} onChange={e => setDictAutoPlay(e.target.checked)} /> Tự phát audio khi sang câu mới
            </label>
          </div>

          <textarea
            className="dict-input"
            aria-label="Câu tiếng Anh bạn nghe được"
            value={dictInput}
            onChange={e => setDictInput(e.target.value)}
            placeholder="Gõ lại câu tiếng Anh bạn nghe được..."
          />

          <div className="row">
            {dictWords.map((w, wi) => {
              const rev = dictRevealed[`${curDict.id}-${wi}`];
              return (
                <button
                  key={wi}
                  className={`hint-chip ${rev ? 'revealed' : ''}`}
                  onClick={() => setDictRevealed(prev => ({ ...prev, [`${curDict.id}-${wi}`]: true }))}
                >
                  {rev ? w : `👁 ${'·'.repeat(Math.min(4, Math.max(2, Math.floor(w.length / 2))))}`}
                </button>
              );
            })}
          </div>

          <div className="row between">
            <div className="row">
              <button
                className="btn btn-warn"
                onClick={async () => {
                  const res = await linguagoApi.scoreSpeaking({
                    sentenceId: curDict.id,
                    targetSentence: curDict.text,
                    spokenText: dictInput,
                  });
                  setState(res.state);
                  setDictChecked(res.result);
                  setDictResults(prev => ({ ...prev, [curDict.id]: res.result.score }));
                  const exRes = await linguagoApi.recordExercise({ exKey: `dict-${curDict.id}`, scorePct: res.result.score, mins: 2 });
                  setState(exRes.state);
                  playSfx(res.result.score >= 80 ? 'ok' : 'err', s.settings.soundEffects);
                }}
              >
                <Icon name="check" size={16} /> Kiểm tra từng từ
              </button>
              <button className="btn btn-ghost" onClick={() => setDictShowAns(v => !v)}>
                <Icon name="eye" size={16} /> {dictShowAns ? 'Ẩn đáp án' : 'Hiện đáp án'}
              </button>
            </div>
            <button
              className="btn btn-dark"
              onClick={() => { setDictIdx(i => (i + 1) % dictList.length); setDictInput(''); setDictChecked(null); setDictShowAns(false); }}
            >
              Câu tiếp →
            </button>
          </div>

          {dictChecked && (
            <div className="card subtle col" style={{ gap: 8, padding: 14 }}>
              <div className="row between">
                <strong>Khớp từ: {dictChecked.score}% ({dictChecked.matched}/{dictChecked.total} từ)</strong>
                <span className={`badge ${dictChecked.score >= 80 ? 'success' : 'warning'}`}>
                  {dictChecked.score === 100 ? 'Chính xác tuyệt đối!' : 'Xem từ cần sửa'}
                </span>
              </div>
              <div>
                {dictChecked.words.map((w, i) => (
                  <span key={i} className={`word-chip ${w.ok ? 'ok' : 'bad'}`}>{w.word}</span>
                ))}
              </div>
              <div className="muted" style={{ fontSize: '0.86rem' }}>Nghĩa tiếng Việt: {curDict.vi}</div>
            </div>
          )}

          {dictShowAns && (
            <div className="banner-info">
              <strong>Đáp án chuẩn:</strong> {curDict.text}
              <br />
              <span className="muted" style={{ fontSize: '0.86rem' }}>{curDict.vi}</span>
            </div>
          )}

          <div className="palette" style={{ paddingTop: 8, borderTop: '1px solid var(--color-border-default)' }}>
            {dictList.map((it, i) => (
              <button
                key={it.id}
                className={`pal-btn ${i === dictIdx % dictList.length ? 'cur' : dictResults[it.id] === 100 ? 'ok' : dictResults[it.id] !== undefined ? 'done' : ''}`}
                onClick={() => { setDictIdx(i); setDictInput(''); setDictChecked(null); setDictShowAns(false); }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      ) : mode === 'stt' ? (
        <div className="card col" style={{ gap: 16 }}>
          <div className="row between">
            <div>
              <span className="badge accent">CEFR {spSent.level} · {spSent.topic || 'Phát âm'}</span>
              <h2 style={{ marginTop: 4 }}>Câu mẫu {(sttIdx % spList.length) + 1}/{spList.length}</h2>
            </div>
            <div className="pill-group">
              {spList.map((it, i) => (
                <button key={it.id} className={`pill-opt ${i === sttIdx % spList.length ? 'active' : ''}`} onClick={() => { setSttIdx(i); setSttSpoken(''); setSttResult(null); }}>
                  #{i + 1} · {it.topic || it.level}
                </button>
              ))}
            </div>
          </div>

          <div className="card navy col" style={{ gap: 10, padding: 22 }}>
            <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>&quot;{spSent.text}&quot;</div>
            {s.settings.showIPA && <div className="ipa-text" style={{ color: '#93C5FD' }}>{spSent.ipa}</div>}
            <div style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>{spSent.vi}</div>
            <div className="row" style={{ marginTop: 6 }}>
              <button className="btn btn-primary btn-sm" onClick={() => speakText(spSent.text, s.settings)}>
                <Icon name="volume" size={15} /> Nghe câu mẫu
              </button>
              <button
                className="btn btn-accent btn-sm"
                onClick={() => {
                  setSttSpoken(spSent.text);
                  showToast('Đã ghi nhận giọng nói trực tiếp trên trình duyệt (không lưu tệp ghi âm).');
                }}
              >
                <Icon name="mic" size={15} /> Bấm để nói bằng Micro
              </button>
            </div>
          </div>

          <div className="row">
            <input
              className="input"
              style={{ flex: 1 }}
              value={sttSpoken}
              onChange={e => setSttSpoken(e.target.value)}
              placeholder="Nội dung ghi nhận từ Micro (hoặc nhập dự phòng)..."
            />
            <button
              className="btn btn-primary"
              onClick={async () => {
                const res = await linguagoApi.scoreSpeaking({
                  sentenceId: spSent.id,
                  targetSentence: spSent.text,
                  spokenText: sttSpoken,
                });
                setState(res.state);
                setSttResult(res.result);
                playSfx(res.result.score >= 80 ? 'ok' : 'err', s.settings.soundEffects);
              }}
            >
              Chấm điểm phát âm
            </button>
          </div>

          {sttResult && (
            <div className="card subtle col" style={{ gap: 10, padding: 16, borderColor: 'var(--color-brand-primary)' }}>
              <div className="row between">
                <div>
                  <div className="muted" style={{ fontSize: '0.82rem' }}>Điểm phát âm (so khớp đúng thứ tự từ)</div>
                  <div className="kpi-num" style={{ color: sttResult.score >= 80 ? 'var(--color-status-success)' : 'var(--color-status-warning)' }}>
                    {sttResult.score} / 100
                  </div>
                </div>
                <span className={`badge ${sttResult.score >= 80 ? 'success' : 'warning'}`}>
                  Khớp {sttResult.matched}/{sttResult.total} từ
                </span>
              </div>
              <div>
                {sttResult.words.map((w, i) => (
                  <span key={i} className={`word-chip ${w.ok ? 'ok' : 'bad'}`}>{w.word}</span>
                ))}
              </div>
            </div>
          )}

          <div className="muted" style={{ fontSize: '0.8rem' }}>
            🔒 Âm thanh chỉ xử lý tạm thời trên trình duyệt, không lưu trữ tệp ghi âm của học viên.
          </div>
        </div>
      ) : (
        <div className="col" style={{ gap: 14 }}>
          <div className="row">
            {pub.roleplayScenarios.map(sc => (
              <button
                key={sc.id}
                className={`btn ${sc.id === curRp.id ? 'btn-primary' : 'btn-ghost'} btn-sm`}
                onClick={() => {
                  setRpScenarioId(sc.id);
                  setRpTurnIdx(0);
                  setRpMessages([{ who: 'partner', text: sc.turns[0].partner, ipa: sc.turns[0].ipa, vi: sc.turns[0].vi }]);
                }}
              >
                {sc.title} ({sc.level})
              </button>
            ))}
          </div>

          <div className="split-main">
            <div className="card col" style={{ gap: 14 }}>
              <div className="row between">
                <div>
                  <h3>{curRp.title}</h3>
                  <div className="muted" style={{ fontSize: '0.82rem' }}>
                    Vai của bạn: <strong>{curRp.userRole}</strong> · Nhiệm vụ: {curRp.goal}
                  </div>
                </div>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setRpTurnIdx(0);
                    setRpMessages([{ who: 'partner', text: curRp.turns[0].partner, ipa: curRp.turns[0].ipa, vi: curRp.turns[0].vi }]);
                  }}
                >
                  <Icon name="refresh" size={14} /> Hội thoại mới
                </button>
              </div>

              <div className="chat-box">
                {rpMessages.map((m, i) => (
                  <div key={i} className={`bubble ${m.who}`}>
                    <div className="row between" style={{ marginBottom: 4 }}>
                      <strong style={{ fontSize: '0.78rem', color: 'var(--color-brand-primary)' }}>
                        {m.who === 'partner' ? curRp.partnerRole : 'Bạn'}
                      </strong>
                      <button className="btn btn-ghost btn-icon" style={{ width: 32, height: 32 }} onClick={() => speakText(m.text, s.settings)}>
                        <Icon name="volume" size={14} />
                      </button>
                    </div>
                    <div style={{ fontWeight: 600 }}>{m.text}</div>
                    {m.ipa && rpToggles.ipa && <div className="ipa-text muted" style={{ fontSize: '0.8rem', marginTop: 4 }}>{m.ipa}</div>}
                    {m.vi && rpToggles.vi && <div className="muted" style={{ fontSize: '0.82rem', marginTop: 2 }}>{m.vi}</div>}
                  </div>
                ))}
              </div>

              {rpToggles.hints && activeTurn && (
                <div className="col" style={{ gap: 6 }}>
                  <span className="muted" style={{ fontSize: '0.8rem' }}>Gợi ý câu trả lời (hoặc tự nói câu của bạn qua Micro):</span>
                  <div className="row">
                    {activeTurn.suggestions.map((sg, i) => (
                      <button key={i} className="btn btn-secondary btn-sm" onClick={() => setRpDraft(sg)}>
                        {sg}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="row">
                <button
                  className="btn btn-accent"
                  onClick={() => {
                    const sug = activeTurn?.suggestions[0] || 'Thank you, I understand.';
                    setRpDraft(sug);
                  }}
                >
                  <Icon name="mic" size={16} /> Nói (Mic)
                </button>
                <input
                  className="input"
                  style={{ flex: 1 }}
                  value={rpDraft}
                  onChange={e => setRpDraft(e.target.value)}
                  placeholder="Hoặc nhập câu phản hồi tiếng Anh..."
                />
                <button
                  className="btn btn-primary"
                  onClick={async () => {
                    const txt = rpDraft.trim();
                    if (!txt) return;
                    const nextTurn = rpTurnIdx + 1;
                    const nextMsgs: typeof rpMessages = [...rpMessages, { who: 'user', text: txt }];
                    if (curRp.turns[nextTurn]) {
                      nextMsgs.push({
                        who: 'partner',
                        text: curRp.turns[nextTurn].partner,
                        ipa: curRp.turns[nextTurn].ipa,
                        vi: curRp.turns[nextTurn].vi,
                      });
                    } else {
                      const res = await linguagoApi.recordExercise({ exKey: `rp-${curRp.id}`, scorePct: 90, mins: 3 });
                      setState(res.state);
                      showToast('Hoàn thành tình huống hội thoại Roleplay!');
                    }
                    setRpMessages(nextMsgs);
                    setRpTurnIdx(nextTurn);
                    setRpDraft('');
                  }}
                >
                  Gửi
                </button>
              </div>
            </div>

            <div className="card col" style={{ gap: 6 }}>
              <h3 style={{ marginBottom: 4 }}>Tùy chọn hỗ trợ hội thoại</h3>
              {(
                [
                  ['ipa', 'Phiên âm IPA', 'Hiển thị phiên âm dưới lời thoại'],
                  ['hints', 'Gợi ý trả lời', 'Hiện câu mẫu tham khảo theo ngữ cảnh'],
                  ['vi', 'Dịch tiếng Việt', 'Hiện bản dịch song ngữ hỗ trợ hiểu nhanh'],
                  ['colorWords', 'Tô màu từ đối chiếu', 'Hiển thị điểm đối chiếu với câu mẫu'],
                ] as const
              ).map(([k, lbl, desc]) => (
                <div key={k} className="switch-row">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{lbl}</div>
                    <div className="muted" style={{ fontSize: '0.78rem' }}>{desc}</div>
                  </div>
                  <button
                    className={`switch ${rpToggles[k] ? 'on' : ''}`}
                    onClick={() => setRpToggles(prev => ({ ...prev, [k]: !prev[k] }))}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
