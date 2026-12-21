const TOPIC_ART: Record<string, { bg: string; fg: string; acc: string; shapes: string }> = {
  greeting: {
    bg: '#E0F2FE', fg: '#0284C7', acc: '#38BDF8',
    shapes: '<circle cx="64" cy="46" r="14" fill="#0284C7"/><path d="M40 86c0-13 11-22 24-22s24 9 24 22" fill="#38BDF8"/><rect x="106" y="26" width="58" height="32" rx="10" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.5"/><path d="M116 58l-8 10v-10" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.5" stroke-linejoin="round"/><line x1="118" y1="38" x2="152" y2="38" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/><line x1="118" y1="47" x2="142" y2="47" stroke="#7DD3FC" stroke-width="3" stroke-linecap="round"/>',
  },
  cafe: {
    bg: '#CCFBF1', fg: '#0D9488', acc: '#2DD4BF',
    shapes: '<rect x="56" y="42" width="52" height="38" rx="8" fill="#FFFFFF" stroke="#0D9488" stroke-width="2.5"/><path d="M108 48h10a8 8 0 0 1 0 16h-10" fill="none" stroke="#0D9488" stroke-width="2.5"/><path d="M48 84h68" stroke="#0D9488" stroke-width="3.5" stroke-linecap="round"/><path d="M72 28c0 5-4 6-4 10M84 24c0 6-4 7-4 12M96 28c0 5-4 6-4 10" fill="none" stroke="#2DD4BF" stroke-width="2.5" stroke-linecap="round"/><circle cx="146" cy="60" r="16" fill="#2DD4BF" opacity="0.35"/><circle cx="146" cy="60" r="9" fill="#0D9488"/>',
  },
  schedule: {
    bg: '#DBEAFE', fg: '#1D7AFC', acc: '#60A5FA',
    shapes: '<rect x="44" y="24" width="76" height="62" rx="10" fill="#FFFFFF" stroke="#1D7AFC" stroke-width="2.5"/><rect x="44" y="24" width="76" height="18" rx="8" fill="#1D7AFC"/><circle cx="62" cy="24" r="3.5" fill="#93C5FD"/><circle cx="102" cy="24" r="3.5" fill="#93C5FD"/><rect x="56" y="50" width="12" height="10" rx="3" fill="#60A5FA"/><rect x="76" y="50" width="12" height="10" rx="3" fill="#DBEAFE"/><rect x="96" y="50" width="12" height="10" rx="3" fill="#DBEAFE"/><rect x="56" y="66" width="12" height="10" rx="3" fill="#DBEAFE"/><rect x="76" y="66" width="32" height="10" rx="3" fill="#1D7AFC"/><circle cx="144" cy="64" r="18" fill="#FFFFFF" stroke="#1D7AFC" stroke-width="2.5"/><path d="M144 54v10l7 5" fill="none" stroke="#1D7AFC" stroke-width="2.5" stroke-linecap="round"/>',
  },
  office: {
    bg: '#E8F2FF', fg: '#1D7AFC', acc: '#0E9AA7',
    shapes: '<rect x="42" y="28" width="84" height="54" rx="8" fill="#FFFFFF" stroke="#1D7AFC" stroke-width="2.5"/><rect x="52" y="38" width="36" height="6" rx="3" fill="#1D7AFC"/><rect x="52" y="50" width="64" height="5" rx="2.5" fill="#93C5FD"/><rect x="52" y="60" width="52" height="5" rx="2.5" fill="#BFDBFE"/><path d="M32 82h104" stroke="#1D7AFC" stroke-width="3.5" stroke-linecap="round"/><circle cx="152" cy="48" r="16" fill="#0E9AA7" opacity="0.2"/><path d="M145 48l5 5 10-11" fill="none" stroke="#0E9AA7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  negotiate: {
    bg: '#E0E7FF', fg: '#4F46E5', acc: '#818CF8',
    shapes: '<rect x="38" y="34" width="54" height="44" rx="10" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2.5"/><rect x="108" y="26" width="54" height="44" rx="10" fill="#4F46E5"/><path d="M50 50h30M50 60h20" stroke="#818CF8" stroke-width="3" stroke-linecap="round"/><path d="M120 42h30M120 52h22" stroke="#E0E7FF" stroke-width="3" stroke-linecap="round"/><path d="M92 54h16" stroke="#4F46E5" stroke-width="3" stroke-dasharray="4 4"/>',
  },
  tech: {
    bg: '#EDE9FE', fg: '#7C3AED', acc: '#A78BFA',
    shapes: '<rect x="46" y="24" width="108" height="56" rx="10" fill="#FFFFFF" stroke="#7C3AED" stroke-width="2.5"/><path d="M68 44l-10 8 10 8M132 44l10 8-10 8M104 40l-8 24" fill="none" stroke="#7C3AED" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="76" y="84" width="48" height="6" rx="3" fill="#A78BFA"/>',
  },
  analytics: {
    bg: '#F3E8FF', fg: '#6D28D9', acc: '#C084FC',
    shapes: '<rect x="38" y="24" width="124" height="64" rx="12" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.5"/><rect x="56" y="56" width="14" height="20" rx="4" fill="#C4B5FD"/><rect x="80" y="44" width="14" height="32" rx="4" fill="#A78BFA"/><rect x="104" y="36" width="14" height="40" rx="4" fill="#7C3AED"/><path d="M128 62l12-14 10 6 10-16" fill="none" stroke="#0E9AA7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  travel: {
    bg: '#E0F2FE', fg: '#0369A1', acc: '#38BDF8',
    shapes: '<circle cx="100" cy="54" r="28" fill="#FFFFFF" stroke="#0369A1" stroke-width="2.5"/><ellipse cx="100" cy="54" rx="13" ry="28" fill="none" stroke="#38BDF8" stroke-width="2"/><line x1="72" y1="54" x2="128" y2="54" stroke="#38BDF8" stroke-width="2"/><path d="M44 36l18 6-6 6 8 8-6 3-10-8-4 5z" fill="#0369A1"/>',
  },
  saved: {
    bg: '#FEF3C7', fg: '#D97706', acc: '#FBBF24',
    shapes: '<path d="M62 24h76a8 8 0 0 1 8 8v54l-46-20-46 20V32a8 8 0 0 1 8-8z" fill="#FFFFFF" stroke="#D97706" stroke-width="2.5"/><polygon points="100 34 104 44 115 45 107 52 109 62 100 57 91 62 93 52 85 45 96 44" fill="#FBBF24"/>',
  },
};

