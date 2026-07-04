# Setup

## 1. Install

```bash
git clone <wherever-you-host-this> cold-email-outreach
cd cold-email-outreach
npm install
```

## 2. Gmail App Password (or other SMTP)

Cold email through your personal Gmail = limited to ~500/day. Through a dedicated cold-email-domain Gmail (e.g. `outreach@yourdomain.com`) = same limit but better deliverability if domain is warm.

For Gmail:
1. Enable 2FA: https://myaccount.google.com/security
2. Generate App Password: https://myaccount.google.com/apppasswords (pick "Mail" + "Other")
3. Copy the 16-char password (no spaces) into `GMAIL_APP_PASSWORD` in your `.env`

For SendGrid / Mailgun / SES: edit `lib/email.cjs::createTransport()` and swap the nodemailer config.

## 3. Domain warmup

If your sending domain is brand new, you MUST warm it up before blasting. Either:

- **Manual**: send 2-5 emails/day for week 1, ramp 5-10 in week 2, etc. Daily-cap is enforced automatically by `lib/email.cjs` via `DOMAIN_START_DATE` in your `.env`.
- **Service**: pay for Mailwarm / Warmup Inbox / Smartlead-warmup ($15-50/mo). Run alongside this system. Faster ramp, better reputation.

Verify your warmup is healthy:

```bash
node -e "console.log(require('./lib/email.cjs').dailyCap())"
```

## 4. Seed your CRM

`data/outreach-tracker.json` ships with `{"leads": []}`. Three options:

**Option A — paste a list you already have:**
```json
{
  "leads": [
    { "business": "ABC HVAC", "email": "info@abchvac.com", "industry": "hvac", "score": 7 },
    { "business": "Smith Plumbing", "email": "smith@smithplumb.com", "industry": "plumbing", "score": 6 }
  ]
}
```

**Option B — Apify Google Maps scraper (writes to your CRM):**
```bash
# Install: https://apify.com/compass/google-maps-extractor
# Write your own wrapper that pulls results and pushes into outreach-tracker.json
```

**Option C — Hunter.io enrichment from a domain list:**
```bash
node scripts/enrich-with-hunter.cjs   # (NOT included in this share — write your own)
```

## 5. Verify deliverability

```bash
node scripts/verify-emails.cjs
```

Sends a self-test email to your own inbox. If you see it (not in spam), your transport works. If it lands in spam, fix SPF/DKIM/DMARC on your domain BEFORE sending to leads.

DNS records to set on your sending domain:
- **SPF**: `v=spf1 include:_spf.google.com ~all` (or your provider's include)
- **DKIM**: provider-specific, copy from Gmail admin or SES console
- **DMARC**: `v=DMARC1; p=quarantine; pct=100; rua=mailto:dmarc@youragency.com;`

Check at: https://mxtoolbox.com/SuperTool.aspx

## 6. First send (dry-run)

```bash
node scripts/send-cold-outreach.cjs --dry-run
```

Will print every email it WOULD send (subject, body, recipient) without actually sending. Read the output. If anything looks bad, fix templates in `lib/email-template.cjs` or `lib/email1-v2-builder.cjs` before going live.

## 7. Live send

```bash
node scripts/send-cold-outreach.cjs
```

Sends up to `EMAIL_DAILY_CAP` (default 25). Marks each lead `email1_sent_at` in the CRM. Won't re-send.

## 8. Cron / scheduling

Set up a daily cron (Linux/Mac) or Windows Scheduled Task:

**Cron** (Linux/Mac):
```
0 9 * * 1-5    cd /path/to/cold-email-outreach && npm run send >> logs/send.log 2>&1
0 10 * * 1-5   cd /path/to/cold-email-outreach && npm run replies:check >> logs/replies.log 2>&1
0 11 * * 1-5   cd /path/to/cold-email-outreach && npm run followup:2 >> logs/fu2.log 2>&1
```

**Windows Scheduled Task** (PowerShell):
```powershell
$action = New-ScheduledTaskAction -Execute "node.exe" -Argument "scripts/send-cold-outreach.cjs" -WorkingDirectory "C:/path/to/cold-email-outreach"
$trigger = New-ScheduledTaskTrigger -Daily -At 9am
Register-ScheduledTask -TaskName "ColdEmailDaily" -Action $action -Trigger $trigger
```

## 9. Reply checking

Run after every send batch:

```bash
node scripts/check-replies.cjs
node scripts/reply-categorizer.cjs
```

Output: `memory/categorized-replies.jsonl`. Each row is one reply with `category` (interested / question / objection / unsubscribe / out_of_office / spam_filter / other). The CRM is updated automatically — leads marked `responded` won't get follow-ups.

## 10. Common pitfalls

- **Sending too many too fast** — Gmail will rate-limit (Error 421-7). Lower `EMAIL_DAILY_CAP`.
- **Wrong domain in From** — verify `FLUX_EMAIL` matches the mailbox the App Password is from.
- **Mockup 404** — asset gate skips sends if the URL doesn't return 200. Deploy your mockup hosting first.
- **Replies not detected** — IMAP requires "Less Secure App Access" disabled + App Password (NOT regular password). If using OAuth, swap to xoauth2 in `scripts/check-replies.cjs`.
- **Sender reputation tanks** — Google Postmaster Tools (https://postmaster.google.com) is mandatory for monitoring. Add your domain after week 1.

That's the full setup. Ship.
