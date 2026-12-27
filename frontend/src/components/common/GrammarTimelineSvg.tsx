import type { ReactNode } from 'react';

/**
 * Data-Driven Grammar Visual Diagram Engine (Sky Notebook Tone)
 * - Strictly matches each lesson's ACTUAL topic (title + category + cefrRef) so NO unrelated diagram
 *   (e.g. a Tense Timeline on "Can/Could/May" or "To Be / There is") ever appears.
 * - Compact 120–150px height so the 4-Bento breakdown stays immediately visible above the fold.
 * - Returns `null` when a grammar topic does not benefit from a visual diagram.
 */

export type GrammarDiagramKind =
  | 'to_be_there_is'
  | 'modal_ability'
  | 'modal_obligation'
  | 'tense_present_simple'
  | 'tense_present_continuous'
  | 'tense_past_simple'
  | 'tense_past_continuous'
  | 'tense_present_perfect'
  | 'tense_past_future_perfect'
  | 'tense_future'
  | 'sv_agreement'
  | 'passive'
  | 'conditionals'
  | 'comparison'
  | 'preposition_pyramid'
  | 'relative'
  | 'word_forms'
  | 'inversion';

export interface GrammarDiagramProps {
  grammarKey?: string;
  title?: string;
  category?: string;
  cefrRef?: string;
  formula?: string;
}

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

/**
 * Strict semantic classifier across all 64 CEFR A1–B2 TOEIC grammar lessons.
 * Never falls back blindly on coarse `grammarKey === 'verb_tense'`.
 */
export function resolveGrammarDiagramKind({
  grammarKey = '',
  title = '',
}: GrammarDiagramProps): GrammarDiagramKind | null {
  const t = title.toLowerCase();

  // 1. Specific non-tense verb topics that previously mis-mapped to verb_tense
  if (/to be|there is|there are/.test(t)) return 'to_be_there_is';
  if (/khuyết thiếu chỉ khả năng|can\s*\/\s*could/.test(t)) return 'modal_ability';
  if (/nghĩa vụ|lời khuyên|must\s*\/\s*have to|khuyết thiếu hoàn thành|must have/.test(t)) return 'modal_obligation';
  if (/hòa hợp giữa chủ ngữ|subject-verb/.test(t)) return 'sv_agreement';

  // 2. Specific Passive / Inversion / Conditionals / Relative / Comparison / Preposition / Word Forms
  if (/đảo ngữ|inversion/.test(t)) return 'inversion';
  if (/bị động|truyền khiến|passive|causative/.test(t)) return 'passive';
  if (/điều kiện|conditional|wish\s*\/\s*if only/.test(t)) return 'conditionals';
  if (/so sánh|comparative|superlative/.test(t)) return 'comparison';
  if (/mệnh đề quan hệ|\brelative\b/.test(t)) return 'relative';
  if (/in\s*\/\s*on\s*\/\s*at|giới từ chỉ thời gian/.test(t)) return 'preposition_pyramid';
  if (/từ loại|word families|tính từ phân từ/.test(t)) return 'word_forms';

  // 3. Exact Individual Tenses (ONLY actual tense lessons!)
  if (/hiện tại hoàn thành|present perfect/.test(t)) return 'tense_present_perfect';
  if (/quá khứ hoàn thành|tương lai hoàn thành/.test(t)) return 'tense_past_future_perfect';
  if (/quá khứ tiếp diễn|past continuous/.test(t)) return 'tense_past_continuous';
  if (/hiện tại tiếp diễn|present continuous/.test(t)) return 'tense_present_continuous';
  if (/hiện tại đơn|present simple/.test(t)) return 'tense_present_simple';
  if (/quá khứ đơn|past simple/.test(t)) return 'tense_past_simple';
  if (/tương lai đơn|tương lai tiếp diễn|will vs be going/.test(t)) return 'tense_future';

  // 4. Safe explicit fallbacks ONLY for non-ambiguous keys (never verb_tense!)
  if (grammarKey === 'passive_voice') return 'passive';
  if (grammarKey === 'conditionals') return 'conditionals';
  if (grammarKey === 'relative_clause') return 'relative';
  if (grammarKey === 'inversion') return 'inversion';

  // Golden Rule: If no exact matching visualizer exists, hide diagram completely!
  return null;
}

