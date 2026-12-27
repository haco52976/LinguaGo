/**
 * Dual Storage Media URL Resolver (Local Express `/media` <-> Cloudflare R2 / CDN via MEDIA_BASE_URL)
 */

export function resolveMediaUrl(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  const base = (process.env.MEDIA_BASE_URL || '').trim().replace(/\/+$/, '');
  if (!base) {
    return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  }
  const rel = trimmed.replace(/^\/+media\//i, '').replace(/^\/+/, '');
  return `${base}/${rel}`;
}

export function getMediaStorageStatus() {
  const base = (process.env.MEDIA_BASE_URL || '').trim().replace(/\/+$/, '');
  if (base) {
    return {
      mode: 'object_storage',
      label: 'Cloud Object Storage (R2 / S3 CDN)',
      baseUrl: base,
      ready: true,
    };
  }
  return {
    mode: 'local_static',
    label: 'Local Media Server (/media)',
    baseUrl: '/media',
    ready: true,
  };
}
