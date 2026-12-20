// BR-01: SuperMemo-2 Spaced Repetition Strategy

export function calcSM2Next(v, q) {
  const efNew = Math.max(1.3, +(v.ef + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)).toFixed(2));
  if (q < 3) {
    return { ef: efNew, n: 0, iv: 0, label: '< 1 phút' };
  }
  const nNew = v.n + 1;
  const ivNew = nNew === 1
    ? (q === 3 ? 1 : q === 4 ? 3 : 6)
    : Math.max(1, Math.round(Math.max(1, v.iv) * efNew));
  return { ef: efNew, n: nNew, iv: ivNew, label: `${ivNew} ngày` };
}

export function previewSM2Labels(v) {
  return {
    1: calcSM2Next(v, 1).label,
    3: calcSM2Next(v, 3).label,
    4: calcSM2Next(v, 4).label,
    5: calcSM2Next(v, 5).label,
  };
}
