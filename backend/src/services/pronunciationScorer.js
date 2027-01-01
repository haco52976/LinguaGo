/**
 * BR-04 Pronunciation Scorer — Normalized Word-Alignment (Needleman-Wunsch / Levenshtein Backtrace)
 * Score (0–100) = round((matched / total) * 100)
 * Distinguishes 3 states per target word:
 *   - 'matched' (green): accurately spoken (supports natural contractions & digits)
 *   - 'wrong'   (red):   substituted with a different spoken word (includes `spoken` for tooltip)
 *   - 'missing' (amber): omitted / skipped word
 * Also keeps `ok: boolean` for backward compatibility.
 */

const CONTRACTIONS = {
  "i'm": ['i', 'am'],
  "i've": ['i', 'have'],
  "i'll": ['i', 'will'],
  "i'd": ['i', 'would'],
  "you're": ['you', 'are'],
  "you've": ['you', 'have'],
  "you'll": ['you', 'will'],
  "he's": ['he', 'is'],
  "she's": ['she', 'is'],
  "it's": ['it', 'is'],
  "we're": ['we', 'are'],
  "we've": ['we', 'have'],
  "we'll": ['we', 'will'],
  "they're": ['they', 'are'],
  "they've": ['they', 'have'],
  "don't": ['do', 'not'],
  "doesn't": ['does', 'not'],
  "didn't": ['did', 'not'],
  "can't": ['cannot'],
  "cannot": ['can', 'not'],
  "won't": ['will', 'not'],
  "wouldn't": ['would', 'not'],
  "shouldn't": ['should', 'not'],
  "haven't": ['have', 'not'],
  "hasn't": ['has', 'not'],
  "isn't": ['is', 'not'],
  "aren't": ['are', 'not'],
  "wasn't": ['was', 'not'],
  "weren't": ['were', 'not'],
  "that's": ['that', 'is'],
  "there's": ['there', 'is'],
  "let's": ['let', 'us'],
};

const DIGIT_WORDS = {
  '0': 'zero',
  '1': 'one',
  '2': 'two',
  '3': 'three',
  '4': 'four',
  '5': 'five',
  '6': 'six',
  '7': 'seven',
  '8': 'eight',
  '9': 'nine',
  '10': 'ten',
  '11': 'eleven',
  '12': 'twelve',
  '15': 'fifteen',
  '20': 'twenty',
  '30': 'thirty',
  '50': 'fifty',
  '100': 'hundred',
};

