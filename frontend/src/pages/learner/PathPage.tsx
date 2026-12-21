import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Avatar, Icon } from '@/components/common/Icons';
import { linguagoApi, type SyncPath, type SyncPathUnit, type SyncSkillType } from '@/services/linguagoApi';

const SKILL_META: Record<SyncSkillType, { icon: string; label: string; unit: string }> = {
  vocab: { icon: 'layers', label: 'Từ vựng', unit: 'từ' },
  grammar: { icon: 'git', label: 'Ngữ pháp', unit: 'bài' },
  reading: { icon: 'book', label: 'Đọc hiểu', unit: 'bài' },
  exam: { icon: 'trophy', label: 'Checkpoint', unit: 'đề' },
};
const ORDER: SyncSkillType[] = ['vocab', 'grammar', 'reading', 'exam'];
const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const X_WAVE = [50, 72, 74, 48, 28, 26];
const STEP_Y = 116;
const START_Y = 62;

const skillTypes = (unit: SyncPathUnit) => ORDER.filter(t => unit.skills[t]);
const isDone = (unit: SyncPathUnit, t: SyncSkillType) => {
  const sk = unit.skills[t]!;
  return sk.total > 0 && sk.done >= sk.total;
};
const nodeKey = (unit: SyncPathUnit, t: SyncSkillType) => `${unit.id}-${t}`;

