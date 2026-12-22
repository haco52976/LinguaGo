import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Avatar, Icon } from '@/components/common/Icons';
import type { LearningUnit, LessonNode } from '@/types/linguago';
import {
  getCourseProgress,
  getCurrentActiveLesson,
  getPublishedSpace,
  getUnitProgress,
  speakText,
} from '@/utils/learningUtils';

const SKILL_META: Record<string, { icon: string; label: string }> = {
  vocab: { icon: 'layers', label: 'Từ vựng & Ôn tập' },
  grammar: { icon: 'git', label: 'Ngữ pháp Mindmap' },
  reading: { icon: 'book', label: 'Đọc hiểu' },
  writing: { icon: 'pen', label: 'Luyện viết' },
  'listen-speak': { icon: 'mic', label: 'Nghe & Nói' },
};

interface PathNode {
  key: string;
  kind: 'lesson' | 'checkpoint';
  unit: LearningUnit;
  lesson?: LessonNode;
  status: string;
  shortTitle: string;
}

export function PathPage() {
  const { state, avatars, openSheet, closeModal } = useApp();
  const navigate = useNavigate();
  const { level: rawLevel } = useParams();
  const [selectedNodeKey, setSelectedNodeKey] = useState('l-4-2');

  if (!state) return null;
  const s = state;
  const pub = getPublishedSpace(s);
  const cleanSub = (rawLevel || '').toUpperCase();

  // TIER 1: Vertical CEFR Timeline A1 -> A2 -> B1 -> B2
  if (!['A1', 'A2', 'B1', 'B2'].includes(cleanSub)) {
    const active = getCurrentActiveLesson(s);
    const curUnit = active?.unit;
    const curLesson = active?.lesson;
    const curCourse = pub.courses.find(c => c.level === (curUnit?.level || s.user.level)) || pub.courses[1];
    const curPct = curCourse ? getCourseProgress(pub, curCourse) : 0;

    return (
      <div className="col" style={{ gap: 20 }}>
        <div className="hero-card col" style={{ padding: 24, gap: 14 }}>
          <div className="row between">
            <div>
              <span className="badge primary">Lộ trình Tiếng Anh CEFR A1 – B2</span>
              <h1 style={{ fontSize: '1.65rem', marginTop: 6 }}>Một con đường liền mạch từ A1 đến B2</h1>
              <p className="muted" style={{ marginTop: 4 }}>
                Mỗi chặng gồm Từ vựng chủ đề, Sổ tay Ngữ pháp, Đọc – Viết và Bài nghe theo Unit. Bấm vào chặng để mở
                bản đồ đường cong S-Curve.
              </p>
            </div>
            <div className="row">
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/app/assessment')}>
                <Icon name="clipboard" size={15} /> Chưa rõ trình độ?
              </button>
              {curUnit && (
                <button className="btn btn-primary" onClick={() => navigate(`/app/path/${curUnit.level}`)}>
                  Tiếp tục {curUnit.level} ({curPct}%) <Icon name="arrowRight" size={16} />
                </button>
              )}
            </div>
          </div>

          {curUnit && curLesson && (
            <div className="card row between" style={{ padding: '12px 16px', borderColor: 'var(--color-brand-primary)' }}>
              <div className="row" style={{ gap: 10 }}>
                <Avatar avatarId={s.user.avatarId} avatars={avatars} size={34} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    Đang học: {curUnit.code} ({curUnit.level}) · {curLesson.title}
                  </div>
                  <div className="muted" style={{ fontSize: '0.8rem' }}>
                    {curCourse?.name || ''} · Hoàn thành {curPct}% toàn chặng
                  </div>
                </div>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/app/path/${curUnit.level}`)}>
                Mở bản đồ S-Curve →
              </button>
            </div>
          )}
        </div>

        <div className="path-timeline">
          {pub.courses.map(c => {
            const lv = c.level;
            const cUnits = pub.units.filter(u => u.courseId === c.id || u.level === lv);
            const lessonTotal = cUnits.reduce((acc, u) => acc + u.lessons.length, 0);
            const pct = getCourseProgress(pub, c);
            const isCurrent = lv === s.user.level;

            const lvDecks = pub.vocabDecks.filter(d => d.level === lv);
            const lvWords = pub.vocab.filter(v => v.level === lv);
            const lvGramLessons = pub.grammarLessons.filter(g => g.level === lv);
            const lvReadings = pub.readings.filter(r => r.level === lv);
            const lvListening = (pub.listeningUnits || []).filter(lu => lu.level === lv);

            return (
              <div key={c.id} className="path-stage-row">
                <div className="path-rail">
                  <div className={`path-stage-badge lv-${lv}`}>{lv}</div>
                </div>
                <div className={`path-stage-card ${isCurrent ? 'active' : ''}`}>
                  <div className="row between">
                    <div className="col" style={{ gap: 4 }}>
                      <div className="row" style={{ gap: 8 }}>
                        <h2 style={{ fontSize: '1.18rem' }}>{c.name}</h2>
                        {isCurrent ? (
                          <span className="badge primary">Chặng mục tiêu</span>
                        ) : pct === 100 ? (
                          <span className="badge success">Hoàn thành ✓</span>
                        ) : null}
                      </div>
                      <p className="muted" style={{ fontSize: '0.88rem' }}>{c.desc || c.topic}</p>
                    </div>
                    <div className="row" style={{ gap: 10, flexShrink: 0 }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{pct}%</div>
                        <div className="muted" style={{ fontSize: '0.74rem' }}>
                          {cUnits.length} Unit · {lessonTotal} bài
                        </div>
                      </div>
                      <button
                        className={`btn ${isCurrent ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                        onClick={() => navigate(`/app/path/${lv}`)}
                      >
                        Vào bản đồ S-Curve <Icon name="arrowRight" size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="prog-track">
                    <div className={`prog-fill ${pct === 100 ? 'success' : ''}`} style={{ width: `${pct}%` }} />
                  </div>

                  <div className="path-submodules">
                    <button className="path-sub-btn" onClick={() => navigate(`/app/vocab/level/${lv}`)}>
                      <div className="row" style={{ gap: 8 }}>
                        <span className="badge primary" style={{ padding: 6 }}><Icon name="layers" size={15} /></span>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>Từ vựng</div>
                          <div className="muted" style={{ fontSize: '0.74rem' }}>{lvDecks.length} chủ đề · {lvWords.length} từ</div>
                        </div>
                      </div>
                      <Icon name="chevRight" size={15} />
                    </button>

                    <button className="path-sub-btn" onClick={() => navigate(`/app/grammar/level/${lv}`)}>
                      <div className="row" style={{ gap: 8 }}>
                        <span className="badge accent" style={{ padding: 6 }}><Icon name="git" size={15} /></span>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>Ngữ pháp</div>
                          <div className="muted" style={{ fontSize: '0.74rem' }}>{lvGramLessons.length} bài học</div>
                        </div>
                      </div>
                      <Icon name="chevRight" size={15} />
                    </button>

                    <button className="path-sub-btn" onClick={() => navigate(`/app/reading?level=${lv}`)}>
                      <div className="row" style={{ gap: 8 }}>
                        <span className="badge success" style={{ padding: 6 }}><Icon name="book" size={15} /></span>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>Đọc &amp; Viết</div>
                          <div className="muted" style={{ fontSize: '0.74rem' }}>{lvReadings.length} bài đọc chuẩn</div>
                        </div>
                      </div>
                      <Icon name="chevRight" size={15} />
                    </button>

                    <button className="path-sub-btn" onClick={() => navigate(`/app/listen-speak/unit?level=${lv}`)}>
                      <div className="row" style={{ gap: 8 }}>
                        <span className="badge purple" style={{ padding: 6 }}><Icon name="headphones" size={15} /></span>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>Nghe &amp; Nói</div>
                          <div className="muted" style={{ fontSize: '0.74rem' }}>{lvListening.length} phần nghe Unit</div>
                        </div>
                      </div>
                      <Icon name="chevRight" size={15} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // TIER 2: S-Curve Winding Path for Selected CEFR Level
  const level = cleanSub;
  const course = pub.courses.find(c => c.level === level);
  const units = pub.units.filter(u => u.level === level);

  const nodeMap = new Map<string, PathNode>();
  const unitModels = units.map(u => {
    const nodes: PathNode[] = [];
    u.lessons.forEach(ls => {
      const st = pub.progress.lessons[ls.id]?.status || 'upcoming';
      const item: PathNode = {
        key: ls.id,
        kind: 'lesson',
        unit: u,
        lesson: ls,
        status: st,
        shortTitle: ls.shortTitle || ls.title,
      };
      nodes.push(item);
      nodeMap.set(item.key, item);
    });
    if (u.checkpoint) {
      const passed = Boolean(pub.progress.checkpoints[u.checkpoint.id]?.passed);
      const item: PathNode = {
        key: u.checkpoint.id,
        kind: 'checkpoint',
        unit: u,
        status: passed ? 'completed' : 'upcoming',
        shortTitle: `Cúp ${u.code}`,
      };
      nodes.push(item);
      nodeMap.set(item.key, item);
    }
    return { unit: u, pct: getUnitProgress(u, pub.progress), nodes };
  });

  const resolvedKey = nodeMap.has(selectedNodeKey)
    ? selectedNodeKey
    : ([...nodeMap.values()].find(n => n.status === 'current') || [...nodeMap.values()][0])?.key || '';
  const activeNode = nodeMap.get(resolvedKey);

  const buildPrimaryRoute = (node: PathNode) => {
    if (node.kind === 'checkpoint') return `/app/assessment/take/unit-${node.unit.id}?from=path-${level}`;
    const ls = node.lesson!;
    const r = ls.refs || {};
    const q = `?lesson=${ls.id}&from=path-${level}`;
    switch (ls.primarySkill) {
      case 'vocab': return `/app/vocab/review/${r.vocabDeckId || 'deck-a2-5'}${q}`;
      case 'grammar': return `/app/grammar/lesson/${r.grammarLessonId || 'gl-a2-4'}${q}`;
      case 'reading': return `/app/reading/${r.readingId || 'rd-1'}${q}`;
      case 'writing': return `/app/writing/${r.writingPromptId || 'wr-1'}${q}`;
      case 'listen-speak': return `/app/listen-speak/unit/${r.listeningUnitId || 'lu-a2-2'}${q}`;
      default: return `/app/vocab/review/${r.vocabDeckId || 'deck-a2-5'}${q}`;
    }
  };

  const renderInspector = (node?: PathNode) => {
    if (!node) return <div className="muted">Chọn một mốc bài học trên đường cong để xem chi tiết.</div>;
    if (node.kind === 'checkpoint' && node.unit.checkpoint) {
      const cp = node.unit.checkpoint;
      const st = pub.progress.checkpoints[cp.id];
      return (
        <div className="col" style={{ gap: 14 }}>
          <div className="row between">
            <span className="badge warning">🏆 Cột mốc cuối {node.unit.code} · {node.unit.level}</span>
            <span className={`badge ${st?.passed ? 'success' : 'neutral'}`}>
              {st?.passed ? `Đạt ${st.bestScore ?? st.score}/10` : 'Chưa thi'}
            </span>
          </div>
          <h3>{cp.title}</h3>
          <p className="muted" style={{ fontSize: '0.88rem' }}>
            Kiểm tra tổng hợp từ vựng &amp; ngữ pháp của {node.unit.code} ({cp.questionIds.length} câu hỏi, mức đạt ≥{' '}
            {cp.passScore}/10).
          </p>
          <button
            className="btn btn-primary"
            style={{ width: '100%', minHeight: 48 }}
            onClick={() => {
              closeModal();
              navigate(`/app/assessment/take/unit-${node.unit.id}?from=path-${level}`);
            }}
          >
            <Icon name="trophy" size={17} /> {st?.passed ? 'Làm lại bài kiểm tra Unit' : 'Vào phòng thi chinh phục Cúp'}
          </button>
        </div>
      );
    }

    const ls = node.lesson!;
    const r = ls.refs || {};
    const st = pub.progress.lessons[ls.id];
    const deckWords = pub.vocab.filter(v => v.deckId === r.vocabDeckId).slice(0, 4);
    const doneSkills = st?.completedSkills || [];
    const primaryMeta = SKILL_META[ls.primarySkill || 'vocab'] || SKILL_META.vocab;
    const q = `?lesson=${ls.id}&from=path-${level}`;

    return (
      <div className="col" style={{ gap: 14 }}>
        <div className="row between">
          <span className="badge primary">{node.unit.code} · CEFR {node.unit.level}</span>
          <span className={`badge ${node.status === 'completed' ? 'success' : node.status === 'current' ? 'accent' : 'neutral'}`}>
            {node.status === 'completed' ? 'Đã hoàn thành' : node.status === 'current' ? 'Đang học' : 'Chưa học · Học tự do'}
          </span>
        </div>
        <div>
          <h3>{ls.title}</h3>
          <p className="muted" style={{ fontSize: '0.88rem', marginTop: 4 }}>{ls.objective}</p>
        </div>

        <button
          className="btn btn-primary"
          style={{ width: '100%', minHeight: 48 }}
          onClick={() => {
            closeModal();
            navigate(buildPrimaryRoute(node));
          }}
        >
          <Icon name={primaryMeta.icon} size={17} /> {node.status === 'completed' ? 'Ôn lại' : 'Bắt đầu'} ·{' '}
          {primaryMeta.label} <Icon name="arrowRight" size={16} />
        </button>

        <div className="col" style={{ gap: 8 }}>
          <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>Từ vựng trọng điểm (bấm để nghe):</div>
          <div className="row">
            {deckWords.length ? (
              deckWords.map(w => (
                <button key={w.id} className="btn btn-ghost btn-sm" onClick={() => speakText(w.word, s.settings)}>
                  <Icon name="volume" size={14} /> {w.word}{' '}
                  <span className="muted" style={{ fontSize: '0.75rem' }}>({w.meaning})</span>
                </button>
              ))
            ) : (
              <span className="muted" style={{ fontSize: '0.84rem' }}>Chưa có từ vựng bổ sung.</span>
            )}
          </div>
        </div>

        <div className="col" style={{ gap: 8, paddingTop: 6, borderTop: '1px solid var(--color-border-default)' }}>
          <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>Luyện đầy đủ kỹ năng thuộc bài học này:</div>
          <div className="grid-2" style={{ gap: 8 }}>
            <button
              className={`btn ${doneSkills.includes('vocab') ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
              onClick={() => { closeModal(); navigate(`/app/vocab/review/${r.vocabDeckId || 'deck-a2-5'}${q}`); }}
            >
              <Icon name="layers" size={14} /> Từ vựng {doneSkills.includes('vocab') ? '✓' : ''}
            </button>
            <button
              className={`btn ${doneSkills.includes('grammar') ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
              onClick={() => { closeModal(); navigate(`/app/grammar/lesson/${r.grammarLessonId || 'gl-a2-4'}${q}`); }}
            >
              <Icon name="git" size={14} /> Ngữ pháp {doneSkills.includes('grammar') ? '✓' : ''}
            </button>
            <button
              className={`btn ${doneSkills.includes('reading') ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
              onClick={() => { closeModal(); navigate(`/app/reading/${r.readingId || 'rd-1'}${q}`); }}
            >
              <Icon name="book" size={14} /> Đọc hiểu {doneSkills.includes('reading') ? '✓' : ''}
            </button>
            <button
              className={`btn ${doneSkills.includes('writing') ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
              onClick={() => { closeModal(); navigate(`/app/writing/${r.writingPromptId || 'wr-1'}${q}`); }}
            >
              <Icon name="pen" size={14} /> Luyện viết {doneSkills.includes('writing') ? '✓' : ''}
            </button>
            <button
              className={`btn ${doneSkills.includes('listen-speak') ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
              onClick={() => { closeModal(); navigate(`/app/listen-speak/unit/${r.listeningUnitId || 'lu-a2-2'}${q}`); }}
            >
              <Icon name="mic" size={14} /> Nghe &amp; Nói {doneSkills.includes('listen-speak') ? '✓' : ''}
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => { closeModal(); navigate(`/app/assessment/take/unit-${node.unit.id}?from=path-${level}`); }}
            >
              <Icon name="trophy" size={14} /> Thi Unit
            </button>
          </div>
        </div>
      </div>
    );
  };

  const X_WAVE = [50, 72, 74, 48, 28, 26];
  const STEP_Y = 116;
  const START_Y = 62;

  return (
    <div className="col" style={{ gap: 16 }}>
      <div className="card row between" style={{ padding: '12px 18px' }}>
        <div className="breadcrumb">
          <button onClick={() => navigate('/app/path')}>
            <Icon name="arrowLeft" size={14} /> Chọn khóa học
          </button>
          <span>/</span>
          <strong>Khóa {level} · {course?.name || ''}</strong>
        </div>
        <div className="pill-group">
          {['A1', 'A2', 'B1', 'B2'].map(lv => (
            <button key={lv} className={`pill-opt ${level === lv ? 'active' : ''}`} onClick={() => navigate(`/app/path/${lv}`)}>
              {lv}
            </button>
          ))}
        </div>
      </div>

      <div className="scurve-layout">
        <div className="col" style={{ gap: 18 }}>
          <div className="row" style={{ gap: 14, fontSize: '0.82rem', padding: '0 4px' }}>
            <span className="row" style={{ gap: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: 999, background: '#10B981', display: 'inline-block' }} /> Đã hoàn thành (nét liền)
            </span>
            <span className="row" style={{ gap: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: 999, background: 'var(--color-brand-primary)', display: 'inline-block' }} /> Đang học (gắn Avatar)
            </span>
            <span className="row" style={{ gap: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: 999, border: '2px dashed #94A3B8', display: 'inline-block' }} /> Chưa học · Học tự do (nét đứt)
            </span>
          </div>

          {unitModels.map(({ unit, pct, nodes }) => {
            const totalH = START_Y + Math.max(1, nodes.length - 1) * STEP_Y + 72;
            const pts = nodes.map((n, i) => {
              const xPct = X_WAVE[i % X_WAVE.length];
              return { node: n, xPct, xSvg: (xPct / 100) * 400, y: START_Y + i * STEP_Y };
            });

            return (
              <section key={unit.id} className="unit-section">
                <div className={`unit-ribbon lv-${unit.level}`}>
                  <div>
                    <div className="row" style={{ gap: 8 }}>
                      <span className="rib-badge">{unit.code} · {unit.level}</span>
                      <span style={{ fontSize: '0.8rem', opacity: 0.9 }}>{unit.lessons.length} bài học + 1 kiểm tra</span>
                    </div>
                    <h3 style={{ marginTop: 6, color: '#fff' }}>{unit.title}</h3>
                    <p style={{ fontSize: '0.84rem', opacity: 0.9, marginTop: 2 }}>{unit.objective}</p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '1.35rem', fontWeight: 800, lineHeight: 1 }}>{pct}%</div>
                    <div style={{ fontSize: '0.72rem', opacity: 0.88 }}>hoàn thành</div>
                  </div>
                </div>

                <div className="scurve-canvas" style={{ height: totalH }}>
                  <svg className="scurve-svg" viewBox={`0 0 400 ${totalH}`} preserveAspectRatio="none" aria-hidden="true">
                    {pts.slice(0, -1).map((a, i) => {
                      const b = pts[i + 1];
                      const cy = (a.y + b.y) / 2;
                      const isDoneSeg = a.node.status === 'completed' && (b.node.status === 'completed' || b.node.status === 'current');
                      return (
                        <path
                          key={`${a.node.key}-${b.node.key}`}
                          className={isDoneSeg ? 'scurve-path-done' : 'scurve-path-next'}
                          d={`M ${a.xSvg} ${a.y} C ${a.xSvg} ${cy}, ${b.xSvg} ${cy}, ${b.xSvg} ${b.y}`}
                        />
                      );
                    })}
                  </svg>

                  {pts.map(({ node, xPct, y }) => {
                    const isSel = node.key === resolvedKey;
                    const cls = `scurve-node ${node.kind === 'checkpoint' ? 'checkpoint' : ''} ${node.status} ${isSel ? 'selected' : ''}`;
                    const glyphName =
                      node.kind === 'checkpoint'
                        ? 'trophy'
                        : node.status === 'completed'
                        ? 'check'
                        : (SKILL_META[node.lesson?.primarySkill || 'vocab'] || SKILL_META.vocab).icon;
                    const pinSide = xPct > 50 ? 'pin-left' : 'pin-right';

                    return (
                      <div key={node.key} className="scurve-node-wrap" style={{ left: `${xPct}%`, top: y }}>
                        <button
                          className={cls}
                          aria-label={node.shortTitle}
                          onClick={() => {
                            setSelectedNodeKey(node.key);
                            if (window.innerWidth <= 1024) openSheet(renderInspector(node));
                          }}
                        >
                          <Icon name={glyphName} size={24} />
                          {node.status === 'current' && (
                            <span className={`scurve-avatar-pin ${pinSide}`}>
                              <Avatar avatarId={s.user.avatarId} avatars={avatars} size={28} />
                              <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--color-brand-primary)' }}>
                                Đang học
                              </span>
                            </span>
                          )}
                        </button>
                        <span className="scurve-label">{node.shortTitle}</span>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <aside className="card desktop-inspector" id="path-inspector">
          {renderInspector(activeNode)}
        </aside>
      </div>
    </div>
  );
}
