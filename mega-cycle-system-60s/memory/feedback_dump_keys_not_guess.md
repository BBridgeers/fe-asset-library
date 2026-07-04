---
name: Dump All Keys, Don't Guess Field Names
description: When reading signals/state from any object, dump ALL keys first before destructuring specific ones. CamelCase vs snake_case assumptions cost 14 cycles of missed revenue-adjacent inbound during the <a recent session> /loop session.
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
When pulling signals from `getState()`, state objects, JSONL entries, or any structured data — dump ALL keys (`Object.keys()`, `console.log(JSON.stringify(obj, null, 2))`) BEFORE pattern-matching specific fields. Don't assume camelCase when the code might use snake_case or vice versa. The cost of one extra full-dump is 30 seconds; the cost of being wrong is hours of missed signal.

**Why:** In the <a recent session> /loop session I destructured `interestedRepliesLast24h` / `interestedRepliesAwaiting` from `getState().signals` across 14 cycles. The actual field names were snake_case: `interested_replies_last_24h` / `interested_replies_awaiting`. The destructured names returned `undefined`, which evaluates as zero — I thought there were zero awaiting replies. In reality there were SIX: <a real customer's $700/wk paid-partnership negotiation had been awaiting the operator-side response for 8 hours. Cost: real revenue-adjacent inbound rotting for nearly half a day.

**How to apply:**
- When a signal field returns 0, undefined, or null and that feels surprising, immediately dump the full object before continuing. `console.log(JSON.stringify(obj, null, 2))` is one line.
- When migrating between code paths that may use different casing conventions, grep for both styles before settling on one.
- This applies to ALL structured data sources, not just state-aggregator signals: your structured log uses one field name (not `category`/`intent`); derivative reports use another (not `.leads`); yet another mixes camelCase and snake_case (snake mixed with deeper camelCase). Each schema is different — verify before destructuring.
- The "absent signal" hypothesis is suspicious by default. Real systems usually have signal; missing signal usually means I'm looking in the wrong field, not that nothing is happening.
