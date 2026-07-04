---
description: On-the-fly self-evolution. Creates a new skill, memory, or diagnostic mid-loop based on a recurring pattern you've just noticed.
---

You just received `/evolve <description>`. This is the on-the-fly self-evolution trigger. Use it any time during the mega-cycle loop when you notice:

- A pattern you've repeated 2+ times that could be a slash command
- A learning worth codifying as a feedback memory
- A failure mode that could have an auto-watchdog
- A manual investigation that could be a daily diagnostic
- An anti-pattern about to be discovered in production

## What this skill does

1. **Decide the artifact type** from the description:
   - **Slash command** → write `.claude/commands/<name>.md`
   - **Feedback memory** → write `memory/feedback_<topic>.md` with frontmatter + index entry in `MEMORY.md`
   - **Diagnostic script** → write `scripts/<name>.cjs` + register scheduled task
   - **Operating-instruction edit** → modify the agent's system-prompt / CLAUDE.md / equivalent
   - **Refactor that prevents a bug class** → multi-file edit + capability log

2. **Write the artifact** with:
   - Frontmatter (for memories/skills)
   - Self-contained, runnable code (for scripts)
   - One paragraph on WHY it exists (the recurring pattern that justified it)
   - Clear application criteria (when does this fire / get applied)

3. **Wire it in**:
   - If a slash command: confirm by invoking it (or report that it's now available)
   - If a memory: add to `MEMORY.md` index
   - If a script: schedule it via your platform's scheduler
   - If an edit: state the change explicitly + commit

4. **Append to capability log**:
   ```json
   {"ts":"<ISO>","capability":"<name>","category":"skill|memory|diagnostic|refactor","trigger":"<one-sentence cause>","note":"<one-sentence effect>"}
   ```

## When to invoke

Anytime in a mega-cycle loop. This is the meta-skill that lets the system grow itself mid-flight. The compounding-depth rule (see `memory/feedback_wakeup_cadence.md`) and the self-evolve rule (see `memory/feedback_self_evolve_every_cycle.md`) jointly require that the system produce new capabilities each cycle — this skill is the explicit lever for that.

## Naming convention

- Skills: kebab-case verb-noun (e.g. `depth-check.md`, `evolve.md`, `pulse-status.md`)
- Memories: `feedback_<topic_or_pattern>.md`
- Scripts: kebab-case (`pulse-task-hygiene.cjs`, `memory-watchdog.cjs`)

## Anti-pattern

Don't invoke `/evolve` to make trivial changes (typo fixes, single-file tweaks). Use it for real new capabilities. If the description doesn't describe a recurring pattern that needs codifying, decline and propose what should be `/evolve`'d instead.

## Output

After creating the artifact, output:
- Path of the new file(s)
- One-sentence summary of what it does
- How to invoke / when it triggers
- Capability log entry written

Then continue the mega cycle. The new skill/memory/script is available from this moment forward.
