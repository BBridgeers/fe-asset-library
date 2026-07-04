---
name: Diagnostic-First Surfaces Drive the Real Fixes
description: When investigating a system problem, build the surfacing/audit tool BEFORE attempting the fix. The next-cycle fix lands cleanly because visibility came first. Validated by 9-cycle →1326 chain.
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
When a system seems broken or sub-optimal, build the SURFACER (audit tool, diagnostic dump, retry-failed-soft-failure helper) before attempting the fix. The fix lands in cycle N+1 or N+2 AFTER visibility exists. If you find yourself trying to "just fix it" before you can see what's broken, you're about to ship the wrong fix.

**Why:** Validated across the <a recent session>→13 /loop mega session with 9 cycles of chained shipping (→1326):
-  added `loadJSON` retry-failed soft-failure → exposed outreach-queue.json + hooks_<a recent session>.json corruption silent for 4-9 days
-  unsafe-json-write-audit surfaced 298 non-atomic writes as a tracked backlog
-  <state-aggregator> logic fix revealed format-break recommendation was misleading against the data
-  prediction-calibrator domain classifier bug exposed deeper "nothing is being scored" issue
-  cron-registry audit surfaced 156-vs-8 drift between actual + tracked

Every time I went "let me just fix the symptom" I was about to make the wrong call. Every time I built the surface first, the fix landed cleanly and revealed deeper structural issues to fix in the next cycle.

**How to apply:**
- When a system feels broken, the FIRST cycle's ship should make it OBSERVABLE (audit script, retry-tolerant helper, soft-failure surface, diagnostic dump). Not the fix.
- The SECOND cycle's ship is the fix — and it's usually smaller + more targeted because the surface narrowed the search space.
- The THIRD-FIFTH cycles compound: the surface shows OTHER places where the same class of issue exists. Each cycle gets deeper because the previous gave visibility.
- Anti-pattern to catch: jumping to "the fix is obviously X" before grepping/auditing to confirm X is actually the cause. If you don't have a count or a trace, you're guessing.
