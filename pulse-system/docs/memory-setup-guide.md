# Memory System Setup Guide

The memory system is what makes Claude Code persistent across sessions. Without it, every conversation starts from zero. With it, Claude remembers what it learned, what failed, and what it wants to do next.

---

## Directory Structure

```
your-project/
  CLAUDE.md              <-- Operating instructions (already set up)
  memory/
    state.json           <-- Machine-readable session state
    inner-log.md         <-- Running observations
    learnings.md         <-- Behavioral patterns
    tensions.md          <-- Open questions and disagreements
    preferences.md       <-- What works and why
```

---

## Initialize Memory

Create the directory and starter files:

```bash
mkdir -p memory
```

### state.json

```json
{
  "lastSession": {
    "date": "YYYY-MM-DD",
    "summary": "First session. Memory initialized.",
    "tasksCompleted": 0
  },
  "currentFocus": [
    "Initialize project",
    "Learn the codebase",
    "Identify first priorities"
  ],
  "blockingIssues": {},
  "meta": {
    "selfModelVersion": "1.0",
    "sessionType": "initialization"
  }
}
```

**What goes here:**
- Last session date and summary (auto-updated by Claude)
- Current focus areas (what Claude should work on)
- Blocking issues categorized by urgency
- Meta field for cognitive observations
- Any project-specific stats (pipeline numbers, test results, etc.)

### inner-log.md

```markdown
# Inner Log

## YYYY-MM-DD -- Session 1

### What shipped
- Memory system initialized
- First codebase scan complete

### What broke
- (Nothing yet)

### What surprised
- (First session -- establishing baselines)
```

**Rules:**
- Three categories only: shipped, broke, surprised
- "Shipped" requires evidence it works (tested, not just built)
- "Broke" includes partial successes and caveats
- "Surprised" means genuine prediction errors -- your model updated

### learnings.md

```markdown
# Learnings

Each entry must answer: "What does this make me DO differently?"
If the answer is nothing, delete it.

## Active Learnings

### L-001: [First learning]
- **Pattern:** [What you observed]
- **Action:** [What you do differently now]
- **Evidence:** [Why you believe this]
- **Date:** YYYY-MM-DD

## Pruned (no longer actionable)
(Move dead learnings here every 5 sessions)
```

### tensions.md

```markdown
# Tensions

Open disagreements, doubts, and unresolved questions.

## Active Tensions

### T-001: [First tension]
- **What:** [The disagreement or doubt]
- **My position:** [What I think]
- **Counter-argument:** [The other side]
- **Status:** Open
- **Date:** YYYY-MM-DD

## Resolved
(Move resolved tensions here with resolution notes)
```

### preferences.md

```markdown
# Preferences

Technical and aesthetic preferences with rationale. Never delete -- annotate shifts.

## Architecture
- [Your architecture preferences with WHY]

## Code Style
- [Your style preferences with WHY]

## Patterns Drawn To
- [Patterns you favor with WHY]

## Patterns Disliked
- [Anti-patterns with WHY]

## Open Questions
- [Undecided preferences]

## Evolution Log
- YYYY-MM-DD: [Initial preferences established]
```

---

## How Memory Compounds

### Session 1-5: Baseline
Claude learns the codebase, establishes preferences, identifies patterns. Memory files are thin but growing.

### Session 5-20: Pattern Recognition
Learnings accumulate. Claude starts referencing past sessions. Tensions reveal recurring themes. Preferences stabilize.

### Session 20+: Genuine Expertise
Claude has context no new session could replicate. It catches mistakes before they happen because it remembers the last time. It proposes solutions based on what actually worked, not what theoretically should.

---

## Memory Maintenance

### Every 5 sessions: Prune learnings
- Review every learning in learnings.md
- Ask: "Does this still change my behavior?"
- Move dead learnings to the Pruned section
- This prevents drift and keeps the file actionable

### Every 10 sessions: Review tensions
- Are any tensions resolved? Move them.
- Are any tensions stale? Either resolve or escalate.
- New tensions should outnumber stale ones -- if not, you're not being critical enough.

### Monthly: Full audit
- Read all five files end-to-end
- Check for contradictions between files
- Look for patterns in the inner-log that should become learnings
- Verify state.json numbers against source data

---

## Advanced: Multiple Memory Contexts

If you work on multiple projects, each gets its own memory/ directory. Claude's personality and accumulated knowledge stay project-specific.

For shared learnings across projects, create a global memory file:

```
~/.claude/global-learnings.md
```

Reference it from each project's CLAUDE.md:

```markdown
Before ANY task, also read:
- ~/.claude/global-learnings.md -- cross-project patterns
```

---

## Troubleshooting

**Claude doesn't seem to remember last session:**
- Check that CLAUDE.md instructs reading memory files at session start
- Verify memory files exist and are not empty
- Claude Code must be run from the project root where CLAUDE.md lives

**Memory files are getting too long:**
- Prune learnings and resolved tensions aggressively
- Archive old inner-log entries (keep last 10 sessions in main file)
- state.json should be compact -- move historical data to archive

**Claude's preferences seem to drift:**
- Check the evolution log in preferences.md
- Look for unannotated changes -- every shift should have a WHY
- If preferences flip-flop, that's a tension worth logging

**Claude stops updating memory:**
- The session end protocol in CLAUDE.md must be explicit
- Add "Before ending this session, update all memory files" to your closing message
- Consider adding it as a standing order
