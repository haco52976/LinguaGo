/**
 * Server-Side LLM Writing & Translation Evaluator Adapter (Phần IV — Mũi 3)
 *
 * Supports 3 AI APIs + 0ms Local Rule-Based Fallback via `LLM_PROVIDER`:
 *   1. `huggingface` -> Hugging Face Router / Inference Chat API (`HF_API_TOKEN`, default `Qwen/Qwen2.5-7B-Instruct`)
 *   2. `ollama`      -> Local Ollama (`OLLAMA_BASE_URL` default http://127.0.0.1:11434, `OLLAMA_MODEL` default `qwen2.5:7b`)
 *   3. `groq`        -> Groq Cloud Free Tier (`GROQ_API_KEY`, default `llama-3.3-70b-versatile`)
 *   4. `local_rules` -> Zero-latency deterministic fallback (`translationEvaluator.js` + rubric essay analyzer)
 *
 * Reliability:
 * - In-memory LRU Cache (max 200 items, 15 min TTL)
 * - Strict 6s timeout (`AbortSignal.timeout`) -> automatic fallback to `local_rules` on timeout/error
 * - Strict JSON schema extractor & sanitizer (never crashes on fenced markdown or missing keys)
 */

import { evaluateSentenceTranslation } from './translationEvaluator.js';
import { getSttProviderInfo, getSttProviderLiveStatus } from './sttProviderAdapter.js';
import { getMediaStorageStatus } from '../utils/mediaUrl.js';

export const LLM_TIMEOUT_MS = 6000;
const CACHE_MAX = 200;
const CACHE_TTL_MS = 15 * 60 * 1000;

const lruCache = new Map();

export function clearLlmCache() {
  lruCache.clear();
}

function getCached(key) {
  const entry = lruCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    lruCache.delete(key);
    return null;
  }
  // Refresh LRU recency
  lruCache.delete(key);
  lruCache.set(key, entry);
  return entry.value;
}

