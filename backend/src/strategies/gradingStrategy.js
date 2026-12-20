// Grading Strategies: BR-02 (MCQ Classification), BR-03 (Writing Check), BR-04 (LCS Pronunciation)

export function classifyScore(score10) {
  if (score10 >= 8.0) return { label: 'Giỏi', tone: 'success' };
  if (score10 >= 6.5) return { label: 'Khá', tone: 'primary' };
  if (score10 >= 5.0) return { label: 'Trung bình', tone: 'warning' };
  return { label: 'Cần ôn', tone: 'danger' };
}

export function countWords(text = '') {
  return String(text).trim().split(/\s+/).filter(Boolean).length;
}

export function analyzeWritingLocal(text = '', keywords = []) {
  const words = countWords(text);
  const suggestions = [];
  const lower = text.toLowerCase();

  if (/\bi\s+am\s+agree\b/i.test(text)) {
    suggestions.push({ type: 'NguPhap', original: 'I am agree', fix: 'I agree', note: 'Động từ "agree" không đi cùng "am".' });
  }
  if (/\bhe\s+don't\b|\bshe\s+don't\b|\bit\s+don't\b/i.test(text)) {
    suggestions.push({ type: 'NguPhap', original: "he/she/it don't", fix: "doesn't", note: 'Ngôi thứ 3 số ít dùng "doesn\'t".' });
  }
  if (/\bteh\b/i.test(text)) {
    suggestions.push({ type: 'ChinhTa', original: 'teh', fix: 'the', note: 'Lỗi gõ chính tả.' });
  }
  if (/\brecieve\b/i.test(text)) {
    suggestions.push({ type: 'ChinhTa', original: 'recieve', fix: 'receive', note: 'Chính tả đúng là "receive".' });
  }
  if (/\bvery\s+good\b/i.test(text)) {
    suggestions.push({ type: 'TuVung', original: 'very good', fix: 'excellent / effective', note: 'Dùng tính từ học thuật hơn để tăng điểm từ vựng.' });
  }

  const matchedKw = (keywords || []).filter(k => lower.includes(String(k).toLowerCase()));
  const kwRatio = keywords?.length ? matchedKw.length / keywords.length : 1;
  const lenScore = Math.min(1, words / 80);
  const penalty = Math.min(0.25, suggestions.length * 0.05);
  const scorePct = Math.max(50, Math.min(100, Math.round((0.55 * lenScore + 0.45 * kwRatio - penalty) * 100)));

  return { words, matchedKeywords: matchedKw, suggestions, scorePct };
}

// BR-04: Longest Common Subsequence (LCS) Pronunciation Scorer (0-100, NO audio stored per NFR-04)
export function scorePronunciation(targetSentence, spokenText) {
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9'\s]/g, '').trim().split(/\s+/).filter(Boolean);
  const targetRaw = String(targetSentence || '').trim().split(/\s+/).filter(Boolean);
  const a = targetRaw.map(w => w.toLowerCase().replace(/[^a-z0-9']/g, ''));
  const b = norm(spokenText);
  const m = a.length;
  const n = b.length;

  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const matchedIdx = new Set();
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      matchedIdx.add(i);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }

  const words = targetRaw.map((w, idx) => ({ word: w, ok: matchedIdx.has(idx) }));
  const matched = matchedIdx.size;
  const score = m ? Math.round((matched / m) * 100) : 0;
  return { score, matched, total: m, words };
}
