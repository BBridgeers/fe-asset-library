/**
 * lib/core.cjs — Foundation module for all YourAgency scripts
 *
 * Provides: env loading, JSON I/O (atomic), logging, structured errors,
 * retry with backoff, CLI parsing, path registry, and session helpers.
 *
 * Usage: const { loadEnv, loadJSON, saveJSON, log, paths, FluxError, withRetry, runScript } = require('../lib/core.cjs');
 */

'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { logSoftFailure } = require('./soft-failure.cjs');

// ── Path Registry ──────────────────────────────────────────────────────────
const ROOT = path.resolve(__dirname, '..');
const SCRIPTS = path.join(ROOT, 'scripts');
const MEMORY = path.join(ROOT, 'memory');

const paths = {
  root: ROOT,
  youragency: ROOT,
  scripts: SCRIPTS,
  memory: MEMORY,
  env: path.join(ROOT, '.env'),
  tracker: path.join(SCRIPTS, 'outreach-tracker.json'),
  sentLog: path.join(SCRIPTS, 'outreach-sent-log.json'),
  mockupSentLog: path.join(SCRIPTS, 'mockup-sent-log.json'),
  mockupBatchQueue: path.join(SCRIPTS, 'mockup-batch-queue.json'),
  todayBatch: path.join(SCRIPTS, 'today-send-batch.json'),
  tomorrowBatch: path.join(SCRIPTS, 'tomorrow-send-batch.json'),
  warmupState: path.join(SCRIPTS, 'email-warmup-state.json'),
  bouncedEmails: path.join(SCRIPTS, 'bounced-emails.json'),
  mxCache: path.join(SCRIPTS, 'mx-cache.json'),
  industryTemplates: path.join(SCRIPTS, 'industry-email-templates.json'),
  replyTemplates: path.join(SCRIPTS, 'reply-templates.json'),
  emailCapState: path.join(MEMORY, 'email-cap.json'),
  sessionLog: path.join(MEMORY, 'session-log.jsonl'),
  actionLog: path.join(MEMORY, 'action-log.json'),
  stateJson: path.join(MEMORY, 'state.json'),
  innerLog: path.join(MEMORY, 'inner-log.md'),
  learnings: path.join(MEMORY, 'learnings.md'),
  tensions: path.join(MEMORY, 'tensions.md'),
  routingLog: path.join(MEMORY, 'routing-log.jsonl'),
  usageLog: path.join(MEMORY, 'llm-usage.jsonl'),
  cronRegistry: path.join(MEMORY, 'cron-registry.json'),
  activationRegistry: path.join(MEMORY, 'activation-registry.json'),
  renewalLog: path.join(MEMORY, 'renewal-log.md'),
  crm: SCRIPTS,  // sequence-log.json, ab-test-log.json live in scripts/
  clients: path.join(ROOT, 'clients'),
  clientsJson: path.join(MEMORY, 'clients.json'),
  clientHealth: path.join(MEMORY, 'client-health.json'),
  projectTemplates: path.join(ROOT, 'templates', 'projects'),
};

// ── Environment ────────────────────────────────────────────────────────────

let envLoaded = false;

/**
 * Load .env file into process.env. Idempotent.
 * @returns {void}
 */
function loadEnv() {
  if (envLoaded) return;
  const envPath = paths.env;
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const k = line.slice(0, eq).trim();
    let v = line.slice(eq + 1);
    // SM-409 (2026-04-29): strip inline ` #...` comments. Pre-fix, .env had
    // GEMMA_MODEL=qwen3:32b              # back-compat alias for any caller...
    // and loadEnv read the full string including the comment as the model
    // name. route() then returned model='qwen3:32b              # back-compat...'
    // which Ollama can't resolve. Now: standard dotenv behavior — ' #' splits
    // value from comment. Quoted values preserve # via simple quote-detection.
    if (!/^["']/.test(v.trim())) {
      const hashIdx = v.indexOf(' #');
      if (hashIdx !== -1) v = v.slice(0, hashIdx);
    }
    v = v.trim();
    // Strip surrounding quotes if present
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    if (k && !process.env[k]) process.env[k] = v;
  }
  envLoaded = true;
}

// ── JSON I/O (atomic writes) ───────────────────────────────────────────────

/**
 * Load and parse a JSON file. Returns fallback on any error.
 * @param {string} filepath - Absolute path to JSON file
 * @param {*} [fallback=null] - Value to return on error
 * @returns {*} Parsed JSON or fallback
 */
