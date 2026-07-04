# Email Templates — How to Customize

The 4 emails in this sequence are built by:
- `lib/email-template.cjs` — generic copy + signature wrapper
- `lib/email1-v2-builder.cjs` — Email 1 (HTML, mockup preview)
- `lib/outreach.cjs` — orchestration + per-step subject/body picking

## Email 1 (HTML)

**Goal**: 5-second scan. Recipient sees their business name in a preview card with a working website mockup. CTA = "click to see live preview."

**Structure** (built by `email1-v2-builder.cjs`):
```
<!DOCTYPE html>
<html>
  <body>
    <p>Greeting w/ first name (or fallback)</p>
    <p>One-sentence reason you reached out — industry-specific</p>
    <preview-card>                ← branded gradient box
      <business-name>
      <"See live preview" CTA>    ← links to mockup URL
    </preview-card>
    <p>One-sentence what-you-offer + price anchor</p>
    <signature />
  </body>
</html>
```

**Where to edit:**
- Greeting line: `lib/outreach.cjs::buildEmail1` (find "Hi {firstName}" and adjust)
- Industry-specific reason: `lib/email1-v2-builder.cjs::INDUSTRY_REASONS` map (HVAC, plumbing, dental, etc — add your verticals)
- Price anchor: `lib/email1-v2-builder.cjs::PRICE_ANCHOR` constant
- Signature: `lib/email-template.cjs::buildSignature(senderName, agencyName, agencyDomain, agencyPhone)`

## Email 2 (text-only follow-up)

**Goal**: Looks like a manual reply. Same `Re: <Email 1 subject>`. No HTML, no links in body, no preview cards.

**Structure** (built by `outreach.cjs::buildEmail2`):
```
bumping this — anything I can help clarify?

— {first name}
```

That's it. 2 lines. Plain text. Ships clean past spam filters.

**Where to edit**: `lib/outreach.cjs::buildEmail2` — there are 3-5 variant phrasings, the script rotates them so identical text isn't sent to all leads.

## Email 3 (text-only value-add)

**Goal**: Light-touch nudge that gives something. Could be a stat, a quick observation about their site, a relevant tip.

**Structure**:
```
Hey {firstName} — saw your site uses {detail observed}. {one-sentence helpful note}.

Worth a quick chat? 15 min, no pitch.

— {first name}
```

**Where to edit**: `lib/outreach.cjs::buildEmail3`. The "{detail observed}" comes from the `enrichment` field on the lead — populate it during your scrape (e.g. "Wix template", "no SSL", "missing phone in header", "Google PageSpeed score 32/100").

## Email 4 (text-only breakup)

**Goal**: Door-closer. Forces a yes/no. High response rate because no future emails creates urgency.

**Structure**:
```
{firstName} — last note from me on this.

Okay if it's not a fit. If you'd like to revisit later, just reply with "later" and I'll circle back in 90 days.

— {first name}
```

**Where to edit**: `lib/outreach.cjs::buildEmail4`. Don't soften this one — the breakup framing is what drives the reply.

## Subject lines

Subject lines live in `lib/outreach.cjs::SUBJECT_LADDER`. Default ladder:

```
Email 1: "{Business Name} website redesign"
Email 2: "Re: {Business Name} website redesign"   ← same thread
Email 3: "Re: {Business Name} website redesign"   ← still same thread
Email 4: "Re: {Business Name} website redesign"   ← still same thread
```

The `Re:` prefix on follow-ups keeps Gmail threading, which dramatically increases open rates on emails 2-4.

**A/B testing**: store a `subject_template_id` on each lead before sending. Track reply rate per template_id × industry. Drop templates with <2% reply rate after 30+ sends.

## Sender variation (anti-pattern detection)

Spam filters flag identical body text across many recipients. The `outreach.cjs` builders include 2-3 phrasing variants per email step and pick at random per-lead. To add more:

```js
// lib/outreach.cjs
const EMAIL_2_VARIANTS = [
  "bumping this",
  "anything I can clarify?",
  "still alive over here, just checking in",
  "did this make it to your inbox?",
];
```

Rotation is automatic — each lead gets a hash of `lead.id` modulo the variant count.

## Voice rules (don't break)

- **No "guru" phrases**: "10x", "leverage", "unlock", "game-changer", "secret sauce", "blueprint", "hack". Spam filters score these.
- **No exclamation marks** in cold emails. Looks desperate.
- **Concrete > abstract**: "I sent 12 emails this morning" > "I scaled my outreach"
- **One ask per email**. Email 1 = "see preview". Email 2 = "anything I can clarify?". Don't pile.
- **Plain English signature**: name + agency + phone. Skip the inspirational quote.
