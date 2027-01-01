/**
 * Pluggable Speech-to-Text (STT) Adapter — UC-21 & NFR-04 Compliant
 *
 * Supports 3 AI APIs + Browser Native Fallback via `STT_PROVIDER` env var:
 *   1. `local_hf`     -> Local Python Hugging Face faster-whisper microservice (`HF_WHISPER_URL`, default http://127.0.0.1:8001/transcribe)
 *   2. `hf_api`       -> Hugging Face Inference API (`HF_API_TOKEN`, model `openai/whisper-large-v3-turbo`)
 *   3. `groq`         -> Groq Cloud Free Tier Whisper (`GROQ_API_KEY`, model `whisper-large-v3-turbo`)
 *   4. `browser_only` -> Chrome/Edge Web Speech API (0ms, 0 cost, default when no AI server/key active)
 *
 * Privacy (NFR-04): Audio buffers stay strictly in RAM and are NEVER written to disk or PostgreSQL.
 */

export const MAX_AUDIO_BYTES = 2 * 1024 * 1024; // 2 MB (~15-20s speech)
export const STT_TIMEOUT_MS = Number(process.env.STT_TIMEOUT_MS) || 3000; // NFR-01: <= 3s before graceful fallback

export const ALLOWED_AUDIO_MIMES = new Set([
  'audio/webm',
  'audio/wav',
  'audio/x-wav',
  'audio/ogg',
  'audio/mpeg',
  'audio/mp3',
  'audio/mp4',
  'audio/m4a',
]);

export function normalizeMimeType(raw = 'audio/webm') {
  return String(raw || 'audio/webm').split(';')[0].trim().toLowerCase();
}

export function getSttProviderInfo(env = process.env) {
  const requested = (env.STT_PROVIDER || 'browser_only').trim().toLowerCase();
  const hfWhisperUrl = (env.HF_WHISPER_URL || '').trim();
  const hfToken = (env.HF_API_TOKEN || '').trim();
  const hfModel = (env.HF_STT_MODEL || 'openai/whisper-large-v3-turbo').trim();
  const groqKey = (env.GROQ_API_KEY || '').trim();

  const availableProviders = [
    {
      id: 'local_hf',
      label: 'Hugging Face faster-whisper (Local)',
      configured: Boolean(hfWhisperUrl),
    },
    {
      id: 'hf_api',
      label: `Hugging Face Inference API (${hfModel})`,
      configured: Boolean(hfToken),
    },
    {
      id: 'groq',
      label: 'Groq Whisper-v3-Turbo (Cloud)',
      configured: Boolean(groqKey),
    },
    {
      id: 'browser_only',
      label: 'Web Speech API (Trình duyệt)',
      configured: true,
    },
  ];

  if (requested === 'local_hf' && hfWhisperUrl) {
    return {
      provider: 'local_hf',
      label: 'Hugging Face faster-whisper (Local AI)',
      model: env.WHISPER_MODEL_ID || 'Systran/faster-whisper-small.en',
      mode: 'server_adapter',
      ready: true,
      isFallback: false,
      availableProviders,
      privacyNote: 'Âm thanh xử lý nội bộ trong RAM, không gửi ra ngoài (NFR-04).',
    };
  }

  if (requested === 'hf_api' && hfToken) {
    return {
      provider: 'hf_api',
      label: 'Hugging Face Inference Whisper (Cloud AI)',
      model: hfModel,
      mode: 'server_adapter',
      ready: true,
      isFallback: false,
      availableProviders,
      privacyNote: 'Âm thanh xử lý tạm thời trong RAM, không lưu trữ (NFR-04).',
    };
  }

  if (requested === 'groq' && groqKey) {
    return {
      provider: 'groq',
      label: 'Groq Whisper-v3-Turbo (Cloud AI)',
      model: 'whisper-large-v3-turbo',
      mode: 'server_adapter',
      ready: true,
      isFallback: false,
      availableProviders,
      privacyNote: 'Âm thanh xử lý tạm thời trong RAM, không lưu trữ (NFR-04).',
    };
  }

  return {
    provider: 'browser_only',
    label: 'Web Speech API (Trình duyệt)',
    model: 'browser-native',
    mode: 'browser_native',
    ready: true,
    isFallback: true,
    availableProviders,
    upgradeableTo: [
      'local_hf (Systran/faster-whisper-small.en)',
      'hf_api (openai/whisper-large-v3-turbo)',
      'groq (whisper-large-v3-turbo)',
    ],
    privacyNote: 'Âm thanh xử lý trực tiếp trên trình duyệt, không lưu tệp ghi âm (NFR-04).',
  };
}

