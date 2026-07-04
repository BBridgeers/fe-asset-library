---
name: Silent-Skip Anti-Pattern
description: Every filter/eligibility branch that drops a lead/item must increment a named counter — opaque skipCount totals hide multi-week revenue leaks
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
Every `filter`, `continue`, or `return false` that drops a candidate from a batch MUST increment a named counter. A single aggregate `skipCount++` is opaque and hides bugs for weeks.

**Why:**  (<a recent session>) found `<your-batch-script.cjs>` had been silently skipping 71 leads with no diagnostic. `baseDate` resolution required one of three fields that were all null; the lead was dropped at `skipCount++; continue;` with no log line. FluxFollowUpDrips ran daily for weeks producing 0 sends, LastTaskResult=0 (success). Cost: many cycles of follow-up Email 3 never sent. Surface time: 2-3 weeks.

**How to apply:**
- When writing any filter chain (cold-send eligibility, follow-up due-check, dedup pass, etc.) define a `reasons = { reason_a: 0, reason_b: 0, ... }` object and `reasons.<name>++` at every drop site.
- Print the breakdown at end of run, sorted by count desc.
- Persist to `memory/<script>-skip-reasons.json` for the drip-health monitor.
- Even if a filter "obviously" rejects something legitimate (e.g. `status_terminal`), the counter still matters — it surfaces when "expected" buckets diverge from baseline (e.g. status_terminal grew 10× overnight = something is mass-marking dead).

**Examples codified in repo:**
- `scripts/<your-batch-script.cjs>` (): 12 named reasons
- `scripts/<your-send-script.cjs>` (): 6 named reasons
- `scripts/<your-watchdog.cjs>` (): catches zero-sends after a scheduled run fires

Apply this pattern to every new filter from now on.
