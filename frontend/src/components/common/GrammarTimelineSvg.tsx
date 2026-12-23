import type { ReactNode } from 'react';

/** Sơ đồ trực quan tông Sky Notebook cho các chuyên đề Ngữ pháp, chọn theo grammarKey. Màu lấy từ biến CSS nên đúng cả Light/Dark. */

type DiagramKind = 'tenses' | 'passive' | 'conditionals' | 'comparison' | 'relative' | 'wordForms';

const KIND_BY_KEY: Record<string, DiagramKind> = {
  verb_tense: 'tenses',
  passive_voice: 'passive',
  conditionals: 'conditionals',
  comparison: 'comparison',
  relative_clause: 'relative',
  word_form: 'wordForms',
};

const INK = 'var(--color-text-primary)';
const MUTED = 'var(--color-text-secondary)';
const BRAND = 'var(--color-brand-primary)';
const BRAND_SOFT = 'var(--color-brand-primary-soft)';
const ACCENT = 'var(--color-brand-accent)';
const ACCENT_SOFT = 'var(--color-brand-accent-soft)';
const LINE = 'var(--color-border-default)';
const WARN = 'var(--color-status-warning)';
const WARN_SOFT = 'var(--color-status-warning-soft)';
const WARN_INK = 'var(--color-status-warning-text)';

const TITLES: Record<DiagramKind, string> = {
  tenses: 'Trục thời gian các Thì',
  passive: 'Câu chủ động → Câu bị động',
  conditionals: 'Cấu trúc Câu điều kiện',
  comparison: 'Các bậc so sánh',
  relative: 'Mệnh đề quan hệ nối danh từ',
  wordForms: 'Họ từ (Word Families)',
};

const ALT: Record<DiagramKind, string> = {
  tenses: 'Trục thời gian từ quá khứ qua hiện tại tới tương lai, mỗi mốc ghi dạng động từ tương ứng',
  passive: 'Câu chủ động S + V + O đảo thành câu bị động O + be + V3 + by S',
  conditionals: 'Mệnh đề If nêu điều kiện dẫn tới mệnh đề kết quả, ghi công thức của ba loại câu điều kiện',
  comparison: 'Ba cột bậc thang tăng dần: so sánh bằng, so sánh hơn, so sánh nhất',
  relative: 'Danh từ nối với who, which hoặc that rồi tới mệnh đề bổ nghĩa',
  wordForms: 'Bốn khối Danh từ, Động từ, Tính từ, Trạng từ kèm hậu tố đặc trưng',
};

function Box({ x, y, w, h, label, sub, tone = 'brand' }: { x: number; y: number; w: number; h: number; label: string; sub?: string; tone?: 'brand' | 'accent' | 'warn' }) {
  const fill = tone === 'accent' ? ACCENT_SOFT : tone === 'warn' ? WARN_SOFT : BRAND_SOFT;
  const stroke = tone === 'accent' ? ACCENT : tone === 'warn' ? WARN : BRAND;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fontSize={15} fontWeight={800} fill={tone === 'warn' ? WARN_INK : INK}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize={11.5} fill={MUTED}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color = BRAND, dashed = false }: { x1: number; y1: number; x2: number; y2: number; color?: string; dashed?: boolean }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hx = (d: number) => x2 - 10 * Math.cos(ang + d);
  const hy = (d: number) => y2 - 10 * Math.sin(ang + d);
  return (
    <g stroke={color} strokeWidth={2.4} strokeLinecap="round" fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray={dashed ? '6 6' : undefined} />
      <polyline points={`${hx(0.5)},${hy(0.5)} ${x2},${y2} ${hx(-0.5)},${hy(-0.5)}`} />
    </g>
  );
}