const TITLES: Record<GrammarDiagramKind, string> = {
  to_be_there_is: 'Ma trận chia To Be & There is / There are',
  modal_ability: 'Thang sắc thái Động từ khuyết thiếu (Khả năng & Xin phép)',
  modal_obligation: 'Thang mức độ Nghĩa vụ & Suy luận (Should → Must)',
  tense_present_simple: 'Trục thời gian · Hiện tại đơn (Lặp lại & Quy định)',
  tense_present_continuous: 'Trục thời gian · Hiện tại tiếp diễn (Đang diễn ra)',
  tense_past_simple: 'Trục thời gian · Quá khứ đơn (Đã kết thúc hẳn)',
  tense_past_continuous: 'Trục thời gian · Quá khứ tiếp diễn (Nền kéo dài + Cắt ngang)',
  tense_present_perfect: 'Trục thời gian · Hiện tại hoàn thành (Quá khứ → Hiện tại)',
  tense_past_future_perfect: 'Trục thời gian · Thì Hoàn thành (Xảy ra TRƯỚC một mốc)',
  tense_future: 'Trục thời gian · Tương lai (Quyết định lúc nói vs Kế hoạch)',
  sv_agreement: 'Quy tắc Hòa hợp Chủ ngữ – Động từ',
  passive: 'Chuyển đổi Chủ động → Bị động',
  conditionals: 'Sơ đồ nhánh Câu điều kiện (If → Kết quả)',
  comparison: 'Bậc thang So sánh (Bằng → Hơn → Nhất)',
  preposition_pyramid: 'Kim tự tháp Giới từ (IN → ON → AT)',
  relative: 'Cấu trúc Mệnh đề quan hệ nối Danh từ',
  word_forms: 'Họ từ TOEIC (Word Families)',
  inversion: 'Cơ chế Đảo ngữ (Đưa trợ động từ lên trước Chủ ngữ)',
};

function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  tone = 'brand',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  tone?: 'brand' | 'accent' | 'warn';
}) {
  const fill = tone === 'accent' ? ACCENT_SOFT : tone === 'warn' ? WARN_SOFT : BRAND_SOFT;
  const stroke = tone === 'accent' ? ACCENT : tone === 'warn' ? WARN : BRAND;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={stroke} strokeWidth={1.5} />
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 2 : h / 2 + 5)}
        textAnchor="middle"
        fontSize={13.5}
        fontWeight={800}
        fill={tone === 'warn' ? WARN_INK : INK}
      >
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fontSize={10.8} fill={MUTED}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = BRAND,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  dashed?: boolean;
}) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hx = (d: number) => x2 - 9 * Math.cos(ang + d);
  const hy = (d: number) => y2 - 9 * Math.sin(ang + d);
  return (
    <g stroke={color} strokeWidth={2.2} strokeLinecap="round" fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray={dashed ? '5 5' : undefined} />
      <polyline points={`${hx(0.5)},${hy(0.5)} ${x2},${y2} ${hx(-0.5)},${hy(-0.5)}`} />
    </g>
  );
}

function TimelineBase() {
  return (
    <>
      <Arrow x1={28} y1={66} x2={612} y2={66} color={LINE} />
      <line x1={320} y1={48} x2={320} y2={84} stroke={LINE} strokeWidth={1.6} strokeDasharray="4 4" />
      <text x={115} y={114} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>Quá khứ (Past)</text>
      <text x={320} y={114} textAnchor="middle" fontSize={11} fontWeight={800} fill={BRAND}>Hiện tại (Now)</text>
      <text x={525} y={114} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>Tương lai (Future)</text>
    </>
  );
}

function ToBeThereIs() {
  return (
    <>
      <Box x={16} y={18} w={118} h={42} label="I → am" sub="ngôi 1 số ít" />
      <Box x={148} y={18} w={154} h={42} label="He / She / It → is" sub="số ít" tone="accent" />
      <Box x={316} y={18} w={164} h={42} label="You / We / They → are" sub="số nhiều" tone="warn" />
      <Box x={494} y={18} w={130} h={42} label="+ N / Adj / Nơi" sub="bổ ngữ" />
      <Box x={16} y={76} w={296} h={42} label="There is + N (số ít / không đếm được)" sub="VD: There is a meeting room on Floor 3." />
      <Box x={328} y={76} w={296} h={42} label="There are + N (số nhiều)" sub="VD: There are five printers in the office." tone="accent" />
    </>
  );
}

