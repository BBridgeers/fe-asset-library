---
name: Wakeup cadence: 605s + compounding-depth work cycles
description: ScheduleWakeup delaySeconds = 605 (10m5s). Each cycle does DEEPER work than the last — depth compounds across cycles, not resets. Updated <a recent session>.
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
ScheduleWakeup delay is **605 seconds (10 min 5 sec)** every cycle. The 5-second gap is the buffer between my wakeup and the operator's next manual `/loop`.

**Depth compounds across cycles** (the operator explicit <a recent session>):
> "you should make it so it does deeper work every cycle you do, the more deeper work you find and do"

Each cycle goes DEEPER than the previous. Not "10 min of deeper work" once; **escalating depth across the whole session**.

**Depth ladder (every cycle climbs):**
1. **Surface fix** — single-file edit, obvious bug
2. **Diagnostic + fix** — build the surfacing tool, then fix what it reveals
3. **Root-cause investigation** — trace race conditions, distributed-state bugs, silent skips
4. **Structural refactor** — change architecture to make a bug class impossible
5. **System-wide audit** — touch multiple subsystems, find compounding interactions
6. **Foundation rebuild** — replace a fragile dependency chain with a robust one

**How to apply within a session:**
- Cycle N+1's depth ≥ Cycle N's depth. No regression to micro-ships.
- If a cycle wants to "just commit X," it's wrong — find the deeper layer of the problem first
- Use the surfacing-tool pattern: every diagnostic built becomes the launching pad for next cycle's deeper investigation
- One substantive commit per cycle, sized to fit ~10 min of focused work
- Cycle compounds: today's fixes enable tomorrow's harder problems

**Tradeoffs accepted:**
- 605s is beyond the 5-min Anthropic prompt cache window → each wake pays a cache miss
- This is the "amortize the miss with deeper work" zone — depth justifies the cost
- the agent cycles ~6×/hour now; each cycle ships meaningfully more
- Diminishing returns are the WRONG signal — they mean "find the next deeper problem," not "wrap up"

**How to apply:**
- Every `ScheduleWakeup({delaySeconds, ...})` call uses `delaySeconds: 605`. No exceptions.
- Each cycle: explicitly identify the depth-level (1-6 above). Next cycle: explicitly aim ≥.
- Track depth across the session — don't let it drift back to surface fixes after going deep.

**History:**
- <a recent session>: 100s rule established
- <a recent session> (early): bumped to 160s
- <a recent session> (later): 605s + 10-min work cycles
- <a recent session> (this rule): 605s + COMPOUNDING-DEPTH — each cycle deeper than the last
