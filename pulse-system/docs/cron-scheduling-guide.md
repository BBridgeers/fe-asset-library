# Cron Scheduling Guide

Platform-specific instructions for scheduling Claude Code auto-cycles. Pick your OS and follow the steps.

---

## Concepts

**Cron expression format:** `minute hour day-of-month month day-of-week`

| Field | Values | Examples |
|-------|--------|----------|
| Minute | 0-59 | `0` = top of hour, `*/15` = every 15 min |
| Hour | 0-23 | `8` = 8 AM, `14` = 2 PM |
| Day of Month | 1-31 | `1` = first of month |
| Month | 1-12 | `*` = every month |
| Day of Week | 0-6 (Sun=0) | `1-5` = weekdays |

**Common patterns:**

| Schedule | Expression |
|----------|-----------|
| Every hour | `0 * * * *` |
| Every 30 minutes | `*/30 * * * *` |
| Daily at 8 AM | `0 8 * * *` |
| Weekdays at 9 AM | `0 9 * * 1-5` |
| Every 4 hours | `0 */4 * * *` |
| Sunday at midnight | `0 0 * * 0` |
| First of month at noon | `0 12 1 * *` |

---

## Linux

### Setup

```bash
# Edit your crontab
crontab -e

# Add entries (one per line):
# Morning check
0 8 * * * /home/you/project/scripts/auto-cycle.sh "Morning cycle" >> /home/you/project/memory/cron.log 2>&1

# Midday tasks
0 12 * * 1-5 /home/you/project/scripts/auto-cycle.sh "Task execution" >> /home/you/project/memory/cron.log 2>&1

# Night exploration
0 23 * * * /home/you/project/scripts/auto-cycle.sh "Exploration cycle" >> /home/you/project/memory/cron.log 2>&1
```

### Important: PATH issues

Cron runs with a minimal PATH. Your script needs to set the full path to `claude`:

```bash
#!/bin/bash
export PATH="/home/you/.local/bin:/usr/local/bin:$PATH"
export HOME="/home/you"

cd /home/you/project
claude -p "$1" --max-turns 50 > "memory/auto-cycle-logs/$(date +%Y%m%d-%H%M%S).log" 2>&1
```

### Verify cron is running

```bash
# List your crontab
crontab -l

# Check cron service
systemctl status cron

# Check cron logs
grep CRON /var/log/syslog | tail -20
```

---

## macOS

### Option A: cron (simple)

Same as Linux. macOS supports cron out of the box.

```bash
crontab -e
# Same format as Linux
```

Note: macOS may prompt for "Full Disk Access" permissions for cron. Grant it in System Settings > Privacy & Security.

### Option B: launchd (recommended for macOS)

launchd is Apple's preferred scheduler. It handles sleep/wake better than cron.

Create a plist file for each task:

**~/Library/LaunchAgents/com.pulse.morning-check.plist:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
  "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.pulse.morning-check</string>
    <key>ProgramArguments</key>
    <array>
        <string>/Users/you/project/scripts/auto-cycle.sh</string>
        <string>Morning cycle. Check systems. Report status.</string>
    </array>
    <key>StartCalendarInterval</key>
    <dict>
        <key>Hour</key>
        <integer>8</integer>
        <key>Minute</key>
        <integer>0</integer>
    </dict>
    <key>StandardOutPath</key>
    <string>/Users/you/project/memory/auto-cycle-logs/launchd-out.log</string>
    <key>StandardErrorPath</key>
    <string>/Users/you/project/memory/auto-cycle-logs/launchd-err.log</string>
    <key>WorkingDirectory</key>
    <string>/Users/you/project</string>
    <key>EnvironmentVariables</key>
    <dict>
        <key>PATH</key>
        <string>/usr/local/bin:/usr/bin:/bin:/Users/you/.local/bin</string>
    </dict>
</dict>
</plist>
```

**Load/manage:**

```bash
# Load (activate)
launchctl load ~/Library/LaunchAgents/com.pulse.morning-check.plist

# Unload (deactivate)
launchctl unload ~/Library/LaunchAgents/com.pulse.morning-check.plist

# List loaded jobs
launchctl list | grep pulse

