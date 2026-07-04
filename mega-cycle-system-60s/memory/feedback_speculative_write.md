---
name: Speculative-Write Anti-Pattern
description: Never write a URL/file/email/identifier as if it exists without verifying the resource was actually created — downstream code trusts the field
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
Never write a field to the tracker (or any state file) that represents a created resource — a URL, file path, email address, deployed-asset reference — unless you've verified the resource was actually created. Downstream code reads the field as a *truth claim* about reality.

**Why:**  (<a recent session>) caught a 3,939-lead deliverability bomb. `scripts/backfill-mockup-urls.cjs:33` wrote `l.mockup_url = https://flux-mockups.netlify.app/${slug}.html` for every Indiana-batch lead during ingest. The slug-based URL was speculatively generated — the actual HTML files were never deployed to Netlify. 3,939 leads ended up with mockup_url fields pointing to URLs that returned 404. send-batch's `if (!l.mockup_url) return false` gate failed OPEN because the field was non-empty (just wrong). If enrichment had succeeded, 3,939 cold emails would have linked to broken pages. First-impression disaster + sender reputation hit. Spam complaints would have followed.

**How to apply:**

1. **Verify-then-write.** If your script generates a URL, first deploy/upload the resource. THEN write the URL only after confirming the resource is reachable (HEAD-check, file-exists check, API status response).

2. **If you must write speculatively**, mark the field as unverified: `mockup_url_pending: '<url>'` + `mockup_verified: false`. Downstream gates check the verified flag, not just presence.

3. **Add a verification sweep** for any speculative-write surface. `scripts/<your-cleanup-script.cjs>` () is the example — HEAD-checks all mockup URLs daily and nulls 4xx/5xx entries so the existing presence-gate works correctly.

4. **Treat third-party deploy state as canonical** (per truth-signal hierarchy ). The local tracker's `mockup_url='...'` is an aggregate. The lowest-write signal is the actual deployed asset's HTTP response. Verify against the lowest layer.

**Codified in repo:**
- `scripts/<your-cleanup-script.cjs>` () — daily 10:30pm HEAD-check sweep
- `scripts/enrich-phone-only-emails.cjs` () — already follows this pattern (domain_candidate not domain_verified until content-match)

Anytime a script writes a "this exists" field, add a verifier in the same PR.
