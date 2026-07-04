# Architecture

## Data flow

```
┌────────────────────┐
│  Scraper (yours)   │  Google Maps / Apify / Hunter / scraped lists
│                    │
│  output: lead obj  │  { business, email, industry, phone, website, ... }
└────────┬───────────┘
         ↓
┌────────────────────┐
│ data/outreach-     │  THE CRM. Single source of truth.
│ tracker.json       │  Read/write only via lib/crm.cjs
└────────┬───────────┘
         ↓
┌────────────────────┐
│ enrich-contacts-   │  Pulls owner names from About pages + Google search.
│ free.cjs           │  Marks dead domains so you don't retry forever.
└────────┬───────────┘
         ↓
┌────────────────────┐
│ mockup-lite.cjs    │  Generates a per-lead HTML mockup (their business,
│                    │  their colors, your CTA). Saves to mockups/<slug>.html.
└────────┬───────────┘  Host the folder on Netlify/Vercel/S3.
         ↓
┌────────────────────┐
│ send-cold-         │  Builds Email 1 (full HTML w/ mockup preview card).
│ outreach.cjs       │  Goes through lib/email.cjs which enforces:
│                    │    - daily cap (default 25)
│                    │    - per-recipient 60-min dedup
│                    │    - asset gate (won't send if mockup URL 404s)
│                    │    - case-study guard (blocks fabricated testimonials)
└────────┬───────────┘
         ↓ wait 3 days
┌────────────────────┐
│ send-email2-batch  │  Plain-text follow-up. Looks like a manual reply
│                    │  in the same thread. NO HTML, NO LINKS in body.
└────────┬───────────┘
         ↓ wait 4 days
┌────────────────────┐
│ send-followup-     │  Plain-text value-add. Light-touch.
│ email3.cjs         │
└────────┬───────────┘
         ↓ wait 7 days
┌────────────────────┐
│ send-followup-     │  Plain-text breakup. "Last note from me — okay if
│ email4.cjs         │  this isn't a fit, just let me know either way."
└────────┬───────────┘
         ↓
┌────────────────────┐
│ check-replies.cjs  │  IMAP read of inbox + spam folder. Mark thread as
│                    │  replied. Halts further sends to that lead.
└────────┬───────────┘
         ↓
┌────────────────────┐
│ reply-categorizer  │  Regex-first classifier:
│ .cjs               │    interested | question | objection | unsubscribe |
│                    │    out_of_office | spam_filter | other
│                    │  Surfaces hot replies in memory/categorized-replies.jsonl
└────────────────────┘
```

## Key design decisions

### Why HTML for Email 1, plain-text for Email 2-4?

- **Email 1** = first impression. Full HTML5 doc with branded preview card embedded. Mockup link is the conversion lever — the recipient should be able to scan it in 5 seconds.
- **Email 2-4** = follow-ups. Plain text + same `Re: <subject>` thread heading makes it look like a personal nudge, not another marketing blast. Spam filters love this. Reply rates 2-3x better than HTML follow-ups.

### Why a JSON file as the CRM (not a database)?

- Single-operator scale (1-10K leads). JSON fits in memory.
- File-based = git-versioned diff history. You can see exactly when a lead's status changed.
- Atomic writes via `lib/core.cjs::saveJSON` (write to `.tmp` then rename).
- For 100K+ leads or multi-user → upgrade to SQLite or Postgres. The CRM contract (`lib/crm.cjs`) abstracts the storage so this is a one-file swap.

### Why a per-recipient 60-min dedup?

`lib/email.cjs:579` checks `recent-sends.jsonl` before any send. Edge case it catches: cron retry storms, double-fired follow-up scripts, race between manual + scheduled sends. Without it, one logic bug spam-bombs your best lead.

### Why daily cap + warmup?

Google flags new senders that suddenly burst high volume. The warmup ramp ('lib/email.cjs::dailyCap') starts low and increases gradually based on `DOMAIN_START_DATE`. For a brand-new domain, expect 2-5/day for the first week, ramping to 25-50 over 4-6 weeks.

### Why asset-gate the mockup URL?

If the mockup hosting deploy is broken, every Email 1 sent during that window is a broken-link delivery — recipient clicks, hits 404, marks as spam. Asset gate `HEAD`-checks the URL before send. If 404, the lead skips this batch and waits for the deploy to come back.

## Where to extend

- **Multi-mailbox**: rotate sender pool in `lib/email.cjs::createTransport`. Each mailbox needs its own warmup state in `data/email-cap.json`.
- **AI-personalized openers**: there's an `opener` field in lead objects — populate it via your favorite LLM (DeepSeek, Claude, GPT) per industry/lead and `lib/outreach.cjs::buildEmail1` will inject it.
- **A/B subject lines**: add a `subject_template_id` field to each lead, swap subject by template, then bucket reply rates by template_id. The `outreach-learning.cjs` pattern (referenced in archive) auto-picks winners by industry × template.
- **Reply auto-classifier upgrade**: `reply-categorizer.cjs` is regex-first. Pipe through an LLM for higher accuracy — same JSONL output shape.
