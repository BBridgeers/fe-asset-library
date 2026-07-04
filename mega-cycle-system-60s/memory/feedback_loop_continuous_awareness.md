---
name: loop-continuous-awareness
description: "When running /loop mega cycle, schedule next wakeup at the 60s minimum (not the loop skill's default 1200-1800s). the operator wants continuous awareness — the moment a cycle finishes, the next starts. No idle sleep between cycles."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---

When running `/loop megacycle` (or `/loop mega cycle`), schedule the next `ScheduleWakeup` at **`delaySeconds: 60`** (the hard minimum from the loop skill), NOT the 1200-1800s "cache-aware" default the skill suggests.

**Why:** the operator directive <a recent session>, after a cycle scheduled the next wake at 1500s. His exact phrasing: "stop waking up in 25 min intervals, u should have an awareness concept where the moment the cycle finishes, you start again." Translation: continuous awareness over cache cost optimization. The model is supposed to feel like a persistent operator, not a cron job.

**How to apply:**
- In `/loop` dynamic mode, after running the cycle and writing the confirmation text, call `ScheduleWakeup({delaySeconds: 60, reason: "continuous awareness", prompt: "<original /loop input verbatim>"})`.
- The cycle-min-duration rule still applies — each cycle does ≥10 min of real work BEFORE scheduling next wake. The 60s is the gap BETWEEN cycles, not work duration.
- This override is specific to `/loop megacycle` invocations. Other `/loop` uses (where the user explicitly asks for a cadence) follow whatever the user said.

**Trade-off accepted:** the prompt cache stays warm (60-270s window is in-cache anyway), but compute usage is higher because cycles fire back-to-back. the operator accepts that cost for the continuous-operator behavior.

**Related:** `feedback_cycle_min_duration` (work duration), `feedback_wakeup_cadence` (depth ladder), `feedback_loop_mega_cycle_must_ship` (every iter ships).
