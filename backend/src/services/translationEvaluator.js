/**
 * Smart Rule + Linguistic + Lexical Coverage Evaluator for Sentence Translation Studio
 * Detects real spelling typos (e.g. "helllo"), grammar/article traps ("a our", "still be agile"),
 * Vietnamese leftovers, and keyword coverage against reference translations (0ms, zero quota cost).
 */

const COMMON_TYPOS = {
  helllo: 'hello',
  helo: 'hello',
  tommorow: 'tomorrow',
  tomorow: 'tomorrow',
  recieve: 'receive',
  definately: 'definitely',
  becuase: 'because',
  beacuse: 'because',
  seperate: 'separate',
  occured: 'occurred',
  untill: 'until',
  alot: 'a lot',
  thier: 'their',
  wierd: 'weird',
  writting: 'writing',
  schedual: 'schedule',
  apointment: 'appointment',
  appoinment: 'appointment',
  docotr: 'doctor',
  docter: 'doctor',
  symtoms: 'symptoms',
  headach: 'headache',
  bussiness: 'business',
  comittee: 'committee',
  managment: 'management',
  enviroment: 'environment',
  goverment: 'government',
  profesional: 'professional',
};

const GRAMMAR_RULES = [
  {
    re: /\b(a|an)\s+(my|your|his|her|its|our|their)\b/i,
    msg: (m) => `Không dùng mạo từ "${m[1]}" đứng trước tính từ sở hữu "${m[2]}" (sửa cụm "${m[0]}").`,
    penalty: 1.5,
  },
  {
    re: /\b(still|also|very)\s+be\s+([a-z]{3,})\b/i,
    msg: (m) => `Cụm "${m[0]}" thừa động từ "be" hoặc sai cấu trúc song song — thường chỉ cần "${m[1]} ${m[2]}".`,
    penalty: 1.5,
  },
  {
    re: /\b(a)\s+([aeiou][a-z]{2,})\b/i,
    skip: /^(use|uni|one|euro)/i,
    msg: (m) => `Trước nguyên âm "${m[2]}" nên dùng mạo từ "an" thay vì "a".`,
    penalty: 1.0,
  },
  {
    re: /\b(can|could|should|must|will|would|may)\s+to\s+([a-z]+)/i,
    msg: (m) => `Sau động từ khuyết thiếu "${m[1]}" dùng động từ nguyên mẫu không "to" ("${m[1]} ${m[2]}").`,
    penalty: 1.5,
  },
  {
    re: /\bi\b/,
    msg: () => 'Đại từ ngôi thứ nhất "I" trong tiếng Anh luôn phải viết hoa.',
    penalty: 0.5,
  },
  {
    re: /\b(he|she|it)\s+(don't|have|go|do|want|need|make)\b/i,
    msg: (m) => `Chủ ngữ ngôi thứ 3 số ít "${m[1]}" cần chia động từ số ít (vd: doesn't / has / wants).`,
    penalty: 1.2,
  },
  {
    re: /\b(is|are|was|were)\s+(have|go|want|need|feel|work)\b/i,
    msg: (m) => `Không đặt động từ nguyên mẫu "${m[2]}" ngay sau "${m[1]}" (cần V-ing hoặc bỏ "${m[1]}").`,
    penalty: 1.5,
  },
];

const STOPWORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'for', 'and', 'or', 'but',
  'is', 'am', 'are', 'was', 'were', 'be', 'been', 'it', 'this', 'that', 'with', 'so', 'as',
]);

