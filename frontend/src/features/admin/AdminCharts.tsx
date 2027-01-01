import { useState } from 'react';
import type { AdminAnalyticsData } from '@/services/linguagoApi';

type TimeSeriesPoint = AdminAnalyticsData['timeSeries'][number];
type MatrixRow = AdminAnalyticsData['contentMatrix'][number];

type TimeMetricMode = 'study' | 'auth' | 'ops';

const MODE_CONFIG: Record<
  TimeMetricMode,
  {
    label: string;
    barLabel: string;
    lineLabel: string;
    lineSummaryMode: 'peak' | 'sum';
    barColor: string;
    lineColor: string;
    getBar: (p: TimeSeriesPoint) => number;
    getLine: (p: TimeSeriesPoint) => number;
    extraLine: (p: TimeSeriesPoint) => string;
  }
> = {
  study: {
    label: 'Học tập (Phút & HV)',
    barLabel: 'Phút học',
    lineLabel: 'Học viên hoạt động',
    lineSummaryMode: 'peak',
    barColor: 'var(--color-brand-primary, #1D7AFC)',
    lineColor: '#10B981',
    getBar: (p) => p.studyMinutes,
    getLine: (p) => p.activeLearners,
    extraLine: (p) => `Thẻ SM-2 đã ôn: ${p.cardsReviewed.toLocaleString()}`,
  },
  auth: {
    label: 'Phiên & Đăng ký mới',
    barLabel: 'Phiên đăng nhập',
    lineLabel: 'Người dùng mới',
    lineSummaryMode: 'sum',
    barColor: '#6366F1',
    lineColor: '#F59E0B',
    getBar: (p) => p.loginSessions,
    getLine: (p) => p.newUsers,
    extraLine: (p) => `Học viên hoạt động: ${p.activeLearners}`,
  },
  ops: {
    label: 'CMS & Nhắc học',
    barLabel: 'Thao tác CMS',
    lineLabel: 'Nhắc học gửi',
    lineSummaryMode: 'sum',
    barColor: '#0D9488',
    lineColor: '#EC4899',
    getBar: (p) => p.cmsActions,
    getLine: (p) => p.remindersSent,
    extraLine: (p) => `Bấm "Học ngay": ${p.remindersClicked}`,
  },
};

