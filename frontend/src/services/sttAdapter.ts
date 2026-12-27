/**
 * Frontend Pluggable STT Adapter Layer (UC-21 & NFR-04)
 *
 * Active Implementation: `WebSpeechSTTAdapter` (Browser Web Speech API — 0ms, 0 cost, no server audio storage).
 * Ready-to-Swap Template: `RemoteWhisperSTTAdapter` (MediaRecorder -> POST /api/speech/transcribe)
 *   To upgrade later to Groq Whisper or Hugging Face faster-whisper, simply switch `createDefaultSTTAdapter()`.
 */

import { linguagoApi } from './linguagoApi';

export interface STTCallbacks {
  onInterim?: (text: string) => void;
  onFinal: (text: string) => void;
  onError?: (msg: string) => void;
  onEnd?: () => void;
}

export interface ISTTAdapter {
  readonly id: string;
  readonly label: string;
  isSupported(): boolean;
  start(callbacks: STTCallbacks, lang?: string): void;
  stop(): void;
}

/** Tier 1 (Default): Instant Browser Web Speech API */
export class WebSpeechSTTAdapter implements ISTTAdapter {
  readonly id = 'browser_web_speech';
  readonly label = 'Nhận dạng giọng nói (Trình duyệt)';
  private recognition: any = null;

  isSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  }

  start(callbacks: STTCallbacks, lang = 'en-US'): void {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      callbacks.onError?.('Trình duyệt hiện tại chưa hỗ trợ thu âm trực tiếp (khuyên dùng Chrome/Edge hoặc nhập tay dự phòng).');
      callbacks.onEnd?.();
      return;
    }
    this.stop();
    try {
      const rec = new SpeechRec();
      rec.lang = lang;
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      let finalTranscript = '';
      rec.onresult = (event: any) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const chunk = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) finalTranscript += `${chunk} `;
          else interim += chunk;
        }
        if (interim.trim()) callbacks.onInterim?.((finalTranscript + interim).trim());
        if (finalTranscript.trim()) callbacks.onFinal(finalTranscript.trim());
      };

      rec.onerror = (e: any) => {
        const code = e?.error || 'unknown';
        const msg =
          code === 'not-allowed'
            ? 'Bạn chưa cấp quyền Micro cho trình duyệt.'
            : code === 'no-speech'
              ? 'Không nghe thấy giọng nói — hãy thử nói to và rõ hơn.'
              : `Lỗi nhận dạng giọng nói (${code}).`;
        callbacks.onError?.(msg);
      };

      rec.onend = () => {
        this.recognition = null;
        callbacks.onEnd?.();
      };

      this.recognition = rec;
      rec.start();
    } catch {
      callbacks.onError?.('Không thể khởi động Micro.');
      callbacks.onEnd?.();
    }
  }

  stop(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // ignore
      }
      this.recognition = null;
    }
  }
}

/**
 * Tier 2 (Ready-to-Swap Template): MediaRecorder -> POST /api/speech/transcribe
 * Activate later when Groq Whisper or Local Hugging Face faster-whisper is configured in backend `.env`.
 */
export class RemoteWhisperSTTAdapter implements ISTTAdapter {
  readonly id = 'remote_whisper_adapter';
  readonly label = 'Whisper AI (Server Adapter)';
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];

  isSupported(): boolean {
    return typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);
  }

  start(callbacks: STTCallbacks, lang = 'en'): void {
    if (!this.isSupported()) {
      callbacks.onError?.('Trình duyệt không hỗ trợ MediaRecorder.');
      callbacks.onEnd?.();
      return;
    }
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then(stream => {
        this.chunks = [];
        const rec = new MediaRecorder(stream);
        rec.ondataavailable = e => {
          if (e.data.size > 0) this.chunks.push(e.data);
        };
        rec.onstop = async () => {
          stream.getTracks().forEach(t => t.stop());
          try {
            const blob = new Blob(this.chunks, { type: rec.mimeType || 'audio/webm' });
            const base64 = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(String(reader.result || '').split(',')[1] || '');
              reader.onerror = reject;
              reader.readAsDataURL(blob);
            });
            const res = await linguagoApi.transcribeSpeechAudio({
              audioBase64: base64,
              mimeType: blob.type,
              lang: lang.slice(0, 2),
            });
            if (res.transcript) {
              callbacks.onFinal(res.transcript);
            } else if (res.fallbackToBrowser) {
              callbacks.onError?.(
                res.message || 'Server STT tạm ngoại tuyến — hãy dùng lại nút Micro để chạy Web Speech API.'
              );
            } else if (res.message) {
              callbacks.onError?.(res.message);
            }
          } catch (err) {
            callbacks.onError?.(err instanceof Error ? err.message : 'Lỗi gửi âm thanh tới STT Adapter.');
          } finally {
            callbacks.onEnd?.();
          }
        };
        this.recorder = rec;
        rec.start();
      })
      .catch(() => {
        callbacks.onError?.('Không thể truy cập Micro.');
        callbacks.onEnd?.();
      });
  }

  stop(): void {
    if (this.recorder && this.recorder.state !== 'inactive') {
      this.recorder.stop();
      this.recorder = null;
    }
  }
}

/** Factory: returns WebSpeechSTTAdapter synchronously for immediate mount */
export function createDefaultSTTAdapter(): ISTTAdapter {
  return new WebSpeechSTTAdapter();
}

/**
 * Dynamic Resolver (Phần IV — Mũi 2):
 * Queries GET /api/speech/provider; if Backend configured Whisper (`local_hf` | `hf_api` | `groq`),
 * upgrades seamlessly to `RemoteWhisperSTTAdapter` with zero UI changes!
 */
export async function resolveBestSTTAdapter(): Promise<{
  adapter: ISTTAdapter;
  providerLabel: string;
  mode: 'browser_native' | 'server_adapter';
}> {
  try {
    const info = await linguagoApi.getSpeechProvider();
    if (info.mode === 'server_adapter') {
      const whisper = new RemoteWhisperSTTAdapter();
      if (whisper.isSupported()) {
        return {
          adapter: whisper,
          providerLabel: info.label,
          mode: 'server_adapter',
        };
      }
    }
    return {
      adapter: new WebSpeechSTTAdapter(),
      providerLabel: info.label || 'Web Speech API (Trình duyệt)',
      mode: 'browser_native',
    };
  } catch {
    return {
      adapter: new WebSpeechSTTAdapter(),
      providerLabel: 'Web Speech API (Trình duyệt)',
      mode: 'browser_native',
    };
  }
}
