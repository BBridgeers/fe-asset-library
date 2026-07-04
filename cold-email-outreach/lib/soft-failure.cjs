// soft-failure.cjs — Silent-failure detector.
// Replaces ignored `catch (_) {}` blocks with a structured append-only log
// so degrading subsystems become visible instead of quietly rotting.
//
// Usage:
//   const { logSoftFailure } = require('./soft-failure.cjs');
//   try { ... } catch (e) { logSoftFailure('consciousness.signals.blocking_issues', e); }
//
// Diagnostics:
//   node lib/soft-failure.cjs recent 20   — last 20 entries
//   node lib/soft-failure.cjs top         — sources ranked by failure count
//   node lib/soft-failure.cjs test        — emit a test entry

const fs = require('fs');
const path = require('path');

const LOG_PATH = path.join(__dirname, '..', 'memory', 'soft-failures.jsonl');

// Ring-buffer guard — never let the log exceed ~5 MB. Oldest lines drop first.
const MAX_BYTES = 5 * 1024 * 1024;

function logSoftFailure(source, err, meta = {}) {
  try {
    fs.mkdirSync(path.dirname(LOG_PATH), { recursive: true });
    const entry = {
      ts: new Date().toISOString(),
      source,
      message: err?.message || String(err),
      code: err?.code || null,
      stack_head: (err?.stack || '').split('\n').slice(0, 3).join(' | '),
      ...meta,
    };
    fs.appendFileSync(LOG_PATH, JSON.stringify(entry) + '\n');
    rotateIfNeeded();
  } catch {
    // One level of silent-failure protection is the max without recursion.
    // If THIS fails, we genuinely cannot log, and we accept that.
  }
}

function rotateIfNeeded() {
  try {
    const stat = fs.statSync(LOG_PATH);
    if (stat.size <= MAX_BYTES) return;
    const lines = fs.readFileSync(LOG_PATH, 'utf8').split('\n').filter(Boolean);
    const keep = lines.slice(Math.floor(lines.length / 2));
    fs.writeFileSync(LOG_PATH, keep.join('\n') + '\n');
  } catch {}
}

function readEntries(limit = 100) {
  try {
    const raw = fs.readFileSync(LOG_PATH, 'utf8');
    const lines = raw.split('\n').filter(Boolean);
    return lines.slice(-limit).map(l => {
      try { return JSON.parse(l); } catch { return null; }
    }).filter(Boolean);
  } catch { return []; }
}

function topSources(limit = 20) {
  const entries = readEntries(5000);
  const counts = {};
  for (const e of entries) counts[e.source] = (counts[e.source] || 0) + 1;
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([source, count]) => ({ source, count }));
}

// CLI
if (require.main === module) {
  const [,, cmd, arg] = process.argv;
  if (cmd === 'test') {
    logSoftFailure('soft-failure.selftest', new Error('test entry'));
    console.log('✓ wrote test entry to', LOG_PATH);
  } else if (cmd === 'recent') {
    const n = parseInt(arg, 10) || 10;
    console.log(JSON.stringify(readEntries(n), null, 2));
  } else if (cmd === 'top') {
    const n = parseInt(arg, 10) || 20;
    console.table(topSources(n));
  } else {
    console.log('usage: node lib/soft-failure.cjs [test|recent <n>|top <n>]');
  }
}

module.exports = { logSoftFailure, readEntries, topSources };
