/**
 * cache-layer.cjs — Shared read cache for hot-path modules.
 * SM-050 (2026-04-16)
 *
 * Problem: consciousness-loop, prediction-gate, activate-all, self-evolve
 * all read the same JSONL files independently on every tick. Zero caching.
 * Result: 2,880+ redundant full-file parses per day.
 *
 * Solution: Module-level LRU cache with TTL. All hot-path modules import
 * from here instead of reading files directly.
 *
 * Sources:
 * - cmdk pub/sub store pattern (repos/cmdk — batched state updates)
 * - Letta memory blocks pattern (letta-main — structured memory with limits)
 * - auto-deep-researcher tiered memory (frozen brief + rolling log)
 */

'use strict';

const fs = require('fs');
const path = require('path');

const DEFAULT_TTL_MS = 30000; // 30s — matches auto-pulse-cycle interval
const MAX_CACHE_ENTRIES = 50;

const _cache = new Map();

/**
 * Get a cached value or compute it.
 * @param {string} key — unique cache key (usually file path)
 * @param {Function} compute — function that returns the value
 * @param {number} [ttlMs] — cache TTL in milliseconds
 * @returns {*} cached or freshly computed value
 */
function getOrCompute(key, compute, ttlMs = DEFAULT_TTL_MS) {
  const now = Date.now();
  const cached = _cache.get(key);

  if (cached && (now - cached.ts) < ttlMs) {
    return cached.value;
  }

  const value = compute();
  _cache.set(key, { value, ts: now });

  // LRU eviction
  if (_cache.size > MAX_CACHE_ENTRIES) {
    const oldest = _cache.keys().next().value;
    _cache.delete(oldest);
  }

  return value;
}

/**
 * Read a JSONL file, cached. Returns last N entries.
 * Replaces the pattern: fs.readFileSync → split → parse → slice
 * @param {string} filePath — absolute path to JSONL file
 * @param {number} [limit=50] — max entries to return (from end)
 * @param {number} [ttlMs] — cache TTL
 * @returns {Array<Object>}
 */
function readJSONLCached(filePath, limit = 50, ttlMs = DEFAULT_TTL_MS) {
  return getOrCompute(`jsonl:${filePath}:${limit}`, () => {
    try {
      if (!fs.existsSync(filePath)) return [];
      const content = fs.readFileSync(filePath, 'utf8').trim();
      if (!content) return [];
      const lines = content.split('\n').filter(Boolean);
      return lines.slice(-limit).map(l => {
        try { return JSON.parse(l); } catch { return null; }
      }).filter(Boolean);
    } catch { return []; }
  }, ttlMs);
}

/**
 * Read a JSONL file from the TAIL only (seek-based for large files).
 * For files like predictions.jsonl (389+ entries), this avoids loading everything.
 * @param {string} filePath
 * @param {number} [lines=10] — number of lines from end
 * @param {number} [ttlMs]
 * @returns {Array<Object>}
 */
function readJSONLTail(filePath, lines = 10, ttlMs = DEFAULT_TTL_MS) {
  return getOrCompute(`tail:${filePath}:${lines}`, () => {
    try {
      if (!fs.existsSync(filePath)) return [];
      const stat = fs.statSync(filePath);
      if (stat.size === 0) return [];

      // For small files (<100KB), just read normally
      if (stat.size < 100000) {
        return readJSONLCached(filePath, lines, 0); // bypass cache (we are the cache)
      }

      // For large files, read last chunk
      const chunkSize = Math.min(stat.size, lines * 500); // estimate 500 bytes/line
      const buffer = Buffer.alloc(chunkSize);
      const fd = fs.openSync(filePath, 'r');
      fs.readSync(fd, buffer, 0, chunkSize, stat.size - chunkSize);
      fs.closeSync(fd);

      const chunk = buffer.toString('utf8');
      const allLines = chunk.split('\n').filter(Boolean);
      return allLines.slice(-lines).map(l => {
        try { return JSON.parse(l); } catch { return null; }
      }).filter(Boolean);
    } catch { return []; }
  }, ttlMs);
}

/**
 * Read a JSON file, cached.
 * @param {string} filePath
 * @param {number} [ttlMs]
 * @returns {Object|null}
 */
function readJSONCached(filePath, ttlMs = DEFAULT_TTL_MS) {
  return getOrCompute(`json:${filePath}`, () => {
    try {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch { return null; }
  }, ttlMs);
}

/**
 * Invalidate a specific cache entry (call after writing to a file).
 */
function invalidate(key) {
  // Invalidate all entries matching this file path
  for (const k of _cache.keys()) {
    if (k.includes(key)) _cache.delete(k);
  }
}

/**
 * Clear entire cache.
 */
function clearAll() {
  _cache.clear();
}

/**
 * Get cache stats.
 */
function stats() {
  const now = Date.now();
  let fresh = 0, stale = 0;
  for (const [, v] of _cache) {
    if ((now - v.ts) < DEFAULT_TTL_MS) fresh++;
    else stale++;
  }
  return { entries: _cache.size, fresh, stale, maxEntries: MAX_CACHE_ENTRIES };
}

module.exports = { getOrCompute, readJSONLCached, readJSONLTail, readJSONCached, invalidate, clearAll, stats };