let sttProbeCache = { url: '', checkedAt: 0, reachable: false, detail: '' };

export async function getSttProviderLiveStatus(env = process.env, fetchImpl = fetch) {
  const info = getSttProviderInfo(env);
  if (info.provider !== 'local_hf') {
    return {
      ...info,
      reachable: info.isFallback ? null : true,
      statusDetail: info.isFallback
        ? 'Đang dùng Web Speech API trên trình duyệt (chưa bật Whisper server).'
        : 'Đang kết nối nhà cung cấp Cloud STT.',
    };
  }

  const rawUrl = (env.HF_WHISPER_URL || '').trim();
  let healthUrl = '';
  try {
    healthUrl = new URL('/health', rawUrl).toString();
  } catch {
    return {
      ...info,
      ready: false,
      reachable: false,
      statusDetail: 'URL HF_WHISPER_URL không hợp lệ.',
    };
  }

  const now = Date.now();
  if (sttProbeCache.url === healthUrl && now - sttProbeCache.checkedAt < 15_000) {
    return {
      ...info,
      ready: sttProbeCache.reachable,
      reachable: sttProbeCache.reachable,
      statusDetail: sttProbeCache.detail,
    };
  }

  try {
    const resp = await fetchImpl(healthUrl, { method: 'GET', signal: AbortSignal.timeout(1000) });
    const ok = Boolean(resp?.ok);
    sttProbeCache = {
      url: healthUrl,
      checkedAt: now,
      reachable: ok,
      detail: ok
        ? 'Dịch vụ Whisper cục bộ đang hoạt động.'
        : `Whisper cục bộ trả HTTP ${resp?.status || 'ERR'} — tự động chuyển về Web Speech API.`,
    };
  } catch {
    sttProbeCache = {
      url: healthUrl,
      checkedAt: now,
      reachable: false,
      detail: 'Dịch vụ Whisper cục bộ đang tắt hoặc không phản hồi — đang fallback sang Web Speech API.',
    };
  }

  return {
    ...info,
    ready: sttProbeCache.reachable,
    reachable: sttProbeCache.reachable,
    statusDetail: sttProbeCache.detail,
  };
}

/**
 * Server-side RAM-only Whisper transcription handler.
 * Validates MIME & size (<= 2MB), enforces 8s timeout, and gracefully returns
 * `{ fallbackToBrowser: true }` on upstream timeout/offline so learner UX never breaks.
 */
