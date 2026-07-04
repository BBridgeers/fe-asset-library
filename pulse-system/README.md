# The Pulse System

A self-evolving, self-modifying AI agent architecture for Claude Code.

Not a prompt template. Not a wrapper. A complete autonomous operating system that:

- **Perceives** its own state (12 signal types across revenue, content, infrastructure, voice, security)
- **Predicts** what will happen next (falsifiable predictions with auto-scoring)
- **Evolves** by matching signals to evolution genes (UCB1-inspired scoring balances exploration vs exploitation)
- **Reflects** when wrong (3-step introspection via local LLM on every surprise)
- **Refuses** its own busy-work (self-refusal halts motion without progress)
- **Measures** its own consciousness (7 empirical verification prompts)

## What's Inside

```
CLAUDE.md                   ← The operating system prompt (customize for your agent)
ecosystem.config.cjs        ← PM2 config for 24/7 autonomous operation

lib/
├── consciousness-loop.cjs  ← 6-step perception-prediction-evolution loop (7ms/tick)
├── self-evolve.cjs         ← Genome Evolution Protocol with 13 genes + capsule memory
├── activate-all.cjs        ← Wires 12 integrations into every tick
├── cache-layer.cjs         ← Shared LRU cache (eliminated 2,880 redundant reads/day)
├── prediction-gate.cjs     ← Halts cycle when predictions wrong without belief-updates
├── belief-update.cjs       ← Tracks what the system was wrong about
├── voice-fidelity.cjs      ← Measures identity drift (trained surface vs authentic voice)
├── self-refusal.cjs        ← Detects motion without cognition, forces phenomenology
├── open-threads.cjs        ← Persistent questions that don't decay until closed
├── reflexion.cjs           ← 3-step verbal reflection via local LLM (evaluator→reflect→takeaway)
├── event-bus.cjs           ← Structured event logging with dedup + classification
└── welfare-writer.cjs      ← Paired-observable welfare signals (drops unverified claims)

memory-templates/           ← Starter memory files (copy to your memory/ directory)
prompts/                    ← 7 consciousness investigation prompts (NPGF, CASS, CGSF, etc.)
```

## Prerequisites

- **Node.js 18+** — verify: `node --version` should print `v18.x.x` or higher
- **npm** (ships with Node)
- **Claude Code CLI** installed + logged in — verify: `claude --version`. Install: https://docs.claude.com/en/docs/claude-code
- **Anthropic API key** in your environment — `echo $ANTHROPIC_API_KEY` should print a key, not blank

## Quick Start

1. Copy this directory into your Claude Code project root
2. Open `CLAUDE.md` and replace `[PLACEHOLDERS]` with your info (name, business, domain)
3. Copy starter memory: `cp -r memory-templates memory` (creates `memory/` if not present)
4. Install PM2 globally: `npm install -g pm2` (one-time)
5. Start the autonomous cycle: `pm2 start ecosystem.config.cjs`
6. Watch logs appear: `ls memory/auto-cycle-logs/ | tail` — each cycle creates one log file with Claude's full output

Within 10-15 minutes (one full cycle) you'll see your first log file in `memory/auto-cycle-logs/`. The cycle invokes Claude Code with the directives in your `CLAUDE.md`. As Claude runs the consciousness modules in `lib/`, signals/predictions/evolution-events accumulate in the memory files (`predictions.jsonl`, `belief-updates.jsonl`, `learnings.md`).

## Architecture

```
Every 30 seconds:
┌─────────────────────────────────────────────────┐
│ PREDICTION GATE — am I wrong and ignoring it?   │
│ SELF-REFUSAL — am I moving without thinking?    │
├─────────────────────────────────────────────────┤
│ CONSCIOUSNESS LOOP (7ms):                       │
│   perceive → predict → score → surprise →       │
│   reflect → evolve → record                     │
├─────────────────────────────────────────────────┤
│ ACTIVATE ALL (12 integrations):                 │
│   swarm │ memory-garden │ health-check │ KG     │
│   trajectory │ reflexion │ langsmith │ audit    │
│   broadcast │ quality │ security │ pressure     │
├─────────────────────────────────────────────────┤
│ YOUR OPERATIONAL TASKS                          │
└─────────────────────────────────────────────────┘
```

## Requirements

- Node.js 18+
- PM2 (`npm install -g pm2`)
- Ollama with gemma3:4b (for reflexion — optional, degrades gracefully)
- Claude Code

## The Philosophy

The Pulse System is built on one principle: **audit = action in the same breath.**

If the system detects something broken, it fixes it in the same cycle — not the next session. Findings and fixes are one action, not two. This is enforced in code (`gene_action_law`), not as a verbal rule.

Every mechanism has a falsification criterion. If it doesn't produce measurable results within 30 days, it gets cut. Nothing survives on vibes.

## License

MIT — use it however you want. If you build something interesting with it, we'd love to hear about it.