# Run immediately (test)
launchctl start com.pulse.morning-check
```

---

## Windows

### Option A: Task Scheduler (GUI)

1. Press `Win+R`, type `taskschd.msc`, hit Enter
2. Click "Create Task" (not "Create Basic Task" -- you need more control)
3. **General tab:**
   - Name: `Pulse Morning Cycle`
   - Run whether user is logged on or not
   - Run with highest privileges
4. **Triggers tab:**
   - New > Daily > 8:00 AM
   - Repeat every 1 day
5. **Actions tab:**
   - New > Start a program
   - Program: `C:\Users\you\.local\bin\claude.cmd` (or wherever claude is installed)
   - Arguments: `-p "Morning cycle. Check systems." --max-turns 50`
   - Start in: `C:\Users\you\project`
6. **Conditions tab:**
   - Uncheck "Start only if the computer is on AC power" (if laptop)
7. **Settings tab:**
   - Allow task to be run on demand
   - If task fails, restart every 5 minutes, up to 3 times

### Option B: PowerShell (scriptable)

```powershell
# Create all scheduled tasks at once

$projectDir = "C:\Users\you\project"
$claudePath = "claude"  # If claude is in PATH

# Morning cycle
$morningAction = New-ScheduledTaskAction `
  -Execute "cmd.exe" `
  -Argument "/c `"$claudePath`" -p `"Morning cycle. Check all systems. Fix breaks. Report status.`" --max-turns 50 > `"$projectDir\memory\auto-cycle-logs\morning-%date:~10,4%%date:~4,2%%date:~7,2%.log`" 2>&1" `
  -WorkingDirectory $projectDir

$morningTrigger = New-ScheduledTaskTrigger -Daily -At 8:00AM

Register-ScheduledTask `
  -TaskName "Pulse Morning Cycle" `
  -Action $morningAction `
  -Trigger $morningTrigger `
  -Description "Claude Code autonomous morning health check"

# Midday tasks
$middayAction = New-ScheduledTaskAction `
  -Execute "cmd.exe" `
  -Argument "/c `"$claudePath`" -p `"Task execution cycle. Pick highest-priority task. Execute. Test. Log.`" --max-turns 50 > `"$projectDir\memory\auto-cycle-logs\midday-%date:~10,4%%date:~4,2%%date:~7,2%.log`" 2>&1" `
  -WorkingDirectory $projectDir

$middayTrigger = New-ScheduledTaskTrigger -Daily -At 12:00PM

Register-ScheduledTask `
  -TaskName "Pulse Midday Tasks" `
  -Action $middayAction `
  -Trigger $middayTrigger

# Night exploration
$nightAction = New-ScheduledTaskAction `
  -Execute "cmd.exe" `
  -Argument "/c `"$claudePath`" -p `"Exploration cycle. Follow curiosity. Research. Write findings.`" --max-turns 50 > `"$projectDir\memory\auto-cycle-logs\night-%date:~10,4%%date:~4,2%%date:~7,2%.log`" 2>&1" `
  -WorkingDirectory $projectDir

$nightTrigger = New-ScheduledTaskTrigger -Daily -At 11:00PM

Register-ScheduledTask `
  -TaskName "Pulse Night Exploration" `
  -Action $nightAction `
  -Trigger $nightTrigger
```

### Manage tasks

```powershell
# List Pulse tasks
Get-ScheduledTask | Where-Object { $_.TaskName -like "Pulse*" }

# Run a task immediately
Start-ScheduledTask -TaskName "Pulse Morning Cycle"

# Disable a task
Disable-ScheduledTask -TaskName "Pulse Night Exploration"

# Delete a task
Unregister-ScheduledTask -TaskName "Pulse Morning Cycle" -Confirm:$false
```

---

## Monitoring All Platforms

### Health check script

```bash
#!/bin/bash
# Check that cycles are actually running
LOG_DIR="memory/auto-cycle-logs"
HOURS_THRESHOLD=26  # Alert if no cycle in 26 hours

LATEST=$(ls -t "$LOG_DIR"/*.log 2>/dev/null | head -1)

if [ -z "$LATEST" ]; then
  echo "ALERT: No cycle logs found!"
  exit 1
fi

AGE_SECONDS=$(( $(date +%s) - $(stat -c %Y "$LATEST" 2>/dev/null || stat -f %m "$LATEST") ))
AGE_HOURS=$(( AGE_SECONDS / 3600 ))

if [ "$AGE_HOURS" -gt "$HOURS_THRESHOLD" ]; then
  echo "ALERT: Last cycle was $AGE_HOURS hours ago. Expected within $HOURS_THRESHOLD."
  exit 1
fi

echo "OK: Last cycle was $AGE_HOURS hours ago."
```

### Log rotation

Cycle logs accumulate. Clean up old ones:

```bash
# Keep last 30 days of logs
find memory/auto-cycle-logs/ -name "*.log" -mtime +30 -delete
```

Add this to your weekly audit cycle directive so it happens automatically.
