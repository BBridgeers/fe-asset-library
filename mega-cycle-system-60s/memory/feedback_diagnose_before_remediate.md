---
name: diagnose-before-remediate
description: "When a system is broken, find the root cause BEFORE applying any remediation. Don't ship \"the watchdog is the disease\" or \"restart fixes it\" — those are hypotheses, not findings. Trace down to the lowest layer (truth-signal hierarchy ). Cost of skipping: one wasted cycle per false fix."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---

When a system is broken, find the root cause **before** applying any remediation.

**Why:**  →  lesson, <a recent session> mega cycle session. I shipped  with "<your-LLM-service> engine state corruption, partial fix via restart, root-cause unresolved." The next cycle I found the *actual* root cause: `<your-router.cjs>` forced `num_ctx: 4096` on every router call, <your-local-model> loads with model-default 8192, mismatch → unload+reload (140s) → 90s timeout aborts mid-reload → engine state corrupts. One simple int caused the whole cascade. Restart was a symptom-treatment that lasted ~5 minutes; the source-code fix was the actual fix. Cost: one cycle () shipped before  found it.

The pattern: I had a plausible-sounding hypothesis (watchdog corrupting engine) that was *technically a contributing factor* but not the root cause. Shipping that hypothesis as a fix meant the bug would have kept happening in any deployment that re-enabled the watchdog. The deeper trace would have surfaced num_ctx mismatch on the first careful comparison of "direct curl that works" vs "router call that times out" — they used different options. I didn't compare carefully enough.

**How to apply:** Before declaring "fix" status on any non-trivial bug, run the Karpathy goal-driven check:
1. **What command proves the fix?** Name one specific way the fix could still be wrong.
2. **What's the next-lower layer of evidence?** (truth-signal hierarchy: aggregate → internal-write → recipient-render). For routing/integration bugs, that means comparing the working caller's exact inputs to the failing caller's exact inputs at the API boundary. Differ even by one parameter? That's where to look.
3. **Did the symptom go away or did the bug go away?** If you restart/reset to "fix" something, you've cleared the symptom but not the bug. Restart is a useful diagnostic (proves the bug is state-dependent) but not a fix.

Related: [[feedback_diagnostic_first_compounds]], [[feedback_diagnostic_first]], Superpowers Gate 4 (DEBUG → "NO FIXES WITHOUT ROOT CAUSE FIRST"), CLAUDE.md I-C Karpathy discipline #4 (Goal-Driven Execution).
