/**
 * NFR-01 & NFR-06 Load / Concurrency Benchmark
 * Verifies 500 concurrent requests against LinguaGo API / Nginx stack:
 *  - Error rate == 0% (HTTP 200)
 *  - p95 latency <= 2,000 ms (NFR-01)
 *
 * Usage:
 *   node backend/tests/loadTestNfr06.mjs [BASE_URL] [CONCURRENCY]
 *   Example: node backend/tests/loadTestNfr06.mjs http://127.0.0.1:8088 500
 */
import assert from 'node:assert/strict';

const BASE = (process.argv[2] || process.env.LOAD_TEST_URL || 'http://127.0.0.1:8088').replace(/\/$/, '');
const CONCURRENCY = Number(process.argv[3] || process.env.LOAD_CONCURRENCY || 500);
const P95_BUDGET_MS = 2000;

async function main() {
  console.log(`[LOAD-TEST] Target: ${BASE} | Concurrency: ${CONCURRENCY} simultaneous requests (NFR-06)`);

  // 1. Create a temporary learner to benchmark authenticated read endpoints
  const stamp = Date.now();
  const email = `load_${stamp}@linguago.test`;
  const password = 'LoadTest@2026';

  const reg = await fetch(`${BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Load Tester', email, password, level: 'A2' }),
  });
  const regText = await reg.text();
  assert.equal(reg.status, 201, `Register failed (${reg.status}): ${regText}`);
  const { accessToken } = JSON.parse(regText);

  const targets = [
    { path: '/api/health', auth: false },
    { path: '/api/toeic/decks?level=A1&limit=12', auth: true },
    { path: '/api/reading/articles?level=A2&limit=12', auth: true },
    { path: '/api/pg-assessments/2/questions', auth: true },
    { path: '/api/sync/overview', auth: true },
  ];

  const latencies = [];
  let failures = 0;
  const statusCounts = {};

  try {
    const t0 = performance.now();
    const tasks = Array.from({ length: CONCURRENCY }, (_, idx) => {
      const target = targets[idx % targets.length];
      const headers = target.auth ? { Authorization: `Bearer ${accessToken}` } : {};
      const start = performance.now();
      return fetch(`${BASE}${target.path}`, { headers })
        .then(async (res) => {
          await res.arrayBuffer();
          const dt = performance.now() - start;
          latencies.push(dt);
          statusCounts[res.status] = (statusCounts[res.status] || 0) + 1;
          if (res.status !== 200) failures++;
        })
        .catch(() => {
          failures++;
          statusCounts.ERR = (statusCounts.ERR || 0) + 1;
        });
    });

    await Promise.all(tasks);
    const totalMs = performance.now() - t0;

    latencies.sort((a, b) => a - b);
    const pct = (p) => latencies[Math.min(latencies.length - 1, Math.floor((p / 100) * latencies.length))] || 0;
    const avg = latencies.reduce((s, v) => s + v, 0) / Math.max(1, latencies.length);
    const p50 = pct(50);
    const p95 = pct(95);
    const p99 = pct(99);
    const rps = (CONCURRENCY / (totalMs / 1000)).toFixed(1);

    console.log(`[LOAD-TEST] Completed ${CONCURRENCY} requests in ${totalMs.toFixed(0)} ms (${rps} req/s)`);
    console.log(`[LOAD-TEST] Statuses: ${JSON.stringify(statusCounts)} | Failures: ${failures}`);
    console.log(
      `[LOAD-TEST] Latency (ms): avg=${avg.toFixed(1)}, p50=${p50.toFixed(1)}, p95=${p95.toFixed(1)}, p99=${p99.toFixed(1)}`
    );

    assert.equal(failures, 0, `Expected 0 failed requests under ${CONCURRENCY} CCU, got ${failures}`);
    assert.ok(p95 <= P95_BUDGET_MS, `NFR-01 violated: p95=${p95.toFixed(1)}ms > ${P95_BUDGET_MS}ms`);
    console.log(`[LOAD-TEST] PASS — NFR-01 (p95 <= 2000ms) & NFR-06 (${CONCURRENCY} CCU, 0% errors) verified!`);
  } finally {
    await fetch(`${BASE}/api/auth/account`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({ password }),
    }).catch(() => {});
  }
}

main().catch((err) => {
  console.error('[LOAD-TEST] FAILED:', err.message);
  process.exit(1);
});