export async function transcribeAudioAdapter(
  { audioBase64 = '', mimeType = 'audio/webm', lang = 'en' } = {},
  { env = process.env, fetchImpl = fetch, timeoutMs = STT_TIMEOUT_MS } = {}
) {
  const info = getSttProviderInfo(env);

  // Always enforce size & MIME validation when audio payload is provided (even in browser_only mode for QA)
  const cleanMime = normalizeMimeType(mimeType);
  if (audioBase64) {
    if (!ALLOWED_AUDIO_MIMES.has(cleanMime)) {
      throw Object.assign(
        new Error(`Định dạng âm thanh không hợp lệ (${cleanMime}). Chỉ hỗ trợ webm/wav/ogg/mp3/m4a.`),
        { status: 400 }
      );
    }
    const checkBuf = Buffer.from(audioBase64, 'base64');
    if (checkBuf.length > MAX_AUDIO_BYTES) {
      throw Object.assign(
        new Error(`Dung lượng âm thanh vượt quá giới hạn 2MB (${(checkBuf.length / (1024 * 1024)).toFixed(2)}MB).`),
        { status: 413 }
      );
    }
  }

  if (info.provider === 'browser_only') {
    return {
      provider: 'browser_only',
      fallbackToBrowser: true,
      transcript: '',
      message:
        'Hệ thống đang dùng Web Speech API mặc định. Đặt STT_PROVIDER=local_hf, hf_api hoặc groq trong .env để kích hoạt Whisper server-side.',
    };
  }

  if (!audioBase64) {
    throw Object.assign(new Error('Thiếu dữ liệu âm thanh audioBase64.'), { status: 400 });
  }

  const audioBuffer = Buffer.from(audioBase64, 'base64');
  if (audioBuffer.length === 0) {
    throw Object.assign(new Error('Dữ liệu âm thanh rỗng.'), { status: 400 });
  }

  const ext = cleanMime.includes('wav')
    ? 'wav'
    : cleanMime.includes('ogg')
      ? 'ogg'
      : cleanMime.includes('mpeg') || cleanMime.includes('mp3')
        ? 'mp3'
        : 'webm';

  try {
    const signal = AbortSignal.timeout(timeoutMs);

    // --- API 1: Local Hugging Face faster-whisper microservice ---
    if (info.provider === 'local_hf') {
      const form = new FormData();
      form.append('file', new Blob([audioBuffer], { type: cleanMime }), `speech.${ext}`);
      form.append('language', (lang || 'en').slice(0, 2));
      const resp = await fetchImpl(env.HF_WHISPER_URL, {
        method: 'POST',
        body: form,
        signal,
      });
      if (!resp.ok) throw new Error(`Local Whisper HTTP ${resp.status}`);
      const data = await resp.json();
      return {
        provider: 'local_hf',
        model: data.model || info.model,
        fallbackToBrowser: false,
        transcript: String(data.text || '').trim(),
      };
    }

    // --- API 2: Hugging Face Inference API (openai/whisper-large-v3-turbo) ---
    if (info.provider === 'hf_api') {
      const model = (env.HF_STT_MODEL || 'openai/whisper-large-v3-turbo').trim();
      const endpoint =
        (env.HF_STT_ENDPOINT || '').trim() ||
        `https://router.huggingface.co/hf-inference/models/${model}`;
      const resp = await fetchImpl(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.HF_API_TOKEN}`,
          'Content-Type': cleanMime,
        },
        body: audioBuffer,
        signal,
      });
      if (!resp.ok) throw new Error(`Hugging Face STT HTTP ${resp.status}`);
      const data = await resp.json();
      return {
        provider: 'hf_api',
        model,
        fallbackToBrowser: false,
        transcript: String(data.text || '').trim(),
      };
    }

    // --- API 3: Groq Whisper-large-v3-turbo ---
    if (info.provider === 'groq') {
      const form = new FormData();
      form.append('file', new Blob([audioBuffer], { type: cleanMime }), `speech.${ext}`);
      form.append('model', 'whisper-large-v3-turbo');
      form.append('language', (lang || 'en').slice(0, 2));
      const resp = await fetchImpl('https://api.groq.com/openai/v1/audio/transcriptions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.GROQ_API_KEY}` },
        body: form,
        signal,
      });
      if (!resp.ok) throw new Error(`Groq STT HTTP ${resp.status}`);
      const data = await resp.json();
      return {
        provider: 'groq',
        model: 'whisper-large-v3-turbo',
        fallbackToBrowser: false,
        transcript: String(data.text || '').trim(),
      };
    }
  } catch (err) {
    // Graceful degradation per Plan 4: never block learner speaking flow on upstream timeout/offline
    return {
      provider: info.provider,
      fallbackToBrowser: true,
      degraded: true,
      transcript: '',
      message: `Dịch vụ STT (${info.provider}) tạm thời không phản hồi (${err.message}). Tự động chuyển về Web Speech API trình duyệt.`,
    };
  }

  return { provider: 'browser_only', fallbackToBrowser: true, transcript: '' };
}
