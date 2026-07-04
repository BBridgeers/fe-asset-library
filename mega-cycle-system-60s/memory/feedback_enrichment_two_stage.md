---
name: Two-Stage Enrichment Pattern
description: MX-lookup alone is insufficient signal; always content-match before promoting domain→email
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
When enriching phone-only leads to email-able, NEVER auto-write `email = info@<domain>` based on MX lookup alone.

**Why:** <a recent session>  test showed 93% MX-yield. Inspection revealed many were generic-slug false positives — "Clean Room Laundromat" matched to `cleanroom.com`, "East Bay Laundry" to `eastbay.com`. These are real unrelated domains. Blast-sending `info@cleanroom.com` would hit a stranger and torch sender reputation.

**How to apply:** Two-stage required:

1. **Stage 1 — `enrich-phone-only-emails.cjs` (daytime OK, DNS only):** save `domain_candidate` + `domain_candidate_source: 'mx-lookup'`. Do NOT touch `email` field. Do NOT change status.

2. **Stage 2 — `verify-domain-candidates.cjs` (night-only per feedback_no_daytime_harvest):** fetch homepage, content-match against business name (≥2 distinct tokens), industry+city, or phone digits. Only on match: promote to `domain_verified` + write `email = info@<domain>` + `email_unverified:true` for send-batch SMTP gate.

Anything that auto-populates `email` without the second-stage gate is a deliverability bomb. The pattern applies to any future enrichment-via-guessing — domain, name, role, anything.
