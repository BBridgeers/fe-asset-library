---
name: Diagnostic-First Surfacing Pattern
description: When a system silently underperforms, build the diagnostic that exposes WHY before guessing at fixes — the surfacing tool itself often makes the fix obvious
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
When the pipeline produces a bad outcome (zero sends, low conversion, queue dryness) and the root cause isn't obvious, build the diagnostic that exposes the eligibility/filter math BEFORE attempting a fix. The diagnostic almost always makes the fix self-evident.

**Why:** Today's highest-leverage win (, 73× send recovery) followed this exact pattern:
1. : `<your-health-script.cjs>` diagnostic — bucketed 71 leads by drip-readiness (DUE_NOW / STALLED / JUST_SENT / MAX_REACHED)
2. Output revealed 67 DUE_NOW but earlier manual send-batch found only 3 eligible — a 64-lead gap
3. : traced the gap to `<your-batch-script.cjs>:204` requiring baseDate from 3 fields that were all null
4. 5-line fallback fix landed within one cycle

The same pattern worked for:
- : named filter-rejection counters in <your-send-script.cjs> revealed 4,275 leads had no email at all (the actual structural bottleneck)
- : HEAD-checking mockup URLs revealed 80% return 404 (a deliverability bomb the existing presence-gate had failed open on)
- : drip-health-monitor catches future zero-send patterns in <60min instead of hiding for weeks

**How to apply:**

1. **When a metric is bad and the cause is uncertain**, do NOT immediately guess at a fix. Build the surfacing tool first — bucket the population, count the rejections by reason, HEAD-check the URLs, whatever exposes the live math.

2. **Persist the diagnostic** as a script + cron, not a one-time query. The named skip-reason counter pattern () is the canonical example — every filter rejection increments a named counter, breakdown printed at end + saved to JSON.

3. **Diagnostics surface things you weren't looking for.**  was built to investigate why follow-ups weren't draining but ALSO surfaced the no_email structural bottleneck (4,275 leads phone-only) — a separate problem that needed its own enrichment pipeline ().

4. **A 5-line fix landing in 60s is often the payoff of 1-2 cycles spent building the diagnostic.** Don't skip the diagnostic to save time — the time you "save" is paid back when the silent failure hides for 2-3 more weeks.

**Codified in repo:**
- `scripts/<your-health-script.cjs>` () — bucket diagnostic
- `scripts/<your-batch-script.cjs>` skip-reasons () — named-counter pattern
- `scripts/<your-send-script.cjs>` filter-rejection breakdown ()
- `scripts/<your-watchdog.cjs>` () — silent-zero-sends watchdog
- `scripts/<your-cleanup-script.cjs>` () — HEAD-verify sweep

Diagnostic-first is the operational complement to the silent-skip / incremental-save / speculative-write anti-patterns: those say "don't write code this way." This says "when investigating, build the surface that exposes the truth first."