function Tenses() {
  const pts = [
    { x: 100, label: 'Quá khứ', form: 'V2 · had V3', color: WARN },
    { x: 280, label: 'Hiện tại', form: 'V(s) · be V-ing', color: BRAND },
    { x: 460, label: 'Tương lai', form: 'will V · be going to V', color: ACCENT },
  ];
  return (
    <>
      <Arrow x1={560} y1={70} x2={20} y2={70} color={LINE} />
      <Arrow x1={20} y1={70} x2={552} y2={70} color={BRAND} />
      {pts.map(p => (
        <g key={p.label}>
          <circle cx={p.x} cy={70} r={11} fill={p.color} stroke="var(--color-bg-surface)" strokeWidth={3} />
          <text x={p.x} y={38} textAnchor="middle" fontSize={15} fontWeight={800} fill={INK}>{p.label}</text>
          <text x={p.x} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={p.color === WARN ? WARN_INK : INK}>{p.form}</text>
        </g>
      ))}
      <text x={280} y={134} textAnchor="middle" fontSize={11.5} fill={MUTED}>Past ← Now → Future · mốc thời gian quyết định dạng động từ</text>
    </>
  );
}

function Passive() {
  return (
    <>
      <text x={14} y={22} fontSize={11.5} fontWeight={700} fill={MUTED}>CHỦ ĐỘNG</text>
      <Box x={14} y={30} w={96} h={42} label="S" sub="chủ thể" />
      <Arrow x1={116} y1={51} x2={190} y2={51} />
      <Box x={196} y={30} w={96} h={42} label="V" sub="động từ" tone="accent" />
      <Arrow x1={298} y1={51} x2={372} y2={51} />
      <Box x={378} y={30} w={96} h={42} label="O" sub="tân ngữ" />
      <Arrow x1={300} y1={80} x2={300} y2={98} color={WARN} dashed />
      <text x={316} y={94} fontSize={11.5} fontWeight={700} fill={WARN_INK}>đảo</text>
      <text x={14} y={118} fontSize={11.5} fontWeight={700} fill={MUTED}>BỊ ĐỘNG</text>
      <Box x={14} y={124} w={82} h={36} label="O" tone="brand" />
      <Box x={110} y={124} w={150} h={36} label="be + V3" tone="accent" />
      <Box x={274} y={124} w={66} h={36} label="by" tone="warn" />
      <Box x={354} y={124} w={82} h={36} label="S" />
    </>
  );
}

function Conditionals() {
  return (
    <>
      <Box x={20} y={22} w={220} h={52} label="If + điều kiện" sub="mệnh đề If" />
      <Arrow x1={248} y1={48} x2={316} y2={48} color={WARN} />
      <Box x={324} y={22} w={220} h={52} label="Kết quả" sub="mệnh đề chính" tone="accent" />
      {[
        ['Loại 1', 'If + V(s), will V', 'có thật ở tương lai'],
        ['Loại 2', 'If + V2, would V', 'không có thật ở hiện tại'],
        ['Loại 3', 'If + had V3, would have V3', 'không có thật ở quá khứ'],
      ].map(([t, f, d], i) => (
        <g key={t}>
          <text x={20} y={104 + i * 22} fontSize={12.5} fontWeight={800} fill={BRAND}>{t}</text>
          <text x={78} y={104 + i * 22} fontSize={12.5} fontWeight={700} fill={INK}>{f}</text>
          <text x={330} y={104 + i * 22} fontSize={11.5} fill={MUTED}>{d}</text>
        </g>
      ))}
    </>
  );
}

function Comparison() {
  const cols = [
    { x: 40, h: 50, label: 'Bằng', form: 'as + adj + as', tone: BRAND_SOFT, stroke: BRAND },
    { x: 220, h: 84, label: 'Hơn', form: 'adj-er / more adj + than', tone: ACCENT_SOFT, stroke: ACCENT },
    { x: 400, h: 118, label: 'Nhất', form: 'the adj-est / the most adj', tone: WARN_SOFT, stroke: WARN },
  ];
  return (
    <>
      {cols.map(c => (
        <g key={c.label}>
          <rect x={c.x} y={140 - c.h} width={140} height={c.h} rx={10} fill={c.tone} stroke={c.stroke} strokeWidth={1.6} />
          <text x={c.x + 70} y={140 - c.h + 24} textAnchor="middle" fontSize={15} fontWeight={800} fill={INK}>{c.label}</text>
          {c.h > 60 && <text x={c.x + 70} y={140 - c.h + 44} textAnchor="middle" fontSize={11} fill={MUTED}>{c.form}</text>}
          {c.h <= 60 && <text x={c.x + 70} y={140 - c.h + 40} textAnchor="middle" fontSize={11} fill={MUTED}>{c.form}</text>}
        </g>
      ))}
      <Arrow x1={30} y1={146} x2={548} y2={146} color={LINE} />
    </>
  );
}

