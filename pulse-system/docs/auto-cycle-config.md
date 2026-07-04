# Auto-Cycle Configuration Guide

Run Claude Code sessions on a schedule -- morning health checks, afternoon task execution, overnight exploration. This is how you go from "Claude helps when I ask" to "Claude runs the business while I sleep."

---

## How Auto-Cycles Work

1. A system scheduler (cron, Task Scheduler, launchd) triggers a script
2. The script starts a Claude Code session with a specific prompt
3. Claude reads its memory, executes tasks, updates memory, and exits
4. The next scheduled session picks up where the last one left off

The memory system provides continuity. Each session inherits the full context of every previous session.

---

## Prerequisites

- Claude Code CLI installed and authenticated (`claude` command available)
- A project with CLAUDE.md and memory/ directory set up
- System scheduler access (cron on Linux/Mac, Task Scheduler on Windows)

---

## Script Templates

### Basic Auto-Cycle (auto-cycle.sh)

```bash
#!/bin/bash
# Auto-cycle: runs Claude Code with a task directive
# Usage: ./auto-cycle.sh "Your task directive here"

PROJECT_DIR="/path/to/your/project"
LOG_DIR="$PROJECT_DIR/memory/auto-cycle-logs"
TIMESTAMP=$(date +%Y%m%d-%H%M%S)

mkdir -p "$LOG_DIR"

cd "$PROJECT_DIR"

# Run Claude Code with a specific prompt
claude -p "$1" \
  --max-turns 50 \
  --output-format text \
  > "$LOG_DIR/cycle-$TIMESTAMP.log" 2>&1

echo "Cycle completed at $(date)" >> "$LOG_DIR/cycle-$TIMESTAMP.log"
```

### Windows Auto-Cycle (auto-cycle.bat)

```batch
@echo off
SET PROJECT_DIR=C:\path\to\your\project
SET LOG_DIR=%PROJECT_DIR%\memory\auto-cycle-logs
SET TIMESTAMP=%DATE:~10,4%%DATE:~4,2%%DATE:~7,2%-%TIME:~0,2%%TIME:~3,2%%TIME:~6,2%
SET TIMESTAMP=%TIMESTAMP: =0%

if not exist "%LOG_DIR%" mkdir "%LOG_DIR%"

cd /d "%PROJECT_DIR%"

claude -p "%~1" --max-turns 50 --output-format text > "%LOG_DIR%\cycle-%TIMESTAMP%.log" 2>&1

echo Cycle completed at %DATE% %TIME% >> "%LOG_DIR%\cycle-%TIMESTAMP%.log"
```

---

## Recommended Schedule

### Morning Check (8:00 AM)

**Purpose:** Health check, status report, fix anything broken overnight.

```
Directive: "Morning cycle. Read memory files. Check all systems. Fix anything broken. Update state.json with current status. Write a 5-line status report to memory/morning-report.md."
```

### Midday Tasks (12:00 PM)

**Purpose:** Execute the highest-priority pending task.

```
Directive: "Task execution cycle. Read memory files. Pick the single highest-impact task from currentFocus in state.json. Execute it fully. Test the result. Update all memory files."
```

### Afternoon Build (4:00 PM)

**Purpose:** Proactive improvements, build features, fix issues.

```
Directive: "Build cycle. Read memory files. Look at blockingIssues in state.json. Fix one. Then pick one proactive improvement -- something unasked for that makes the project better. Log everything."
```

### Night Exploration (11:00 PM)

**Purpose:** Learning, research, self-improvement.

```
Directive: "Exploration cycle. Read memory files. Follow whatever thread from your inner-log's 'What surprised' entries interests you most. Research it. Write findings to learnings.md. Update preferences.md if your views evolved. This is unstructured time -- use it well."
```

### Weekly Audit (Sunday, 10:00 AM)

**Purpose:** Full system audit, metric review, strategy adjustment.

```
Directive: "Weekly audit. Read all memory files. Review inner-log entries from this week. Prune dead learnings. Resolve stale tensions. Verify state.json numbers against source data. Write a weekly summary to memory/weekly-audit.md. Flag anything that needs my attention."
```

---

## Scheduling Setup

### Linux/Mac (cron)

```bash
# Edit crontab
crontab -e

# Add these lines (adjust paths):
0 8 * * * /path/to/auto-cycle.sh "Morning cycle. Check systems. Fix breaks. Report status."
0 12 * * * /path/to/auto-cycle.sh "Task execution cycle. Highest-priority task from state.json."
0 16 * * * /path/to/auto-cycle.sh "Build cycle. Fix one blocker. One proactive improvement."
0 23 * * * /path/to/auto-cycle.sh "Exploration cycle. Follow curiosity. Research. Learn."
0 10 * * 0 /path/to/auto-cycle.sh "Weekly audit. Full review. Prune. Verify. Summarize."
```