function ModalAbility() {
  return (
    <>
      <Arrow x1={36} y1={104} x2={604} y2={104} color={BRAND} />
      <text x={36} y={122} fontSize={10.8} fontWeight={700} fill={MUTED}>Thân mật / Trực tiếp</text>
      <text x={604} y={122} textAnchor="end" fontSize={10.8} fontWeight={700} fill={BRAND}>Lịch sự / Trang trọng hơn →</text>
      <Box x={30} y={20} w={175} h={64} label="CAN + V0" sub="Khả năng · Xin phép thân mật" />
      <Arrow x1={211} y1={52} x2={231} y2={52} color={LINE} />
      <Box x={236} y={20} w={175} h={64} label="COULD + V0" sub="Đề nghị lịch sự · Khả năng QK" tone="accent" />
      <Arrow x1={417} y1={52} x2={437} y2={52} color={LINE} />
      <Box x={442} y={20} w={175} h={64} label="MAY + V0" sub="Xin phép trang trọng · Khả năng" tone="warn" />
    </>
  );
}

function ModalObligation({ title = '' }: { title?: string }) {
  const isPerfect = /hoàn thành|must have/i.test(title);
  if (isPerfect) {
    return (
      <>
        <Box x={22} y={24} w={184} h={66} label="must have + V3" sub="Chắc hẳn đã (suy luận 95%)" tone="warn" />
        <Box x={228} y={24} w={184} h={66} label="should have + V3" sub="Lẽ ra nên làm (tiếc nuối)" tone="brand" />
        <Box x={434} y={24} w={184} h={66} label="might / could have V3" sub="Có thể đã xảy ra (50%)" tone="accent" />
        <text x={320} y={114} textAnchor="middle" fontSize={11.2} fill={MUTED}>Tất cả đều hướng về một sự việc ĐÃ xảy ra trong Quá khứ</text>
      </>
    );
  }
  return (
    <>
      <Arrow x1={36} y1={104} x2={604} y2={104} color={WARN} />
      <text x={36} y={122} fontSize={10.8} fontWeight={700} fill={MUTED}>Lời khuyên nhẹ</text>
      <text x={604} y={122} textAnchor="end" fontSize={10.8} fontWeight={700} fill={WARN_INK}>Bắt buộc tuyệt đối →</text>
      <Box x={30} y={20} w={175} h={64} label="SHOULD + V0" sub="Lời khuyên, gợi ý nên làm" />
      <Box x={236} y={20} w={175} h={64} label="HAVE TO + V0" sub="Nghĩa vụ theo quy định ngoài" tone="accent" />
      <Box x={442} y={20} w={175} h={64} label="MUST + V0" sub="Bắt buộc nội tại / Quy tắc cứng" tone="warn" />
    </>
  );
}

function TensePresentSimple() {
  return (
    <>
      <TimelineBase />
      {[160, 220, 280, 320, 360, 420, 480].map((cx) => (
        <circle key={cx} cx={cx} cy={66} r={7.5} fill={BRAND} stroke="var(--color-bg-surface)" strokeWidth={2.2} />
      ))}
      <text x={320} y={32} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={BRAND}>
        V(s/es) · Lặp lại đều đặn · Sự thật · Lịch trình cố định
      </text>
    </>
  );
}

function TensePresentContinuous() {
  return (
    <>
      <TimelineBase />
      <rect x={246} y={51} width={148} height={30} rx={15} fill={BRAND_SOFT} stroke={BRAND} strokeWidth={2} />
      <circle cx={320} cy={66} r={9} fill={BRAND} />
      <text x={320} y={32} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={BRAND}>
        am / is / are + V-ing · Đang diễn ra ngay lúc nói / Kế hoạch gần
      </text>
    </>
  );
}

function TensePastSimple() {
  return (
    <>
      <TimelineBase />
      <circle cx={145} cy={66} r={11} fill={WARN} stroke="var(--color-bg-surface)" strokeWidth={3} />
      <text x={145} y={34} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={WARN_INK}>
        V2 / V-ed · Xảy ra &amp; kết thúc hẳn ở Quá khứ
      </text>
    </>
  );
}

function TensePastContinuous() {
  return (
    <>
      <TimelineBase />
      <rect x={80} y={53} width={155} height={26} rx={13} fill={WARN_SOFT} stroke={WARN} strokeWidth={1.8} />
      <text x={157} y={34} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={WARN_INK}>was / were + V-ing (nền)</text>
      <line x1={182} y1={42} x2={182} y2={92} stroke={BRAND} strokeWidth={2.6} />
      <circle cx={182} cy={66} r={7} fill={BRAND} />
      <text x={242} y={92} fontSize={11.2} fontWeight={700} fill={BRAND}>when + V2 (cắt ngang)</text>
    </>
  );
}

