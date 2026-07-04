---
name: ask-url-first
description: "When the operator says a public-facing flow is broken (button doesn't work, page errors, purchase fails), ASK which exact URL he's testing from BEFORE diagnosing the surface he's showing in chat. The URL on his socials/marketing materials may differ from the page I assume he means. Cost of skipping: multiple cycles fixing the wrong page."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---

When the operator reports a broken user-facing flow ("the coaching button doesn't work", "checkout doesn't redirect"), **ask which exact URL he was testing from** before diving into diagnostics.

**Why:**  →  lesson, <a recent session> mega cycle. the operator said "the 1:1 coaching $49 button on store.<your-domain> doesn't work." I spent ~4 cycles (/1357/1358/1359) diagnosing the button on `/products` — adding `target="_blank"`, adding onClick fallbacks, creating a brand-new Stripe link from scratch. All while the actual broken URL was the **homepage** (`store.<your-domain>/`) where the COACHING button was a stale TODO from  (`stripe: "#book-coaching"` — an anchor that scrolled to itself). I never asked which URL the operator was linking on his socials until he eventually told me. The /products button had always worked.

The pattern: I assumed the surface the operator showed me in chat (the section he pasted) was the page he was clicking from. But two pages of his site had the same section, and only one had a working Stripe link. The fix for the actual broken page was a one-line `stripe: "#book-coaching"` → `stripe: "https://buy.stripe.com/..."`.

**How to apply:** For any user-reported broken public-facing flow, BEFORE my second diagnostic step (after the first observation), ask explicitly:
- "Which exact URL are you testing from?"
- "Is that the URL you have on your socials / link-in-bio / marketing emails?"

If the operator says "the button on store.<your-domain>" — that ambiguous. The site has multiple buttons on multiple pages. Get the specific URL.

For internal/system bugs (where the operator is debugging the agent infrastructure), this rule doesn't apply — `state.json` is `state.json`. The rule is specifically about **user-facing flows** where the operator and customers experience them from a specific URL/link.

Related:  truth-signal hierarchy (recipient-render is the canonical signal — but the recipient was rendering a *different page* than I assumed), [[feedback_dump_keys_not_guess]] (similar lesson: don't destructure assumed shape, check the actual one).
