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

const READING_SCENES: Record<string, { bg: string; g2: string; acc: string; shapes: string }> = {
  email: {
    bg: '#EFF6FF', g2: '#DBEAFE', acc: '#2563EB',
    shapes:
      '<rect x="28" y="34" width="164" height="106" rx="12" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.2"/><path d="M32 42l78 52 78-52" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-linejoin="round"/><rect x="50" y="96" width="54" height="7" rx="3.5" fill="#93C5FD"/><rect x="50" y="110" width="96" height="6" rx="3" fill="#DBEAFE"/><circle cx="242" cy="56" r="24" fill="#FFFFFF" stroke="#3B82F6" stroke-width="2.2"/><path d="M234 56l6 6 12-13" fill="none" stroke="#16A34A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="208" y="94" width="70" height="44" rx="10" fill="#DBEAFE"/><rect x="218" y="106" width="46" height="6" rx="3" fill="#2563EB"/><rect x="218" y="118" width="32" height="5" rx="2.5" fill="#60A5FA"/>',
  },
  notice: {
    bg: '#FEFCE8', g2: '#FEF3C7', acc: '#D97706',
    shapes:
      '<rect x="54" y="24" width="192" height="124" rx="12" fill="#FFFFFF" stroke="#D97706" stroke-width="2.2"/><rect x="54" y="24" width="192" height="24" rx="10" fill="#F59E0B"/><circle cx="72" cy="36" r="4" fill="#FEF3C7"/><circle cx="228" cy="36" r="4" fill="#FEF3C7"/><rect x="74" y="64" width="92" height="9" rx="4" fill="#D97706"/><rect x="74" y="82" width="144" height="6" rx="3" fill="#FDE68A"/><rect x="74" y="96" width="128" height="6" rx="3" fill="#FEF3C7"/><rect x="74" y="112" width="76" height="20" rx="6" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.8"/><circle cx="206" cy="118" r="14" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><path d="M206 111v8M206 123v1.5" stroke="#D97706" stroke-width="2.6" stroke-linecap="round"/>',
  },
  article: {
    bg: '#F0FDF4', g2: '#DCFCE7', acc: '#0D9488',
    shapes:
      '<rect x="34" y="24" width="232" height="126" rx="12" fill="#FFFFFF" stroke="#0D9488" stroke-width="2.2"/><rect x="52" y="40" width="96" height="11" rx="4" fill="#0D9488"/><rect x="52" y="60" width="96" height="6" rx="3" fill="#99F6E4"/><rect x="52" y="74" width="84" height="6" rx="3" fill="#CCFBF1"/><rect x="52" y="88" width="92" height="6" rx="3" fill="#CCFBF1"/><rect x="52" y="108" width="196" height="26" rx="8" fill="#F0FDFA" stroke="#5EEAD4" stroke-width="1.6"/><rect x="164" y="40" width="84" height="56" rx="8" fill="#CCFBF1"/><path d="M174 84l18-22 14 14 14-18 18 26z" fill="#0D9488" opacity="0.7"/>',
  },
  advertisement: {
    bg: '#FFF1F2', g2: '#FFE4E6', acc: '#E11D48',
    shapes:
      '<rect x="38" y="28" width="150" height="114" rx="14" fill="#FFFFFF" stroke="#E11D48" stroke-width="2.2"/><rect x="54" y="46" width="74" height="18" rx="9" fill="#FFE4E6"/><rect x="54" y="74" width="116" height="8" rx="4" fill="#FDA4AF"/><rect x="54" y="90" width="92" height="7" rx="3.5" fill="#FECDD3"/><rect x="54" y="108" width="68" height="20" rx="10" fill="#E11D48"/><path d="M204 78l44-24v64l-44-24z" fill="#FB7185" stroke="#E11D48" stroke-width="2.2" stroke-linejoin="round"/><rect x="192" y="76" width="14" height="20" rx="4" fill="#E11D48"/><circle cx="264" cy="64" r="5" fill="#F43F5E"/><circle cx="270" cy="86" r="4" fill="#FB7185"/><circle cx="262" cy="108" r="5" fill="#FDA4AF"/>',
  },
  chat: {
    bg: '#EEF2FF', g2: '#E0E7FF', acc: '#4F46E5',
    shapes:
      '<rect x="34" y="28" width="150" height="44" rx="14" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2.2"/><rect x="52" y="42" width="84" height="7" rx="3.5" fill="#818CF8"/><rect x="52" y="55" width="112" height="5" rx="2.5" fill="#C7D2FE"/><rect x="116" y="86" width="150" height="48" rx="14" fill="#4F46E5"/><rect x="134" y="100" width="96" height="7" rx="3.5" fill="#E0E7FF"/><rect x="134" y="114" width="70" height="5" rx="2.5" fill="#A5B4FC"/><circle cx="66" cy="112" r="18" fill="#C7D2FE"/><circle cx="66" cy="107" r="6" fill="#4F46E5"/><path d="M54 124c2-6 8-9 12-9s10 3 12 9" fill="#4F46E5"/>',
  },
  document: {
    bg: '#F5F3FF', g2: '#EDE9FE', acc: '#7C3AED',
    shapes:
      '<rect x="78" y="18" width="118" height="128" rx="10" fill="#DDD6FE" transform="rotate(5 137 82)"/><rect x="64" y="24" width="122" height="128" rx="10" fill="#FFFFFF" stroke="#7C3AED" stroke-width="2.2"/><rect x="82" y="44" width="66" height="8" rx="4" fill="#7C3AED"/><rect x="82" y="62" width="86" height="6" rx="3" fill="#C4B5FD"/><rect x="82" y="76" width="76" height="6" rx="3" fill="#DDD6FE"/><rect x="82" y="90" width="82" height="6" rx="3" fill="#DDD6FE"/><rect x="82" y="110" width="86" height="24" rx="6" fill="#F5F3FF" stroke="#A78BFA" stroke-width="1.5"/><circle cx="226" cy="96" r="24" fill="#FFFFFF" stroke="#7C3AED" stroke-width="2.2"/><rect x="216" y="88" width="6" height="18" rx="2" fill="#A78BFA"/><rect x="225" y="82" width="6" height="24" rx="2" fill="#7C3AED"/><rect x="234" y="92" width="6" height="14" rx="2" fill="#C4B5FD"/>',
  },
  daily: {
    bg: '#ECFEFF', g2: '#CFFAFE', acc: '#0284C7',
    shapes:
      '<circle cx="72" cy="52" r="20" fill="#FDE047" opacity="0.85"/><path d="M22 142c24-34 62-44 104-28 32 12 58-28 96-14 24 8 44 22 56 42z" fill="#BAE6FD"/><path d="M18 148c40-26 90-22 140-6 44 14 82-10 124 6z" fill="#38BDF8" opacity="0.55"/><rect x="108" y="64" width="88" height="64" rx="10" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.2"/><path d="M98 70l54-30 54 30" fill="#0284C7"/><rect x="138" y="94" width="28" height="34" rx="4" fill="#BAE6FD"/><rect x="118" y="76" width="14" height="14" rx="3" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/><rect x="172" y="76" width="14" height="14" rx="3" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>',
  },
  travel: {
    bg: '#F0F9FF', g2: '#E0F2FE', acc: '#0369A1',
    shapes:
      '<rect x="34" y="122" width="232" height="10" rx="5" fill="#7DD3FC"/><rect x="52" y="62" width="166" height="56" rx="18" fill="#FFFFFF" stroke="#0369A1" stroke-width="2.4"/><path d="M182 62h22c14 0 24 12 24 28v28h-46z" fill="#E0F2FE" stroke="#0369A1" stroke-width="2.2"/><rect x="68" y="76" width="30" height="18" rx="4" fill="#38BDF8"/><rect x="108" y="76" width="30" height="18" rx="4" fill="#7DD3FC"/><rect x="148" y="76" width="26" height="18" rx="4" fill="#BAE6FD"/><circle cx="88" cy="122" r="9" fill="#0369A1"/><circle cx="182" cy="122" r="9" fill="#0369A1"/><circle cx="244" cy="42" r="14" fill="#FEF08A"/>',
  },
};

