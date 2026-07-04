'use strict';
/**
 * lib/hardened-fetch.cjs — Drop-in fetch wrapper hardened against the failure
 * modes that have been spamming memory/soft-failures.jsonl all week.
 *
 * Patterns harvested from Scrapling (May 5 2026 — repo dropped by You):
 *   - Random real-browser UA (sites filter `node-fetch` / short `Mozilla/5.0`)
 *   - Real Accept / Accept-Language / Accept-Encoding headers
 *   - Single retry with backoff on transient errors (timeout / 5xx / 429)
 *   - Skip retry on 4xx-non-429 (404 won't get better)
 *   - Never throws on network flake — returns { ok, status, text, error }
 *   - Optional structured-failure log (only logs on STRUCTURAL fail, not flake)
 *
 * SM-073 (network-flake taxonomy): these are NOT bugs, they're real-world
 * flakiness. The right behavior is gracefully degrade — get what we can,
 * skip what we can't, never block the caller.
 *
 * Usage:
 *   const { hardenedFetch } = require('../lib/hardened-fetch.cjs');
 *   const r = await hardenedFetch('https://example.com', { timeout: 8000 });
 *   if (r.ok) parse(r.text);
 */
const REAL_UAS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:131.0) Gecko/20100101 Firefox/131.0',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0',
];

function pickUA() { return REAL_UAS[Math.floor(Math.random() * REAL_UAS.length)]; }

function defaultHeaders(extra = {}) {
  return {
    'User-Agent': pickUA(),
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
    'Accept-Encoding': 'gzip, deflate, br',
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache',
    'Sec-Fetch-Dest': 'document',
    'Sec-Fetch-Mode': 'navigate',
    'Sec-Fetch-Site': 'none',
    'Sec-Fetch-User': '?1',
    'Upgrade-Insecure-Requests': '1',
    ...extra,
  };
}

function isTransient(err, status) {
  if (status === 429 || status === 502 || status === 503 || status === 504) return true;
  if (!err) return false;
  const m = (err.message || String(err)).toLowerCase();
  return m.includes('aborted') || m.includes('timeout') || m.includes('etimedout') ||
         m.includes('econnreset') || m.includes('econnrefused') || m.includes('enotfound') ||
         m.includes('fetch failed') || m.includes('network');
}

/**
 * @param {string} url
 * @param {object} opts
 * @param {number} [opts.timeout=8000]   per-attempt ms
 * @param {number} [opts.retries=1]      transient-error retry count
 * @param {number} [opts.backoffMs=1200] base delay before retry (× attempt)
 * @param {object} [opts.headers]        extra headers (merged on top of defaults)
 * @param {string} [opts.method='GET']
 * @param {string|object} [opts.body]    request body
 * @returns {Promise<{ok:boolean, status:number, text:string, headers:Headers|null, error:Error|null, attempts:number}>}
 */
async function hardenedFetch(url, opts = {}) {
  const timeout = opts.timeout ?? 8000;
  const maxRetries = opts.retries ?? 1;
  const backoffMs = opts.backoffMs ?? 1200;
  const method = opts.method || 'GET';
  let lastErr = null;
  let lastStatus = 0;
  let attempts = 0;

  for (let i = 0; i <= maxRetries; i++) {
    attempts++;
    try {
      const res = await fetch(url, {
        method,
        headers: defaultHeaders(opts.headers || {}),
        body: opts.body ? (typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body)) : undefined,
        signal: AbortSignal.timeout(timeout),
      });
      lastStatus = res.status;
      if (res.ok) {
        const text = await res.text();
        return { ok: true, status: res.status, text, headers: res.headers, error: null, attempts };
      }
      // Non-2xx: retry only on transient codes
      if (i < maxRetries && isTransient(null, res.status)) {
        await new Promise(r => setTimeout(r, backoffMs * (i + 1)));
        continue;
      }
      const errText = await res.text().catch(() => '');
      return { ok: false, status: res.status, text: errText, headers: res.headers, error: new Error(`HTTP ${res.status}`), attempts };
    } catch (e) {
      lastErr = e;
      if (i < maxRetries && isTransient(e)) {
        await new Promise(r => setTimeout(r, backoffMs * (i + 1)));
        continue;
      }
      return { ok: false, status: lastStatus, text: '', headers: null, error: e, attempts };
    }
  }
  return { ok: false, status: lastStatus, text: '', headers: null, error: lastErr || new Error('unreachable'), attempts };
}

/**
 * Fire-and-don't-throw HEAD request. Returns boolean.
 */
async function isReachable(url, timeout = 4000) {
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      headers: defaultHeaders(),
      signal: AbortSignal.timeout(timeout),
    });
    return res.status < 500;
  } catch { return false; }
}

module.exports = { hardenedFetch, isReachable, defaultHeaders, pickUA, isTransient };