function loadJSON(filepath, fallback = null) {
  try {
    return JSON.parse(fs.readFileSync(filepath, 'utf8'));
  } catch {
    return fallback;
  }
}

/**
 * Atomically write JSON to file (write .tmp then rename).
 * @param {string} filepath - Absolute path
 * @param {*} data - Data to serialize
 */
function saveJSON(filepath, data) {
  const dir = path.dirname(filepath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmp = filepath + '.tmp.' + crypto.randomBytes(4).toString('hex');
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  try {
    fs.renameSync(tmp, filepath);
  } catch {
    // OneDrive can lock tmp rename — direct write fallback
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
    try { fs.unlinkSync(tmp); } catch (e) { logSoftFailure('lib/core.cjs:112', e); }
  }
}

/**
 * Ensure a directory exists.
 * @param {string} dirpath
 */
function ensureDir(dirpath) {
  if (!fs.existsSync(dirpath)) fs.mkdirSync(dirpath, { recursive: true });
}

// ── Logging ────────────────────────────────────────────────────────────────

const COLORS = {
  reset: '\x1b[0m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m',
  blue: '\x1b[34m',
};

function ts() {
  return new Date().toISOString().slice(11, 19);
}

// ── LangSmith trace hook (lazy-loaded to avoid circular deps) ──
let _langsmith = null;
function trace(type, msg) {
  try {
    if (!_langsmith) _langsmith = require('./langsmith.cjs');
    // Fire-and-forget — never block execution for logging
    _langsmith.logAction(msg.slice(0, 200), { type, result: type === 'error' || type === 'warn' ? 'failure' : 'success' }).catch(() => {});
  } catch (e) { logSoftFailure('lib/core.cjs:148', e); } // langsmith module not available — silent
}

const log = {
  /** @param {string} msg */
  info(msg)  { console.log(`${COLORS.dim}[${ts()}]${COLORS.reset} ${msg}`); },
  /** @param {string} msg */
  ok(msg)    { console.log(`${COLORS.green}[${ts()}] OK${COLORS.reset} ${msg}`); trace('operational', msg); },
  /** @param {string} msg */
  warn(msg)  { console.log(`${COLORS.yellow}[${ts()}] WARN${COLORS.reset} ${msg}`); trace('warn', msg); },
  /** @param {string} msg */
  error(msg) { console.error(`${COLORS.red}[${ts()}] ERROR${COLORS.reset} ${msg}`); trace('error', msg); },
  /** @param {string} msg */
  sent(msg)  { console.log(`${COLORS.cyan}[${ts()}] SENT${COLORS.reset} ${msg}`); trace('sent', msg); },
  /** @param {string} msg */
  skip(msg)  { console.log(`${COLORS.dim}[${ts()}] SKIP${COLORS.reset} ${msg}`); },
  /** @param {string} msg */
  cap(msg)   { console.log(`${COLORS.magenta}[${ts()}] CAP${COLORS.reset} ${msg}`); trace('cap', msg); },
  /** @param {string} msg */
  dry(msg)   { console.log(`${COLORS.blue}[${ts()}] DRY${COLORS.reset} ${msg}`); },
};

// ── Structured Errors ──────────────────────────────────────────────────────

class FluxError extends Error {
  /**
   * @param {string} code - Machine-readable code (EMAIL_FAILED, SAVE_FAILED, etc.)
   * @param {string} message - Human-readable message
   * @param {Object} [context={}] - Additional context
   */
  constructor(code, message, context = {}) {
    super(message);
    this.name = 'FluxError';
    this.code = code;
    this.context = context;
  }
}

// ── Retry with Backoff ─────────────────────────────────────────────────────

/**
 * Retry an async function with exponential backoff + jitter.
 * @param {Function} fn - Async function to retry
 * @param {number} [maxAttempts=3] - Max attempts
 * @param {number} [baseDelay=1000] - Base delay in ms
 * @returns {Promise<*>} Result of fn
 */
// SM-373 (2026-04-29): non-retryable error classifier. Pre-fix, withRetry
// blindly retried on every error including 401/403/422 and Anthropic
// "Monthly usage hard limit exceeded" (31 of last 2000 langsmith actions
// hit this — each burning 3 retries against an already-blown monthly cap
// before failing). Quota/auth/validation errors don't self-resolve in 1-2s.
function isNonRetryable(err) {
  const msg = (err && err.message) || '';
  // Anthropic's quota-exceeded shape (also covers other "hard limit" wording).
  if (/hard\s+limit\s+exceeded/i.test(msg)) return true;
  if (/platform-feature-disabled/i.test(msg)) return true;
  // HTTP 4xx that isn't 408/429 (request-timeout/rate-limit are still transient).
  const m = msg.match(/HTTP\s+(\d{3})/i);
  if (m) {
    const code = parseInt(m[1], 10);
    if (code === 401 || code === 403 || code === 404 || code === 422) return true;
  }
  return false;
}

async function withRetry(fn, maxAttempts = 3, baseDelay = 1000) {
  let lastErr;
  let attemptsUsed = 0;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    attemptsUsed = attempt;
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (isNonRetryable(err)) break;  // SM-373: fail-fast on quota/auth/validation
      if (attempt === maxAttempts) break;
      const jitter = Math.random() * 500;
      const delay = baseDelay * Math.pow(2, attempt - 1) + jitter;
      await new Promise(r => setTimeout(r, delay));
    }
  }
  throw new FluxError('RETRY_EXHAUSTED', `Failed after ${attemptsUsed} attempt(s): ${lastErr.message}`, {
    originalError: lastErr.message,
    attempts: attemptsUsed,
  });
}

