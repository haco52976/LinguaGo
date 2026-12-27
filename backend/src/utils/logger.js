// Lightweight Structured JSON Logger (Zero extra dependency, Production-ready for Docker/CloudWatch/Loki)
const isProd = process.env.NODE_ENV === 'production';

function emit(level, msg, meta = {}) {
  const entry = {
    ts: new Date().toISOString(),
    level,
    service: 'linguago-backend',
    msg,
    ...meta,
  };
  const line = isProd
    ? JSON.stringify(entry)
    : `[${entry.ts}] ${level.toUpperCase()} ${msg}${Object.keys(meta).length ? ' ' + JSON.stringify(meta) : ''}`;
  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
}

export const logger = {
  info: (msg, meta) => emit('info', msg, meta),
  warn: (msg, meta) => emit('warn', msg, meta),
  error: (msg, meta) => emit('error', msg, meta),
};

export function requestLoggerMiddleware(req, res, next) {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
    if (req.path === '/health' && res.statusCode === 200) return;
    emit(res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info', 'http_request', {
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      duration_ms: Number(durationMs.toFixed(1)),
      ip: req.ip,
    });
  });
  next();
}