function TensePresentPerfect() {
  return (
    <>
      <TimelineBase />
      <path d="M 140 66 Q 230 22 314 60" fill="none" stroke={BRAND} strokeWidth={2.8} />
      <circle cx={140} cy={66} r={9} fill={WARN} />
      <circle cx={320} cy={66} r={10} fill={BRAND} stroke="var(--color-bg-surface)" strokeWidth={2.5} />
      <text x={230} y={24} textAnchor="middle" fontSize={13} fontWeight={800} fill={BRAND}>
        have / has + V3 (since / for) → Kết quả còn đến Hiện tại
      </text>
    </>
  );
}

function TensePastFuturePerfect() {
  return (
    <>
      <TimelineBase />
      <circle cx={88} cy={66} r={9} fill={WARN} />
      <Arrow x1={100} y1={66} x2={176} y2={66} color={WARN} />
      <circle cx={186} cy={66} r={7} fill={INK} />
      <text x={135} y={34} textAnchor="middle" fontSize={12} fontWeight={800} fill={WARN_INK}>had V3 → trước V2</text>

      <circle cx={442} cy={66} r={9} fill={ACCENT} />
      <Arrow x1={454} y1={66} x2={530} y2={66} color={ACCENT} />
      <circle cx={542} cy={66} r={7} fill={INK} />
      <text x={492} y={34} textAnchor="middle" fontSize={12} fontWeight={800} fill={ACCENT}>will have V3 → trước mốc TL</text>
    </>
  );
}

function TenseFuture() {
  return (
    <>
      <TimelineBase />
      <circle cx={320} cy={66} r={7} fill={LINE} />
      <Arrow x1={330} y1={66} x2={498} y2={66} color={ACCENT} />
      <circle cx={512} cy={66} r={11} fill={ACCENT} stroke="var(--color-bg-surface)" strokeWidth={3} />
      <text x={468} y={32} textAnchor="middle" fontSize={13} fontWeight={800} fill={ACCENT}>
        will + V0 (tức thì / dự đoán) · be going to + V0 (kế hoạch)
      </text>
    </>
  );
}

function SvAgreement() {
  return (
    <>
      <Box x={24} y={22} w={190} h={42} label="Chủ ngữ số ít / V-ing" sub="The report / Each item" />
      <Arrow x1={220} y1={43} x2={280} y2={43} color={BRAND} />
      <Box x={286} y={22} w={175} h={42} label="Động từ số ít" sub="is · was · has · V-s/es" tone="accent" />
      <Box x={476} y={22} w={144} h={92} label="Bẫy TOEIC" sub="Bỏ cụm of / in / with" tone="warn" />
      <Box x={24} y={74} w={190} h={42} label="Chủ ngữ số nhiều" sub="Managers / A and B" />
      <Arrow x1={220} y1={95} x2={280} y2={95} color={BRAND} />
      <Box x={286} y={74} w={175} h={42} label="Động từ số nhiều" sub="are · were · have · V0" />
    </>
  );
}

function Passive() {
  return (
    <>
      <text x={24} y={22} fontSize={11} fontWeight={700} fill={MUTED}>CHỦ ĐỘNG</text>
      <Box x={24} y={30} w={120} h={38} label="S (Chủ thể)" />
      <Arrow x1={150} y1={49} x2={214} y2={49} />
      <Box x={220} y={30} w={150} h={38} label="V (Động từ)" tone="accent" />
      <Arrow x1={376} y1={49} x2={440} y2={49} />
      <Box x={446} y={30} w={164} h={38} label="O (Tân ngữ)" tone="warn" />
      <text x={24} y={88} fontSize={11} fontWeight={700} fill={MUTED}>BỊ ĐỘNG</text>
      <Box x={24} y={94} w={132} h={34} label="O (lên đầu)" tone="warn" />
      <Arrow x1={162} y1={111} x2={200} y2={111} color={BRAND} />
      <Box x={206} y={94} w={190} h={34} label="be + V3 / V-ed" tone="accent" />
      <Arrow x1={402} y1={111} x2={440} y2={111} color={LINE} dashed />
      <Box x={446} y={94} w={164} h={34} label="(by + S)" />
    </>
  );
}

