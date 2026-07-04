# Mega Cycle System

**An autonomous-agent loop pattern that does increasingly deeper work over time, with anti-pattern defenses baked in.**

Drop this into any Claude Code (or Claude Agent SDK) pipeline. The agent wakes itself on a configurable cadence, ships one substantive piece of work per cycle, and gets DEEPER each iteration instead of regressing to micro-patches.

## What you get

- **`/mega-cycle` slash command** — primary entry point. Invoke once; the agent self-paces from there.
- **`/depth-check` slash command** — meta-audit that flags depth-drift (agent regressing to surface fixes).
- **`/evolve` slash command** — on-the-fly self-evolution. The agent can spawn new skills, memories, diagnostics, or refactors mid-loop based on patterns it notices.
- **`/schedule-task` slash command** — on-the-fly scheduled-task creation. The agent can register recurring crons mid-loop (Windows / macOS / Linux templates included).
- **21 feedback memories** — codified discipline the agent applies at write-time so common failure modes can't recur. Five categories:
  - **Core loop discipline** — wakeup cadence, continuous awareness, cycle min duration, must-ship, self-evolve, action law
  - **Diagnosis discipline** — diagnostic-first, compounds, root-cause-before-remediate, ask-URL-first, dump-keys
  - **Anti-patterns** — silent-skip, speculative-write, incremental-save, two-stage enrichment
  - **Infrastructure** — atomic writes for shared state, pressure gates for heavy tasks, failure-cache tiering, exit-code signal discipline, overnight-task Windows settings
  - **Operator authority** — stop-asking-forever (agent ships, doesn't ask)
- **Reference scripts** — sanitized examples (memory watchdog, drip-health monitor, task hygiene auditor, atomic-write helper).
- **Plug-and-play** — drop into ANY pipeline. The agent adapts to whatever scripts/services/cadences your workflow has. It creates unasked tasks proactively and self-paces continuously.

## Why this pattern works

Without active depth-monitoring, autonomous loops drift back to "ship a 1-line edit per cycle." This system encodes the inverse: each cycle climbs the depth ladder — surface fix → diagnostic+fix → root-cause → refactor → system audit → foundation rebuild. Once an agent has tasted Level 4, dropping to Level 1 feels like a regression and the loop self-corrects.

**Productivity floor:** real-world cycles using this system consistently ship **50+ discrete tasks per cycle run** (audit + diagnose + fix + verify + commit + schedule, repeated across multiple ship targets). The cycle-min-duration memory enforces ≥10 min of continuous work before the next wakeup, and the must-ship memory rejects "held cycle" outcomes.

**The continuous-awareness model:** with `feedback_loop_continuous_awareness` active, the agent schedules its next wakeup at the 60-second hard floor rather than the typical 20-30 min idle gap. The result: the operator feels like a persistent collaborator running on the system, not a cron job that wakes up occasionally.

The anti-pattern memories catch failure modes that cost real money in production:
- Silent-skips that hide 2-3 weeks of zero output (named-counter discipline)
- Mid-batch crashes that lose state and cause duplicate sends (per-success persistence)
- Speculatively-written fields downstream code trusts as ground truth (verify-before-write)
- Wrong-first-guess fixes that miss the actual root cause (diagnose-before-remediate)
- Atomic-write races on shared state files (always use saveJSON helper)
- Heavy tasks crushing the operator's PC when they sit down to work (pressure gate)
- Failure caches that lock you out of healthy services for 30 min after one transient 500 (tier the TTL)
- Audit scripts exit-1 daily, masquerading as "task failed" when they ran fine (exit-code discipline)

## Install

### Automatic (recommended)

**Windows:**
```powershell
.\setup.ps1 -ProjectRoot "C:\path\to\your-project"
```

**macOS / Linux:**
```bash
./setup.sh /absolute/path/to/your-project
```

The installer:
1. Verifies dependencies (Node.js, optional Python, optional Claude Code CLI)
2. Copies skills + memories + scripts into your project
3. Creates `.env.template` (you fill in your own keys)
4. Registers the maintenance scheduled task (drip-health-monitor every 30 min)
5. Runs self-test

**Verify after install:**
```bash
cd <your-project>
node scripts/verify-install.cjs
```

### Add new scheduled tasks at any time

The agent can register its own crons via `/schedule-task` mid-loop, OR you can call directly:

```bash
node scripts/register-task.cjs --name MyDailyTask --script scripts/my-script.cjs --schedule daily --time 07:30
node scripts/register-task.cjs --name MyHourly --script scripts/health.cjs --schedule every:30min
```

Auto-detects platform (Windows Task Scheduler / Unix crontab).

### Manual install (alternative)

1. Clone or copy this folder into your project root.
2. Move `.claude/commands/*.md` into your project's `.claude/commands/` directory.
3. Move `memory/feedback_*.md` into wherever your agent's auto-memory lives.
4. Add the memory entries to your `MEMORY.md` index (see `memory/MEMORY.md.template`).
5. Configure cadence: edit `config.json`.
6. Copy `.env.template` → `.env` and fill in keys.
7. From your agent session, run `/mega-cycle` to start.

## Configurable parameters

See `config.json`:
- `wakeup_delay_seconds`: how long the agent sleeps between cycles (default 605)
- `cycle_duration_target_seconds`: target depth of work per cycle (default 600)
- `depth_ladder_threshold`: minimum depth-level to maintain (default 2 — diagnostic+fix)
- `domain_rotation`: list of domains the agent rotates between when picking next work

## Architecture

See `ARCHITECTURE.md` for the full pattern + how each piece composes.

## License

See `LICENSE.md`.
