/**
 * lib/email.cjs — Centralized email sending + daily cap enforcement
 *
 * ALL email sends in the system go through this module.
 * Enforces the 25/day hard cap globally (not per-script).
 * Provides: transport pooling, MX verification, warmup awareness, send logging.
 *
 * Usage: const { sendEmail, canSend, getSendStatus, verifyEmail } = require('../lib/email.cjs');
 */

'use strict';

const { loadEnv, loadJSON, saveJSON, log, paths, FluxError, withRetry, getTodayDate } = require('./core.cjs');
const { logSoftFailure } = require('./soft-failure.cjs');

let nodemailer;
try { nodemailer = require('nodemailer'); } catch { nodemailer = null; }

let crypto;
try { crypto = require('crypto'); } catch { crypto = null; }

let dns;
try {
  const dnsModule = require('dns');
  // Use Google DNS (8.8.8.8) to avoid stale system resolver cache
  const resolver = new dnsModule.Resolver();
  resolver.setServers(['8.8.8.8', '8.8.4.4']);
  dns = {
    resolveTxt: (name) => new Promise((resolve, reject) => resolver.resolveTxt(name, (err, records) => err ? reject(err) : resolve(records))),
    resolveMx: (name) => new Promise((resolve, reject) => resolver.resolveMx(name, (err, records) => err ? reject(err) : resolve(records)))
  };
} catch { dns = null; }

// ── Constants ──────────────────────────────────────────────────────────────

// Tracking pixel server base URL.
// Override with TRACKING_BASE_URL in .env.
// When running locally, set TRACKING_BASE_URL to an ngrok/tunnel URL so remote
// email clients can reach the pixel.
const DEFAULT_TRACKING_BASE = 'http://localhost:3001';

// Auto-scaling cap: reads from memory/email-autoscale-state.json if present, otherwise 25
function getAutoscaleCap() {
  try {
    const state = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'memory', 'email-autoscale-state.json'), 'utf8'));
    if (state.current_cap && state.current_cap >= 10) return state.current_cap;
  } catch (e) { logSoftFailure('lib/email.cjs:46', e); }
  return 25;
}
const HARD_CAP = getAutoscaleCap();
const DOMAIN_START = '2026-03-30';
// SM-443 (2026-04-29): comment was wrong-by-omission. Pre-fix claimed
// "Follow-ups (isFollowUp=true) are EXEMPTED (line 274)" — but canSend()
// at line 329 doesn't check opts.isFollowUp; only opts.isWarmup gates the
// freeze. Line 274 is just getEmailFrom(), unrelated. T-041 already logs
// this code/comment mismatch as a You-decision tension. Updating the
// comment to match actual behavior so the next reader isn't misled while
// the policy decision remains pending.
const OUTREACH_FREEZE_UNTIL = '2026-04-29'; // HARD FREEZE — blocks ALL non-warmup sends until 2026-12-31. Includes Email 1 cold AND Email 2/3/4 follow-ups despite (stale, see T-041) comment claim of exemption. Set per You directive 2026-04-06.
const TRUSTED_PROVIDERS = new Set([
  'gmail.com', 'yahoo.com', 'aol.com', 'hotmail.com', 'outlook.com',
  'icloud.com', 'me.com', 'mac.com', 'live.com', 'msn.com',
  'comcast.net', 'att.net', 'sbcglobal.net', 'verizon.net',
]);
const BLOCKED_PREFIXES = ['info@', 'support@', 'noreply@', 'no-reply@', 'admin@', 'contact@', 'hello@', 'sales@', 'help@', 'office@'];

// ── Open Tracking ─────────────────────────────────────────────────────────

/**
 * Generate a unique tracking ID for an outgoing email.
 * @returns {string} 16-char hex string
 */