export function PathPage() {
  const { state, avatars, openSheet, closeModal } = useApp();
  const navigate = useNavigate();
  const { level: rawLevel } = useParams();
  const [selected, setSelected] = useState('');
  const [data, setData] = useState<SyncPath | null>(null);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    try {
      setData(await linguagoApi.getSyncPath());
      setError(false);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load, rawLevel]);

  if (!state) return null;
  if (!data) {
    return (
      <div className="card col" style={{ gap: 10 }}>
        <span>{error ? 'Không tải được lộ trình từ máy chủ.' : 'Đang tải lộ trình…'}</span>
        {error && <button className="btn btn-secondary btn-sm" onClick={load}>Thử lại</button>}
      </div>
    );
  }

  const level = (rawLevel || '').toUpperCase();
  const allUnits = data.levels.flatMap(l => l.units);
  const currentUnit =
    allUnits.find(u => u.level === data.currentLevel && u.percent < 100) || allUnits.find(u => u.percent < 100);

  // TIER 1: 4 cấp độ A1 -> B2
  if (!LEVELS.includes(level)) {
    return (
      <div className="col" style={{ gap: 20 }}>
        <div className="hero-card col" style={{ padding: 24, gap: 14 }}>
          <div className="row between">
            <div>
              <span className="badge primary">Lộ trình Tiếng Anh CEFR A1 – B2</span>
              <h1 style={{ fontSize: '1.65rem', marginTop: 6 }}>Một con đường liền mạch từ A1 đến B2</h1>
              <p className="muted" style={{ marginTop: 4 }}>
                Mỗi cấp gồm 2 chặng: Từ vựng, Ngữ pháp, Đọc hiểu và đề Checkpoint. Tiến độ tính từ kết quả học thật.
              </p>
            </div>
            {currentUnit && (
              <button className="btn btn-primary" onClick={() => navigate(`/app/path/${currentUnit.level}`)}>
                Tiếp tục {currentUnit.title} ({currentUnit.percent}%) <Icon name="arrowRight" size={16} />
              </button>
            )}
          </div>
        </div>

        <div className="path-timeline">
          {data.levels.map(l => {
            const isCurrent = l.level === data.currentLevel;
            const sum = (t: SyncSkillType) => l.units.reduce((n, u) => n + (u.skills[t]?.total || 0), 0);
            return (
              <div key={l.level} className="path-stage-row">
                <div className="path-rail">
                  <div className={`path-stage-badge lv-${l.level}`}>{l.level}</div>
                </div>
                <div className={`path-stage-card ${isCurrent ? 'active' : ''}`}>
                  <div className="row between">
                    <div className="row" style={{ gap: 8 }}>
                      <h2 style={{ fontSize: '1.18rem' }}>{l.units[0]?.course_title || `Cấp ${l.level}`}</h2>
                      {isCurrent && <span className="badge primary">Chặng mục tiêu</span>}
                    </div>
                    <div className="row" style={{ gap: 10, flexShrink: 0 }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{l.percent}%</div>
                        <div className="muted" style={{ fontSize: '0.74rem' }}>{l.units.length} chặng</div>
                      </div>
                      <button
                        className={`btn ${isCurrent ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                        onClick={() => navigate(`/app/path/${l.level}`)}
                      >
                        Vào bản đồ S-Curve <Icon name="arrowRight" size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="prog-track">
                    <div className={`prog-fill ${l.percent === 100 ? 'success' : ''}`} style={{ width: `${l.percent}%` }} />
                  </div>

                  <div className="path-submodules">
                    {([
                      ['vocab', `/app/vocab/pg-level/${l.level}`],
                      ['grammar', `/app/grammar/pg-level/${l.level}`],
                      ['reading', `/app/reading?level=${l.level}`],
                    ] as const).map(([t, to]) => (
                      <button key={t} className="path-sub-btn" onClick={() => navigate(to)}>
                        <div className="row" style={{ gap: 8 }}>
                          <span className="badge primary" style={{ padding: 6 }}>
                            <Icon name={SKILL_META[t].icon} size={15} />
                          </span>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{SKILL_META[t].label}</div>
                            <div className="muted" style={{ fontSize: '0.74rem' }}>{sum(t)} {SKILL_META[t].unit}</div>
                          </div>
                        </div>
                        <Icon name="chevRight" size={15} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // TIER 2: bản đồ S-Curve của một cấp
  const units = data.levels.find(l => l.level === level)?.units || [];
  const nodes = units.flatMap(unit => skillTypes(unit).map(type => ({ unit, type, key: nodeKey(unit, type) })));
  const focusUnit = units.find(u => u.percent < 100) || units[0];
  const focusType = focusUnit && (skillTypes(focusUnit).find(t => !isDone(focusUnit, t)) || skillTypes(focusUnit)[0]);
  const focusKey = focusUnit && focusType ? nodeKey(focusUnit, focusType) : '';
  const active = nodes.find(n => n.key === selected) || nodes.find(n => n.key === focusKey);

  const renderInspector = (node?: (typeof nodes)[number]) => {
    if (!node) return <div className="muted">Chưa có học liệu cho cấp này.</div>;
    const sk = node.unit.skills[node.type]!;
    const meta = SKILL_META[node.type];
    const next = sk.items.find(i => !i.completed) || sk.items[0];
    const open = (href: string) => {
      closeModal();
      navigate(href);
    };
    return (
      <div className="col" style={{ gap: 12 }}>
        <div className="row between">
          <span className="badge primary">{node.unit.title}</span>
          <span className={`badge ${isDone(node.unit, node.type) ? 'success' : 'neutral'}`}>
            {sk.done}/{sk.total} {meta.unit}
          </span>
        </div>
        <h3>{meta.label}</h3>
        {next && (
          <button className="btn btn-primary" style={{ width: '100%', minHeight: 48 }} onClick={() => open(next.href)}>
            <Icon name={meta.icon} size={17} /> {isDone(node.unit, node.type) ? 'Ôn lại' : 'Học tiếp'}
            <Icon name="arrowRight" size={16} />
          </button>
        )}
        <div className="col" style={{ gap: 6, maxHeight: 360, overflowY: 'auto' }}>
          {sk.items.map(item => (
            <button
              key={item.id}
              className={`btn ${item.completed ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
              style={{ textAlign: 'left', justifyContent: 'flex-start', flexShrink: 0, whiteSpace: 'normal' }}
              onClick={() => open(item.href)}
            >
              {item.completed ? '✓ ' : ''}{item.title}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      <div className="card row between" style={{ padding: '12px 18px' }}>
        <div className="breadcrumb">
          <button onClick={() => navigate('/app/path')}>
            <Icon name="arrowLeft" size={14} /> Chọn khóa học
          </button>
          <span>/</span>
          <strong>{units[0]?.course_title || `Cấp ${level}`}</strong>
        </div>
        <div className="pill-group">
          {LEVELS.map(lv => (
            <button key={lv} className={`pill-opt ${level === lv ? 'active' : ''}`} onClick={() => navigate(`/app/path/${lv}`)}>
              {lv}
            </button>
          ))}
        </div>
      </div>

      <div className="scurve-layout">
        <div className="col" style={{ gap: 18 }}>
          {units.map(unit => {
            const types = skillTypes(unit);
            const totalH = START_Y + Math.max(1, types.length - 1) * STEP_Y + 72;
            const pts = types.map((type, i) => ({
              type,
              key: nodeKey(unit, type),
              xPct: X_WAVE[i % X_WAVE.length],
              xSvg: (X_WAVE[i % X_WAVE.length] / 100) * 400,
              y: START_Y + i * STEP_Y,
              status: isDone(unit, type) ? 'completed' : nodeKey(unit, type) === focusKey ? 'current' : 'upcoming',
            }));
            return (
              <section key={unit.id} className="unit-section">
                <div className={`unit-ribbon lv-${unit.level}`}>
                  <div>
                    <span className="rib-badge">Chặng {unit.sort_order} · {unit.level}</span>
                    <h3 style={{ marginTop: 6, color: '#fff' }}>{unit.title}</h3>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '1.35rem', fontWeight: 800, lineHeight: 1 }}>{unit.percent}%</div>
                    <div style={{ fontSize: '0.72rem', opacity: 0.88 }}>hoàn thành</div>
                  </div>
                </div>

                <div className="scurve-canvas" style={{ height: totalH }}>
                  <svg className="scurve-svg" viewBox={`0 0 400 ${totalH}`} preserveAspectRatio="none" aria-hidden="true">
                    {pts.slice(0, -1).map((a, i) => {
                      const b = pts[i + 1];
                      const cy = (a.y + b.y) / 2;
                      return (
                        <path
                          key={a.key}
                          className={a.status === 'completed' && b.status !== 'upcoming' ? 'scurve-path-done' : 'scurve-path-next'}
                          d={`M ${a.xSvg} ${a.y} C ${a.xSvg} ${cy}, ${b.xSvg} ${cy}, ${b.xSvg} ${b.y}`}
                        />
                      );
                    })}
                  </svg>

                  {pts.map(p => {
                    const sk = unit.skills[p.type]!;
                    const label = `${SKILL_META[p.type].label} ${sk.done}/${sk.total}`;
                    return (
                      <div key={p.key} className="scurve-node-wrap" style={{ left: `${p.xPct}%`, top: p.y }}>
                        <button
                          className={`scurve-node ${p.type === 'exam' ? 'checkpoint' : ''} ${p.status} ${active?.key === p.key ? 'selected' : ''}`}
                          aria-label={label}
                          onClick={() => {
                            setSelected(p.key);
                            if (window.innerWidth <= 1024) openSheet(renderInspector({ unit, type: p.type, key: p.key }));
                          }}
                        >
                          <Icon name={p.status === 'completed' ? 'check' : SKILL_META[p.type].icon} size={24} />
                          {p.status === 'current' && (
                            <span className={`scurve-avatar-pin ${p.xPct > 50 ? 'pin-left' : 'pin-right'}`}>
                              <Avatar avatarId={state.user.avatarId} avatars={avatars} size={28} />
                              <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--color-brand-primary)' }}>
                                Đang học
                              </span>
                            </span>
                          )}
                        </button>
                        <span className="scurve-label">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <aside className="card desktop-inspector" id="path-inspector">
          {renderInspector(active)}
        </aside>
      </div>
    </div>
  );
}
