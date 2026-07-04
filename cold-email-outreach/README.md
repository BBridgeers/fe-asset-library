# Cold-Email Outreach System

A working pipeline for scraping local business leads, enriching their contact info, generating personalized website mockups, and sending a 4-email cold-outreach sequence with reply detection. Designed for solo agencies / freelancers selling websites or services to local businesses.

> **Sanitized share** — all personal info, brand names, customer data, API keys, and live URLs have been replaced with `{{PLACEHOLDERS}}` or generic stubs. The CRM starts empty — populate with your own scrapes.

## What it does

End-to-end: scrape leads → generate a personalized website mockup for each → email it as the first touch (HTML with embedded preview card linking to the live mockup) → 3 text-only follow-ups → reply detection → CRM updates.

1. **Scrape** local businesses (Google Maps, Apify, Hunter.io fallback)
2. **Enrich** contact names from About pages + Google search
3. **Score & queue** leads by industry, website state, score
4. **Generate website mockups** — `lib/mockup.cjs` (the FULL 102 KB generator with 13+ industry templates: HVAC, plumbing, dental, roofing, auto, barber, cleaning, restaurant, coffee, etc) + `scripts/godly-mockup-generator.cjs`. Each lead gets a standalone HTML mockup with their business name, industry-appropriate copy, marquee, services, contact info. Save to `mockups/<slug>.html`, deploy to Netlify/Vercel/your-host.
5. **Compose Email 1** (HTML w/ mockup preview card) — `lib/email1-v2-builder.cjs` builds full HTML5 doc with branded gradient preview card linking to the live mockup URL. Industry-specific reasoning. Personalized greeting.
6. **Compose Emails 2, 3, 4** — text-only follow-ups. `Re: <subject>` keeps the same Gmail thread. No HTML, no links in body. Looks like a manual reply, not a marketing blast. 2-3x reply rate vs HTML follow-ups.
7. **Send** via Gmail / SMTP with per-day cap (default 25/day) + daily warmup ramp + per-recipient 60-min dedup + asset gate (won't send if mockup URL 404s) + case-study guard (blocks fabricated testimonials)
8. **Check replies** via IMAP, classify (`interested` / `question` / `objection` / `unsubscribe` / `out_of_office` / `spam_filter` / `other`)
9. **Update CRM** state automatically — no double-sends, no follow-ups after a reply

## Quick start

```bash
# 1. Install deps
npm install

# 2. Copy env template and fill in YOUR values
cp .env.example .env
# Edit .env: GMAIL_APP_PASSWORD, ANTHROPIC_API_KEY (optional), APIFY_TOKEN (optional), etc.

# 3. Seed your CRM (or scrape fresh leads)
# data/outreach-tracker.json starts empty: { "leads": [] }
# Either paste your own leads in there or run:
node scripts/scrape-google-business.cjs --location "Your City, ST" --industry "hvac"
# (script omitted from this share — write your own or use Apify)

# 4. Enrich contact names
node scripts/enrich-contacts-free.cjs --limit 20

# 5. Verify deliverability before sending anything
node scripts/verify-emails.cjs

# 6. Dry-run cold outreach
node scripts/send-cold-outreach.cjs --dry-run

# 7. Send live (default cap = 25/day)
node scripts/send-cold-outreach.cjs

# 8. Check replies
node scripts/check-replies.cjs
```

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full data flow.

```
scrape  →  CRM (data/outreach-tracker.json)
                   │
                   ├──→  enrich (about-page + Google)
                   │
                   ├──→  mockup gen (lib/mockup-lite.cjs)
                   │
                   ├──→  Email 1 (HTML, mockup preview)
                   │       ↓ wait 3 days
                   ├──→  Email 2 (text-only, "bumping this")
                   │       ↓ wait 4 days
                   ├──→  Email 3 (text-only, value-add)
                   │       ↓ wait 7 days
                   └──→  Email 4 (text-only, breakup)
                              ↓
                   IMAP reply check
                              ↓
                   reply-categorizer → mark replied/qualified/unsubscribed
                              ↓
                   CRM updated, follow-ups halted
```

## What's IN this share

- `lib/` — 11 core modules:
  - **`mockup.cjs`** — FULL industry-template generator (HVAC, plumbing, dental, roofing, auto, barber, cleaning, restaurant, coffee, etc — 102 KB of templates)
  - `mockup-lite.cjs` — minimal fallback for unsupported industries
  - `email.cjs` — send orchestration with daily cap + warmup + dedup + asset gate + case-study guard
  - `email-template.cjs` — generic copy + signature wrapper
  - `email1-v2-builder.cjs` — Email 1 HTML5 builder with mockup preview card
  - `outreach.cjs` — sequence orchestration + industry-specific reasoning
  - `crm.cjs` — single source of truth for leads (JSON-backed)
  - `hardened-fetch.cjs` — rotating UA + transient retry
  - `core.cjs` — paths, log, atomic writes, error handling, env loader
  - `case-study-guard.cjs` — blocks fabricated-testimonial sends
  - `soft-failure.cjs` — silent-failure logger
- `scripts/` — 11 pipeline scripts:
  - `godly-mockup-generator.cjs` — runs `lib/mockup.cjs` over the CRM, generates per-lead mockups
  - `mockup-screenshot.cjs` — Puppeteer screenshot of mockup URLs (optional, for previews/embeds)
  - `host-mockups.cjs` — deploy mockups dir to Netlify
  - `enrich-contacts-free.cjs` — pulls owner names from About pages + Google
  - `send-cold-outreach.cjs` — Email 1 send (HTML w/ preview card)
  - `send-email2-batch.cjs` / `send-followup-email3.cjs` / `send-followup-email4.cjs` — text-only follow-ups
  - `check-replies.cjs` + `reply-categorizer.cjs` — IMAP check + classification
  - `verify-emails.cjs` — deliverability self-test
- `data/` — empty CRM template + log stubs
- `docs/` — ARCHITECTURE, SETUP, EMAIL_TEMPLATES guides
- `.env.example` — every env var the system reads
- `package.json` — node deps

## What's NOT in this share (intentionally)

- Real lead data (CRM is empty)
- API keys / Stripe live URLs / OAuth tokens
- Personal email signatures or phone numbers
- Mockup screenshots (each user's brand needs to be re-rendered)
- Reply history / send logs (memory/ + data/ are empty stubs)
- Apify scraper config (you provide your own actor + token)
- Specific industry templates (extracted; bring your own copy)

## Known limitations

- **Gmail-first.** SMTP transport is hardcoded to Gmail. To use SendGrid/Mailgun/SES, swap the transport setup in `lib/email.cjs::createTransport()`.
- **Single-sender.** Daily cap (25) and warmup logic assume one sender mailbox. Multi-mailbox = additional engineering.
- **No CAPTCHA solver.** If your scraper hits Cloudflare/Turnstile, the included `lib/hardened-fetch.cjs` rotates UAs but won't solve CAPTCHAs.
- **Mockup brand assets.** `lib/mockup.cjs` ships with 13+ industry templates and generic placeholder colors/fonts. Customize per-industry copy + colors in the `INDUSTRY` map at the top of `lib/mockup.cjs` to match your brand voice.

## License

MIT-style — use it, fork it, ship it. No warranty.

---

Built by a solo operator, shared because the tooling shouldn't have to be reinvented every time. If you ship a paying client off this, you owe me a beer (literal or metaphorical).