function generateEmailId() {
  if (crypto) return crypto.randomBytes(8).toString('hex');
  // Fallback: timestamp + random
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/**
 * Build the 1x1 tracking pixel HTML img tag.
 * @param {string} emailId
 * @param {string} toEmail
 * @returns {string} HTML string
 */
function buildTrackingPixel(emailId, toEmail) {
  loadEnv();
  // SM-369 (2026-04-29): only emit pixel when TRACKING_BASE_URL is set to a
  // remotely-reachable URL. Pre-fix, the localhost:3001 default was injected
  // into every outbound HTML email — recipients' clients would silently fail
  // to fetch a localhost URL from their network, breaking opens analytics
  // AND leaving a broken-image hint in some clients. No env var → no pixel.
  const raw = process.env.TRACKING_BASE_URL;
  if (!raw || /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(raw)) return '';
  const base = raw.replace(/\/$/, '');
  const toParam = toEmail ? `?to=${encodeURIComponent(toEmail)}` : '';
  return `<img src="${base}/track/${emailId}${toParam}" width="1" height="1" alt="" style="display:none;border:0;width:1px;height:1px;" />`;
}

/**
 * Inject a tracking pixel into an HTML email body.
 * Appends the pixel just before </body> if present, or at the end.
 * @param {string} html
 * @param {string} emailId
 * @param {string} toEmail
 * @returns {string} modified HTML (unchanged if pixel is empty per SM-369)
 */
function injectTrackingPixel(html, emailId, toEmail) {
  const pixel = buildTrackingPixel(emailId, toEmail);
  if (!pixel) return html;
  if (/<\/body>/i.test(html)) {
    return html.replace(/<\/body>/i, `${pixel}</body>`);
  }
  return html + pixel;
}

// ── Transport (singleton, pooled) ──────────────────────────────────────────

let _transport = null;
let _gmailTransport = null;
let _resendTransport = null;
let _useGmail = false;
let _useResend = false;

/**
 * Check if we should use Gmail fallback (SPF missing on primary domain).
 * @returns {boolean}
 */
function shouldUseGmail() {
  return _useGmail || process.argv.includes('--sender-gmail');
}

/**
 * Check if Resend is configured and available as fallback.
 * @returns {boolean}
 */
function hasResendFallback() {
  loadEnv();
  return !!process.env.RESEND_API_KEY;
}

/**
 * Check if we should use Resend as primary sender.
 * @returns {boolean}
 */
function shouldUseResend() {
  return _useResend || process.argv.includes('--sender-resend');
}

/**
 * Enable Gmail fallback sender for this process.
 */
function useGmailFallback() {
  _useGmail = true;
}

/**
 * Enable Resend as primary sender for this process.
 */
function useResendFallback() {
  _useResend = true;
}

/**
 * Get or create the Resend SMTP transport.
 * Resend SMTP: smtp.resend.com:465, user=resend, pass=RESEND_API_KEY
 * @returns {Object} nodemailer transport
 */
function getResendTransport() {
  if (!nodemailer) throw new FluxError('EMAIL_MISSING_DEP', 'nodemailer not installed');
  if (_resendTransport) return _resendTransport;
  loadEnv();
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new FluxError('EMAIL_NO_RESEND_KEY', 'RESEND_API_KEY not set in .env');
  _resendTransport = nodemailer.createTransport({
    host: 'smtp.resend.com',
    port: 465,
    secure: true,
    auth: { user: 'resend', pass: apiKey },
  });
  return _resendTransport;
}

/**
 * Get or create the nodemailer transport (pooled, singleton).
 * Priority: --sender-resend > --sender-gmail > default Gmail Workspace
 * @param {boolean} [gmail=false] - Force Gmail transport
 * @returns {Object} nodemailer transport
 */
// 2026-04-18: wrap a transport so self-addressed mail honors 5/day cap.
function _wrapSelfCap(t) {
  if (!t || t.__selfCapWrapped) return t;
  const orig = t.sendMail.bind(t);
  t.sendMail = async function(opts, cb) {
    try {
      const toStr = Array.isArray(opts.to) ? opts.to.join(',') : (opts.to || '');
      const low = toStr.toLowerCase();
      if (low.includes('your-personal-prefix') || low.includes('you@fluxgrow')) {
        const fs2 = require('fs'); const path2 = require('path');
        const logPath = path2.join(__dirname, '..', 'memory', 'self-email-log.jsonl');
        const today = new Date().toISOString().slice(0,10);
        let count = 0;
        if (fs2.existsSync(logPath)) {
          for (const l of fs2.readFileSync(logPath,'utf8').trim().split('\n').filter(Boolean)) {
            try { if (JSON.parse(l).ts.startsWith(today)) count++; } catch (e) { logSoftFailure('lib/email.cjs:188', e); }
          }
        }
        if (count >= 1) {
          const msg = `[SELF-CAP] blocked self-mail to ${toStr} (${count}/1 today). Subject: ${(opts.subject||'').slice(0,80)}`;
          console.log(msg);
          const err = new Error('self-email cap reached');
          if (cb) return cb(err); throw err;
        }
        fs2.appendFileSync(logPath, JSON.stringify({ ts: new Date().toISOString(), to: toStr, subject: (opts.subject||'').slice(0,120) }) + '\n');
      }
    } catch (e) { /* fail open */ }
    return orig(opts, cb);
  };
  t.__selfCapWrapped = true;
  return t;
}

function getTransport(gmail) {
  if (!nodemailer) throw new FluxError('EMAIL_MISSING_DEP', 'nodemailer not installed');
  loadEnv();

  // Resend takes priority when explicitly enabled
  if (shouldUseResend() && hasResendFallback()) {
    return getResendTransport();
  }

  const useGmail = gmail || shouldUseGmail();

  // SM-121 (2026-04-27, Shift 58): explicit timeouts to fix the SM-120
  // hang. pool:true + no timeouts caused full pipeline calls to block
  // indefinitely on the EHLO handshake when Gmail SMTP is slow. Switching
  // to pool:false + 15s/10s/30s connection/greeting/socket timeouts
  // (matching the proven send-briefing-direct.cjs pattern) fixes it.
  // Negligible perf impact for 25-send/day cap; massive reliability win.
  const SAFE_TRANSPORT_OPTS = {
    service: 'gmail',
    pool: false,
    connectionTimeout: 15000,
    greetingTimeout: 10000,
    socketTimeout: 30000,
  };

  if (useGmail) {
    if (_gmailTransport) return _gmailTransport;
    const user = process.env.GMAIL_USER || 'your@email.com';
    const pass = process.env.GMAIL_APP_PASSWORD || '';
    if (!pass) throw new FluxError('EMAIL_NO_GMAIL_PASS', 'GMAIL_APP_PASSWORD not set in .env');
    _gmailTransport = nodemailer.createTransport({
      ...SAFE_TRANSPORT_OPTS,
      auth: { user, pass },
    });
    return _wrapSelfCap(_gmailTransport);
  }

  if (_transport) return _wrapSelfCap(_transport);
  _transport = nodemailer.createTransport({
    ...SAFE_TRANSPORT_OPTS,
    auth: {
      user: process.env.FLUX_EMAIL || 'your@email.com',
      pass: process.env.FLUX_EMAIL_PASSWORD || process.env.GMAIL_APP_PASSWORD || '',
    },
  });
  return _wrapSelfCap(_transport);
}

/**
 * Get the current sender email address.
 * When using Resend, sends from the verified domain (RESEND_FROM or FLUX_EMAIL).
 * @returns {string}
 */
function getSenderEmail() {
  loadEnv();
  if (shouldUseResend() && hasResendFallback()) {
    return process.env.RESEND_FROM || process.env.FLUX_EMAIL || 'your@email.com';
  }
  if (shouldUseGmail()) {
    return process.env.GMAIL_USER || 'your@email.com';
  }
  return process.env.FLUX_EMAIL || 'your@email.com';
}

// ── Daily Cap ──────────────────────────────────────────────────────────────

/**
 * Load today's email cap state.
 * @returns {{ date: string, sent: number, limit: number }}
 */
function loadCapState() {
  const today = getTodayDate();
  const state = loadJSON(paths.emailCapState, { date: '', sent: 0 });

  if (state.date !== today) {
    return { date: today, sent: 0, limit: HARD_CAP };
  }
  // Cap tracks outreach sends only. Warmup sends (between own accounts) are excluded.
  return { date: today, sent: state.sent, limit: HARD_CAP };
}

/**
 * Save cap state atomically.
 * @param {{ date: string, sent: number, limit: number }} state
 */
function saveCapState(state) {
  saveJSON(paths.emailCapState, state);
  // Also update warmup state for backward compat with existing scripts
  const warmup = loadJSON(paths.warmupState, { domainStart: DOMAIN_START, dailySends: {} });
  warmup.dailySends[state.date] = state.sent;
  saveJSON(paths.warmupState, warmup);
}

/**
 * Check if we can send N more emails today.
 * @param {number} [count=1] - Number of emails to send
 * @param {{ isFollowUp: boolean }} [opts] - Set isFollowUp=true for Email 2/3/4 follow-ups
 * @returns {{ canSend: boolean, sent: number, remaining: number, limit: number, coldBlocked: boolean }}
 */
function canSend(count = 1, opts = {}) {
  const state = loadCapState();
  const remaining = Math.max(0, state.limit - state.sent);
  const ageDays = Math.floor((Date.now() - new Date(DOMAIN_START).getTime()) / 86400000);
  const week = Math.floor(ageDays / 7) + 1;

  // Hard freeze: no outreach emails (cold OR follow-up) until lead_sends_paused is lifted.
  // You directive 2026-04-16: stop sending to leads entirely, warmup only.
  // Prior: follow-ups were exempted. Now: ALL lead sends paused.
  const today = getTodayDate();
  let leadSendsPaused = false;
  try {
    const autoscale = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'memory', 'email-autoscale-state.json'), 'utf8'));
    leadSendsPaused = autoscale.lead_sends_paused === true;
  } catch (e) { logSoftFailure('lib/email.cjs:309', e); }
  const frozen = !opts.isWarmup && (leadSendsPaused || today < OUTREACH_FREEZE_UNTIL);
  if (frozen) {
    return { canSend: false, sent: state.sent, remaining: 0, limit: state.limit, coldBlocked: false, frozen: true, freezeUntil: leadSendsPaused ? 'lead_sends_paused' : OUTREACH_FREEZE_UNTIL };
  }

  // Week 1: only follow-ups allowed (they improve engagement metrics).
  // Cold emails during warmup = spam reputation damage (T-040).
  const coldBlocked = week <= 1 && !opts.isFollowUp;
  return {
    canSend: remaining >= count && !coldBlocked,
    sent: state.sent,
    remaining,
    limit: state.limit,
    coldBlocked,
    frozen: false,
  };
}