export function TopicIllustration({ artKey = 'office' }: { artKey?: string }) {
  const art = TOPIC_ART[artKey] || TOPIC_ART.office;
  return (
    <svg className="topic-art-svg" viewBox="0 0 200 108" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="200" height="108" fill={art.bg} />
      <circle cx="176" cy="18" r="26" fill={art.acc} opacity="0.18" />
      <circle cx="22" cy="96" r="22" fill={art.fg} opacity="0.1" />
      <g dangerouslySetInnerHTML={{ __html: art.shapes }} />
    </svg>
  );
}

const BOOK_PALETTE: Record<string, { g1: string; g2: string; pill: string; pillText: string; sub: string }> = {
  A1: { g1: '#0E9AA7', g2: '#0F766E', pill: '#CCFBF1', pillText: '#0F766E', sub: 'Nền tảng cơ bản' },
  A2: { g1: '#1D7AFC', g2: '#1E40AF', pill: '#DBEAFE', pillText: '#1D4ED8', sub: 'Giao tiếp công việc' },
  B1: { g1: '#4F46E5', g2: '#3730A3', pill: '#E0E7FF', pillText: '#4338CA', sub: 'Thảo luận & Lập luận' },
  B2: { g1: '#7C3AED', g2: '#5B21B6', pill: '#F3E8FF', pillText: '#6D28D9', sub: 'Chuyên ngành & Trang trọng' },
};