function Relative() {
  return (
    <>
      <Box x={14} y={40} w={150} h={56} label="Danh từ" sub="the manager" />
      <Arrow x1={170} y1={68} x2={206} y2={68} color={WARN} />
      <Box x={212} y={40} w={130} h={56} label="who · which · that" tone="warn" />
      <Arrow x1={348} y1={68} x2={384} y2={68} color={WARN} />
      <Box x={390} y={40} w={160} h={56} label="Mệnh đề" sub="bổ nghĩa cho danh từ" tone="accent" />
      <path d="M 89 36 C 89 8, 470 8, 470 36" fill="none" stroke={BRAND} strokeWidth={1.8} strokeDasharray="5 5" />
      <text x={280} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={BRAND}>cùng chỉ một đối tượng</text>
      <text x={14} y={126} fontSize={12} fill={MUTED}>who → người · which → vật · that → người hoặc vật</text>
    </>
  );
}

function WordForms() {
  const items = [
    { label: 'Noun', vi: 'Danh từ', suf: '-tion · -ment · -ness', tone: BRAND_SOFT, stroke: BRAND },
    { label: 'Verb', vi: 'Động từ', suf: '-ize · -ify · -en', tone: ACCENT_SOFT, stroke: ACCENT },
    { label: 'Adj', vi: 'Tính từ', suf: '-ive · -al · -ous', tone: WARN_SOFT, stroke: WARN },
    { label: 'Adv', vi: 'Trạng từ', suf: '-ly', tone: BRAND_SOFT, stroke: BRAND },
  ];
  return (
    <>
      {items.map((it, i) => (
        <g key={it.label}>
          <rect x={10 + i * 140} y={26} width={128} height={92} rx={12} fill={it.tone} stroke={it.stroke} strokeWidth={1.6} />
          <text x={74 + i * 140} y={54} textAnchor="middle" fontSize={16} fontWeight={800} fill={INK}>{it.label}</text>
          <text x={74 + i * 140} y={72} textAnchor="middle" fontSize={11.5} fill={MUTED}>{it.vi}</text>
          <text x={74 + i * 140} y={102} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={INK}>{it.suf}</text>
        </g>
      ))}
      <text x={280} y={142} textAnchor="middle" fontSize={11.5} fill={MUTED}>Cùng gốc từ, đổi hậu tố để đổi từ loại (decide → decision → decisive → decisively)</text>
    </>
  );
}

const DIAGRAMS: Record<DiagramKind, () => ReactNode> = {
  tenses: Tenses,
  passive: Passive,
  conditionals: Conditionals,
  comparison: Comparison,
  relative: Relative,
  wordForms: WordForms,
};

export function hasGrammarDiagram(grammarKey: string) {
  return grammarKey in KIND_BY_KEY;
}

export function GrammarTimelineSvg({ grammarKey }: { grammarKey: string }) {
  const kind = KIND_BY_KEY[grammarKey];
  if (!kind) return null;
  const Diagram = DIAGRAMS[kind];
  return (
    <figure className="gram-diagram card subtle" style={{ margin: 0 }}>
      <figcaption className="gram-diagram-title">
        <span className="badge accent">Sơ đồ trực quan</span> {TITLES[kind]}
      </figcaption>
      <svg viewBox="0 0 560 160" role="img" aria-label={ALT[kind]} style={{ width: '100%', height: 'auto', display: 'block' }}>
        <Diagram />
      </svg>
    </figure>
  );
}