function Conditionals({ title = '' }: { title?: string }) {
  const t = title.toLowerCase();
  let rows: Array<[string, string, string]> = [
    ['Loại 1', 'If + V(s/es), will + V0', 'Có thật ở tương lai'],
    ['Loại 2', 'If + V2/were, would + V0', 'Trái hiện tại'],
    ['Loại 3', 'If + had V3, would have V3', 'Trái quá khứ'],
  ];
  if (/loại 0|loại 1/.test(t)) {
    rows = [
      ['Loại 0', 'If + V(s/es), V(s/es)', 'Quy luật, sự thật hiển nhiên'],
      ['Loại 1', 'If + V(s/es), will / can + V0', 'Khả năng cao ở tương lai'],
    ];
  } else if (/loại 2|loại 3/.test(t)) {
    rows = [
      ['Loại 2', 'If + V2 / were, would / could + V0', 'Giả định trái hiện tại'],
      ['Loại 3', 'If + had V3, would have + V3', 'Giả định trái quá khứ'],
    ];
  } else if (/hỗn hợp|mixed/.test(t)) {
    rows = [
      ['Hỗn hợp', 'If + had V3 (QK), would + V0 (now)', 'Nguyên nhân QK → Hệ quả Hiện tại'],
    ];
  } else if (/wish/.test(t)) {
    rows = [
      ['Ước hiện tại', 'S + wish + S + V2 / were', 'Trái thực tế hiện tại'],
      ['Ước quá khứ', 'S + wish + S + had + V3', 'Tiếc nuối quá khứ'],
    ];
  }

  return (
    <>
      <Box x={24} y={14} w={250} h={38} label="Mệnh đề Điều kiện (If / Wish)" />
      <Arrow x1={282} y1={33} x2={346} y2={33} color={WARN} />
      <Box x={354} y={14} w={260} h={38} label="Mệnh đề Kết quả" tone="accent" />
      {rows.map(([lbl, form, desc], i) => (
        <g key={lbl}>
          <text x={28} y={76 + i * 22} fontSize={12} fontWeight={800} fill={BRAND}>{lbl}</text>
          <text x={118} y={76 + i * 22} fontSize={12} fontWeight={700} fill={INK}>{form}</text>
          <text x={392} y={76 + i * 22} fontSize={11.2} fill={MUTED}>{desc}</text>
        </g>
      ))}
    </>
  );
}

function Comparison() {
  const cols = [
    { x: 40, h: 46, label: 'Bằng', form: 'as + adj/adv + as', fill: BRAND_SOFT, stroke: BRAND },
    { x: 245, h: 74, label: 'Hơn', form: 'adj-er / more + adj + than', fill: ACCENT_SOFT, stroke: ACCENT },
    { x: 450, h: 102, label: 'Nhất', form: 'the adj-est / the most adj', fill: WARN_SOFT, stroke: WARN },
  ];
  return (
    <>
      {cols.map((c) => (
        <g key={c.label}>
          <rect x={c.x} y={118 - c.h} width={155} height={c.h} rx={10} fill={c.fill} stroke={c.stroke} strokeWidth={1.5} />
          <text x={c.x + 77} y={118 - c.h + 21} textAnchor="middle" fontSize={14} fontWeight={800} fill={INK}>{c.label}</text>
          <text x={c.x + 77} y={118 - c.h + 38} textAnchor="middle" fontSize={10.8} fill={MUTED}>{c.form}</text>
        </g>
      ))}
      <Arrow x1={26} y1={124} x2={614} y2={124} color={LINE} />
    </>
  );
}

function PrepositionPyramid() {
  return (
    <>
      <polygon points="320,12 246,48 394,48" fill={WARN_SOFT} stroke={WARN} strokeWidth={1.5} />
      <text x={320} y={39} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={WARN_INK}>AT</text>
      <text x={412} y={36} fontSize={11.5} fontWeight={700} fill={INK}>Giờ chính xác · Địa điểm cụ thể (at 9 AM, at the desk)</text>

      <polygon points="246,52 198,86 442,86 394,52" fill={BRAND_SOFT} stroke={BRAND} strokeWidth={1.5} />
      <text x={320} y={74} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={BRAND}>ON</text>
      <text x={452} y={73} fontSize={11.5} fontWeight={700} fill={INK}>Ngày / Thứ · Bề mặt (on Monday, on Floor 2)</text>

      <polygon points="198,90 150,124 490,124 442,90" fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth={1.5} />
      <text x={320} y={112} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ACCENT}>IN</text>
      <text x={500} y={111} fontSize={11.5} fontWeight={700} fill={INK}>Tháng / Năm · Không gian kín</text>
    </>
  );
}

