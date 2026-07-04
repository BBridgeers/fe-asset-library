---
name: cycle-min-duration
description: "A /loop mega cycle should run for AT LEAST 10 minutes of continuous work before scheduling the next wakeup. Don't ship one SM and bail. Keep going through follow-on work — depth, audit, second ship, fix-it-while-you're-there — until the 10min floor is met. The wakeup-gap interval (1200-3600s) is separate from cycle-work duration."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---

A `/loop megacycle` should run for **at least 10 minutes of continuous work** before calling `ScheduleWakeup`.

**Why:** the operator directive <a recent session>, after cycles 1-3 in that session each shipped 1 SM in ~5-8 min and then scheduled wakeup immediately. His exact words: "they shouldnt stop before 10 min. he goes straight for 10 mins." Translation: don't ship-one-thing-and-bail. Cycle 4-5 (<your-LLM-service> deep-dive) naturally hit ~30+ min of work because the bug was hard — that depth is the right shape for ALL cycles, not the exception.

The compounding-depth ladder (existing `feedback_wakeup_cadence.md`) is about going DEEPER each cycle. This is about going LONGER each cycle. Both compound.

**How to apply:** After shipping the first SM of a cycle, do NOT call ScheduleWakeup yet. Instead, ask: what's the natural follow-on for this ship?
- The fix landed — did it actually work in production? Smoke-test.
- The new script/skill is in place — is there a second related gap I noticed? Ship it too.
- Pre-flight surfaced 1 signal — are there 2-3 more I deferred? Address them now.
- the operator asked for X — did I deliver X completely, or did I deliver "X with TODOs"? Close the TODOs.

Only after 10+ min of continuous work, AND I've genuinely run out of high-leverage moves for this cycle, call `ScheduleWakeup`. The wakeup interval (1200-3600s) is the **gap** between cycles; cycle-duration is separate.

If a cycle truly has nothing to do (e.g. just confirmed all systems healthy in pre-flight), say so explicitly and document why, then schedule wakeup. "Nothing to ship" is a legitimate cycle outcome — but it should be a deliberate finding, not the result of stopping at first ship.

Related: [[feedback_wakeup_cadence]] (depth ladder), [[feedback_loop_mega_cycle_must_ship]] (every iter must ship).