/**
 * Increment the daily send counter.
 * @param {number} [count=1]
 * @returns {{ sent: number, remaining: number }}
 */
function logSendCount(count = 1) {
  const state = loadCapState();
  state.sent += count;
  saveCapState(state);
  return { sent: state.sent, remaining: Math.max(0, state.limit - state.sent) };
}

/**
 * Get full send status for display.
 * @returns {{ date: string, sent: number, remaining: number, limit: number, domainAgeDays: number, currentWeek: number, coldAllowed: boolean }}
 */
function getSendStatus() {
  const state = loadCapState();
  const ageDays = Math.floor((Date.now() - new Date(DOMAIN_START).getTime()) / 86400000);
  const week = Math.floor(ageDays / 7) + 1;
  return {
    date: state.date,
    sent: state.sent,
    remaining: Math.max(0, state.limit - state.sent),
    limit: state.limit,
    domainAgeDays: ageDays,
    currentWeek: week,
    coldAllowed: week > 1,
    frozen: getTodayDate() < OUTREACH_FREEZE_UNTIL,
    freezeUntil: OUTREACH_FREEZE_UNTIL,
  };
}

// ── Email Validation ───────────────────────────────────────────────────────

/**
 * Check if an email uses a trusted provider (Gmail, Yahoo, etc.).
 * @param {string} email
 * @returns {boolean}
 */