// ── Utility Functions ─────────────────────────────────────────────────────

function withTimeout(promise, ms, label = 'operation') {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new FluxError('TIMEOUT', `${label} timed out after ${ms}ms`)), ms);
    promise.then(
      val => { clearTimeout(timer); resolve(val); },
      err => { clearTimeout(timer); reject(err); }
    );
  });
}

function memoize(fn) {
  const cache = new Map();
  return function (key) {
    if (cache.has(key)) return cache.get(key);
    const result = fn.call(this, key);
    cache.set(key, result);
    return result;
  };
}

async function sequential(items, fn) {
  const results = [];
  for (const item of items) results.push(await fn(item));
  return results;
}

function daysSince(dateStr) {
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
}

// ── CLI Parsing ────────────────────────────────────────────────────────────

/**
 * Parse process.argv into a structured object.
 * @returns {{ flags: Set<string>, args: Object<string,string>, positional: string[] }}
 */
function parseArgs() {
  const flags = new Set();
  const args = {};
  const positional = [];

  for (let i = 2; i < process.argv.length; i++) {
    const arg = process.argv[i];
    if (arg.startsWith('--')) {
      const eq = arg.indexOf('=');
      if (eq !== -1) {
        args[arg.slice(2, eq)] = arg.slice(eq + 1);
      } else if (process.argv[i + 1] && !process.argv[i + 1].startsWith('--')) {
        args[arg.slice(2)] = process.argv[++i];
      } else {
        flags.add(arg.slice(2));
      }
    } else {
      positional.push(arg);
    }
  }

  return { flags, args, positional };
}

// ── Script Runner ──────────────────────────────────────────────────────────

/**
 * Wrap a script's main function with env loading, dry-run support, and error handling.
 * @param {string} name - Script name for logging
 * @param {Function} mainFn - Async main function. Receives { isDryRun, flags, args, positional }
 */
async function runScript(name, mainFn) {
  loadEnv();
  const { flags, args: cliArgs, positional } = parseArgs();
  const isDryRun = flags.has('dry-run');

  if (isDryRun) log.dry(`${name} — dry run mode`);

  try {
    await mainFn({ isDryRun, flags, args: cliArgs, positional });
  } catch (err) {
    if (err instanceof FluxError) {
      log.error(`[${err.code}] ${err.message}`);
      if (Object.keys(err.context).length) {
        log.error(`  Context: ${JSON.stringify(err.context)}`);
      }
    } else {
      log.error(`${name} crashed: ${err.message}`);
    }
    process.exitCode = 1;
  }
}

// ── Date Helpers ───────────────────────────────────────────────────────────

/** @returns {string} YYYY-MM-DD */
function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

/** @returns {number} 0-23 UTC hour */
function getCurrentHour() {
  return new Date().getUTCHours();
}

// ── Exports ────────────────────────────────────────────────────────────────

module.exports = {
  paths,
  loadEnv,
  loadJSON,
  saveJSON,
  ensureDir,
  log,
  FluxError,
  withRetry,
  withTimeout,
  memoize,
  sequential,
  daysSince,
  parseArgs,
  runScript,
  getTodayDate,
  getCurrentHour,
  today: getTodayDate,
};