function Relative() {
  return (
    <>
      <Box x={24} y={24} w={156} h={52} label="Danh từ chính" sub="Người · Vật · Nơi chốn" />
      <Arrow x1={186} y1={50} x2={224} y2={50} color={WARN} />
      <Box x={230} y={24} w={172} h={52} label="who / which / whose" sub="Đại từ quan hệ" tone="warn" />
      <Arrow x1={408} y1={50} x2={446} y2={50} color={BRAND} />
      <Box x={452} y={24} w={164} h={52} label="Mệnh đề bổ nghĩa" sub="V / S + V (rút gọn V-ing/V3)" tone="accent" />
      <text x={320} y={110} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        who (người) · which (vật) · whose + N (sở hữu) · where + S + V (nơi chốn)
      </text>
    </>
  );
}

function WordForms() {
  const cols = [
    { x: 20, label: 'Danh từ (N)', suf: '-tion · -ment · -ity', tone: 'brand' as const },
    { x: 174, label: 'Động từ (V)', suf: '-ize · -ate · -fy', tone: 'accent' as const },
    { x: 328, label: 'Tính từ (Adj)', suf: '-ive · -al · -able', tone: 'warn' as const },
    { x: 482, label: 'Trạng từ (Adv)', suf: 'Adj + -ly', tone: 'brand' as const },
  ];
  return (
    <>
      {cols.map((c) => (
        <Box key={c.label} x={c.x} y={20} w={138} h={58} label={c.label} sub={c.suf} tone={c.tone} />
      ))}
      <text x={320} y={112} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
        Khung vàng TOEIC: Mạo từ / Sở hữu + [Adv] + [Adj] + [N]
      </text>
    </>
  );
}

function Inversion() {
  return (
    <>
      <Box x={24} y={24} w={180} h={52} label="Tín hiệu đầu câu" sub="Never / Not only / Had / Should" tone="warn" />
      <Arrow x1={210} y1={50} x2={244} y2={50} color={WARN} />
      <Box x={250} y={24} w={146} h={52} label="Trợ động từ" sub="do / did / have / will" tone="accent" />
      <Arrow x1={402} y1={50} x2={434} y2={50} color={BRAND} />
      <Box x={440} y={24} w={176} h={52} label="Chủ ngữ + V chính" sub="S + V0 / V3" />
      <text x={320} y={110} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        Đảo trợ động từ lên TRƯỚC chủ ngữ giống cấu trúc câu hỏi
      </text>
    </>
  );
}

export function GrammarTimelineSvg(props: GrammarDiagramProps) {
  const kind = resolveGrammarDiagramKind(props);
  if (!kind) return null;

  const renderBody = (): ReactNode => {
    switch (kind) {
      case 'to_be_there_is':
        return <ToBeThereIs />;
      case 'modal_ability':
        return <ModalAbility />;
      case 'modal_obligation':
        return <ModalObligation title={props.title} />;
      case 'tense_present_simple':
        return <TensePresentSimple />;
      case 'tense_present_continuous':
        return <TensePresentContinuous />;
      case 'tense_past_simple':
        return <TensePastSimple />;
      case 'tense_past_continuous':
        return <TensePastContinuous />;
      case 'tense_present_perfect':
        return <TensePresentPerfect />;
      case 'tense_past_future_perfect':
        return <TensePastFuturePerfect />;
      case 'tense_future':
        return <TenseFuture />;
      case 'sv_agreement':
        return <SvAgreement />;
      case 'passive':
        return <Passive />;
      case 'conditionals':
        return <Conditionals title={props.title} />;
      case 'comparison':
        return <Comparison />;
      case 'preposition_pyramid':
        return <PrepositionPyramid />;
      case 'relative':
        return <Relative />;
      case 'word_forms':
        return <WordForms />;
      case 'inversion':
        return <Inversion />;
    }
  };

  return (
    <figure className="card gram-diagram col" style={{ padding: '14px 18px', gap: 8, margin: 0 }}>
      <figcaption className="row between wrap" style={{ gap: 8 }}>
        <div className="row" style={{ gap: 8 }}>
          <span className="badge accent">Sơ đồ trực quan</span>
          <strong style={{ fontSize: '0.92rem' }}>{TITLES[kind]}</strong>
        </div>
      </figcaption>
      <svg
        viewBox="0 0 640 132"
        role="img"
        aria-label={TITLES[kind]}
        style={{ width: '100%', maxHeight: 152, height: 'auto', display: 'block' }}
      >
        {renderBody()}
      </svg>
    </figure>
  );
}