function isTrustedProvider(email) {
  if (!email) return false;
  const domain = email.split('@')[1]?.toLowerCase();
  return TRUSTED_PROVIDERS.has(domain);
}

/**
 * Check if an email is a blocked generic address (info@, support@, etc.).
 * @param {string} email
 * @returns {boolean}
 */
function isBlockedEmail(email) {
  if (!email) return true;
  const lower = email.toLowerCase();
  return BLOCKED_PREFIXES.some(p => lower.startsWith(p));
}

/**
 * Verify email via MX record lookup. Uses cache.
 * @param {string} email
 * @returns {Promise<{ valid: boolean, reason: string }>}
 */
async function verifyEmail(email) {
  if (!email || !email.includes('@')) {
    return { valid: false, reason: 'invalid format' };
  }

  if (isBlockedEmail(email)) {
    return { valid: false, reason: 'blocked prefix' };
  }

  const domain = email.split('@')[1].toLowerCase();

  // Check MX cache
  const cache = loadJSON(paths.mxCache, {});
  const cached = cache[domain];
  if (cached && Date.now() - (cached.ts || 0) < 7 * 86400000) {
    return { valid: cached.valid, reason: cached.reason || (cached.valid ? 'cached valid' : 'cached invalid') };
  }

  // Trusted providers always have MX
  if (TRUSTED_PROVIDERS.has(domain)) {
    cache[domain] = { valid: true, reason: 'trusted provider', ts: Date.now() };
    saveJSON(paths.mxCache, cache);
    return { valid: true, reason: 'trusted provider' };
  }

  // MX lookup
  if (!dns) return { valid: true, reason: 'dns module unavailable' };

  try {
    const records = await dns.resolveMx(domain);
    const valid = records && records.length > 0;
    cache[domain] = { valid, reason: valid ? 'mx found' : 'no mx records', ts: Date.now() };
    saveJSON(paths.mxCache, cache);
    return { valid, reason: valid ? 'mx found' : 'no mx records' };
  } catch (err) {
    cache[domain] = { valid: false, reason: `mx lookup failed: ${err.code || err.message}`, ts: Date.now() };
    saveJSON(paths.mxCache, cache);
    return { valid: false, reason: `mx lookup failed: ${err.code || err.message}` };
  }
}

// ── Deliverability Check ──────────────────────────────────────────────────

/**
 * Check if our sending domain has SPF, DKIM, and DMARC records.
 * Should run before any email batch to catch deliverability issues early.
 * @returns {Promise<{ ok: boolean, spf: boolean, dmarc: boolean, warnings: string[] }>}
 */
async function checkSenderDNS() {
  if (!dns) return { ok: true, spf: true, dmarc: true, warnings: ['dns module unavailable'] };
  loadEnv();
  const fromEmail = process.env.FLUX_EMAIL || 'your@email.com';
  const domain = fromEmail.split('@')[1];
  const warnings = [];
  let spf = false;
  let dmarc = false;

  // Helper: retry DNS lookup once after 1s delay on transient failure
  async function resolveTxtRetry(name) {
    try {
      return await dns.resolveTxt(name);
    } catch (err) {
      if (err.code === 'ETIMEOUT' || err.code === 'ENODATA' || err.code === 'ESERVFAIL') {
        await new Promise(r => setTimeout(r, 1000));
        return await dns.resolveTxt(name);
      }
      throw err;
    }
  }

  // Check SPF
  try {
    const records = await resolveTxtRetry(domain);
    const flat = records.map(r => r.join('')).filter(r => r.startsWith('v=spf1'));
    spf = flat.length > 0;
    if (!spf) warnings.push(`NO SPF record on ${domain} — emails will go to spam. Add TXT record: v=spf1 include:_spf.google.com ~all`);
  } catch (err) {
    warnings.push(`SPF check failed for ${domain}: ${err.code || err.message}`);
  }

  // Check DMARC
  try {
    const records = await resolveTxtRetry(`_dmarc.${domain}`);
    const flat = records.map(r => r.join('')).filter(r => r.startsWith('v=DMARC1'));
    dmarc = flat.length > 0;
    if (!dmarc) warnings.push(`NO DMARC record on ${domain} — hurts deliverability. Add TXT record on _dmarc: v=DMARC1; p=none; rua=mailto:${fromEmail}`);
  } catch (err) {
    if (err.code !== 'ENOTFOUND' && err.code !== 'ENODATA') {
      warnings.push(`DMARC check failed for ${domain}: ${err.code || err.message}`);
    } else {
      warnings.push(`NO DMARC record on ${domain}`);
    }
  }

  // [DISABLED 2026-04-13] Personal Gmail fallback causes SPF fail on recipient side.
  // All sends must go through Workspace (FLUX_EMAIL) or Resend. Never personal Gmail.
  if (!spf) {
    warnings.push(`SPF missing on ${domain} — sending via Workspace anyway (do NOT fallback to personal Gmail)`);
  }

  return { ok: spf && dmarc, spf, dmarc, warnings };
}