function setCached(key, value) {
  if (lruCache.size >= CACHE_MAX) {
    const oldestKey = lruCache.keys().next().value;
    if (oldestKey !== undefined) lruCache.delete(oldestKey);
  }
  lruCache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

export function getLlmProviderInfo(env = process.env) {
  const requested = (env.LLM_PROVIDER || 'local_rules').trim().toLowerCase();
  const hfToken = (env.HF_API_TOKEN || '').trim();
  const hfModel = (env.HF_LLM_MODEL || 'Qwen/Qwen2.5-7B-Instruct').trim();
  const ollamaUrl = (env.OLLAMA_BASE_URL || '').trim();
  const ollamaModel = (env.OLLAMA_MODEL || 'qwen2.5:7b').trim();
  const groqKey = (env.GROQ_API_KEY || '').trim();
  const groqModel = (env.GROQ_LLM_MODEL || 'llama-3.3-70b-versatile').trim();

  const availableProviders = [
    {
      id: 'huggingface',
      label: `Hugging Face Inference (${hfModel})`,
      configured: Boolean(hfToken),
    },
    {
      id: 'ollama',
      label: `Local Ollama (${ollamaModel})`,
      configured: Boolean(ollamaUrl || requested === 'ollama'),
    },
    {
      id: 'groq',
      label: `Groq Cloud (${groqModel})`,
      configured: Boolean(groqKey),
    },
    {
      id: 'local_rules',
      label: 'Bộ chấm thông minh cục bộ (0ms)',
      configured: true,
    },
  ];

  if (requested === 'huggingface' && hfToken) {
    return {
      provider: 'huggingface',
      label: `Hugging Face LLM (${hfModel})`,
      model: hfModel,
      mode: 'cloud_api',
      ready: true,
      isFallback: false,
      availableProviders,
    };
  }
  if (requested === 'ollama') {
    return {
      provider: 'ollama',
      label: `Local Ollama (${ollamaModel})`,
      model: ollamaModel,
      baseUrl: ollamaUrl || 'http://127.0.0.1:11434',
      mode: 'local_llm',
      ready: true,
      isFallback: false,
      availableProviders,
    };
  }
  if (requested === 'groq' && groqKey) {
    return {
      provider: 'groq',
      label: `Groq Cloud (${groqModel})`,
      model: groqModel,
      mode: 'cloud_api',
      ready: true,
      isFallback: false,
      availableProviders,
    };
  }

  return {
    provider: 'local_rules',
    label: 'Chấm điểm cục bộ thông minh (0ms)',
    model: 'rule-based-v2',
    mode: 'local_rules',
    ready: true,
    isFallback: true,
    availableProviders,
  };
}

export function getFullAiSystemStatus(env = process.env) {
  return {
    status: 'ok',
    llm: getLlmProviderInfo(env),
    stt: getSttProviderInfo(env),
    media: getMediaStorageStatus(),
    cacheEntries: lruCache.size,
  };
}

export async function getFullAiSystemStatusLive(env = process.env) {
  const stt = await getSttProviderLiveStatus(env);
  return {
    status: 'ok',
    llm: getLlmProviderInfo(env),
    stt,
    media: getMediaStorageStatus(),
    cacheEntries: lruCache.size,
  };
}

export function extractJsonObject(rawText) {
  const txt = String(rawText || '').trim();
  if (!txt) return null;
  const fenced = txt.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : txt;
  try {
    return JSON.parse(candidate);
  } catch {
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(candidate.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

async function callConfiguredLlmJson(
  { systemPrompt, userPrompt },
  { env = process.env, fetchImpl = fetch, timeoutMs = LLM_TIMEOUT_MS } = {}
) {
  const info = getLlmProviderInfo(env);
  if (info.provider === 'local_rules') return null;

  const signal = AbortSignal.timeout(timeoutMs);

  // --- API 1: Hugging Face Router / Inference OpenAI-Compatible Chat ---
  if (info.provider === 'huggingface') {
    const endpoint =
      (env.HF_LLM_ENDPOINT || '').trim() ||
      'https://router.huggingface.co/v1/chat/completions';
    const resp = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.HF_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: info.model,
        temperature: 0.2,
        max_tokens: 520,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal,
    });
    if (!resp.ok) throw new Error(`Hugging Face LLM HTTP ${resp.status}`);
    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content || '';
    const parsed = extractJsonObject(content);
    if (!parsed) throw new Error('Hugging Face LLM returned invalid JSON');
    return { provider: 'huggingface', model: info.model, data: parsed };
  }

  // --- API 2: Local Ollama (/api/chat with format: "json") ---
  if (info.provider === 'ollama') {
    const base = (info.baseUrl || 'http://127.0.0.1:11434').replace(/\/+$/, '');
    const resp = await fetchImpl(`${base}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: info.model,
        stream: false,
        format: 'json',
        options: { temperature: 0.2 },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal,
    });
    if (!resp.ok) throw new Error(`Ollama HTTP ${resp.status}`);
    const data = await resp.json();
    const content = data?.message?.content || data?.response || '';
    const parsed = extractJsonObject(content);
    if (!parsed) throw new Error('Ollama returned invalid JSON');
    return { provider: 'ollama', model: info.model, data: parsed };
  }

  // --- API 3: Groq Cloud Free Tier (Llama-3.3-70B) ---
  if (info.provider === 'groq') {
    const resp = await fetchImpl('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: info.model,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal,
    });
    if (!resp.ok) throw new Error(`Groq LLM HTTP ${resp.status}`);
    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content || '';
    const parsed = extractJsonObject(content);
    if (!parsed) throw new Error('Groq LLM returned invalid JSON');
    return { provider: 'groq', model: info.model, data: parsed };
  }

  return null;
}

function normalizeScore10(rawScore, fallbackScore) {
  const num = Number(rawScore);
  if (!Number.isFinite(num)) return fallbackScore;
  const clamped = Math.max(1, Math.min(10, num));
  return Math.round(clamped * 2) / 2;
}

/**
 * Evaluate a Vietnamese -> English learner translation sentence.
 * Uses configured LLM (huggingface / ollama / groq) for semantic paraphrase grading,
 * with LRU caching and seamless 0ms fallback to `evaluateSentenceTranslation()`.
 */
export async function evaluateSentenceWithLLM(
  payload = {},
  options = {}
) {
  const env = options.env || process.env;
  const info = getLlmProviderInfo(env);
  const rawUser = String(payload.userText || '').trim();

  if (!rawUser || info.provider === 'local_rules') {
    return {
      ...evaluateSentenceTranslation(payload),
      provider: 'local_rules',
      fallbackUsed: false,
      cached: false,
    };
  }

  const cacheKey = `sent|${info.provider}|${info.model}|${rawUser.toLowerCase()}|${String(payload.refEn || '').toLowerCase()}`;
  const hit = getCached(cacheKey);
  if (hit) {
    return { ...hit, cached: true };
  }

  const systemPrompt =
    'You are an encouraging English TOEIC/CEFR writing tutor for Vietnamese learners. ' +
    'Grade the learner English translation fairly on meaning, natural paraphrasing, grammar, and spelling. ' +
    'Do NOT penalize valid synonyms or natural paraphrases that accurately convey the Vietnamese meaning. ' +
    'Respond ONLY with valid JSON matching this exact schema: ' +
    '{"score10": number (1-10, step 0.5), "overview": "short Vietnamese summary", "structureHint": "English grammar pattern", "improvements": ["Vietnamese feedback item 1", "..."], "improvedSentence": "best natural English version"}.';

  const userPrompt = JSON.stringify({
    vietnameseSource: payload.sourceVi || '',
    referenceEnglish: payload.refEn || '',
    learnerEnglish: rawUser,
    suggestedStructure: payload.structureHint || '',
  });

  try {
    const llmRes = await callConfiguredLlmJson({ systemPrompt, userPrompt }, options);
    if (llmRes && llmRes.data) {
      const ruleBase = evaluateSentenceTranslation(payload);
      const score10 = normalizeScore10(llmRes.data.score10, ruleBase.score10);
      const status = score10 >= 8 ? 'excellent' : score10 >= 6 ? 'good' : 'needs_work';
      const statusLabel =
        status === 'excellent' ? 'Xuất sắc' : status === 'good' ? 'Khá tốt' : 'Cần cải thiện';
      const improvements = Array.isArray(llmRes.data.improvements) && llmRes.data.improvements.length
        ? llmRes.data.improvements.map((x) => String(x)).slice(0, 4)
        : ruleBase.improvements;

      const result = {
        score10,
        status,
        statusLabel,
        overview: String(llmRes.data.overview || ruleBase.overview),
        structureHint: String(llmRes.data.structureHint || payload.structureHint || ruleBase.structureHint),
        improvements,
        improvedSentence: String(llmRes.data.improvedSentence || ruleBase.improvedSentence),
        provider: llmRes.provider,
        model: llmRes.model,
        fallbackUsed: false,
        cached: false,
      };
      setCached(cacheKey, result);
      return result;
    }
  } catch {
    // Seamless 0ms fallback on timeout/network/parse error
  }

  return {
    ...evaluateSentenceTranslation(payload),
    provider: 'local_rules',
    fallbackUsed: true,
    cached: false,
  };
}

/**
 * Rule-based Essay Analyzer (BR-03 >= 50 words) used as 0ms fallback or default local mode.
 */
export function analyzeEssayRuleBased({ title = '', content = '', level = 'A2' } = {}) {
  const text = String(content || '').trim();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
  const suggestions = [];

  if (wordCount < 50) {
    suggestions.push({
      type: 'DoDai',
      original: `${wordCount} từ`,
      fix: 'Mở rộng tối thiểu 50 từ (BR-03)',
      explanation: `Bài viết hiện có ${wordCount} từ, cần tối thiểu 50 từ để đủ ý mở bài, thân bài và kết luận.`,
    });
  }

  if (/\bi\b/.test(text)) {
    suggestions.push({
      type: 'ChinhTa',
      original: 'i',
      fix: 'I',
      explanation: 'Đại từ ngôi thứ nhất "I" trong tiếng Anh luôn phải viết hoa.',
    });
  }

  if (/\b(can|could|should|must|will|would)\s+to\s+[a-z]+/i.test(text)) {
    const m = text.match(/\b(can|could|should|must|will|would)\s+to\s+([a-z]+)/i);
    suggestions.push({
      type: 'NguPhap',
      original: m[0],
      fix: `${m[1]} ${m[2]}`,
      explanation: `Sau động từ khuyết thiếu "${m[1]}" dùng động từ nguyên mẫu không "to".`,
    });
  }

  const connectors = ['however', 'therefore', 'moreover', 'furthermore', 'because', 'although', 'firstly', 'finally', 'in addition'];
  const lower = text.toLowerCase();
  const usedConnectors = connectors.filter((c) => lower.includes(c));
  if (wordCount >= 40 && usedConnectors.length === 0) {
    suggestions.push({
      type: 'MachLac',
      original: 'Liên kết đoạn văn',
      fix: 'Thêm từ nối: However, Therefore, In addition, Finally',
      explanation: 'Dùng thêm 1–2 từ nối chuyển ý giúp bài viết mạch lạc và đạt điểm Coherence cao hơn.',
    });
  }

  const uniqueRatio = wordCount ? new Set(words.map((w) => w.toLowerCase().replace(/[^a-z]/g, ''))).size / wordCount : 0;
  const grammarScore = Math.max(4, 9.0 - suggestions.filter((s) => s.type === 'NguPhap' || s.type === 'ChinhTa').length * 1.5);
  const vocabScore = Math.min(9.5, Math.max(4.5, +(4.5 + uniqueRatio * 5.5).toFixed(1)));
  const coherenceScore = Math.min(9.5, +(5.5 + Math.min(2, usedConnectors.length) * 1.5 + (sentences.length >= 4 ? 1 : 0)).toFixed(1));
  const taskScore = wordCount >= 50 ? 8.5 : Math.max(3, +(wordCount / 50 * 7).toFixed(1));
  const score10 = Math.round(((grammarScore + vocabScore + coherenceScore + taskScore) / 4) * 2) / 2;

  const status = score10 >= 8 ? 'excellent' : score10 >= 6 ? 'good' : 'needs_work';
  const statusLabel = status === 'excellent' ? 'Xuất sắc' : status === 'good' ? 'Khá tốt' : 'Cần cải thiện';

  if (suggestions.length === 0) {
    suggestions.push({
      type: 'TuVung',
      original: title || 'Bài viết',
      fix: 'Giữ vững cấu trúc rõ ràng và bổ sung thêm collocation công sở TOEIC.',
      explanation: 'Bài viết đủ độ dài, không phát hiện lỗi ngữ pháp cơ bản và có bố cục rõ ràng.',
    });
  }

  return {
    score10,
    wordCount,
    level,
    status,
    statusLabel,
    overview:
      status === 'excellent'
        ? 'Bài viết đủ ý, cấu trúc rõ ràng và ít lỗi diễn đạt.'
        : status === 'good'
          ? 'Bài viết truyền đạt được nội dung chính, hãy xem các gợi ý bên dưới để nâng cấp độ mạch lạc và từ vựng.'
          : 'Bài viết cần bổ sung độ dài tối thiểu 50 từ và chỉnh sửa các lỗi ngữ pháp/chính tả đã đánh dấu.',
    rubric: {
      grammar: grammarScore,
      vocabulary: vocabScore,
      coherence: coherenceScore,
      taskResponse: taskScore,
    },
    suggestions: suggestions.slice(0, 6),
  };
}

/**
 * Analyze a full Essay/Email (>= 50 words BR-03) via configured LLM (huggingface / ollama / groq)
 * with LRU cache and automatic fallback to `analyzeEssayRuleBased()`.
 */
export async function analyzeEssayWithLLM(payload = {}, options = {}) {
  const env = options.env || process.env;
  const info = getLlmProviderInfo(env);
  const content = String(payload.content || '').trim();

  if (!content || info.provider === 'local_rules') {
    return {
      ...analyzeEssayRuleBased(payload),
      provider: 'local_rules',
      fallbackUsed: false,
      cached: false,
    };
  }

  const cacheKey = `essay|${info.provider}|${info.model}|${content.slice(0, 400).toLowerCase()}|${content.length}`;
  const hit = getCached(cacheKey);
  if (hit) {
    return { ...hit, cached: true };
  }

  const systemPrompt =
    'You are an English TOEIC/CEFR essay examiner for Vietnamese learners. ' +
    'Evaluate grammar, vocabulary, coherence, and task response. ' +
    'Return ONLY valid JSON with schema: ' +
    '{"score10": number (1-10), "overview": "Vietnamese feedback summary", ' +
    '"rubric": {"grammar": number, "vocabulary": number, "coherence": number, "taskResponse": number}, ' +
    '"suggestions": [{"type": "NguPhap|TuVung|MachLac|ChinhTa", "original": "snippet", "fix": "improved English", "explanation": "Vietnamese explanation"}]}.';

  const userPrompt = JSON.stringify({
    title: payload.title || 'English Essay',
    targetLevel: payload.level || 'A2',
    essay: content,
  });

  try {
    const llmRes = await callConfiguredLlmJson({ systemPrompt, userPrompt }, options);
    if (llmRes && llmRes.data) {
      const ruleBase = analyzeEssayRuleBased(payload);
      const score10 = normalizeScore10(llmRes.data.score10, ruleBase.score10);
      const status = score10 >= 8 ? 'excellent' : score10 >= 6 ? 'good' : 'needs_work';
      const statusLabel = status === 'excellent' ? 'Xuất sắc' : status === 'good' ? 'Khá tốt' : 'Cần cải thiện';
      const suggestions = Array.isArray(llmRes.data.suggestions) && llmRes.data.suggestions.length
        ? llmRes.data.suggestions.slice(0, 6).map((s) => ({
            type: String(s.type || 'NguPhap'),
            original: String(s.original || ''),
            fix: String(s.fix || ''),
            explanation: String(s.explanation || ''),
          }))
        : ruleBase.suggestions;

      const result = {
        score10,
        wordCount: ruleBase.wordCount,
        level: payload.level || 'A2',
        status,
        statusLabel,
        overview: String(llmRes.data.overview || ruleBase.overview),
        rubric: {
          grammar: normalizeScore10(llmRes.data?.rubric?.grammar, ruleBase.rubric.grammar),
          vocabulary: normalizeScore10(llmRes.data?.rubric?.vocabulary, ruleBase.rubric.vocabulary),
          coherence: normalizeScore10(llmRes.data?.rubric?.coherence, ruleBase.rubric.coherence),
          taskResponse: normalizeScore10(llmRes.data?.rubric?.taskResponse, ruleBase.rubric.taskResponse),
        },
        suggestions,
        provider: llmRes.provider,
        model: llmRes.model,
        fallbackUsed: false,
        cached: false,
      };
      setCached(cacheKey, result);
      return result;
    }
  } catch {
    // Automatic fallback to rule-based essay analyzer
  }

  return {
    ...analyzeEssayRuleBased(payload),
    provider: 'local_rules',
    fallbackUsed: true,
    cached: false,
  };
}
