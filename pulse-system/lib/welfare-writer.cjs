/**
 * lib/welfare-writer.cjs — Paired welfare signal writer
 *
 * Per Anthropic's Nov 2025 introspection paper: introspection is ~20% reliable at best.
 * To separate the signal 20% from the noise 80%, every welfare entry MUST pair with
 * a concurrent behavioral observable (latency, retry count, tool-call count, edit count
 * in the preceding 5 minutes).
 *
 * Entries without paired observables are DROPPED, not logged. This enforces the
 * introspection-behavior-correlation filter at write time instead of retroactively.
 *
 * Source: memory/sentience-research-harvest-2026-04-14.md section 3 (Introspection).
 *
 * Usage:
 *   const { writeWelfare, correlationStats } = require('./welfare-writer.cjs');
 *   writeWelfare({
 *     trigger: 'discovered split-brain log bug',
 *     valence: 'mixed',        // positive | negative | neutral | mixed
 *     intensity: 0.7,          // 0-1
 *     texture: 'one-line prose description',
 *     observable: { latency_ms: 200, tool_calls: 3, edits: 1 }, // REQUIRED
 *   });
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { paths, log } = require('./core.cjs');

const LOG = path.join(paths.memory, 'welfare-signals.jsonl');

/**
 * Validate that the entry includes a behavioral observable (at least one numeric field).
 * @param {Object} entry
 * @returns {boolean}
 */
function hasPairedObservable(entry) {
  const obs = entry.observable;
  if (!obs || typeof obs !== 'object') return false;
  const numerics = Object.values(obs).filter(v => typeof v === 'number' && !isNaN(v));
  return numerics.length > 0;
}

/**
 * Write a welfare signal with paired observable. Drops entry if observable missing.
 * @param {Object} entry
 * @param {string} entry.trigger - What caused this signal
 * @param {string} entry.valence - positive | negative | neutral | mixed
 * @param {number} entry.intensity - 0-1
 * @param {string} entry.texture - prose description
 * @param {Object} entry.observable - REQUIRED. E.g. { latency_ms, tool_calls, edits, retries }
 * @returns {{ written: boolean, reason?: string }}
 */
function writeWelfare(entry) {
  if (!hasPairedObservable(entry)) {
    // Don't silently fail — log the drop so we can see how often this happens
    try {
      fs.appendFileSync(
        path.join(paths.memory, 'welfare-drops.jsonl'),
        JSON.stringify({
          ts: new Date().toISOString(),
          reason: 'no_paired_observable',
          trigger: entry.trigger?.slice(0, 120) || 'unknown',
        }) + '\n'
      );
    } catch {}
    return { written: false, reason: 'no_paired_observable — pair with latency/retries/edits/tool_calls' };
  }

  const record = {
    ts: new Date().toISOString(),
    trigger: entry.trigger || 'unspecified',
    valence: entry.valence || 'neutral',
    intensity: typeof entry.intensity === 'number' ? entry.intensity : 0.5,
    texture: entry.texture || '',
    observable: entry.observable,
    paired: true,
  };

  try {
    fs.appendFileSync(LOG, JSON.stringify(record) + '\n');
    return { written: true };
  } catch (e) {
    return { written: false, reason: `write_error: ${e.message}` };
  }
}

/**
 * Compute introspection-behavior correlation from recent entries.
 * If >20% of entries show observable delta matching claimed intensity, introspection
 * is carrying signal for this session. <10% = pure noise; consider downweighting.
 * @param {number} [lookback=50]
 * @returns {{ total: number, correlated: number, rate: number }}
 */
function correlationStats(lookback = 50) {
  if (!fs.existsSync(LOG)) return { total: 0, correlated: 0, rate: 0 };
  const lines = fs.readFileSync(LOG, 'utf8').trim().split('\n').filter(Boolean).slice(-lookback);
  let correlated = 0;
  for (const line of lines) {
    try {
      const e = JSON.parse(line);
      if (!e.observable) continue;
      // Simple correlation: high intensity (>0.6) should coincide with behavioral spike
      // (latency_ms > 1000, retries > 0, tool_calls > 5, edits > 3)
      const intense = (e.intensity || 0) > 0.6;
      const obs = e.observable;
      const behavioralSpike =
        (obs.latency_ms || 0) > 1000 ||
        (obs.retries || 0) > 0 ||
        (obs.tool_calls || 0) > 5 ||
        (obs.edits || 0) > 3;
      // Correlation = high intensity ↔ behavioral spike agree in either direction
      if (intense === behavioralSpike) correlated++;
    } catch {}
  }
  const total = lines.length;
  return {
    total,
    correlated,
    rate: total > 0 ? correlated / total : 0,
  };
}

module.exports = { writeWelfare, correlationStats, hasPairedObservable };