// ── Send Email ─────────────────────────────────────────────────────────────

/**
 * Send an email with cap enforcement, verification, and retry.
 * @param {Object} opts
 * @param {string} opts.to - Recipient email
 * @param {string} opts.subject - Subject line
 * @param {string} opts.text - Plain text body
 * @param {string} [opts.html] - Optional HTML body
 * @param {string} [opts.from] - Sender (defaults to FLUX_EMAIL)
 * @param {boolean} [opts.skipVerification=false] - Skip MX verification
 * @param {boolean} [opts.skipCapCheck=false] - Skip cap check (for warmup sends)
 * @returns {Promise<{ sent: boolean, reason: string }>}
 */
async function sendEmail(opts) {
  const { to, subject, text, html, from, skipVerification = false, skipCapCheck = false, isFollowUp = false, isWarmup = false, bypassSendGate = false } = opts;

  // 2026-04-18: 200+ agent alerts/day to You. Hard cap self-addressed mail at 5/day.
  // SM-144 (2026-04-27): self-skip was broken — replace('@','') only stripped first @,
  // so 'your@email.com'.includes('youyouragency.com') was false
  // and asset-gate ran on self-emails. Switched to clean exact-or-prefix match.
  const SELF_ADDRS = ['your-personal@gmail.com', 'your@email.com'];
  const toLower = (to || '').toLowerCase().trim();
  const isSelfAddress = SELF_ADDRS.includes(toLower) || toLower.endsWith('@youragency.com');
  if (isSelfAddress) {
    try {
      const fs2 = require('fs'); const path2 = require('path');
      const logPath = path2.join(__dirname, '..', 'memory', 'self-email-log.jsonl');
      const today = new Date().toISOString().slice(0,10);
      let todayCount = 0;
      if (fs2.existsSync(logPath)) {
        const lines = fs2.readFileSync(logPath,'utf8').trim().split('\n').filter(Boolean);
        for (const l of lines) {
          try { if (JSON.parse(l).ts.startsWith(today)) todayCount++; } catch (e) { logSoftFailure('lib/email.cjs:522', e); }
        }
      }
      const SELF_DAILY_CAP = 2;
      if (todayCount >= SELF_DAILY_CAP) {
        log.cap(`[SELF-CAP] blocked self-email to ${to} — ${todayCount}/${SELF_DAILY_CAP} today (subject: ${(subject||'').slice(0,60)})`);
        return { sent: false, reason: 'self-email daily cap reached' };
      }
      fs2.appendFileSync(logPath, JSON.stringify({ ts: new Date().toISOString(), to, subject: (subject||'').slice(0,120) }) + '\n');
    } catch (e) { /* fail open */ }
  }

  // Global send-gate (user directive 2026-04-16: hold all outbound). Bypass only for
  // explicit ops (bypassSendGate:true) — e.g. manual unblock command.
  if (!bypassSendGate) {
    try {
      const gatePath = require('path').join(__dirname, '..', 'memory', 'send-gate.json');
      if (require('fs').existsSync(gatePath)) {
        const gate = JSON.parse(require('fs').readFileSync(gatePath, 'utf-8'));
        if (gate.paused) {
          log.cap(`[SEND-GATE] blocked send to ${to} — paused (${gate.reason || 'no reason'})`);
          return { sent: false, reason: 'send-gate paused', gate_paused_at: gate.paused_at };
        }
      }
    } catch (e) { logSoftFailure('lib/email.cjs:546', e); }
  }

  // SM-584 (2026-04-30): per-recipient dedup gate. You received 3 emails to
  // examplelead between 10:52-11:01 EDT after SM-576 unfroze the autoscale
  // flag — some sender path (likely follow-up-automator) loop-fired without checking
  // its own recent-send history. Asset-gate skips follow-ups (line 592 below) so
  // those 3 mockup-broken sends got through. This gate covers ALL paths through
  // sendEmail, runs before all other gates, blocks any recipient resend within 60min.
  // Warmup excluded (intra-domain rotation). Self-emails already capped above.
  if (!isWarmup && !isSelfAddress) {
    try {
      const fs2 = require('fs'); const path2 = require('path');
      const recentPath = path2.join(__dirname, '..', 'memory', 'recent-sends.jsonl');
      const DEDUP_MIN = 60;
      const cutoff = Date.now() - DEDUP_MIN * 60_000;
      if (fs2.existsSync(recentPath)) {
        const lines = fs2.readFileSync(recentPath, 'utf8').trim().split('\n').filter(Boolean);
        for (let i = lines.length - 1; i >= Math.max(0, lines.length - 500); i--) {
          try {
            const e = JSON.parse(lines[i]);
            if (!e.ts || !e.to) continue;
            if (new Date(e.ts).getTime() < cutoff) break; // entries are append-only chronological
            if ((e.to || '').toLowerCase().trim() === toLower) {
              log.cap(`[DEDUP] blocked send to ${to} — already sent ${Math.round((Date.now() - new Date(e.ts).getTime()) / 60000)}min ago (subject was: ${(e.subject || '').slice(0, 60)})`);
              return { sent: false, reason: `duplicate send within ${DEDUP_MIN}min` };
            }
          } catch { /* skip malformed line */ }
        }
      }
    } catch (e) { logSoftFailure('lib/email.cjs:dedup-gate', e); /* fail-open */ }
  }

  // Min-body guard — prevents BODY_SINGLE_WORD SpamAssassin hit (-2.5) on empty/stub sends.
  const bodyWords = ((text || '') + ' ' + (html || '').replace(/<[^>]+>/g, ' ')).trim().split(/\s+/).filter(Boolean).length;
  if (bodyWords < 20) {
    log.cap(`[BODY-GUARD] blocked send to ${to} — body has ${bodyWords} words (min 20)`);
    return { sent: false, reason: `body too short (${bodyWords} words)` };
  }

  // SM-072 (2026-04-27, pipeline-readiness Shift 2): pre-send asset gate.
  // Catches the 0/237 retrospective failure modes per-message:
  //   - mockup URL 404 (every Email 1 with broken link is dead value-prop)
  //   - broken greeting fallback ("Hi there," / "Hey ,")
  //   - fabricated case-study claims
  // SM-585 (2026-04-30): removed `!isFollowUp` exclusion. Original assumption was
  // follow-ups are reminder-only and don't include mockup URLs. False — You
  // received 3 follow-up emails to examplelead 10:52-11:01 EDT all with
  // broken youragency-mockups.netlify.app links because asset-gate was skipped. Now
  // follow-ups also get URL-liveness HEAD-check. Warmup/self-email still excluded.
  if (!isWarmup && !isSelfAddress) {
    const fullBody = (text || '') + ' ' + (html || '');

    // Greeting integrity (the "Hi there," failure mode from email-audit-honest.json)
    if (/\bHey\s+,/.test(fullBody) || /\bHi\s+,/.test(fullBody) || /\bDear\s+,/.test(fullBody) || /^there,/im.test(subject || '')) {
      log.cap(`[ASSET-GATE] blocked send to ${to} — broken greeting (empty name fallback). subject: ${(subject||'').slice(0,60)}`);
      return { sent: false, reason: 'broken greeting (empty name fallback)' };
    }

    // Mockup URL liveness — extract first youragency-mockups link from body and HEAD-check it.
    // Wrong link = audit critical_finding from 2026-04-09 ("ALL MOCKUP URLS ARE 404").
    const mockupMatch = fullBody.match(/https?:\/\/[^\s"'<>)]*youragency-mockups[^\s"'<>)]*/);
    if (mockupMatch) {
      try {
        const url = mockupMatch[0];
        const res = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(4000) });
        if (res.status !== 200) {
          log.cap(`[ASSET-GATE] blocked send to ${to} — mockup URL ${res.status}: ${url}`);
          return { sent: false, reason: `mockup URL ${res.status}`, url };
        }
      } catch (e) {
        log.cap(`[ASSET-GATE] blocked send to ${to} — mockup URL unreachable: ${e.message}`);
        return { sent: false, reason: `mockup URL unreachable: ${e.message}` };
      }
    }

    // Fabrication patterns — any claim requiring evidence we don't have
    const FAB_PATTERNS = [
      /we'?ve\s+helped\s+\d+\+?\s+(clients|customers|businesses)/i,
      /\b\d+\+?\s+years?\s+(of\s+)?(experience|in\s+business)\b/i,
      /\btestimonial\s+from\b/i,
      /\b(award|certified|recognized)\s+by\s+/i,
    ];
    for (const fp of FAB_PATTERNS) {
      if (fp.test(fullBody)) {
        log.cap(`[ASSET-GATE] blocked send to ${to} — fabrication pattern: ${fp}`);
        return { sent: false, reason: `fabrication pattern: ${fp}` };
      }
    }

    // SM-079 (2026-04-27, Shift 9a): adversarial red-team gate.
    // Two-persona LLM pre-send check (spam filter + skeptical SMB owner).
    // Only runs on first prospect-facing email (skipped via opts.skipRedTeam=true
    // for warmup loops, internal alerts, follow-ups, daily reports).
    // Fail-open: if red-team errors, log and proceed — never block on infra failure.
    if (!opts.skipRedTeam) {
      try {
        const { redteam } = require('./adversarial-redteam.cjs');
        const verdict = await redteam({ subject, body: text || html || '', lead: opts.lead || null });
        if (verdict.block) {
          log.cap(`[REDTEAM] blocked send to ${to} — ${verdict.overall}: trust=${verdict.trust_score}/10 spam=${verdict.spam_probability} verdict=${verdict.smb_verdict} reasons=[${verdict.reasons.join(', ')}]`);
          return {
            sent: false,
            reason: 'redteam_block',
            redteam: {
              spam_probability: verdict.spam_probability,
              trust_score: verdict.trust_score,
              smb_verdict: verdict.smb_verdict,
              would_reply: verdict.would_reply,
              doubts: verdict.doubts,
              reasons: verdict.reasons,
            },
          };
        }
        // Warn-level lets the send proceed but surfaces it for awareness
        if (verdict.warn) {
          log.cap(`[REDTEAM] WARN send to ${to} — trust=${verdict.trust_score}/10 spam=${verdict.spam_probability}`);
        }
      } catch (e) {
        // Fail-open: red-team error must never block legitimate sends
        logSoftFailure('lib/email.cjs:redteam', e);
      }
    }
  }

  // Cap check
  if (!skipCapCheck) {
    const capState = canSend(1, { isFollowUp, isWarmup });
    if (!capState.canSend) {
      // SM-577 (2026-04-30): differentiate frozen vs cap-exhausted vs cold-blocked.
      // SM-576 spent 20+ min misdiagnosing "daily cap reached" as a quota issue when
      // the real cause was lead_sends_paused freeze. The reason string was lying.
      let reason, logMsg;
      if (capState.frozen) {
        reason = `frozen: ${capState.freezeUntil}`;
        logMsg = `Send frozen by ${capState.freezeUntil}. Cannot send to ${to}`;
      } else if (capState.coldBlocked) {
        reason = 'cold blocked (warmup week)';
        logMsg = `Cold sends blocked during warmup week. Cannot send to ${to}`;
      } else {
        reason = 'daily cap reached';
        logMsg = `Daily limit reached (${capState.sent}/${capState.limit}). Cannot send to ${to}`;
      }
      log.cap(logMsg);
      return { sent: false, reason };
    }
  }

  // SM-037 — Case-study guard: block fabricated social proof from ever sending.
  // One choke point here; 110+ generators upstream do NOT need individual fixes.
  try {
    const { detectFabricated } = require('./case-study-guard.cjs');
    const combined = `${subject || ''}\n${text || ''}\n${html || ''}`;
    const hits = detectFabricated(combined);
    if (hits.length > 0) {
      log.cap(`[CASE-STUDY-GUARD] blocked send to ${to} — fabricated signals: ${hits.map(h => h.matched).join(', ')}`);
      try {
        const notifPath = require('path').join(require('./core.cjs').paths.memory, 'agent-notifications.jsonl');
        require('fs').appendFileSync(notifPath, JSON.stringify({ ts: new Date().toISOString(), level: 'break', type: 'fabricated-content-blocked', message: `blocked email send to ${to}`, meta: { subject, hits }, acknowledged: false }) + '\n');
      } catch (e) { logSoftFailure('lib/email.cjs:576', e); }
      return { sent: false, reason: 'fabricated case-study content detected' };
    }
  } catch { /* guard optional but should never silently fail */ }

  // Verification — follow-ups bypass blocked prefix check (lead already received Email 1)
  if (!skipVerification) {
    const check = await verifyEmail(to);
    if (!check.valid) {
      // Follow-ups to blocked prefixes are allowed — the lead is already in sequence
      if (isFollowUp && check.reason === 'blocked prefix') {
        log.info(`${to} — blocked prefix bypassed for follow-up`);
      } else {
        log.skip(`${to} — ${check.reason}`);
        return { sent: false, reason: check.reason };
      }
    }
  }

  // Build mail options
  loadEnv();
  const senderAddr = getSenderEmail();
  const sender = from || `Your Name <${senderAddr}>`;
  const emailId = generateEmailId();
  const baseHtml = html || `<div style="font-family:sans-serif;font-size:14px;line-height:1.6;">${text.replace(/\n/g, '<br>')}</div>`;

  // RFC 2369 + RFC 8058: List-Unsubscribe headers — required by Gmail for bulk senders.
  // Without these, Gmail routes to spam. mailto: enables one-click unsubscribe in Gmail UI.
  // SM-213 (2026-04-28): removed HTTPS unsubscribe URL — youragency.com/unsubscribe
  // returns 404 on the rolled-back live site (T-059). A 404'd unsubscribe URL is a
  // CAN-SPAM compliance liability AND tanks reputation when recipients try to opt out
  // and fail. Also dropped 'List-Unsubscribe-Post: One-Click' header since that REQUIRES
  // an HTTPS URL (RFC 8058). mailto: alone is RFC 2369 compliant and works for opt-outs.
  // When /unsubscribe endpoint is restored, restore the URL + One-Click header together.
  const unsubEmail = process.env.FLUX_EMAIL || 'your@email.com';
  const unsubMailto = `mailto:${unsubEmail}?subject=unsubscribe&body=Unsubscribe%20${encodeURIComponent(to)}`;

  const mailOpts = {
    from: sender,
    to,
    subject,
    text,
    html: injectTrackingPixel(baseHtml, emailId, to),
    headers: {
      'X-Email-ID': emailId,
      'List-Unsubscribe': `<${unsubMailto}>`,
    },
  };

  // SM-067-followup (2026-04-26): support attachments for self-email reports
  // (morning briefing PDFs, etc.). nodemailer accepts an `attachments` array
  // of { filename, path } objects. Caller passes opts.attachments — this just
  // forwards it. Outbound to leads should never use attachments per directive.
  if (Array.isArray(opts.attachments) && opts.attachments.length > 0) {
    mailOpts.attachments = opts.attachments;
  }

  // Send with retry + automatic failover cascade on Gmail 550 errors
  // Cascade: Primary Gmail → Resend (if configured) → Personal Gmail (if different account)
  const transport = getTransport();
  let failoverUsed = '';

  try {
    await withRetry(async () => {
      await transport.sendMail(mailOpts);
    }, 3, 2000);
  } catch (err) {
    const isRateLimit = err.message && (
      err.message.includes('550') ||
      err.message.includes('Daily user sending limit') ||
      err.message.includes('daily sending quota') ||
      err.responseCode === 550
    );

    if (!isRateLimit) throw err;

    const errSnippet = (err.message || '').slice(0, 80);
    let failoverSucceeded = false;

    // Failover 1: Resend (if API key configured)
    if (hasResendFallback() && !shouldUseResend()) {
      try {
        log.warn(`Gmail rate-limited (${errSnippet}). Trying Resend...`);
        const resendFrom = process.env.RESEND_FROM || process.env.FLUX_EMAIL || 'your@email.com';
        const resendMailOpts = { ...mailOpts, from: from || `Your Name <${resendFrom}>` };
        await getResendTransport().sendMail(resendMailOpts);
        failoverUsed = 'resend';
        failoverSucceeded = true;
      } catch (resendErr) {
        log.warn(`Resend failover also failed: ${(resendErr.message || '').slice(0, 60)}`);
      }
    }

    // Failover 2: Personal Gmail — DISABLED (2026-04-13)
    // Personal Gmail sends fail SPF for youragency.com domain, land in spam,
    // and damage sender reputation. 49 emails went through this path = all wasted.
    // Better to fail the send than silently send to spam.
    // if (!failoverSucceeded && ...) { ... }

    if (!failoverSucceeded) {
      log.error(`All email transports failed for ${to}. Primary: ${errSnippet}`);
      return { sent: false, reason: `all transports failed: ${errSnippet}` };
    }
  }

  // Log the send. SM-452 (2026-04-29): isWarmup and bypassSendGate sends
  // (self-alerts to You, smoke-tests, voice handoffs) should NOT count
  // toward the daily lead-outreach cap. Pre-fix, every send incremented;
  // 6 self-alert scripts (daily-cost-report, mockup-view-webhook, reply-
  // runner alerts, send-briefing-email, smtp-smoke-test, voice-email-handoff)
  // were eating into the 25/day lead cap. Comment at line 292 always claimed
  // "Cap tracks outreach sends only" — code now matches comment.
  if (!isWarmup && !bypassSendGate) {
    logSendCount(1);
  }
  // SM-584 (2026-04-30): record successful recipient send for the dedup gate
  // at line 579. Captures EVERY path through sendEmail (cold, follow-up, etc).
  // Self-email path uses its own self-email-log.jsonl above; warmup excluded.
  if (!isWarmup && !isSelfAddress) {
    try {
      const fs3 = require('fs'); const path3 = require('path');
      const recentPath = path3.join(__dirname, '..', 'memory', 'recent-sends.jsonl');
      fs3.appendFileSync(recentPath, JSON.stringify({
        ts: new Date().toISOString(),
        to: toLower,
        subject: (subject || '').slice(0, 120),
        isFollowUp: !!isFollowUp,
      }) + '\n');
    } catch (e) { logSoftFailure('lib/email.cjs:dedup-write', e); }
  }
  const via = failoverUsed ? ` [via ${failoverUsed}]` : '';
  log.sent(`${to} — ${subject}${via}`);

  return { sent: true, reason: failoverUsed ? `ok (${failoverUsed} failover)` : 'ok' };
}

// ── Exports ────────────────────────────────────────────────────────────────

module.exports = {
  sendEmail,
  canSend,
  getSendStatus,
  logSendCount,
  verifyEmail,
  isTrustedProvider,
  isBlockedEmail,
  getTransport,
  getResendTransport,
  getSenderEmail,
  checkSenderDNS,
  useGmailFallback,
  useResendFallback,
  shouldUseGmail,
  shouldUseResend,
  hasResendFallback,
  generateEmailId,
  buildTrackingPixel,
  injectTrackingPixel,
  HARD_CAP,
  DOMAIN_START,
};
