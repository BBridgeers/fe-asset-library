---
name: Failure Cache Tiering
description: When caching "this service is unhealthy" verdicts, tier the TTL by error class. Transient 5xx → 2 min, timeout → 5 min, daemon-down → 30 min. One-size-fits-all 30 min caches lock you out of a healthy service for half an hour after one bad packet.
type: feedback
---

Health-check caches in routing layers (LLM routers, service meshes, RPC clients) should tier their failure-TTL by the type of error, not use a single global value.

**Why:** A long-uniform failure cache makes sense for "the daemon is dead" — re-probing every 30 sec when the process isn't running burns probes. But the same cache becomes a trap when a healthy service returns one transient 500 during a load spike. The router marks the service unhealthy for the next 30 min and cascades every call to an expensive fallback (paid API instead of local model). One bad packet = 30 min of degraded routing.

**How to apply:**

1. **Classify the error reason** at cache-write time:
   ```js
   function classifyFailReason(reason) {
     if (/^(gen|tags) 5\d\d$/i.test(reason)) return 'transient';     // server overloaded
     if (/timeout|aborted/i.test(reason))    return 'timeout';       // could go either way
     if (/ECONNREFUSED|fetch failed|ENOTFOUND/i.test(reason)) return 'daemon-down';
     return 'unknown';
   }
   ```

2. **Tier the TTL by class**:
   ```js
   const TTL = {
     transient:   2 * 60 * 1000,    // 2 min — re-probe soon, service is alive
     timeout:     5 * 60 * 1000,    // 5 min — load issue, might recover
     'daemon-down': 30 * 60 * 1000, // 30 min — wait for restart, don't burn probes
     unknown:     2 * 60 * 1000,    // safer to re-probe on unknown
   };
   ```

3. **For success caches, use a separate (longer) TTL** — successful probe verdicts can stay cached 5-10 min. Failure cache should be ASYMMETRIC and shorter than success cache by default.

4. **Log every cache hit-on-failure** so the operator can spot stuck verdicts. If you ever see a service marked unhealthy for >10 min with no probe attempts in between, your cache TTL is too long for the failure class.

**Anti-pattern signal:** after a load spike or noisy-neighbor event, downstream callers continue to cascade to fallback for far longer than the spike lasted. That's a sign of an overly-long failure cache. Tier it.

**Asymmetric TTL is the norm**, not the exception. Anywhere you cache health verdicts (HTTP clients, DB pools, message queues, model routers), the TTL should branch on `ok ? successTTL : failureTTL_by_reason()`.

Pair with [[diagnostic_first]] (build the surfacer that shows current cache state) and [[diagnose_before_remediate]] (when a cascade looks stuck, check the cache TTL first).
