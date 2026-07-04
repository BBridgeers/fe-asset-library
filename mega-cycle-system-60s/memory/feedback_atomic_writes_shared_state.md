---
name: Atomic Writes for Shared State
description: When multiple writers touch the same JSON file, ALWAYS use atomic .tmp+rename (saveJSON helper), never raw writeFileSync. Mid-write reads produce "Unterminated string at position N" parse errors that hide for hours.
type: feedback
---

When a JSON file has multiple writers (cron tasks, daemons, request handlers), each write MUST use the atomic `.tmp + rename` pattern, never a direct `fs.writeFileSync(filepath, JSON.stringify(...))`.

**Why:** A direct writeFileSync isn't atomic on cloud-synced filesystems (OneDrive, Dropbox, iCloud). Even on plain NTFS, large writes can flush in chunks. A concurrent reader sees a partial file truncated at some boundary — usually a clean round number like 10000 bytes — and throws `SyntaxError: Unterminated string in JSON at position N`. The error fires intermittently, sometimes 4 times in 30 seconds, sometimes once a week. Retry logic with backoff catches most cases but a 30-minute failure cache (in routing layers, etc.) can lock the whole system out of a service for half an hour on a single transient race.

**How to apply:**

1. **Define a single `saveJSON(path, data)` helper** in your shared utility module:
   ```js
   function saveJSON(filepath, data) {
     const tmp = filepath + '.tmp.' + crypto.randomBytes(4).toString('hex');
     fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
     // Retry rename 5x without delay — cloud sync usually releases in microseconds
     for (let i = 0; i < 5; i++) {
       try { fs.renameSync(tmp, filepath); return; }
       catch {}
     }
     // Last-resort direct write + log it loudly
     fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
   }
   ```

2. **Audit your codebase** for `writeFileSync(.*\.json` matches. Every hit is a potential race writer. Migrate each.

3. **Pair with retry-on-SyntaxError on the read side** — even with atomic writes, a tight rename window can still produce a partial read on very slow filesystems. 2-3 retries with 200/500ms backoff cleans up the long tail.

4. **NEVER let the rename-failure fallback do a direct writeFileSync to the final path** — that's the racy pattern the helper exists to avoid. Either retry the rename (cheap), or fail loud.

**Anti-pattern to watch for:** silent `catch (e) { /* fail-open */ }` around a JSON write. The error gets buried, the file stays corrupted, and a downstream reader hits the partial-write race intermittently for days before anyone notices.

**Detection:** grep `soft-failures.jsonl` (or whatever your error log is) for `Unterminated string in JSON at position`. If the same position number (often a round 1000-multiple) appears 3+ times across writers, you have an atomic-write race.

Pair with [[diagnostic_first]] (build the surfacer before guessing) and [[silent_skip_pattern]] (every silent-catch hides a class of bug).
