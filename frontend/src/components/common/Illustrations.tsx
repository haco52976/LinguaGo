import { useEffect, useId, useState } from 'react';

const INK = '#1E293B';

const TOPIC_ART: Record<string, { bg: string; wash: string; acc: string; shapes: string }> = {
  greeting: {
    bg: '#F8FAFC', wash: '#DBEAFE', acc: '#38BDF8',
    shapes: `<circle cx="64" cy="48" r="13" fill="#FEF3C7" stroke="${INK}" stroke-width="2.5"/><path d="M42 86c0-13 10-21 22-21s22 8 22 21" fill="#38BDF8" stroke="${INK}" stroke-width="2.5"/><rect x="104" y="25" width="60" height="34" rx="10" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><path d="M115 59l-8 9v-9" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><line x1="116" y1="38" x2="152" y2="38" stroke="#1D7AFC" stroke-width="3"/><line x1="116" y1="48" x2="142" y2="48" stroke="#38BDF8" stroke-width="3"/>`,
  },
  cafe: {
    bg: '#F8FAFC', wash: '#DBEAFE', acc: '#F59E0B',
    shapes: `<rect x="54" y="42" width="52" height="38" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><path d="M106 48h10a8 8 0 0 1 0 16h-10" fill="none" stroke="${INK}" stroke-width="2.5"/><path d="M46 84h68" stroke="${INK}" stroke-width="2.5"/><path d="M70 28c0 5-4 6-4 10M82 24c0 6-4 7-4 12M94 28c0 5-4 6-4 10" fill="none" stroke="#38BDF8" stroke-width="2.5"/><circle cx="146" cy="60" r="16" fill="#FEF3C7" stroke="${INK}" stroke-width="2.5"/><circle cx="146" cy="60" r="7" fill="#F59E0B"/>`,
  },
  schedule: {
    bg: '#F8FAFC', wash: '#DBEAFE', acc: '#F59E0B',
    shapes: `<rect x="44" y="24" width="76" height="62" rx="10" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><path d="M44 42h76V32a8 8 0 0 0-8-8H52a8 8 0 0 0-8 8z" fill="#38BDF8" stroke="${INK}" stroke-width="2.5"/><rect x="56" y="50" width="12" height="10" rx="2.5" fill="#1D7AFC"/><rect x="76" y="50" width="12" height="10" rx="2.5" fill="#DBEAFE"/><rect x="96" y="50" width="12" height="10" rx="2.5" fill="#DBEAFE"/><rect x="56" y="66" width="12" height="10" rx="2.5" fill="#DBEAFE"/><rect x="76" y="66" width="32" height="10" rx="2.5" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/><circle cx="144" cy="64" r="18" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><path d="M144 54v10l7 5" fill="none" stroke="#1D7AFC" stroke-width="2.5"/>`,
  },
  office: {
    bg: '#F8FAFC', wash: '#DBEAFE', acc: '#38BDF8',
    shapes: `<rect x="42" y="28" width="84" height="54" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><rect x="52" y="38" width="36" height="6" rx="3" fill="#1D7AFC"/><rect x="52" y="50" width="64" height="5" rx="2.5" fill="#38BDF8"/><rect x="52" y="60" width="52" height="5" rx="2.5" fill="#DBEAFE"/><path d="M32 82h104" stroke="${INK}" stroke-width="2.5"/><circle cx="152" cy="48" r="16" fill="#FEF3C7" stroke="${INK}" stroke-width="2.5"/><path d="M145 48l5 5 10-11" fill="none" stroke="#1E293B" stroke-width="2.5"/>`,
  },
  negotiate: {
    bg: '#F8FAFC', wash: '#DBEAFE', acc: '#F59E0B',
    shapes: `<rect x="38" y="34" width="54" height="44" rx="10" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><rect x="108" y="26" width="54" height="44" rx="10" fill="#38BDF8" stroke="${INK}" stroke-width="2.5"/><path d="M50 50h30M50 60h20" stroke="#1D7AFC" stroke-width="2.5"/><path d="M120 42h30M120 52h22" stroke="#FFFFFF" stroke-width="2.5"/><path d="M92 54h16" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="4 4"/>`,
  },
  tech: {
    bg: '#F8FAFC', wash: '#DBEAFE', acc: '#38BDF8',
    shapes: `<rect x="46" y="24" width="108" height="56" rx="10" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><path d="M68 44l-10 8 10 8M132 44l10 8-10 8M104 40l-8 24" fill="none" stroke="#1D7AFC" stroke-width="2.8"/><rect x="76" y="84" width="48" height="6" rx="3" fill="#38BDF8" stroke="${INK}" stroke-width="2"/>`,
  },
  analytics: {
    bg: '#F8FAFC', wash: '#DBEAFE', acc: '#F59E0B',
    shapes: `<rect x="38" y="24" width="124" height="64" rx="12" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><rect x="56" y="56" width="14" height="20" rx="3" fill="#DBEAFE" stroke="${INK}" stroke-width="2"/><rect x="80" y="44" width="14" height="32" rx="3" fill="#38BDF8" stroke="${INK}" stroke-width="2"/><rect x="104" y="36" width="14" height="40" rx="3" fill="#1D7AFC" stroke="${INK}" stroke-width="2"/><path d="M128 62l12-14 10 6 10-16" fill="none" stroke="#F59E0B" stroke-width="2.8"/>`,
  },
  travel: {
    bg: '#F8FAFC', wash: '#DBEAFE', acc: '#38BDF8',
    shapes: `<circle cx="100" cy="54" r="28" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><ellipse cx="100" cy="54" rx="13" ry="28" fill="none" stroke="#38BDF8" stroke-width="2"/><line x1="72" y1="54" x2="128" y2="54" stroke="#38BDF8" stroke-width="2"/><path d="M44 36l18 6-6 6 8 8-6 3-10-8-4 5z" fill="#F59E0B" stroke="${INK}" stroke-width="2"/>`,
  },
  saved: {
    bg: '#F8FAFC', wash: '#FEF3C7', acc: '#F59E0B',
    shapes: `<path d="M62 24h76a8 8 0 0 1 8 8v54l-46-20-46 20V32a8 8 0 0 1 8-8z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/><polygon points="100 34 104 44 115 45 107 52 109 62 100 57 91 62 93 52 85 45 96 44" fill="#F59E0B" stroke="${INK}" stroke-width="2"/>`,
  },
};

