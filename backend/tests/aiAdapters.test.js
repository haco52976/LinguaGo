/**
 * Comprehensive Unit Tests for Phần IV AI, STT (3 APIs), LLM (3 APIs) & Media URL Adapters.
 * Run with: node --test backend/tests/aiAdapters.test.js
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  getSttProviderInfo,
  transcribeAudioAdapter,
  MAX_AUDIO_BYTES,
  STT_TIMEOUT_MS,
} from '../src/services/sttProviderAdapter.js';
import {
  getLlmProviderInfo,
  evaluateSentenceWithLLM,
  analyzeEssayWithLLM,
  clearLlmCache,
  extractJsonObject,
} from '../src/services/llmWritingAdapter.js';
import { resolveMediaUrl, getMediaStorageStatus } from '../src/utils/mediaUrl.js';

const SAMPLE_AUDIO_B64 = Buffer.from('fake-webm-audio-bytes-for-unit-test').toString('base64');

// ============================================================================
// 1. Dual Storage Media URL Tests
// ============================================================================
test('resolveMediaUrl supports both Local /media and Cloudflare R2 MEDIA_BASE_URL', () => {
  const orig = process.env.MEDIA_BASE_URL;
  try {
    delete process.env.MEDIA_BASE_URL;
    assert.equal(resolveMediaUrl('/media/vocab/101.mp3'), '/media/vocab/101.mp3');
    assert.equal(getMediaStorageStatus().mode, 'local_static');

    process.env.MEDIA_BASE_URL = 'https://media.linguago.vn/';
    assert.equal(resolveMediaUrl('/media/vocab/101.mp3'), 'https://media.linguago.vn/vocab/101.mp3');
    assert.equal(resolveMediaUrl('https://cdn.example.com/a.mp3'), 'https://cdn.example.com/a.mp3');
    assert.equal(getMediaStorageStatus().mode, 'object_storage');
  } finally {
    if (orig === undefined) delete process.env.MEDIA_BASE_URL;
    else process.env.MEDIA_BASE_URL = orig;
  }
});

// ============================================================================
// 2. STT Adapter Tests (3 AI APIs: local_hf, hf_api, groq + browser_only + Guards)
// ============================================================================
test('STT API 1 (local_hf): calls local faster-whisper endpoint and returns transcript', async () => {
  let calledUrl = '';
  const mockFetch = async (url, init) => {
    calledUrl = url;
    assert.equal(init.method, 'POST');
    assert.ok(init.signal, 'AbortSignal timeout must be attached');
    return {
      ok: true,
      status: 200,
      json: async () => ({ text: 'Good morning everyone', model: 'Systran/faster-whisper-small.en' }),
    };
  };

  const env = { STT_PROVIDER: 'local_hf', HF_WHISPER_URL: 'http://127.0.0.1:8001/transcribe' };
  assert.equal(getSttProviderInfo(env).mode, 'server_adapter');
  const res = await transcribeAudioAdapter(
    { audioBase64: SAMPLE_AUDIO_B64, mimeType: 'audio/webm;codecs=opus', lang: 'en' },
    { env, fetchImpl: mockFetch }
  );
  assert.equal(calledUrl, 'http://127.0.0.1:8001/transcribe');
  assert.equal(res.provider, 'local_hf');
  assert.equal(res.fallbackToBrowser, false);
  assert.equal(res.transcript, 'Good morning everyone');
});

test('STT API 2 (hf_api): calls Hugging Face Inference Whisper API with Bearer token', async () => {
  let authHeader = '';
  let calledUrl = '';
  const mockFetch = async (url, init) => {
    calledUrl = url;
    authHeader = init.headers.Authorization;
    return {
      ok: true,
      status: 200,
      json: async () => ({ text: 'Please confirm the schedule' }),
    };
  };

  const env = {
    STT_PROVIDER: 'hf_api',
    HF_API_TOKEN: 'hf_test_token_123',
    HF_STT_MODEL: 'openai/whisper-large-v3-turbo',
  };
  assert.equal(getSttProviderInfo(env).provider, 'hf_api');
  const res = await transcribeAudioAdapter(
    { audioBase64: SAMPLE_AUDIO_B64, mimeType: 'audio/mpeg', lang: 'en' },
    { env, fetchImpl: mockFetch }
  );
  assert.ok(calledUrl.includes('openai/whisper-large-v3-turbo'));
  assert.equal(authHeader, 'Bearer hf_test_token_123');
  assert.equal(res.provider, 'hf_api');
  assert.equal(res.transcript, 'Please confirm the schedule');
});

test('STT API 3 (groq): calls Groq Whisper-v3-Turbo API', async () => {
  let calledUrl = '';
  const mockFetch = async (url, init) => {
    calledUrl = url;
    assert.equal(init.headers.Authorization, 'Bearer gsk_test_456');
    return {
      ok: true,
      status: 200,
      json: async () => ({ text: 'Quarterly budget approved' }),
    };
  };

  const env = { STT_PROVIDER: 'groq', GROQ_API_KEY: 'gsk_test_456' };
  const res = await transcribeAudioAdapter(
    { audioBase64: SAMPLE_AUDIO_B64, mimeType: 'audio/wav', lang: 'en' },
    { env, fetchImpl: mockFetch }
  );
  assert.equal(calledUrl, 'https://api.groq.com/openai/v1/audio/transcriptions');
  assert.equal(res.provider, 'groq');
  assert.equal(res.transcript, 'Quarterly budget approved');
});

test('STT guards: rejects >2MB payload (413), rejects bad MIME (400), and degrades smoothly on upstream outage', async () => {
  const oversizedB64 = Buffer.alloc(MAX_AUDIO_BYTES + 128).toString('base64');
  await assert.rejects(
    () => transcribeAudioAdapter({ audioBase64: oversizedB64, mimeType: 'audio/webm' }, { env: {} }),
    (err) => err.status === 413
  );

  await assert.rejects(
    () => transcribeAudioAdapter({ audioBase64: SAMPLE_AUDIO_B64, mimeType: 'text/plain' }, { env: {} }),
    (err) => err.status === 400
  );

  // Upstream offline -> graceful fallbackToBrowser: true (no 500 crash)
  const failingFetch = async () => {
    throw new Error('ECONNREFUSED');
  };
  const degraded = await transcribeAudioAdapter(
    { audioBase64: SAMPLE_AUDIO_B64, mimeType: 'audio/webm' },
    { env: { STT_PROVIDER: 'local_hf', HF_WHISPER_URL: 'http://127.0.0.1:8001/transcribe' }, fetchImpl: failingFetch }
  );
  assert.equal(degraded.fallbackToBrowser, true);
  assert.equal(degraded.degraded, true);
});

// ============================================================================
// 3. LLM Writing & Translation Adapter Tests (3 AI APIs: huggingface, ollama, groq + fallback + cache)
// ============================================================================
test('LLM API 1 (huggingface): grades paraphrased translation >= 8/10 and caches repeated calls', async () => {
  clearLlmCache();
  let callCount = 0;
  const mockFetch = async (url, init) => {
    callCount += 1;
    assert.ok(url.includes('huggingface.co'));
    assert.equal(init.headers.Authorization, 'Bearer hf_llm_key');
    return {
      ok: true,
      status: 200,
      json: async () => ({
        choices: [
          {
            message: {
              content: '```json\n{"score10": 9, "overview": "Diễn đạt paraphrase tự nhiên, chuẩn xác.", "structureHint": "Could you + V?", "improvements": ["Rất tốt!"], "improvedSentence": "Could you share the meeting agenda before noon?"}\n```',
            },
          },
        ],
      }),
    };
  };

  const env = { LLM_PROVIDER: 'huggingface', HF_API_TOKEN: 'hf_llm_key', HF_LLM_MODEL: 'Qwen/Qwen2.5-7B-Instruct' };
  assert.equal(getLlmProviderInfo(env).provider, 'huggingface');

  const payload = {
    sourceVi: 'Bạn có thể gửi chương trình cuộc họp trước buổi trưa không?',
    refEn: 'Please send me the meeting schedule prior to midday.',
    userText: 'Could you share the meeting agenda before noon?',
  };
  const res1 = await evaluateSentenceWithLLM(payload, { env, fetchImpl: mockFetch });
  assert.equal(res1.provider, 'huggingface');
  assert.equal(res1.score10, 9);
  assert.equal(res1.status, 'excellent');
  assert.equal(res1.cached, false);

  // Second identical call should hit LRU cache (callCount stays 1!)
  const res2 = await evaluateSentenceWithLLM(payload, { env, fetchImpl: mockFetch });
  assert.equal(res2.cached, true);
  assert.equal(callCount, 1);
});

test('LLM API 2 (ollama): calls local /api/chat with format=json for essay analysis', async () => {
  clearLlmCache();
  let calledUrl = '';
  const mockFetch = async (url, init) => {
    calledUrl = url;
    const body = JSON.parse(init.body);
    assert.equal(body.format, 'json');
    assert.equal(body.model, 'qwen2.5:7b');
    return {
      ok: true,
      status: 200,
      json: async () => ({
        message: {
          content: JSON.stringify({
            score10: 8.5,
            overview: 'Bài luận mạch lạc, dùng từ công sở tốt.',
            rubric: { grammar: 8.5, vocabulary: 8.5, coherence: 9, taskResponse: 8 },
            suggestions: [
              {
                type: 'TuVung',
                original: 'very big problem',
                fix: 'significant challenge',
                explanation: 'Dùng tính từ học thuật trang trọng hơn trong báo cáo.',
              },
            ],
          }),
        },
      }),
    };
  };

  const env = { LLM_PROVIDER: 'ollama', OLLAMA_BASE_URL: 'http://127.0.0.1:11434', OLLAMA_MODEL: 'qwen2.5:7b' };
  const res = await analyzeEssayWithLLM(
    { title: 'Remote Work', level: 'B1', content: 'Remote work has become a very big problem and opportunity for modern teams across the world today.' },
    { env, fetchImpl: mockFetch }
  );
  assert.equal(calledUrl, 'http://127.0.0.1:11434/api/chat');
  assert.equal(res.provider, 'ollama');
  assert.equal(res.score10, 8.5);
  assert.equal(res.suggestions[0].fix, 'significant challenge');
});

test('LLM API 3 (groq): grades sentence via Groq Llama-3.3-70B and falls back smoothly when offline', async () => {
  clearLlmCache();
  const mockGroqFetch = async (url, init) => {
    assert.equal(url, 'https://api.groq.com/openai/v1/chat/completions');
    assert.equal(init.headers.Authorization, 'Bearer gsk_llm_key');
    return {
      ok: true,
      status: 200,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                score10: 8.5,
                overview: 'Câu dịch rõ nghĩa và tự nhiên.',
                structureHint: 'We need to + V',
                improvements: ['Không có lỗi đáng kể.'],
                improvedSentence: 'We need to finalize the quarterly report today.',
              }),
            },
          },
        ],
      }),
    };
  };

  const env = { LLM_PROVIDER: 'groq', GROQ_API_KEY: 'gsk_llm_key' };
  const okRes = await evaluateSentenceWithLLM(
    { refEn: 'We must finish the quarterly report today.', userText: 'We need to finalize the quarterly report today.' },
    { env, fetchImpl: mockGroqFetch }
  );
  assert.equal(okRes.provider, 'groq');
  assert.equal(okRes.score10, 8.5);
  assert.equal(okRes.fallbackUsed, false);

  // Now simulate Groq offline -> automatic 0ms fallback to local_rules
  clearLlmCache();
  const offlineRes = await evaluateSentenceWithLLM(
    { refEn: 'We must finish the quarterly report today.', userText: 'We must finish the quarterly report today.' },
    { env, fetchImpl: async () => { throw new Error('network down'); } }
  );
  assert.equal(offlineRes.provider, 'local_rules');
  assert.equal(offlineRes.fallbackUsed, true);
  assert.ok(offlineRes.score10 >= 8);
});

test('extractJsonObject parses raw JSON, markdown-fenced JSON, and rejects garbage cleanly', () => {
  assert.deepEqual(extractJsonObject('{"a": 1}'), { a: 1 });
  assert.deepEqual(extractJsonObject('Here you go:\n```json\n{"score10": 8}\n```'), { score10: 8 });
  assert.equal(extractJsonObject('not json at all'), null);
});

test('HID-T2-03: STT_TIMEOUT_MS enforces NFR-01 (<= 3000ms) for graceful fallback', () => {
  assert.ok(STT_TIMEOUT_MS <= 3000, `Expected STT_TIMEOUT_MS <= 3000ms, got ${STT_TIMEOUT_MS}`);
});
