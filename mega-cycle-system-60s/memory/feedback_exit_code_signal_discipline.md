---
name: Exit Code Signal Discipline
description: Daily/scheduled scripts should exit 0 always (modulo real crashes). Issue counts go to log files, not exit codes. Mixing "task ran, found issues" with "task crashed" via exit codes pollutes monitoring.
type: feedback
---

Audit/check scripts that run on a daily schedule should always `process.exit(0)` on completion, regardless of how many issues they found. Real crashes still propagate as non-zero (via Node's default uncaught-exception handling or explicit error catches).

**Why:** A common pattern is `process.exit(issues.length > 0 ? 1 : 0)`. It feels right — "exit code reflects whether the audit was clean." But Task Scheduler (and equivalent monitoring tools) treat ANY non-zero exit as a failure. The audit dashboard fills up with red "Last result: 1" across half a dozen daily tasks, even though every one of them ran fine and just happened to find issues. Real crashes (which produce exit 1 too) get camouflaged in the noise.

The exit code is for the SUPERVISOR. The issue count is for the OPERATOR. Two different audiences, two different channels.

**How to apply:**

1. **Route issues to a structured log**, not the exit code:
   ```js
   fs.appendFileSync('memory/audit-log.jsonl', JSON.stringify({
     ts: new Date().toISOString(),
     warnings: warnings.length,
     failures: failures.length,
     issues: warnings.concat(failures)
   }) + '\n');
   process.exit(0);
   ```

2. **For "did the audit find anything" decisions**, read the log file. Anything that grep/tail can do beats parsing exit codes from a status page.

3. **Real crashes still exit non-zero** automatically — Node sets `process.exitCode = 1` on uncaught exceptions. You don't need to handle this.

4. **For wrapping scripts that DO need to bubble issue-count to a CI gate** (deploys, PR checks), keep the non-zero exit but make it explicit with a different code: `exit(99)` for "issues found, not a crash." Then the CI only fails on `1` or `2`, and you can `|| true` the `99`.

**Anti-pattern:** the user looks at their daily task list and sees 6 red exit-1 reports, thinks half their automation is broken, spends an hour investigating, finds out all 6 are just "audit found issues" — which is what the audit is supposed to do. Time lost to false-positive noise.

**Migration scan:** grep your audit scripts for `process.exit(.*\? 1 : 0)` or `process.exit(issues|fail|err|count|stale|warn|miss)`. Each match is a candidate for this fix.

Pair with [[silent_skip_pattern]] (every filter rejection needs a named counter — same audience-routing principle) and [[diagnostic_first]] (the surfacer matters more than the exit code).