export function AdminTimeSeriesChart({ data }: { data: TimeSeriesPoint[] }) {
  const [mode, setMode] = useState<TimeMetricMode>('study');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const cfg = MODE_CONFIG[mode];
  const W = 720;
  const H = 248;
  const pad = { top: 20, right: 44, bottom: 38, left: 44 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const barVals = data.map(cfg.getBar);
  const lineVals = data.map(cfg.getLine);
  const rawMaxBar = Math.max(1, ...barVals);
  const maxBar = rawMaxBar <= 4 ? rawMaxBar : Math.ceil(rawMaxBar / 4) * 4;
  const rawMaxLine = Math.max(1, ...lineVals);
  const maxLine = rawMaxLine <= 4 ? rawMaxLine : Math.ceil(rawMaxLine / 4) * 4;
  const peakLine = Math.max(0, ...lineVals);
  const sumLine = lineVals.reduce((s, v) => s + v, 0);
  const allZero = barVals.every((v) => v === 0) && lineVals.every((v) => v === 0);

  const n = Math.max(1, data.length);
  const stepX = plotW / n;
  const barW = Math.max(6, Math.min(28, stepX * 0.56));

  const xCenter = (i: number) => pad.left + i * stepX + stepX / 2;
  const yLine = (v: number) => pad.top + plotH - (v / maxLine) * plotH;

  const linePath = data
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xCenter(i).toFixed(1)} ${yLine(cfg.getLine(pt)).toFixed(1)}`)
    .join(' ');

  const gridLevels = [0, 0.25, 0.5, 0.75, 1];
  const labelStride = n <= 8 ? 1 : n <= 16 ? 2 : 5;
  const hovered = hoverIdx !== null ? data[hoverIdx] : null;

  return (
    <div className="col" style={{ gap: 12 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div>
          <strong style={{ fontSize: '0.98rem' }}>Xu hướng hoạt động theo thời gian</strong>
          <div className="muted" style={{ fontSize: '0.8rem' }}>
            Dữ liệu thực tế tổng hợp liên tục theo từng mốc ngày/tuần
          </div>
        </div>
        <div className="adm-seg-group" role="tablist" aria-label="Chọn góc nhìn biểu đồ">
          {(Object.keys(MODE_CONFIG) as TimeMetricMode[]).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={mode === k}
              className={`adm-seg-btn ${mode === k ? 'active' : ''}`}
              onClick={() => { setMode(k); setHoverIdx(null); }}
            >
              {MODE_CONFIG[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="row wrap" style={{ gap: 16, fontSize: '0.8rem' }}>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 11, height: 11, borderRadius: 3, background: cfg.barColor, display: 'inline-block' }} />
          <span>{cfg.barLabel} (trục trái · tổng {barVals.reduce((s, v) => s + v, 0).toLocaleString()})</span>
        </span>
        <span className="row" style={{ gap: 6 }}>
          <span style={{ width: 14, height: 3, borderRadius: 2, background: cfg.lineColor, display: 'inline-block' }} />
          <span>
            {cfg.lineLabel} (trục phải ·{' '}
            {cfg.lineSummaryMode === 'peak'
              ? `đỉnh ${peakLine.toLocaleString()}/kỳ`
              : `tổng ${sumLine.toLocaleString()}`}
            )
          </span>
        </span>
      </div>

      <div className="adm-svg-wrap" style={{ position: 'relative' }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="adm-svg-chart"
          role="img"
          aria-label={`Biểu đồ ${cfg.barLabel} và ${cfg.lineLabel}`}
          onMouseLeave={() => setHoverIdx(null)}
        >
          {/* Horizontal gridlines + Y labels (strictly unique integer ticks on both axes) */}
          {gridLevels.map((frac) => {
            const y = pad.top + plotH * (1 - frac);
            const rawLeft = maxBar * frac;
            const showLeftLabel = Math.abs(rawLeft - Math.round(rawLeft)) < 0.001;
            const leftVal = Math.round(rawLeft);
            const rawRight = maxLine * frac;
            const showRightLabel = Math.abs(rawRight - Math.round(rawRight)) < 0.001;
            const rightVal = Math.round(rawRight);
            return (
              <g key={frac}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={W - pad.right}
                  y2={y}
                  stroke="var(--color-border-default)"
                  strokeDasharray={frac === 0 ? undefined : '3 4'}
                  strokeWidth={1}
                />
                {showLeftLabel && (
                  <text
                    x={pad.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    fontSize={10.5}
                    fill="var(--color-text-muted)"
                  >
                    {leftVal}
                  </text>
                )}
                {showRightLabel && (
                  <text
                    x={W - pad.right + 8}
                    y={y + 4}
                    textAnchor="start"
                    fontSize={10.5}
                    fill={cfg.lineColor}
                  >
                    {rightVal}
                  </text>
                )}
              </g>
            );
          })}

          {/* Hover column highlight */}
          {hoverIdx !== null && (
            <rect
              x={pad.left + hoverIdx * stepX}
              y={pad.top}
              width={stepX}
              height={plotH}
              fill="var(--color-brand-primary-soft)"
              opacity={0.45}
              rx={4}
            />
          )}

          {/* Bars */}
          {data.map((pt, i) => {
            const v = cfg.getBar(pt);
            const h = (v / maxBar) * plotH;
            const x = xCenter(i) - barW / 2;
            const y = pad.top + plotH - h;
            return (
              <rect
                key={pt.bucket}
                x={x}
                y={v > 0 ? Math.min(y, pad.top + plotH - 2) : pad.top + plotH}
                width={barW}
                height={v > 0 ? Math.max(2, h) : 0}
                rx={3}
                fill={cfg.barColor}
                opacity={hoverIdx === null || hoverIdx === i ? 0.86 : 0.4}
              />
            );
          })}

          {/* Line overlay */}
          {data.length > 1 && (
            <path
              d={linePath}
              fill="none"
              stroke={cfg.lineColor}
              strokeWidth={2.2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}
          {data.map((pt, i) => {
            const v = cfg.getLine(pt);
            const isHot = hoverIdx === i;
            if (v === 0 && !isHot && n > 12) return null;
            return (
              <circle
                key={`dot-${pt.bucket}`}
                cx={xCenter(i)}
                cy={yLine(v)}
                r={isHot ? 4.5 : 3}
                fill="var(--color-bg-surface)"
                stroke={cfg.lineColor}
                strokeWidth={2}
              />
            );
          })}

          {/* X-axis labels */}
          {data.map((pt, i) => {
            const show = i % labelStride === 0 || i === n - 1;
            if (!show) return null;
            return (
              <text
                key={`lbl-${pt.bucket}`}
                x={xCenter(i)}
                y={H - 12}
                textAnchor="middle"
                fontSize={10.5}
                fill="var(--color-text-muted)"
              >
                {pt.label}
              </text>
            );
          })}

          {/* Invisible interactive hit bands */}
          {data.map((pt, i) => (
            <rect
              key={`hit-${pt.bucket}`}
              x={pad.left + i * stepX}
              y={pad.top}
              width={stepX}
              height={plotH + 24}
              fill="transparent"
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => setHoverIdx((cur) => (cur === i ? null : i))}
            />
          ))}
        </svg>

        {allZero && (
          <div className="muted" style={{ textAlign: 'center', fontSize: '0.82rem', marginTop: 4 }}>
            Chưa phát sinh {cfg.barLabel.toLowerCase()} hoặc {cfg.lineLabel.toLowerCase()} trong khoảng thời gian đã chọn.
          </div>
        )}

        {hovered && hoverIdx !== null && (
          <div className="adm-chart-tooltip">
            <strong>{hovered.label}</strong>
            <span>{cfg.barLabel}: <strong>{cfg.getBar(hovered).toLocaleString()}</strong></span>
            <span>{cfg.lineLabel}: <strong>{cfg.getLine(hovered).toLocaleString()}</strong></span>
            <span className="muted">{cfg.extraLine(hovered)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// CHART 2: CONTENT BALANCE MATRIX (CEFR A1-B2 x 5 SKILLS — CLICKABLE)
// ============================================================================
const MATRIX_COLORS = {
  grammar: '#2563EB',
  reading: '#0D9488',
  listening: '#F59E0B',
  writeSpeak: '#8B5CF6',
};

export function AdminContentMatrixChart({
  matrix,
  onSelectLevel,
}: {
  matrix: MatrixRow[];
  onSelectLevel?: (level: string) => void;
}) {
  const maxLessons = Math.max(1, ...matrix.map((r) => r.lessonsTotal));

  return (
    <div className="col" style={{ gap: 12 }}>
      <div>
        <strong style={{ fontSize: '0.98rem' }}>Ma trận cân bằng học liệu (A1–B2 × 5 kỹ năng)</strong>
        <div className="muted" style={{ fontSize: '0.8rem' }}>
          Bấm vào một cấp độ để mở danh sách bài học đã lọc theo cấp độ đó
        </div>
      </div>

      <div className="row wrap" style={{ gap: 14, fontSize: '0.78rem' }}>
        <span className="row" style={{ gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: MATRIX_COLORS.grammar, display: 'inline-block' }} />
          Ngữ pháp
        </span>
        <span className="row" style={{ gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: MATRIX_COLORS.reading, display: 'inline-block' }} />
          Đọc hiểu
        </span>
        <span className="row" style={{ gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: MATRIX_COLORS.listening, display: 'inline-block' }} />
          Nghe hiểu
        </span>
        <span className="row" style={{ gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: MATRIX_COLORS.writeSpeak, display: 'inline-block' }} />
          Viết &amp; Nói
        </span>
      </div>

      <div className="col" style={{ gap: 10 }}>
        {matrix.map((row) => {
          const ws = row.writing + row.speaking;
          const totalPct = (row.lessonsTotal / maxLessons) * 100;
          const segs = [
            { key: 'grammar', val: row.grammar, label: 'Ngữ pháp', color: MATRIX_COLORS.grammar },
            { key: 'reading', val: row.reading, label: 'Đọc hiểu', color: MATRIX_COLORS.reading },
            { key: 'listening', val: row.listening, label: 'Nghe hiểu', color: MATRIX_COLORS.listening },
            { key: 'ws', val: ws, label: 'Viết/Nói', color: MATRIX_COLORS.writeSpeak },
          ];
          return (
            <button
              key={row.level}
              type="button"
              className="adm-matrix-row"
              onClick={() => onSelectLevel?.(row.level)}
              title={`Xem tất cả ${row.lessonsTotal} bài học cấp độ ${row.level}`}
            >
              <div className="row between wrap" style={{ gap: 8, width: '100%' }}>
                <div className="row" style={{ gap: 8 }}>
                  <span className="badge primary">{row.level}</span>
                  <strong style={{ fontSize: '0.88rem' }}>{row.lessonsTotal} bài học</strong>
                  {row.drafts > 0 && <span className="badge warning">{row.drafts} nháp</span>}
                </div>
                <span className="muted" style={{ fontSize: '0.78rem' }}>
                  {row.vocab.toLocaleString()} từ ({row.decks} bộ) · {row.questions} câu hỏi · {row.exams} đề
                </span>
              </div>

              <svg
                viewBox="0 0 400 18"
                style={{ width: '100%', height: 16, display: 'block', borderRadius: 6, overflow: 'hidden' }}
                aria-label={`${row.level}: Ngữ pháp ${row.grammar}, Đọc ${row.reading}, Nghe ${row.listening}, Viết/Nói ${ws}`}
              >
                <rect x={0} y={0} width={400} height={18} rx={6} fill="var(--color-bg-subtle)" />
                {(() => {
                  let accX = 0;
                  const barTotalW = (totalPct / 100) * 400;
                  return segs.map((seg) => {
                    if (!seg.val || !row.lessonsTotal) return null;
                    const w = (seg.val / row.lessonsTotal) * barTotalW;
                    const x = accX;
                    accX += w;
                    return (
                      <rect
                        key={seg.key}
                        x={x}
                        y={0}
                        width={Math.max(2, w)}
                        height={18}
                        fill={seg.color}
                      >
                        <title>{`${seg.label}: ${seg.val}`}</title>
                      </rect>
                    );
                  });
                })()}
              </svg>

              <div className="row wrap muted" style={{ gap: 10, fontSize: '0.76rem' }}>
                <span>Ngữ pháp: <strong>{row.grammar}</strong></span>
                <span>Đọc: <strong>{row.reading}</strong></span>
                <span>Nghe: <strong>{row.listening}</strong></span>
                {ws > 0 && <span>Viết/Nói: <strong>{ws}</strong></span>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// CHART 3: LEARNER CEFR DONUT + EXAM GRADE BREAKDOWN
// ============================================================================
const LEVEL_COLORS: Record<string, string> = {
  A1: '#3B82F6',
  A2: '#10B981',
  B1: '#F59E0B',
  B2: '#8B5CF6',
};

const GRADE_COLORS: Record<string, string> = {
  Gioi: '#10B981',
  Kha: '#2563EB',
  TrungBinh: '#F59E0B',
  CanOn: '#EF4444',
};

export function AdminBreakdownChart({
  learnersByLevel,
  examGrades,
}: {
  learnersByLevel: Array<{ level: string; count: number }>;
  examGrades: Array<{ grade: string; label: string; count: number }>;
}) {
  const totalLearners = learnersByLevel.reduce((s, r) => s + r.count, 0);
  const totalAttempts = examGrades.reduce((s, r) => s + r.count, 0);

  const r = 46;
  const C = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="adm-breakdown-grid">
      {/* Donut: Learners by CEFR */}
      <div className="col" style={{ gap: 10 }}>
        <strong style={{ fontSize: '0.94rem' }}>Học viên theo trình độ CEFR</strong>
        <div className="row wrap" style={{ gap: 16, alignItems: 'center' }}>
          <svg width={124} height={124} viewBox="0 0 124 124" role="img" aria-label="Phân bổ học viên theo CEFR">
            <circle
              cx={62}
              cy={62}
              r={r}
              fill="none"
              stroke="var(--color-bg-subtle)"
              strokeWidth={16}
            />
            {totalLearners > 0 &&
              learnersByLevel.map((seg) => {
                if (!seg.count) return null;
                const dash = (seg.count / totalLearners) * C;
                const currentOffset = offset;
                offset += dash;
                return (
                  <circle
                    key={seg.level}
                    cx={62}
                    cy={62}
                    r={r}
                    fill="none"
                    stroke={LEVEL_COLORS[seg.level] || '#64748B'}
                    strokeWidth={16}
                    strokeDasharray={`${dash} ${C - dash}`}
                    strokeDashoffset={-currentOffset}
                    transform="rotate(-90 62 62)"
                  />
                );
              })}
            <text
              x={62}
              y={59}
              textAnchor="middle"
              fontSize={20}
              fontWeight={800}
              fill="var(--color-text-primary)"
            >
              {totalLearners}
            </text>
            <text
              x={62}
              y={75}
              textAnchor="middle"
              fontSize={10.5}
              fill="var(--color-text-muted)"
            >
              học viên
            </text>
          </svg>

          <div className="col" style={{ gap: 6, flex: 1, minWidth: 130 }}>
            {learnersByLevel.map((seg) => {
              const pct = totalLearners > 0 ? Math.round((seg.count / totalLearners) * 100) : 0;
              return (
                <div key={seg.level} className="row between" style={{ fontSize: '0.84rem' }}>
                  <span className="row" style={{ gap: 7 }}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 99,
                        background: LEVEL_COLORS[seg.level],
                        display: 'inline-block',
                      }}
                    />
                    <strong>{seg.level}</strong>
                  </span>
                  <span className="mono muted">
                    {seg.count} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Horizontal Bars: Exam Grades */}
      <div className="col" style={{ gap: 10 }}>
        <div className="row between">
          <strong style={{ fontSize: '0.94rem' }}>Xếp loại kết quả kiểm tra</strong>
          <span className="muted" style={{ fontSize: '0.8rem' }}>{totalAttempts} lượt nộp</span>
        </div>
        <div className="col" style={{ gap: 9 }}>
          {examGrades.map((g) => {
            const pct = totalAttempts > 0 ? Math.round((g.count / totalAttempts) * 100) : 0;
            return (
              <div key={g.grade} className="col" style={{ gap: 4 }}>
                <div className="row between" style={{ fontSize: '0.82rem' }}>
                  <span>{g.label}</span>
                  <strong className="mono">
                    {g.count} <span className="muted" style={{ fontWeight: 400 }}>({pct}%)</span>
                  </strong>
                </div>
                <div
                  style={{
                    height: 8,
                    borderRadius: 99,
                    background: 'var(--color-bg-subtle)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: '100%',
                      borderRadius: 99,
                      background: GRADE_COLORS[g.grade] || '#64748B',
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