export function TopicIllustration({ artKey = 'office' }: { artKey?: string }) {
  const art = TOPIC_ART[artKey] || TOPIC_ART.office;
  return (
    <svg
      className="topic-art-svg"
      viewBox="0 0 200 108"
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="200" height="108" fill={art.bg} />
      <circle cx="100" cy="54" r="44" fill={art.wash} opacity="0.85" />
      <circle cx="174" cy="20" r="16" fill={art.acc} opacity="0.16" />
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
  const uid = useId().replace(/:/g, '');
  const gradId = `bk-${level}-${uid}`;
  return (
    <svg
      className="book-cover-svg"
      viewBox="0 0 220 124"
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.g1} />
          <stop offset="100%" stopColor={p.g2} />
        </linearGradient>
      </defs>
      <rect width="220" height="124" fill={`url(#${gradId})`} />
      <rect x="0" y="0" width="14" height="124" fill="#0F172A" opacity="0.18" />
      <circle cx="192" cy="24" r="34" fill="#FFFFFF" opacity="0.12" />
      <rect x="28" y="20" width="76" height="22" rx="11" fill={p.pill} />
      <text x="66" y="35" textAnchor="middle" fontFamily="Be Vietnam Pro,sans-serif" fontSize="11" fontWeight="800" fill={p.pillText}>
        SỔ TAY {level}
      </text>
      <text x="28" y="76" fontFamily="Be Vietnam Pro,sans-serif" fontSize="30" fontWeight="800" fill="#FFFFFF">
        CEFR {level}
      </text>
      <text x="28" y="98" fontFamily="Be Vietnam Pro,sans-serif" fontSize="11.5" fontWeight="500" fill="#F1F5F9">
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
  const uid = useId().replace(/:/g, '');
  const gradId = `vbk-${level}-${uid}`;
  return (
    <svg
      className="book-cover-svg"
      viewBox="0 0 220 124"
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.g1} />
          <stop offset="100%" stopColor={p.g2} />
        </linearGradient>
      </defs>
      <rect width="220" height="124" fill={`url(#${gradId})`} />
      <circle cx="196" cy="20" r="30" fill="#FFFFFF" opacity="0.12" />
      <g transform="translate(164, 24) rotate(8)">
        <rect x="0" y="0" width="42" height="56" rx="8" fill={p.cardTint} opacity="0.55" />
      </g>
      <g transform="translate(158, 30) rotate(-4)">
        <rect x="0" y="0" width="42" height="56" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
        <rect x="8" y="11" width="18" height="4.5" rx="2.2" fill={p.g1} />
        <rect x="8" y="20" width="26" height="3.5" rx="1.7" fill="#CBD5E1" />
        <rect x="8" y="27" width="21" height="3.5" rx="1.7" fill="#E2E8F0" />
        <circle cx="29" cy="43" r="7.5" fill={p.pill} />
        <path d="M27 40.5l5 2.5-5 2.5z" fill={p.pillText} />
      </g>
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

export const EDITORIAL_COVERS = [
  '/assets/illustrations/cover-office-email.webp',
  '/assets/illustrations/cover-airport-travel.webp',
  '/assets/illustrations/cover-team-meeting.webp',
  '/assets/illustrations/cover-logistics.webp',
  '/assets/illustrations/cover-hotel-dining.webp',
  '/assets/illustrations/cover-finance-invoice.webp',
  '/assets/illustrations/cover-hr-interview.webp',
  '/assets/illustrations/cover-clinic-health.webp',
  '/assets/illustrations/cover-notice-event.webp',
  '/assets/illustrations/cover-tech-workspace.webp',
  '/assets/illustrations/cover-shopping-retail.webp',
  '/assets/illustrations/cover-daily-life.webp',
  '/assets/illustrations/cover-cafe-social.webp',
  '/assets/illustrations/cover-phone-support.webp',
  '/assets/illustrations/cover-warehouse-inventory.webp',
  '/assets/illustrations/cover-remote-home.webp',
  '/assets/illustrations/cover-presentation-seminar.webp',
  '/assets/illustrations/cover-commute-city.webp',
];

const MEMO_NOTICE_POOL = [
  '/assets/illustrations/cover-notice-event.webp',
  '/assets/illustrations/cover-team-meeting.webp',
  '/assets/illustrations/cover-presentation-seminar.webp',
  '/assets/illustrations/cover-remote-home.webp',
  '/assets/illustrations/cover-hr-interview.webp',
];

const EMAIL_OFFICE_POOL = [
  '/assets/illustrations/cover-office-email.webp',
  '/assets/illustrations/cover-tech-workspace.webp',
  '/assets/illustrations/cover-phone-support.webp',
  '/assets/illustrations/cover-finance-invoice.webp',
];

const AD_RETAIL_POOL = [
  '/assets/illustrations/cover-shopping-retail.webp',
  '/assets/illustrations/cover-cafe-social.webp',
  '/assets/illustrations/cover-hotel-dining.webp',
  '/assets/illustrations/cover-notice-event.webp',
];

const CEFR_DAILY_POOL = [
  '/assets/illustrations/cover-daily-life.webp',
  '/assets/illustrations/cover-cafe-social.webp',
  '/assets/illustrations/cover-commute-city.webp',
  '/assets/illustrations/cover-remote-home.webp',
  '/assets/illustrations/cover-airport-travel.webp',
];

function stableHash(key: string): number {
  return [...key].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0);
}

export const ROLEPLAY_AVATAR_MAP: Record<string, string> = {
  'rp-a1-cafe': '/assets/illustrations/avatar-barista.svg',
  'rp-a1-clinic': '/assets/illustrations/avatar-receptionist.svg',
  'rp-a2-weekly': '/assets/illustrations/avatar-manager.svg',
  'rp-a2-meeting': '/assets/illustrations/avatar-client.svg',
  'rp-b1-contract': '/assets/illustrations/avatar-partner.svg',
  'rp-b1-progress': '/assets/illustrations/avatar-director.svg',
  'rp-b2-escalation': '/assets/illustrations/avatar-vip.svg',
  'rp-b2-interview': '/assets/illustrations/avatar-recruiter.svg',
};

export function getRoleplayAvatar(scenarioId: string): string {
  return ROLEPLAY_AVATAR_MAP[scenarioId] || '/assets/illustrations/avatar-partner.svg';
}

export type GogoVariant = 'welcome' | 'study' | 'headphones' | 'mic' | 'celebrate' | 'empty';

export function GogoMascot({
  variant = 'welcome',
  size = 72,
  alt = '',
  className = 'gogo-banner-img',
}: {
  variant?: GogoVariant;
  size?: number;
  alt?: string;
  className?: string;
}) {
  return (
    <img
      src={`/assets/illustrations/gogo-${variant}.webp`}
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      className={className}
      style={{ width: size, height: size }}
    />
  );
}

const COVER_TOPIC_RULES: Array<[RegExp, string]> = [
  [/(?<!\p{L})(?:interview|resume|cv|hiring|recruit|recruiting|applicant|candidate|offer|hr|staff|phỏng vấn|tuyển dụng|ứng viên)(?!\p{L})/iu, '/assets/illustrations/cover-hr-interview.webp'],
  [/(?<!\p{L})(?:doctor|clinic|health|hospital|medical|patient|symptom|medicine|sức khỏe|phòng khám|bệnh viện)(?!\p{L})/iu, '/assets/illustrations/cover-clinic-health.webp'],
  [/(?<!\p{L})(?:warehouse|inventory|stock|stockroom|shelf|shelves|storage|relocation|movers|kho hàng)(?!\p{L})/iu, '/assets/illustrations/cover-warehouse-inventory.webp'],
  [/(?<!\p{L})(?:ship|shipment|shipping|deliver|delivery|cargo|parcel|courier|freight|giao hàng|vận chuyển)(?!\p{L})/iu, '/assets/illustrations/cover-logistics.webp'],
  [/(?<!\p{L})(?:remote|workplace|home office|telecommute|policy|làm việc từ xa)(?!\p{L})/iu, '/assets/illustrations/cover-remote-home.webp'],
  [/(?<!\p{L})(?:presentation|seminar|workshop|conference|attend|speaker|quarterly|thuyết trình|hội thảo)(?!\p{L})/iu, '/assets/illustrations/cover-presentation-seminar.webp'],
  [/(?<!\p{L})(?:commuter|commute|bus|train|route|station|subway|metro|tuyến xe)(?!\p{L})/iu, '/assets/illustrations/cover-commute-city.webp'],
  [/(?<!\p{L})(?:airport|flight|flights|travel|trip|tour|ticket|ferry|ferries|summer|vacation|du lịch|chuyến bay)(?!\p{L})/iu, '/assets/illustrations/cover-airport-travel.webp'],
  [/(?<!\p{L})(?:invoice|budget|finance|financial|bank|banking|tax|salary|refund|payment|receipt|purchasing|contract|hóa đơn|tài chính|hợp đồng)(?!\p{L})/iu, '/assets/illustrations/cover-finance-invoice.webp'],
  [/(?<!\p{L})(?:cafe|coffee|pastry|breakfast|lunch|dinner|hungry|kitchen|bakery|quán cà phê)(?!\p{L})/iu, '/assets/illustrations/cover-cafe-social.webp'],
  [/(?<!\p{L})(?:hotel|restaurant|guest|reception|booking|reservation|menu|dining|khách sạn|nhà hàng)(?!\p{L})/iu, '/assets/illustrations/cover-hotel-dining.webp'],
  [/(?<!\p{L})(?:shop|shopping|store|retail|product|sale|discount|returns|exchanges|fabrics|order|mua sắm|sản phẩm)(?!\p{L})/iu, '/assets/illustrations/cover-shopping-retail.webp'],
  [/(?<!\p{L})(?:support|customer service|helpdesk|call center|headset|hotline|chăm sóc khách hàng)(?!\p{L})/iu, '/assets/illustrations/cover-phone-support.webp'],
  [/(?<!\p{L})(?:software|tech|technology|technologies|computer|laptop|digital|cybersecurity|online|spreadsheet|website|system|công nghệ|phần mềm)(?!\p{L})/iu, '/assets/illustrations/cover-tech-workspace.webp'],
  [/(?<!\p{L})(?:meeting|schedule|scheduling|agenda|team|committee|marketing|company|họp|lịch|nhóm)(?!\p{L})/iu, '/assets/illustrations/cover-team-meeting.webp'],
  [/(?<!\p{L})(?:building|facilities|maintenance|elevator|tower|notice|announcement|board|tòa nhà|bảo trì)(?!\p{L})/iu, '/assets/illustrations/cover-notice-event.webp'],
  [/(?<!\p{L})(?:house|home|flat|family|city|garden|bicycle|contest|class|friends|mountain|mountains|đời sống|gia đình)(?!\p{L})/iu, '/assets/illustrations/cover-daily-life.webp'],
];

export function pickReadingCoverUrl({
  articleId,
  title = '',
  category = '',
  passageType = '',
  index = 0,
}: {
  articleId?: string | number;
  title?: string;
  category?: string;
  passageType?: string;
  index?: number;
}): string {
  const normTitle = title.normalize('NFC');
  const normMeta = `${category} ${passageType}`.normalize('NFC');
  const seedKey = articleId !== undefined && articleId !== null ? String(articleId) : `${normTitle}-${index}`;
  const hash = stableHash(seedKey);

  // Pass 1: Specific contextual topic keywords inside the actual title
  for (const [re, cover] of COVER_TOPIC_RULES) {
    if (re.test(normTitle)) return cover;
  }
  if (/(?<!\p{L})IT(?!\p{L})/u.test(normTitle)) {
    return '/assets/illustrations/cover-tech-workspace.webp';
  }

  // Pass 2: Spread broad categories (Memo/Notice/Ads/Email/CEFR) across multi-image pools
  if (/(?<!\p{L})(?:memo|notice|thông báo|nội bộ|sự kiện)(?!\p{L})/iu.test(`${normTitle} ${normMeta}`)) {
    return MEMO_NOTICE_POOL[hash % MEMO_NOTICE_POOL.length];
  }
  if (/(?<!\p{L})(?:quảng cáo|khuyến mãi|advertisement|promotion)(?!\p{L})/iu.test(`${normTitle} ${normMeta}`)) {
    return AD_RETAIL_POOL[hash % AD_RETAIL_POOL.length];
  }
  if (/(?<!\p{L})(?:email|letter|mail|newsletter|thư thương mại|email công sở)(?!\p{L})/iu.test(`${normTitle} ${normMeta}`)) {
    return EMAIL_OFFICE_POOL[hash % EMAIL_OFFICE_POOL.length];
  }
  if (/(?<!\p{L})cefr(?!\p{L})/iu.test(normMeta)) {
    return CEFR_DAILY_POOL[hash % CEFR_DAILY_POOL.length];
  }

  // Pass 3: Deterministic full-pool fallback
  return EDITORIAL_COVERS[hash % EDITORIAL_COVERS.length];
}

const VOCAB_TOPIC_POOLS: Array<[RegExp, string[]]> = [
  [/part 1-2/i, ['/assets/illustrations/cover-daily-life.webp', '/assets/illustrations/cover-cafe-social.webp', '/assets/illustrations/cover-commute-city.webp', '/assets/illustrations/cover-hotel-dining.webp', '/assets/illustrations/cover-shopping-retail.webp']],
  [/part 3-4/i, ['/assets/illustrations/cover-phone-support.webp', '/assets/illustrations/cover-team-meeting.webp', '/assets/illustrations/cover-airport-travel.webp', '/assets/illustrations/cover-presentation-seminar.webp']],
  [/part 5-6/i, ['/assets/illustrations/cover-office-email.webp', '/assets/illustrations/cover-tech-workspace.webp', '/assets/illustrations/cover-hr-interview.webp', '/assets/illustrations/cover-notice-event.webp']],
  [/part 7/i, ['/assets/illustrations/cover-finance-invoice.webp', '/assets/illustrations/cover-presentation-seminar.webp', '/assets/illustrations/cover-warehouse-inventory.webp', '/assets/illustrations/cover-logistics.webp']],
  [/kinh doanh|business|negotiate/i, ['/assets/illustrations/cover-team-meeting.webp', '/assets/illustrations/cover-presentation-seminar.webp', '/assets/illustrations/cover-hr-interview.webp', '/assets/illustrations/cover-finance-invoice.webp']],
  [/tài chính|finance|analytics/i, ['/assets/illustrations/cover-finance-invoice.webp', '/assets/illustrations/cover-presentation-seminar.webp', '/assets/illustrations/cover-tech-workspace.webp']],
  [/du lịch|travel|airport/i, ['/assets/illustrations/cover-airport-travel.webp', '/assets/illustrations/cover-hotel-dining.webp', '/assets/illustrations/cover-commute-city.webp']],
  [/đời sống|daily|cafe|greeting/i, ['/assets/illustrations/cover-daily-life.webp', '/assets/illustrations/cover-cafe-social.webp', '/assets/illustrations/cover-shopping-retail.webp', '/assets/illustrations/cover-clinic-health.webp']],
  [/công sở|văn phòng|office|schedule/i, ['/assets/illustrations/cover-office-email.webp', '/assets/illustrations/cover-remote-home.webp', '/assets/illustrations/cover-tech-workspace.webp', '/assets/illustrations/cover-team-meeting.webp', '/assets/illustrations/cover-phone-support.webp']],
  [/kho|vận chuyển|logistics|tech/i, ['/assets/illustrations/cover-logistics.webp', '/assets/illustrations/cover-warehouse-inventory.webp', '/assets/illustrations/cover-tech-workspace.webp']],
];

export function pickVocabCoverUrl({
  deckId,
  title = '',
  topic = '',
  index = 0,
}: {
  deckId?: string | number;
  title?: string;
  topic?: string;
  index?: number;
}): string {
  const hay = `${title} ${topic}`.normalize('NFC');
  const seedKey = deckId !== undefined && deckId !== null ? String(deckId) : `${hay}-${index}`;
  const hash = stableHash(seedKey);

  for (const [re, pool] of VOCAB_TOPIC_POOLS) {
    if (re.test(hay)) {
      return pool[hash % pool.length];
    }
  }
  return EDITORIAL_COVERS[(hash + index) % EDITORIAL_COVERS.length];
}

/**
 * Guarantees no two cards within a sliding window (default: 3 adjacent cards)
 * ever display the same illustration on a horizontal shelf or 3-4 column grid.
 */
export function pickDistinctCovers<T>(
  items: T[],
  getBaseCover: (item: T, index: number) => string,
  windowSize = 3
): string[] {
  const result: string[] = [];
  for (let i = 0; i < items.length; i++) {
    const base = getBaseCover(items[i], i);
    const recent = result.slice(Math.max(0, i - windowSize), i);
    if (!recent.includes(base)) {
      result.push(base);
      continue;
    }
    const baseIdx = Math.max(0, EDITORIAL_COVERS.indexOf(base));
    let chosen = base;
    for (let step = 1; step < EDITORIAL_COVERS.length; step++) {
      const candidate = EDITORIAL_COVERS[(baseIdx + step) % EDITORIAL_COVERS.length];
      if (!recent.includes(candidate)) {
        chosen = candidate;
        break;
      }
    }
    result.push(chosen);
  }
  return result;
}

export function VocabCoverIllustration({
  coverUrl,
  alt = '',
}: {
  coverUrl: string;
  alt?: string;
}) {
  return (
    <img
      src={coverUrl}
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      className="topic-art-img"
      decoding="async"
    />
  );
}

export function ReadingCoverIllustration({
  articleId,
  title = '',
  category = '',
  passageType = '',
  source = '',
  index = 0,
  coverUrl,
  imageUrl = null,
}: {
  articleId?: string | number;
  title?: string;
  category?: string;
  passageType?: string;
  source?: string;
  index?: number;
  coverUrl?: string;
  imageUrl?: string | null;
}) {
  void source;
  const [imgBroken, setImgBroken] = useState(false);

  useEffect(() => {
    setImgBroken(false);
  }, [imageUrl]);

  const fallbackSrc =
    coverUrl ||
    pickReadingCoverUrl({
      articleId,
      title,
      category,
      passageType,
      index,
    });
  const src = !imgBroken && imageUrl ? imageUrl : fallbackSrc;

  return (
    <img
      src={src}
      alt={title ? `Minh họa bài đọc: ${title}` : 'Minh họa bài đọc'}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (src !== fallbackSrc) setImgBroken(true);
      }}
      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
    />
  );
}