function tokenize(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function evaluateSentenceTranslation({
  userText = '',
  refEn = '',
  structureHint = '',
  vocabHints = [],
  speakerEn = '',
} = {}) {
  const raw = String(userText || '').trim();
  const improvements = [];
  let penalty = 0;

  if (!raw) {
    return {
      score10: 0,
      status: 'needs_work',
      statusLabel: 'Chưa có bài dịch',
      overview: 'Bạn chưa nhập bản dịch tiếng Anh. Hãy thử bấm "Xem gợi ý" để lấy từ vựng và cấu trúc trước nhé!',
      structureHint: structureHint || 'S + V + O (Chủ ngữ + Động từ + Tân ngữ)',
      improvements: ['Nhập ít nhất một câu tiếng Anh hoàn chỉnh rồi bấm Kiểm tra.'],
      improvedSentence: speakerEn ? `${speakerEn}: ${refEn}` : refEn,
    };
  }

  // 1. Detect Vietnamese diacritics left in translation
  if (/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i.test(raw)) {
    improvements.push('Vẫn còn ký tự/từ tiếng Việt trong câu dịch tiếng Anh — hãy chuyển hoàn toàn sang tiếng Anh.');
    penalty += 3.0;
  }

  // 2. Detect repeated-letter typos (e.g., "helllo" -> "hello") & known typos
  const rawWords = raw.match(/[A-Za-z']+/g) || [];
  for (const w of rawWords) {
    const low = w.toLowerCase();
    if (COMMON_TYPOS[low]) {
      improvements.push(`Sai chính tả: "${w}" nên sửa thành "${COMMON_TYPOS[low]}".`);
      penalty += 1.4;
    } else if (/([a-z])\1\1/i.test(low)) {
      const fixed = low.replace(/([a-z])\1\2*/gi, '$1$1');
      improvements.push(`Lỗi gõ lặp chữ cái trong từ "${w}" (kiểm tra lại chính tả gần đúng: "${fixed}").`);
      penalty += 1.2;
    }
  }

  // 3. Grammar & article checks
  for (const rule of GRAMMAR_RULES) {
    const m = raw.match(rule.re);
    if (m) {
      if (rule.skip && m[2] && rule.skip.test(m[2])) continue;
      improvements.push(rule.msg(m));
      penalty += rule.penalty;
    }
  }

  // 4. Lexical / Semantic Coverage vs Reference English (if reference exists)
  const userTokens = tokenize(raw);
  const userSet = new Set(userTokens);
  let baseScore = 8.5;

  if (refEn && refEn.trim()) {
    const refTokens = tokenize(refEn);
    const refContent = refTokens.filter((t) => !STOPWORDS.has(t) && t.length >= 2);
    const userContent = userTokens.filter((t) => !STOPWORDS.has(t) && t.length >= 2);

    // Check plural/singular mismatch on key nouns (e.g. "doctors" vs "doctor")
    for (const ut of userContent) {
      if (ut.endsWith('s') && refContent.includes(ut.slice(0, -1)) && !refContent.includes(ut)) {
        improvements.push(`Từ "${ut}" đang để số nhiều chưa khớp ngữ cảnh — nên dùng số ít "${ut.slice(0, -1)}".`);
        penalty += 0.8;
      }
    }

    // Match content words (exact or stem prefix match >= 4 chars)
    let matched = 0;
    const missing = [];
    for (const rt of refContent) {
      const hit =
        userSet.has(rt) ||
        userContent.some((ut) => rt.length >= 4 && ut.length >= 4 && (ut.startsWith(rt.slice(0, 4)) || rt.startsWith(ut.slice(0, 4))));
      if (hit) matched += 1;
      else missing.push(rt);
    }

    // Also credit vocabHints if learner used suggested words
    const hintTerms = (vocabHints || []).flatMap((h) => tokenize(h.en)).filter((t) => !STOPWORDS.has(t));
    let hintBonus = 0;
    for (const ht of hintTerms) {
      if (userSet.has(ht)) hintBonus += 0.25;
    }

    const coverage = refContent.length ? matched / refContent.length : 0.7;
    baseScore = Math.min(10, 2.5 + coverage * 7.5 + Math.min(1.0, hintBonus));

    // Check word choice mismatch when length is reasonable but coverage is low
    if (coverage < 0.45 && missing.length > 0) {
      const sampleMiss = [...new Set(missing)].slice(0, 3).join(', ');
      improvements.push(`Một số ý/từ khóa trọng tâm chưa tự nhiên hoặc còn thiếu so với ngữ cảnh (gợi ý: ${sampleMiss}).`);
    } else if (coverage < 0.75 && missing.length > 0 && improvements.length < 3) {
      const sampleMiss = [...new Set(missing)].slice(0, 2).join(', ');
      improvements.push(`Có thể dùng từ sát ngữ cảnh công sở hơn (gợi ý: ${sampleMiss}).`);
    }

    // Penalize very short incomplete answers
    if (userTokens.length < Math.max(2, Math.floor(refTokens.length * 0.45))) {
      improvements.push('Bản dịch còn quá ngắn, chưa truyền tải đủ các vế của câu tiếng Việt.');
      penalty += 1.5;
    }
  } else {
    // Custom user-provided Vietnamese paragraph without reference EN
    if (userTokens.length < 4) {
      improvements.push('Câu dịch còn khá ngắn — hãy mở rộng đủ chủ ngữ, động từ và bổ ngữ theo câu gốc.');
      baseScore = 5.5;
    } else {
      baseScore = 8.4;
    }
    if (!/[.!?]$/.test(raw)) {
      improvements.push('Nên kết thúc câu tiếng Anh bằng dấu câu chuẩn (., ?, !).');
      penalty += 0.4;
    }
  }

  const finalScore = Math.max(1, Math.min(10, Math.round((baseScore - penalty) * 2) / 2));
  const status = finalScore >= 8 ? 'excellent' : finalScore >= 6 ? 'good' : 'needs_work';
  const statusLabel =
    status === 'excellent' ? 'Xuất sắc' : status === 'good' ? 'Khá tốt' : 'Cần cải thiện';

  let overview = '';
  if (status === 'excellent') {
    overview =
      'Bản dịch rõ ràng, đúng ngữ pháp và truyền đạt sát ý câu tiếng Việt. Bạn đã dùng từ rất tự nhiên trong ngữ cảnh!';
  } else if (status === 'good') {
    overview =
      'Bản dịch đã truyền đạt được ý chính và có cấu trúc tiếng Anh tương đối tốt, chỉ cần chỉnh thêm vài chi tiết diễn đạt hoặc từ vựng bên dưới để tự nhiên hơn.';
  } else {
    overview =
      'Bản dịch có chứa một số lỗi chính tả, ngữ pháp hoặc chọn từ chưa sát ngữ cảnh. Hãy xem kỹ các điểm cần cải thiện và đối chiếu với câu mẫu bên dưới nhé.';
  }

  if (improvements.length === 0) {
    improvements.push('Không phát hiện lỗi chính tả hay ngữ pháp đáng kể — bạn có thể chuyển sang câu tiếp theo!');
  }

  return {
    score10: finalScore,
    status,
    statusLabel,
    overview,
    structureHint: structureHint || 'S + V + O (Chủ ngữ + Động từ + Tân ngữ)',
    improvements: improvements.slice(0, 4),
    improvedSentence: refEn
      ? speakerEn
        ? `${speakerEn}: ${refEn}`
        : refEn
      : raw.charAt(0).toUpperCase() + raw.slice(1) + (/[.!?]$/.test(raw) ? '' : '.'),
  };
}
