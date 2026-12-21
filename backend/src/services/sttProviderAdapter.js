/**
 * Pluggable Speech-to-Text (STT) Adapter Frame — UC-21 & NFR-04 Compliant
 *
 * Current Default: `browser_only` (uses Chrome/Edge Web Speech API in browser — 0ms, 0 cost, 0 server audio storage).
 * Future Upgrade Path (just set env STT_PROVIDER in .env — zero UI changes needed):
 *   - STT_PROVIDER=groq      (requires GROQ_API_KEY) -> Groq whisper-large-v3-turbo (< 0.5s)
 *   - STT_PROVIDER=local_hf  (requires HF_WHISPER_URL, e.g. http://127.0.0.1:8001/transcribe) -> Hugging Face faster-whisper
 *
 * Privacy (NFR-04): Audio buffers are processed strictly in RAM and NEVER persisted to disk or PostgreSQL.
 */

export function getSttProviderInfo() {
  const provider = (process.env.STT_PROVIDER || 'browser_only').toLowerCase();
  if (provider === 'groq' && process.env.GROQ_API_KEY) {
    return {
      provider: 'groq',
      label: 'Groq Whisper-v3-Turbo (Cloud AI)',
      mode: 'server_adapter',
      ready: true,
      privacyNote: 'Âm thanh xử lý tạm thời trong RAM, không lưu trữ (NFR-04).',
    };
  }
  if (provider === 'local_hf' && process.env.HF_WHISPER_URL) {
    return {
      provider: 'local_hf',
      label: 'Hugging Face Whisper (Local AI)',
      mode: 'server_adapter',
      ready: true,
      privacyNote: 'Âm thanh xử lý nội bộ trong RAM, không gửi ra ngoài (NFR-04).',
    };
  }
  return {
    provider: 'browser_only',
    label: 'Web Speech API (Trình duyệt)',
    mode: 'browser_native',
    ready: true,
    upgradeableTo: ['groq (whisper-large-v3-turbo)', 'local_hf (faster-whisper)'],
    privacyNote: 'Âm thanh xử lý trực tiếp trên trình duyệt, không lưu tệp ghi âm (NFR-04).',
  };
}

/**
 * Template endpoint handler for future server-side Whisper transcription.
 * Accepts base64 audio payload in RAM (no disk write) and routes to configured provider.
 */
export async function transcribeAudioAdapter({ audioBase64 = '', mimeType = 'audio/webm', lang = 'en' } = {}) {
  const info = getSttProviderInfo();

  if (info.provider === 'browser_only') {
    return {
      provider: 'browser_only',
      fallbackToBrowser: true,
      transcript: '',
      message:
        'Hệ thống đang chạy chế độ Web Speech API mặc định. Để bật AI Whisper server-side, thiết lập STT_PROVIDER=groq hoặc STT_PROVIDER=local_hf trong .env.',
    };
  }

  if (!audioBase64) {
    throw Object.assign(new Error('Thiếu dữ liệu âm thanh audioBase64.'), { status: 400 });
  }

  const audioBuffer = Buffer.from(audioBase64, 'base64');

  // --- TEMPLATE 1: Groq Whisper-large-v3-turbo ---
  if (info.provider === 'groq') {
    const form = new FormData();
    form.append('file', new Blob([audioBuffer], { type: mimeType }), 'speech.webm');
    form.append('model', 'whisper-large-v3-turbo');
    form.append('language', lang);
    const resp = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
      body: form,
    });
    if (!resp.ok) throw Object.assign(new Error(`Groq STT HTTP ${resp.status}`), { status: 502 });
    const data = await resp.json();
    return { provider: 'groq', fallbackToBrowser: false, transcript: data.text || '' };
  }

  // --- TEMPLATE 2: Local Hugging Face faster-whisper microservice ---
  if (info.provider === 'local_hf') {
    const form = new FormData();
    form.append('file', new Blob([audioBuffer], { type: mimeType }), 'speech.webm');
    form.append('language', lang);
    const resp = await fetch(process.env.HF_WHISPER_URL, { method: 'POST', body: form });
    if (!resp.ok) throw Object.assign(new Error(`Local Whisper HTTP ${resp.status}`), { status: 502 });
    const data = await resp.json();
    return { provider: 'local_hf', fallbackToBrowser: false, transcript: data.text || '' };
  }

  return { provider: 'browser_only', fallbackToBrowser: true, transcript: '' };
}
