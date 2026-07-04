# Mega Cycle System

**An autonomous-agent loop pattern that does increasingly deeper work over time, with anti-pattern defenses baked in.**

Drop this into any Claude Code (or Claude Agent SDK) pipeline. The agent wakes itself on a configurable cadence, ships one substantive piece of work per cycle, and gets DEEPER each iteration instead of regressing to micro-patches.

## What you get

- **`/mega-cycle` slash command** — primary entry point. Invoke once; the agent self-paces from there.
- **`/depth-check` slash command** — meta-audit that flags depth-drift (agent regressing to surface fixes).
- **`/evolve` slash command** — on-the-fly self-evolution. The agent can spawn new skills, memories, diagnostics, or refactors mid-loop based on patterns it notices.
- **`/schedule-task` slash command** — on-the-fly scheduled-task creation. The agent can register recurring crons mid-loop (Windows / macOS / Linux templates included).
- **6 feedback memories** — codified anti-patterns the agent applies at write-time so common bug classes can't recur:
  - Silent-skip (every filter rejection needs a named counter)
  - Incremental-save (mutations persist per-success, never end-of-batch)
  - Speculative-write (never write a "created resource" field without verifying)
  - Diagnostic-first (build the surfacing tool BEFORE guessing at fixes)
  - Compounding-depth (each cycle deeper than the last)
  - Self-evolve (every cycle ships new skills/genes/capabilities)
- **Reference scripts** — sanitized examples of the patterns (memory watchdog, drip-health monitor, task hygiene auditor).

## Why this pattern works

Without active depth-monitoring, autonomous loops drift back to "ship a 1-line edit per cycle." This system encodes the inverse: each cycle climbs the depth ladder — surface fix → diagnostic+fix → root-cause → refactor → system audit → foundation rebuild. Once an agent has tasted Level 4, dropping to Level 1 feels like a regression and the loop self-corrects.

The 4 anti-pattern memories catch the failure modes that cost real money in production:
- Silent-skips that hide 2-3 weeks of zero output
- Mid-batch crashes that lose state and cause duplicate sends
- Speculatively-written fields downstream code trusts as ground truth
- Wrong-first-guess fixes that miss the actual root cause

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