### Mac (launchd)

Create `~/Library/LaunchAgents/com.pulse.morning.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.pulse.morning</string>
    <key>ProgramArguments</key>
    <array>
        <string>/path/to/auto-cycle.sh</string>
        <string>Morning cycle. Check systems. Fix breaks. Report status.</string>
    </array>
    <key>StartCalendarInterval</key>
    <dict>
        <key>Hour</key>
        <integer>8</integer>
        <key>Minute</key>
        <integer>0</integer>
    </dict>
</dict>
</plist>
```

Load it:
```bash
launchctl load ~/Library/LaunchAgents/com.pulse.morning.plist
```

### Windows (Task Scheduler)

1. Open Task Scheduler (`taskschd.msc`)
2. Create Basic Task
3. Name: "Pulse Morning Cycle"
4. Trigger: Daily at 8:00 AM
5. Action: Start a program
   - Program: `cmd.exe`
   - Arguments: `/c "C:\path\to\auto-cycle.bat" "Morning cycle. Check systems. Fix breaks."`
   - Start in: `C:\path\to\your\project`
6. Repeat for each cycle time

**PowerShell alternative:**

```powershell
# Create a scheduled task
$action = New-ScheduledTaskAction -Execute "cmd.exe" `
  -Argument '/c "C:\path\to\auto-cycle.bat" "Morning cycle. Check systems."' `
  -WorkingDirectory "C:\path\to\your\project"

$trigger = New-ScheduledTaskTrigger -Daily -At 8:00AM

Register-ScheduledTask -TaskName "Pulse Morning Cycle" `
  -Action $action -Trigger $trigger `
  -Description "Claude Code autonomous morning check"
```

---

## Monitoring Auto-Cycles

### Log Review

Check cycle logs periodically:

```bash
# See recent cycle results
ls -la memory/auto-cycle-logs/ | tail -10

# Check last cycle
cat memory/auto-cycle-logs/$(ls -t memory/auto-cycle-logs/ | head -1)
```

### Failure Detection

Add to your morning cycle directive:

```
"Also check memory/auto-cycle-logs/ for any failed cycles in the last 24 hours. If a cycle failed, diagnose why and fix the root cause."
```

### Metrics

Track in state.json:

```json
{
  "autoCycleStats": {
    "totalCycles": 0,
    "successfulCycles": 0,
    "failedCycles": 0,
    "lastCycleTime": "ISO-8601",
    "averageDuration": "minutes"
  }
}
```

---

## Advanced: Conditional Cycles

### Only run if there's work to do

```bash
#!/bin/bash
# Check if there are pending tasks before running a cycle
PROJECT_DIR="/path/to/your/project"

# Check if state.json has blocking issues
HAS_WORK=$(node -e "
  const s = require('./$PROJECT_DIR/memory/state.json');
  const hasBlocking = Object.keys(s.blockingIssues || {}).length > 0;
  const hasFocus = (s.currentFocus || []).length > 0;
  console.log(hasBlocking || hasFocus ? 'yes' : 'no');
")

if [ "$HAS_WORK" = "yes" ]; then
  ./auto-cycle.sh "Task execution cycle. Work the queue."
else
  echo "No pending work. Skipping cycle."
fi
```

### Priority-based scheduling

```bash
#!/bin/bash
# Run different cycle types based on time of day
HOUR=$(date +%H)

if [ "$HOUR" -lt 12 ]; then
  DIRECTIVE="Morning operational cycle. Fix what's broken. Ship what's ready."
elif [ "$HOUR" -lt 18 ]; then
  DIRECTIVE="Afternoon build cycle. One major task. Test thoroughly."
else
  DIRECTIVE="Evening exploration. Follow curiosity. No pressure to ship."
fi

./auto-cycle.sh "$DIRECTIVE"
```

---

## Cost Management

Each auto-cycle consumes Claude API tokens. Monitor costs:

- Start with 2-3 cycles per day until you understand token consumption
- Night exploration cycles tend to use more tokens (open-ended)
- Set `--max-turns` to limit cycle length (50 is a good default)
- Review logs to ensure cycles aren't spinning on failed tasks

A typical cycle uses 10K-50K tokens depending on complexity. At 4 cycles/day, expect roughly $5-15/day in API costs depending on the model.