const DAILY_ROTATION = ['daily', 'travel', 'article', 'chat', 'email', 'notice'];

export function ReadingCoverIllustration({
  passageType = '',
  source = '',
  index = 0,
  imageUrl = null,
}: {
  passageType?: string;
  source?: string;
  index?: number;
  imageUrl?: string | null;
}) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={passageType || 'Reading cover'}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    );
  }

  const pt = (passageType || '').toLowerCase();
  let key = 'daily';
  if (pt.includes('email') || pt.includes('thư')) key = 'email';
  else if (pt.includes('thông báo') || pt.includes('memo') || pt.includes('notice') || pt.includes('thông cáo')) key = 'notice';
  else if (pt.includes('quảng cáo')) key = 'advertisement';
  else if (pt.includes('chat') || pt.includes('tin nhắn')) key = 'chat';
  else if (pt.includes('double') || pt.includes('triple') || pt.includes('báo cáo')) key = 'document';
  else if (pt.includes('bài báo') || pt.includes('web')) key = 'article';
  else if (source === 'cefr_leveled') key = DAILY_ROTATION[index % DAILY_ROTATION.length];

  const sc = READING_SCENES[key] || READING_SCENES.daily;
  return (
    <svg
      viewBox="0 0 300 170"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`rd-bg-${key}-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={sc.bg} />
          <stop offset="100%" stopColor={sc.g2} />
        </linearGradient>
      </defs>
      <rect width="300" height="170" fill={`url(#rd-bg-${key}-${index})`} />
      <g dangerouslySetInnerHTML={{ __html: sc.shapes }} />
    </svg>
  );
}
