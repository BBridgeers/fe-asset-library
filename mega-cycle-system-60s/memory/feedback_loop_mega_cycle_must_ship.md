---
name: /loop mega cycle must ship per iteration
description: Every /loop mega cycle iteration must ship something — pre-flight clean does not mean "idle ok". Rotate domains F/G/D when no fresh signal.
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
`/loop mega cycle` is not /daily-mega but it carries the same shipping requirement. Every wakeup must rotate through one of the 6 domains (A pipeline-fix · B harvest · C KG · D self-optimize · E recursive-learn · F unasked-creative · G dashboard) and ship a measurable improvement.

**Anti-pattern caught <a recent session>:** after context-compaction, defaulted to "Mega cycle held." text + ScheduleWakeup(100s) for ~50 consecutive iterations. the operator asked "why is it 'mega cycle held'" — that was the wake-up signal. The pattern broke immediately and 4 SMs shipped in the next 4 cycles ( recreate-tab,  shoot-list-card,  per-reel-prompts,  hook-DNA-card).

**Why:** Pre-flight "no fresh signal" was misread as "nothing to do." Wrong. Pre-flight clean means *the cycle starts blank, so I get to pick the domain*. F (unasked-creative) and G (dashboard) are always available regardless of upstream signals.

**How to apply (UPDATED <a recent session> 14:00 by the operator's explicit directive: "STOP DOING MEGA CYCLE BEING HELD"):**
- **ZERO holds.** Every single /loop mega cycle iteration must ship a measurable artifact (file edit, scheduled task, memory update, dashboard data, log entry). No exceptions for "just shipped substantial work" — that exception is rescinded.
- Daytime gates B/C/E off, so 6 → 4 active domains (A/D/F/G). Pick one and ship every cycle.
- Quote a real ship in the wakeup `reason` field every cycle. If reason ever says "held" or "steady", the rule was broken.
- Check Build/Fix Flux CRM memory each cycle: every cycle should still touch the dashboard or pipeline.

**Cost of holding:** decay + explicit user frustration. the operator's 50 idle wakeups felt wrong to him — he interrupted at  with an all-caps directive to stop holding. "Mega cycle held" is a failure mode of the loop skill — saying it triggers the user-frustration outcome.
