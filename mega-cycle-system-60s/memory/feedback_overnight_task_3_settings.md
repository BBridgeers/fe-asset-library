---
name: Overnight Windows Tasks Need 3 Settings (Not Just WakeToRun)
description: Windows scheduled tasks firing at overnight hours need WakeToRun=True + StopOnIdleEnd=False + RunOnlyIfIdle=False to survive. WakeToRun alone wakes the PC but doesn't prevent the idle-kill 10min later.  (<a recent session>) found this after  only got half the fix.
type: feedback
originSessionId: b5380f15-1693-4431-8c7c-21225fd18234
---
When registering or fixing a Windows scheduled task that fires at overnight hours (00:00-06:00), set THREE settings — not just WakeToRun:

```powershell
$t = Get-ScheduledTask -TaskName <Name>
$t.Settings.WakeToRun = $true              # PC wakes from sleep to fire
$t.Settings.IdleSettings.StopOnIdleEnd = $false  # don't kill task when PC re-idles 10min later
$t.Settings.RunOnlyIfIdle = $false         # task runs whether PC is idle or not
Set-ScheduledTask -InputObject $t | Out-Null
```

Setting WakeToRun ALONE is insufficient. The wake fires the task, but the PC has no user activity at 2:30am, so within 10 minutes Windows enters "idle end" and kills the running task with exit code **4294967295** (= -1, ERROR_CONTROL_C_EXIT). The task scheduler log shows successful start but mysterious "process terminated."

**Why:**  set WakeToRun=True on 3 overnight tasks. They still failed 7 more days because StopOnIdleEnd=True was killing them mid-run.  traced 4294967295 to StopOnIdleEnd and swept 27 affected tasks at once. The pattern was invisible to introspection — `Get-ScheduledTaskInfo` shows LastResult=4294967295 but doesn't reveal the cause is in IdleSettings.

**How to apply:**
- When creating ANY new overnight task with `Register-ScheduledTask`: pass Settings with all 3 fields set.
- When fixing an existing 2:30am task that returns 4294967295: don't just check WakeToRun. Inspect `.Settings.IdleSettings.StopOnIdleEnd` — if True, that's the cause.
- The audit script `scripts/cron-registry-audit.cjs` now flags this class (). Sunday 7:40am weekly run catches future regressions.
- For DAYTIME tasks (06:00+), this rarely matters because user activity prevents idle. Still safer to set all 3 if the task is critical.