function cleanToken(w) {
  return String(w || '')
    .toLowerCase()
    .replace(/[“”".,!?;:()\[\]{}—–]/g, '')
    .replace(/^'+|'+$/g, '')
    .trim();
}

function expandSpokenTokens(text) {
  // HID-T2-04: Replace punctuation with spaces BEFORE splitting so glued tokens like "Next,he" split cleanly into ["next", "he"]
  const separated = String(text || '').replace(/[“”".,!?;:()\[\]{}—–/]+/g, ' ');
  const raw = separated.trim().split(/\s+/).filter(Boolean);
  const out = [];
  for (const r of raw) {
    const c = cleanToken(r);
    if (!c) continue;
    if (CONTRACTIONS[c]) {
      out.push(...CONTRACTIONS[c]);
    } else if (DIGIT_WORDS[c]) {
      out.push(DIGIT_WORDS[c]);
    } else {
      out.push(c);
    }
  }
  return out;
}

function normalizeTargetTokens(targetText) {
  // Split glued punctuation like "Next,he" into ["Next,", "he"] while preserving contractions & hyphenated words
  const displayWords = String(targetText || '')
    .trim()
    .replace(/([,.;:!?])(?=[A-Za-z])/g, '$1 ')
    .split(/\s+/)
    .filter(Boolean);
  const normList = [];
  for (const disp of displayWords) {
    const c = cleanToken(disp);
    if (!c) continue;
    if (CONTRACTIONS[c]) {
      // Keep original display word attached to its expanded parts for fair matching
      normList.push({ display: disp, norm: CONTRACTIONS[c].join(' '), parts: CONTRACTIONS[c] });
    } else if (DIGIT_WORDS[c]) {
      normList.push({ display: disp, norm: DIGIT_WORDS[c], parts: [DIGIT_WORDS[c]] });
    } else {
      normList.push({ display: disp, norm: c, parts: [c] });
    }
  }
  return normList;
}

function tokenMatches(targetNorm, spokenToken) {
  if (!targetNorm || !spokenToken) return false;
  if (targetNorm === spokenToken) return true;
  // Normalize hyphenated words (e.g. "follow-up" vs "followup")
  if (targetNorm.replace(/-/g, '') === spokenToken.replace(/-/g, '')) return true;
  return false;
}

/**
 * Computes BR-04 score (0-100) + 3-state alignment array: matched / wrong / missing.
 */
export function scorePronunciationBR04({ targetText = '', spokenText = '' } = {}) {
  const targetItems = normalizeTargetTokens(targetText);
  const total = targetItems.length;
  if (total === 0) {
    return { score: 0, matched: 0, total: 0, wrongCount: 0, missingCount: 0, words: [] };
  }

  // Flatten target into atomic tokens while remembering which display word owns each atomic token
  const flatTarget = [];
  targetItems.forEach((item, idx) => {
    item.parts.forEach((p) => flatTarget.push({ idx, norm: p }));
  });

  const spoken = expandSpokenTokens(spokenText);
  const m = flatTarget.length;
  const n = spoken.length;

  // Dynamic programming edit distance backtrace (match=0, sub=1.2, del=1, ins=1)
  const dp = Array.from({ length: m + 1 }, () => new Float64Array(n + 1));
  const bt = Array.from({ length: m + 1 }, () => new Uint8Array(n + 1)); // 1=diag(match/sub), 2=up(missing), 3=left(extra)

  for (let i = 1; i <= m; i++) {
    dp[i][0] = i;
    bt[i][0] = 2;
  }
  for (let j = 1; j <= n; j++) {
    dp[0][j] = j;
    bt[0][j] = 3;
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const isMatch = tokenMatches(flatTarget[i - 1].norm, spoken[j - 1]);
      const diagCost = dp[i - 1][j - 1] + (isMatch ? 0 : 1.2);
      const upCost = dp[i - 1][j] + 1;
      const leftCost = dp[i][j - 1] + 1;

      if (diagCost <= upCost && diagCost <= leftCost) {
        dp[i][j] = diagCost;
        bt[i][j] = 1;
      } else if (upCost <= leftCost) {
        dp[i][j] = upCost;
        bt[i][j] = 2;
      } else {
        dp[i][j] = leftCost;
        bt[i][j] = 3;
      }
    }
  }

  // Reconstruct alignment per flat target token
  const aligned = new Array(m);
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    const move = bt[i][j];
    if (i > 0 && j > 0 && move === 1) {
      const isMatch = tokenMatches(flatTarget[i - 1].norm, spoken[j - 1]);
      aligned[i - 1] = {
        status: isMatch ? 'matched' : 'wrong',
        spoken: spoken[j - 1],
      };
      i--;
      j--;
    } else if (i > 0 && (move === 2 || j === 0)) {
      aligned[i - 1] = { status: 'missing', spoken: null };
      i--;
    } else {
      j--;
    }
  }

  // Collapse back to display words
  const words = targetItems.map((item, idx) => {
    const slices = [];
    for (let k = 0; k < m; k++) {
      if (flatTarget[k].idx === idx) slices.push(aligned[k]);
    }
    const allMatched = slices.length > 0 && slices.every((s) => s?.status === 'matched');
    const anyWrong = slices.some((s) => s?.status === 'wrong');
    const status = allMatched ? 'matched' : anyWrong ? 'wrong' : 'missing';
    const spokenJoined = slices.map((s) => s?.spoken).filter(Boolean).join(' ') || null;
    return {
      word: item.display,
      spoken: spokenJoined,
      status,
      ok: status === 'matched',
    };
  });

  const matched = words.filter((w) => w.status === 'matched').length;
  const wrongCount = words.filter((w) => w.status === 'wrong').length;
  const missingCount = words.filter((w) => w.status === 'missing').length;
  const score = Math.round((matched / total) * 100);

  return {
    score,
    matched,
    total,
    wrongCount,
    missingCount,
    words,
  };
}
