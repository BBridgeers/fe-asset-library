---
description: Audit recent autonomous cycles for depth-drift — flag micro-ship regression per the compounding-depth rule
---

You just received `/depth-check`. This is a META-AUDIT skill that enforces the compounding-depth rule from `memory/feedback_wakeup_cadence.md`:

> Each cycle goes DEEPER than the previous (depth ladder 1→6: surface fix → diagnostic+fix → root-cause → refactor → system audit → foundation rebuild).

## What this skill does

1. **Read the last 8 ship-tags** from `memory/inner-log.md` (or fall back to `git log --oneline -8` if inner-log isn't tagged).
2. **Classify each ship by depth-level** using these criteria:
   - **Level 1 (surface fix)**: single-file edit, <30 lines, no investigation
   - **Level 2 (diagnostic + fix)**: built a surfacing tool then fixed what it revealed
   - **Level 3 (root-cause investigation)**: traced a race, distributed-state bug, silent-skip; multi-file
   - **Level 4 (structural refactor)**: changed architecture to make a bug class impossible
   - **Level 5 (system-wide audit)**: touched 4+ subsystems, found compounding interactions
   - **Level 6 (foundation rebuild)**: replaced a fragile dependency chain
3. **Compute trend**: rising, flat, or regressing?
4. **Verdict + concrete next move**:
   - **Rising** → praise + suggest one specific next-deeper investigation
   - **Flat** → identify the deeper layer of current work
   - **Regressing** → call it out + suggest a specific Level-N+1 problem
5. **Suggest next investigation by name**. Specific subsystem + specific question. Not "go deeper" — "trace the race between X and Y."

## Output format

```
DEPTH AUDIT — last 8 ships

  [SHIP-N]  L2  <summary>
  [SHIP-N+1] L1  <summary>
  [SHIP-N+2] L1  <summary>
  ...

Trend: <e.g. L1×5 → L3×2 → L4×1.  Rising after L1 drift.>

Next-deeper candidate (Level <N>):
  → <specific named investigation>
  Pick ONE, trace its actual exit code / state / observable, identify whether it's:
    (a) <classification A — what depth level it'd require to fix structurally>
    (b) <classification B — same>
  Don't ship a band-aid. Ship the structural fix.
```

Under 250 words total.

## Why it exists

Without active depth-monitoring, autonomous cycles drift back to comfortable micro-patches. The `feedback_wakeup_cadence.md` rule says depth compounds — this skill makes the rule self-enforcing.

Run it now. Report concisely.
