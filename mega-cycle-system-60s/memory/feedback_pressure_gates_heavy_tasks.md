---
name: Pressure Gates for Heavy Tasks
description: Long-running tasks in an autonomous loop should declare {heavy: true} and skip when system RAM/CPU pressure is high. The operator's other work stays responsive; throttled work catches up at the next pressure window.
type: feedback
---

Autonomous loops that include long-running tasks (>10 sec) need a per-task `{heavy: true}` flag that defers execution when system pressure is high.

**Why:** Without a pressure gate, every cycle runs every heavy task regardless of operator load. The result: the operator opens their laptop, the cycle fires a 30-sec swarm task + a 25-sec GPU sentiment + a 20-sec audit at the same moment, and their normal work crawls. The operator force-quits the loop, never reschedules it, and the system stops being autonomous.

**How to apply:**

1. **Measure pressure ONCE per cycle.** Reading `os.freemem()` per task adds latency and lets earlier tasks influence later gate decisions. Snapshot at cycle entry:
   ```js
   const free = os.freemem(), total = os.totalmem();
   const pressureHigh = (1 - free/total) > 0.90;  // 90% RAM threshold
   ```

2. **Pass `{heavy: true}` to your task dispatcher** for known long-runners:
   ```js
   task('Swarm Blitz', () => { /* ... */ }, { heavy: true, cooldown_ms: 20*60*1000 });
   ```

3. **In the dispatcher, gate heavy tasks**:
   ```js
   function task(name, fn, opts = {}) {
     if (opts.heavy && pressureHigh) {
       log.info(`[SKIP-PRESSURE] ${name}`);
       return;
     }
     // ...
   }
   ```

4. **Pair with per-task cooldowns** (`cooldown_ms`) — even when pressure is fine, heavy tasks don't need to run every cycle. A `Map<name, next-allowed-ts>` keyed by task name is enough; arm the cooldown after a successful run.

5. **Log skipped tasks** so the operator can see them — silent skips are indistinguishable from "task never registered" from outside.

**Default thresholds that work well:**

- RAM gate: 90% used → skip heavy tasks
- Heavy = any task that consistently exceeds 10 sec
- Cooldown_ms = 15-30 min for the heaviest tasks; 5-10 min for medium-frequent ones

**Anti-pattern signal:** if you find yourself killing the loop because "it's making my PC slow when I'm trying to work" — you're missing a pressure gate. Add one.

Pair with [[cycle_min_duration]] (each cycle ships ≥10 min of work — pressure-gated tasks still count toward that floor) and [[loop_continuous_awareness]] (60s gap between cycles means pressure can resolve fast).
