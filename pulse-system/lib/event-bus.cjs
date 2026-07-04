/**
 * lib/event-bus.cjs — JSONL event logging + error classification (from Archon patterns)
 *
 * Every agent action gets logged as a structured JSONL event.
 * Events are classified by severity (FATAL/TRANSIENT/INFO/SUCCESS).
 * Downstream systems (prediction engine, behavioral feedback) consume these events.
 *
 * Usage:
 *   const { emit, classify, EventType } = require('./event-bus.cjs');
 *   emit('lead.scored', { lead: 'Summit Dental', score: 87 });
 *   emit('email.sent', { to: 'bob@example.com', template: 'email2' });
 *   emit('email.bounced', { to: 'bad@example.com', reason: 'MX fail' }, 'TRANSIENT');
 */

'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const EVENTS_DIR = path.resolve(__dirname, '..', 'memory');
const EVENTS_FILE = path.join(EVENTS_DIR, 'events.jsonl');

// ── Error Classification (from Archon) ───────────────────────────

const Severity = {
  FATAL: 'FATAL',         // Config, auth, missing files — don't retry
  TRANSIENT: 'TRANSIENT', // Network, timeout, rate limit — retry with backoff
  INFO: 'INFO',           // Normal operation
  SUCCESS: 'SUCCESS',     // Task completed
};

/**
 * Classify an error into FATAL or TRANSIENT.
 * @param {Error} err
 * @returns {'FATAL'|'TRANSIENT'}
 */
function classify(err) {
  const msg = (err.message || '').toLowerCase();
  const code = err.code || '';

  // FATAL — don't retry these
  if (code === 'NO_TEMPLATES' || code === 'INVALID_CONFIG') return Severity.FATAL;
  if (msg.includes('api key') || msg.includes('unauthorized') || msg.includes('forbidden')) return Severity.FATAL;
  if (msg.includes('enoent') && !msg.includes('tmp')) return Severity.FATAL;

  // TRANSIENT — retry these
  if (msg.includes('timeout') || msg.includes('econnreset') || msg.includes('econnrefused')) return Severity.TRANSIENT;
  if (msg.includes('rate limit') || msg.includes('429') || msg.includes('503')) return Severity.TRANSIENT;
  if (msg.includes('socket hang up') || msg.includes('network')) return Severity.TRANSIENT;
  if (code === 'RETRY_EXHAUSTED') return Severity.TRANSIENT;

  return Severity.TRANSIENT; // Default to retryable
}

// ── Event Emission ───────────────────────────────────────────────

/**
 * Emit a structured event to the JSONL log.
 * @param {string} type - Dotted event type (e.g. 'email.sent', 'lead.scored', 'cycle.started')
 * @param {Object} [data={}] - Event payload
 * @param {string} [severity='INFO'] - FATAL|TRANSIENT|INFO|SUCCESS
 */
function emit(type, data = {}, severity = Severity.INFO) {
  const event = {
    id: crypto.randomBytes(6).toString('hex'),
    ts: new Date().toISOString(),
    type,
    severity,
    ...data,
  };

  try {
    if (!fs.existsSync(EVENTS_DIR)) fs.mkdirSync(EVENTS_DIR, { recursive: true });
    fs.appendFileSync(EVENTS_FILE, JSON.stringify(event) + '\n');
  } catch {
    // Never crash on logging failure (from claude-mem graceful degradation pattern)
  }

  return event;
}

/**
 * Emit an error event with auto-classification.
 * @param {string} type - Event type
 * @param {Error} err - The error
 * @param {Object} [context={}] - Additional context
 */
function emitError(type, err, context = {}) {
  const severity = classify(err);
  return emit(type, {
    error: err.message,
    code: err.code || null,
    severity,
    ...context,
  }, severity);
}

/**
 * Read recent events (last N).
 * @param {number} [limit=50]
 * @param {string} [typeFilter] - Optional type prefix filter (e.g. 'email.')
 * @returns {Object[]}
 */
function recent(limit = 50, typeFilter) {
  try {
    const lines = fs.readFileSync(EVENTS_FILE, 'utf8').trim().split('\n');
    let events = lines.slice(-limit).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
    if (typeFilter) events = events.filter(e => e.type.startsWith(typeFilter));
    return events;
  } catch {
    return [];
  }
}

/**
 * Count events by type in the last N hours.
 * @param {number} [hours=24]
 * @returns {Object<string, number>}
 */
function countByType(hours = 24) {
  const cutoff = new Date(Date.now() - hours * 3600000).toISOString();
  const events = recent(5000);
  const counts = {};
  for (const e of events) {
    if (e.ts < cutoff) continue;
    counts[e.type] = (counts[e.type] || 0) + 1;
  }
  return counts;
}

// ── Content Dedup (from claude-mem) ──────────────────────────────

const _recentHashes = new Map(); // hash -> timestamp
const DEDUP_WINDOW_MS = 30000; // 30 seconds

/**
 * Check if content was already emitted recently (dedup).
 * @param {string} content - Content to hash
 * @returns {boolean} true if duplicate
 */
function isDuplicate(content) {
  const hash = crypto.createHash('sha256').update(content).digest('hex').slice(0, 16);
  const now = Date.now();

  // Clean old entries
  for (const [h, t] of _recentHashes) {
    if (now - t > DEDUP_WINDOW_MS) _recentHashes.delete(h);
  }

  if (_recentHashes.has(hash)) return true;
  _recentHashes.set(hash, now);
  return false;
}

module.exports = {
  emit,
  emitError,
  classify,
  recent,
  countByType,
  isDuplicate,
  Severity,
};
