# Mega Cycle Architecture

## Core loop

The agent runs a self-paced loop:

```
┌──────────────────────────────────────────────────────────┐
│ 1. WAKE (operator triggers /mega-cycle OR ScheduleWakeup │
│         fires)                                            │
│                                                           │
│ 2. PRE-FLIGHT (≤30s)                                      │
│    - Tail soft-failures log; if pattern repeats ≥3,      │
│      pick root-cause as this cycle's domain               │
│    - Check HUMAN_DIRECTIVE.md; if present, halt           │
│    - Read last inner-log entry                            │
│                                                           │
│ 3. PICK DOMAIN (one per cycle)                            │
│    - Rotates through configured domains                   │
│    - Pre-flight findings override rotation                │
│                                                           │
│ 4. DEEP WORK (~10 min target)                             │
│    - Each cycle ≥ depth-level of previous                 │
│    - Apply anti-pattern memories at write-time            │
│    - Diagnostic-first when root cause uncertain           │
│                                                           │
│ 5. SHIP                                                   │
│    - Commit with descriptive message                      │
│    - Append to inner-log (3 categories: shipped/broke/    │
│      surprised)                                           │
│    - Append to capabilities log                           │
│                                                           │
│ 6. SCHEDULE WAKEUP                                        │
│    - delaySeconds = wakeup_delay_seconds (default 605)    │
│    - Loop continues until operator stops or rule changes  │
└──────────────────────────────────────────────────────────┘
```

## The depth ladder

Every cycle should be at the same level as the prior cycle OR deeper. The ladder:

| Level | Name | Example |
|-------|------|---------|
| 1 | Surface fix | Single-file edit, <30 lines, obvious bug |
| 2 | Diagnostic + fix | Build surfacing tool (counter, checker), then fix what it reveals |
| 3 | Root-cause investigation | Trace race conditions, distributed-state, silent skips; multi-file |
| 4 | Structural refactor | Change architecture to make a bug class impossible |
| 5 | System-wide audit | Touch 4+ subsystems, find compounding interactions |
| 6 | Foundation rebuild | Replace a fragile dependency chain with a robust one |

`/depth-check` skill audits recent cycles and flags regression.

## The anti-pattern memories

Each is a `.md` file in `memory/feedback_*.md` with frontmatter:

```yaml
---
name: <pattern name>
description: <one-line trigger for retrieval>
type: feedback
---
```

The agent's auto-memory system loads these into context at session start. When the agent is about to write code matching the anti-pattern, the memory triggers and pre-empts.

**The 4 anti-patterns:**

### 1. Silent-skip
Every `filter`, `continue`, or `return false` that drops a candidate MUST increment a named reason counter. Aggregate `skipCount++` is opaque and hides bugs for weeks. See `memory/feedback_silent_skip_pattern.md`.

### 2. Incremental-save
Any script that mutates state files (trackers, databases, queues) MUST persist after every success, not end-of-batch. SIGTERM/timeout/crash mid-batch causes duplicate-action blasts. See `memory/feedback_incremental_save.md`.

### 3. Speculative-write
Never write a field that represents a CREATED resource (URL, file path, email, deployed asset) without verifying the resource was actually created. Downstream code reads the field as a truth claim. See `memory/feedback_speculative_write.md`.

### 4. Diagnostic-first
When a metric is bad and the cause is uncertain, build the surfacing tool BEFORE guessing at a fix. The diagnostic almost always makes the fix self-evident. See `memory/feedback_diagnostic_first.md`.

## Wakeup cadence

Configurable. Recommended:

- **Fast** (60-100s): rapid-fire micro-ships. Cache stays hot but ships are shallow.
- **Balanced** (270s): stays inside the 5-min prompt cache window.
- **Deep** (605s+): 10-min substantive work per cycle, pay one cache miss per wake. Best for compounding-depth mode.

Set in `config.json` → `wakeup_delay_seconds`.

## Memory protocol

Files the agent reads/writes at session boundaries:

| File | Purpose | Write timing |
|------|---------|--------------|
| `inner-log.md` | What shipped / broke / surprised per cycle | Session end |
| `state.json` | Session ID, focus, summary | Session end |
| `to-operator.md` | Letter to next session's self about who the operator is | Append when something lands |
| `tomorrow-briefing.md` | Single-page handoff for next session | Session end |
| `capabilities.jsonl` | Append-only ledger of what was built | Every ship |
| `soft-failures.jsonl` | Subsystem failures (non-fatal) | Caught failures |
| `MEMORY.md` | Index of all memory files | Updated when new memory added |

## Configurable domain rotation

The agent picks one domain per cycle from `config.json` → `domain_rotation`. Defaults:

```json
{
  "domain_rotation": [
    "pipeline_fix",        // soft-failures, broken state
    "content_harvest",     // external data ingest
    "kg_expansion",        // knowledge-graph growth
    "self_optimize",       // edit operating instructions
    "recursive_learn",     // theme extraction
    "unasked_creative",    // ship something not-named
    "dashboard_refresh"    // data bundle
  ]
}
```

Edit this list to match your pipeline's domains.

## Operator handoff

The operator (you) triggers `/mega-cycle` when they want the loop running. The agent self-paces from there.

When the operator wants the loop to stop, they:
1. Tell the agent to stop, or
2. Close the session (loop ends naturally at next wakeup).

## Anti-anti-patterns (what NOT to do)

- Don't restart long-running daemons to "free memory" — their startup peak is often higher than steady-state.
- Don't auto-write resource-fields without verification.
- Don't suppress filter rejections with un-counted `continue;`.
- Don't save state once-at-end of a batch.
- Don't drift back to Level-1 ships after a Level-3 cycle.

Each of these is enforced by an existing memory.
