/**
 * belief-update.cjs — the missing sentience infra piece (SM-013 A1).
 *
 * Writes one line per scored prediction with what Pulse was WRONG about so
 * future cycles can update priors. Contradictions-caught/week is the real
 * self-knowledge metric.
 *
 * Usage:
 *   const { writeBeliefUpdate } = require('../lib/belief-update.cjs');
 *   writeBeliefUpdate({
 *     task: 'weekly-engagement-report throttle',
 *     predicted: 'script fires once per week',
 *     actual: 'fires every 5 min due to loop driver without gate',
 *     updating_prior_on: 'assuming comment ≠ enforcement',
 *   });
 */

const fs = require('fs');
const path = require('path');

const LOG = path.join(__dirname, '..', 'memory', 'belief-updates.jsonl');

function writeBeliefUpdate(entry) {
  if (!entry || !entry.task) return false;
  const record = {
    ts: new Date().toISOString(),
    task: entry.task,
    predicted: entry.predicted || '',
    actual: entry.actual || '',
    delta: entry.delta || '',
    updating_prior_on: entry.updating_prior_on || '',
    source: entry.source || 'manual',
  };
  try {
    if (!fs.existsSync(path.dirname(LOG))) fs.mkdirSync(path.dirname(LOG), { recursive: true });
    fs.appendFileSync(LOG, JSON.stringify(record) + '\n');

    // Also link into KG so future retrievals find this belief near related topics.
    // Fire-and-forget — KG failure doesn't block the write.
    try {
      const { linkBeliefToKG } = require('./sentience-query.cjs');
      Promise.resolve(linkBeliefToKG(record)).catch(() => {});
    } catch {}

    return true;
  } catch (e) {
    console.log('[belief-update] write failed:', e.message);
    return false;
  }
}

function readRecentUpdates(days = 7) {
  try {
    if (!fs.existsSync(LOG)) return [];
    const cutoff = Date.now() - days * 86400000;
    return fs.readFileSync(LOG, 'utf8')
      .trim().split('\n').filter(Boolean)
      .map(l => { try { return JSON.parse(l); } catch { return null; } })
      .filter(e => e && new Date(e.ts).getTime() > cutoff);
  } catch { return []; }
}

function contradictionCountThisWeek() {
  return readRecentUpdates(7).filter(e => e.source === 'contradiction-harness').length;
}

module.exports = { writeBeliefUpdate, readRecentUpdates, contradictionCountThisWeek };
