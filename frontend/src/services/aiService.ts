// Optional AI Configuration (Default: Offline/Local; supports Gemini Free API & Ollama/LM Studio)

export interface AiConfig {
  provider: 'offline' | 'gemini' | 'local';
  geminiKey: string;
  geminiModel: string;
  localUrl: string;
  localModel: string;
}

const AI_CFG_KEY = 'linguago_ai_cfg_v1';

export function getAiConfig(): AiConfig {
  try {
    const raw = localStorage.getItem(AI_CFG_KEY);
    if (raw) return { ...defaultAiConfig(), ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return defaultAiConfig();
}

export function defaultAiConfig(): AiConfig {
  return {
    provider: 'offline',
    geminiKey: '',
    geminiModel: 'gemini-2.0-flash',
    localUrl: 'http://localhost:11434/v1',
    localModel: 'qwen2.5:7b',
  };
}

export function saveAiConfig(cfg: AiConfig): void {
  try {
    localStorage.setItem(AI_CFG_KEY, JSON.stringify(cfg));
  } catch {
    // ignore
  }
}

export function getAiStatusBadge(): { label: string; tone: string } {
  const cfg = getAiConfig();
  if (cfg.provider === 'gemini' && cfg.geminiKey) return { label: `Gemini (${cfg.geminiModel})`, tone: 'success' };
  if (cfg.provider === 'local') return { label: `Local AI (${cfg.localModel})`, tone: 'primary' };
  return { label: 'Ngoại tuyến (Mặc định)', tone: 'neutral' };
}
