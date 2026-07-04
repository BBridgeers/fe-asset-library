---
name: Incremental Save Pattern for Senders
description: Email/SMS senders must persist tracker after EACH successful send, not end-of-batch — SIGTERM/timeout mid-batch causes duplicate-send blasts
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
Any sender script that mutates `outreach-tracker.json` (`emails_sent`, `last_contacted`, `status`) MUST persist the tracker after every successful send, not only at the end of the batch.

**Why:**  (<a recent session>) caught a near-miss: `<your-batch-script.cjs> --max=50 --live` hit a 480s SIGTERM with 30 emails already delivered via SMTP. Tracker state was held in memory and only flushed via `safeSaveTracker` after the loop completed — SIGTERM killed the process before that line. Without recovery, the next FluxFollowUpDrips run at 3:30pm would have RE-SENT Email-3 to those same 30 leads. Domain reputation hit + spam reports.

Recovery required reading `memory/recent-sends.jsonl` (which IS appended per-send) and reconstructing the diff into the tracker (`scripts/sync-tracker-from-sends.cjs`).

**How to apply:**
- After every `if (result.sent)` branch, immediately call `safeSaveTracker(trackerUpdated, { caller: '<script>:incremental' })`.
- Wrap in try/catch so save errors don't abort the rest of the batch.
- Keep the end-of-batch save as an idempotent safety net (tag as `:final` for log distinction).
- ~50ms write cost per send is acceptable — alternative is N-lead duplicate-send blast radius.

**Codified in repo:**
- `scripts/<your-batch-script.cjs>` ()
- `scripts/<your-send-script.cjs>` ()
- `scripts/send-followup-email3.cjs` + `email4.cjs` already had this ( caught earlier)

Apply to any new sender. Never save state once-at-end.