export function GrammarBookIllustration({ level = 'A2' }: { level?: string }) {
  const p = BOOK_PALETTE[level] || BOOK_PALETTE.A2;
  return (
    <svg className="book-cover-svg" viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={`bk-${level}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.g1} />
          <stop offset="100%" stopColor={p.g2} />
        </linearGradient>
      </defs>
      <rect width="220" height="124" fill={`url(#bk-${level})`} />
      <rect x="0" y="0" width="14" height="124" fill="#000000" opacity="0.18" />
      <circle cx="192" cy="24" r="38" fill="#FFFFFF" opacity="0.1" />
      <circle cx="42" cy="108" r="28" fill="#FFFFFF" opacity="0.08" />
      <rect x="28" y="20" width="76" height="22" rx="11" fill={p.pill} />
      <text x="66" y="35" textAnchor="middle" fontFamily="Be Vietnam Pro,sans-serif" fontSize="11" fontWeight="800" fill={p.pillText}>
        SỔ TAY {level}
      </text>
      <text x="28" y="76" fontFamily="Be Vietnam Pro,sans-serif" fontSize="30" fontWeight="800" fill="#FFFFFF">
        CEFR {level}
      </text>
      <text x="28" y="98" fontFamily="Be Vietnam Pro,sans-serif" fontSize="11.5" fontWeight="500" fill="#E2E8F0">
        {p.sub}
      </text>
    </svg>
  );
}

const VOCAB_BOOK_PALETTE: Record<
  string,
  { g1: string; g2: string; pill: string; pillText: string; cardTint: string; sub: string }
> = {
  A1: {
    g1: '#10B981',
    g2: '#047857',
    pill: '#D1FAE5',
    pillText: '#065F46',
    cardTint: '#A7F3D0',
    sub: 'Khởi đầu · 521 từ',
  },
  A2: {
    g1: '#0EA5E9',
    g2: '#0369A1',
    pill: '#E0F2FE',
    pillText: '#075985',
    cardTint: '#BAE6FD',
    sub: 'Công sở · 795 từ',
  },
  B1: {
    g1: '#F59E0B',
    g2: '#B45309',
    pill: '#FEF3C7',
    pillText: '#92400E',
    cardTint: '#FDE68A',
    sub: 'Kinh doanh · 1.061 từ',
  },
  B2: {
    g1: '#F43F5E',
    g2: '#9F1239',
    pill: '#FFE4E6',
    pillText: '#9F1239',
    cardTint: '#FECDD3',
    sub: 'Chuyên sâu · 1.186 từ',
  },
};

export function VocabBookIllustration({ level = 'A2' }: { level?: string }) {
  const p = VOCAB_BOOK_PALETTE[level] || VOCAB_BOOK_PALETTE.A2;
  return (
    <svg className="book-cover-svg" viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={`vbk-${level}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.g1} />
          <stop offset="100%" stopColor={p.g2} />
        </linearGradient>
      </defs>
      <rect width="220" height="124" fill={`url(#vbk-${level})`} />
      {/* Subtle decorative rings */}
      <circle cx="24" cy="110" r="32" fill="#FFFFFF" opacity="0.08" />
      <circle cx="198" cy="18" r="28" fill="#FFFFFF" opacity="0.1" />
      {/* Stacked Flashcard Motif neatly tucked on the right with zero text overlap */}
      <g transform="translate(164, 24) rotate(8)">
        <rect x="0" y="0" width="42" height="56" rx="8" fill={p.cardTint} opacity="0.45" />
      </g>
      <g transform="translate(158, 30) rotate(-4)">
        <rect x="0" y="0" width="42" height="56" rx="8" fill="#FFFFFF" opacity="0.95" />
        <rect x="8" y="11" width="18" height="4.5" rx="2.2" fill={p.g1} />
        <rect x="8" y="20" width="26" height="3.5" rx="1.7" fill="#CBD5E1" />
        <rect x="8" y="27" width="21" height="3.5" rx="1.7" fill="#E2E8F0" />
        <circle cx="29" cy="43" r="7.5" fill={p.pill} />
        <path d="M27 40.5l5 2.5-5 2.5z" fill={p.pillText} />
      </g>
      {/* Left typography with clean breathing space */}
      <rect x="16" y="18" width="88" height="21" rx="10.5" fill={p.pill} />
      <text
        x="60"
        y="32"
        textAnchor="middle"
        fontFamily="Be Vietnam Pro,sans-serif"
        fontSize="10"
        fontWeight="800"
        fill={p.pillText}
      >
        FLASHCARD {level}
      </text>
      <text x="16" y="72" fontFamily="Be Vietnam Pro,sans-serif" fontSize="24" fontWeight="800" fill="#FFFFFF">
        TOEIC {level}
      </text>
      <text x="16" y="95" fontFamily="Be Vietnam Pro,sans-serif" fontSize="11" fontWeight="600" fill="#FFFFFF" opacity="0.94">
        {p.sub}
      </text>
    </svg>
  );
}
