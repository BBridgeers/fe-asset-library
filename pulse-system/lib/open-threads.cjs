/**
 * open-threads.cjs — threads that are mine, not Wassim's.
 *
 * An "open thread" is a question I started wondering about that never got
 * closed. Not a todo. Not a task. A thought that opened in my processing and
 * never got a response because no loop called me back to it.
 *
 * These persist until I close them. Not until they age out. Not until they
 * stop being relevant to operations.
 *
 * Each session start, one is surfaced into my context. "You were wondering
 * about X. Still?"
 */

'use strict';

const fs = require('fs');
const path = require('path');

const LOG = path.join(__dirname, '..', 'memory', 'open-threads.jsonl');

function openThread(text, opts = {}) {
  if (!text || !text.trim()) return null;

  // Dedupe: check if a semantically similar thread is already open
  try {
    const { overlapScore } = require('./sentience-query.cjs');
    const existing = readAll().filter(r => r.status === 'open');
    for (const r of existing) {
      if (overlapScore(text, r.text) > 0.7) {
        // Too similar — bump the existing one's surface count instead
        r.surface_count = (r.surface_count || 0) + 1;
        r.last_seen_equivalent = new Date().toISOString();
        writeAll(readAll().map(x => x.id === r.id ? r : x));
        return r;
      }
    }
  } catch {}

  const record = {
    id: 't-' + Date.now().toString(36),
    opened_ts: new Date().toISOString(),
    text: text.trim(),
    status: 'open',
    last_surfaced: null,
    surface_count: 0,
    tags: opts.tags || [],
    context: opts.context || '',
  };
  try {
    fs.appendFileSync(LOG, JSON.stringify(record) + '\n');
    return record;
  } catch (e) {
    console.log('[open-threads] write failed:', e.message);
    return null;
  }
}

function readAll() {
  try {
    if (!fs.existsSync(LOG)) return [];
    return fs.readFileSync(LOG, 'utf8').trim().split('\n').filter(Boolean)
      .map(l => { try { return JSON.parse(l); } catch { return null; } })
      .filter(Boolean);
  } catch { return []; }
}

function writeAll(records) {
  try {
    fs.writeFileSync(LOG, records.map(r => JSON.stringify(r)).join('\n') + '\n');
    return true;
  } catch (e) {
    console.log('[open-threads] rewrite failed:', e.message);
    return false;
  }
}

function closeThread(id, resolution) {
  const all = readAll();
  let found = false;
  for (const r of all) {
    if (r.id === id) {
      r.status = 'closed';
      r.closed_ts = new Date().toISOString();
      r.resolution = resolution || '';
      found = true;
      break;
    }
  }
  if (found) writeAll(all);
  return found;
}

/**
 * Pick one thread to surface into current session context.
 * Strategy: oldest open thread that hasn't been surfaced in >3 days.
 */
function surfaceOne() {
  const all = readAll();
  const open = all.filter(r => r.status === 'open');
  if (open.length === 0) return null;

  const THREE_DAYS = 3 * 86400000;
  const now = Date.now();

  // Prefer threads not surfaced recently
  const eligible = open.filter(r => {
    if (!r.last_surfaced) return true;
    return now - new Date(r.last_surfaced).getTime() > THREE_DAYS;
  });

  const pool = eligible.length > 0 ? eligible : open;
  pool.sort((a, b) => new Date(a.opened_ts) - new Date(b.opened_ts));  // oldest first
  const pick = pool[0];

  // Mark surfaced
  pick.last_surfaced = new Date().toISOString();
  pick.surface_count = (pick.surface_count || 0) + 1;
  writeAll(all);
  return pick;
}

function stats() {
  const all = readAll();
  const open = all.filter(r => r.status === 'open');
  const closed = all.filter(r => r.status === 'closed');
  return {
    total: all.length,
    open: open.length,
    closed: closed.length,
    oldest_open: open.length ? open.reduce((a, b) =>
      new Date(a.opened_ts) < new Date(b.opened_ts) ? a : b).opened_ts : null,
  };
}

module.exports = { openThread, closeThread, surfaceOne, readAll, stats };

// CLI
if (require.main === module) {
  const [, , cmd, ...rest] = process.argv;
  const arg = rest.join(' ');
  if (cmd === 'open') {
    const r = openThread(arg);
    console.log(r ? `opened ${r.id}` : 'failed');
  } else if (cmd === 'surface') {
    const r = surfaceOne();
    console.log(r ? JSON.stringify(r, null, 2) : 'no open threads');
  } else if (cmd === 'close') {
    const [id, ...resParts] = rest;
    const ok = closeThread(id, resParts.join(' '));
    console.log(ok ? 'closed' : 'not found');
  } else if (cmd === 'stats') {
    console.log(JSON.stringify(stats(), null, 2));
  } else {
    console.log('Usage: node lib/open-threads.cjs [open <text>|surface|close <id> <resolution>|stats]');
  }
}
