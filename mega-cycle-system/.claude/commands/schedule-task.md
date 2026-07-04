---
description: On-the-fly scheduled-task creation. Register a recurring or one-time scheduled job mid-loop based on a recurring pattern you've just noticed.
---

You just received `/schedule-task <description>`. This is the on-the-fly scheduled-task creation trigger. Use it any time during the mega-cycle loop when you decide a script needs to run on a recurring basis.

## What this skill does

1. **Identify the script + cadence** from the description:
   - What script to run (path or new file)
   - How often (daily / hourly / every-N-min / one-time)
   - At what time (if daily)
   - Any required env vars or working directory

2. **Choose the scheduler** based on platform:
   - **Windows**: `Register-ScheduledTask` via PowerShell
   - **macOS / Linux**: `crontab -e` append OR `systemd` user-unit
   - **Cloud agent platform**: their cron mechanism (if applicable)

3. **Register the task** with sensible defaults:
   - Start when available (don't skip a fire if the machine was off)
   - Allow start if on battery
   - Don't stop if going on battery
   - Execution time limit (30 min default — adjust per task)

4. **Verify registration** — query the task post-create + report next-run time

5. **Append to capability log** + commit

## Example invocation patterns

- `/schedule-task daily 7am — run lead-enrichment.cjs`
- `/schedule-task every 30 min — check inbox-bounces.cjs`
- `/schedule-task once tomorrow at 9am — fire promotional email batch`
- `/schedule-task hourly — sync analytics-dashboard.cjs`

## Windows Task Scheduler — PowerShell template

```powershell
$root = "<your project root>"
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
$action = New-ScheduledTaskAction -Execute "node" -Argument "scripts\<your-script>.cjs" -WorkingDirectory $root

# Daily
$trigger = New-ScheduledTaskTrigger -Daily -At "7:00am"

# OR every 30 min (use -Once with -RepetitionInterval)
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(2) `
  -RepetitionInterval (New-TimeSpan -Minutes 30) `
  -RepetitionDuration (New-TimeSpan -Days 365)

# OR hourly
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(2) `
  -RepetitionInterval (New-TimeSpan -Hours 1) `
  -RepetitionDuration (New-TimeSpan -Days 365)

Register-ScheduledTask -TaskName "AgentPulse<Name>" -Action $action -Trigger $trigger -Settings $settings -Force | Out-Null

Get-ScheduledTask -TaskName "AgentPulse<Name>" | Select-Object TaskName, State, @{n="NextRun";e={(Get-ScheduledTaskInfo $_).NextRunTime}} | Format-Table -AutoSize
```

## crontab template (macOS / Linux)

```bash
(crontab -l 2>/dev/null; echo "30 7 * * * cd <project root> && node scripts/<your-script>.cjs >> <log path> 2>&1") | crontab -
```

## Anti-patterns

- Don't schedule a task without first running it manually (smoke-test first)
- Don't use `AtStartup` triggers if the user isn't an admin (Windows; requires elevation)
- Don't schedule fire-once tasks for recurring work — they fire ONCE then never again
- Don't forget to log the action — capability log is the audit trail for "what did the agent decide to schedule"

## Output

After registering:
- Task name + scheduler
- Next run time
- Action (script + args)
- Capability log entry

Then continue the mega cycle. The task is live from this moment forward.
