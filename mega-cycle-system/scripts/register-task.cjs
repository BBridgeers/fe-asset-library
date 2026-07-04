#!/usr/bin/env node
'use strict';
/**
 * register-task.cjs — Cross-platform scheduled-task registration.
 *
 * Auto-detects platform (Windows → Task Scheduler, macOS/Linux → crontab)
 * and registers a recurring scheduled task that runs a node script.
 *
 * Usage:
 *   node scripts/register-task.cjs \
 *     --name MyDailyTask \
 *     --script scripts/my-script.cjs \
 *     --schedule daily \
 *     --time 07:30
 *
 *   node scripts/register-task.cjs \
 *     --name MyHourly \
 *     --script scripts/health-check.cjs \
 *     --schedule every:30min
 *
 * Schedule formats:
 *   daily            — fires once per day at --time (default 07:00)
 *   hourly           — fires once per hour at minute 0
 *   every:Nmin       — fires every N minutes (N: 1-59)
 *   every:Nhour      — fires every N hours
 *   once:TIMESTAMP   — fires once at ISO timestamp
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : fallback;
}

const name = arg('--name');
const script = arg('--script');
const schedule = arg('--schedule', 'daily');
const time = arg('--time', '07:00');
const cwd = arg('--cwd', process.cwd());

if (!name || !script) {
  console.error('Usage: register-task.cjs --name <task-name> --script <path/to/script.cjs> [--schedule daily|hourly|every:Nmin] [--time HH:MM]');
  process.exit(1);
}

const platform = os.platform();
console.log(`Platform: ${platform}`);
console.log(`Task name: ${name}`);
console.log(`Script: ${script}`);
console.log(`Schedule: ${schedule}`);

if (platform === 'win32') {
  // Windows Task Scheduler via PowerShell
  let trigger;
  if (schedule === 'daily') {
    trigger = `New-ScheduledTaskTrigger -Daily -At '${time}'`;
  } else if (schedule === 'hourly') {
    trigger = `New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(2) -RepetitionInterval (New-TimeSpan -Hours 1) -RepetitionDuration (New-TimeSpan -Days 365)`;
  } else if (/^every:(\d+)min$/.test(schedule)) {
    const n = parseInt(schedule.match(/^every:(\d+)min$/)[1], 10);
    trigger = `New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(2) -RepetitionInterval (New-TimeSpan -Minutes ${n}) -RepetitionDuration (New-TimeSpan -Days 365)`;
  } else if (/^every:(\d+)hour$/.test(schedule)) {
    const n = parseInt(schedule.match(/^every:(\d+)hour$/)[1], 10);
    trigger = `New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(2) -RepetitionInterval (New-TimeSpan -Hours ${n}) -RepetitionDuration (New-TimeSpan -Days 365)`;
  } else {
    console.error(`Unsupported schedule on Windows: ${schedule}`);
    process.exit(1);
  }
  const ps = `
    $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
    $a = New-ScheduledTaskAction -Execute 'node' -Argument '${script.replace(/'/g, "''")}' -WorkingDirectory '${cwd.replace(/'/g, "''")}'
    $t = ${trigger}
    Register-ScheduledTask -TaskName '${name.replace(/'/g, "''")}' -Action $a -Trigger $t -Settings $settings -Force | Out-Null
    Get-ScheduledTaskInfo -TaskName '${name.replace(/'/g, "''")}' | Select-Object NextRunTime | ConvertTo-Json
  `;
  try {
    const out = execSync(`powershell -Command "${ps.replace(/"/g, '\\"').replace(/\n/g, '; ')}"`, { encoding: 'utf8', timeout: 15000 });
    const info = JSON.parse(out);
    console.log(`✓ Registered. Next run: ${info.NextRunTime?.value || info.NextRunTime}`);
  } catch (e) {
    console.error(`✗ PowerShell registration failed: ${e.message}`);
    process.exit(2);
  }
} else {
  // macOS/Linux — crontab
  let cronExpr;
  if (schedule === 'daily') {
    const [h, m] = time.split(':');
    cronExpr = `${m} ${h} * * *`;
  } else if (schedule === 'hourly') {
    cronExpr = `0 * * * *`;
  } else if (/^every:(\d+)min$/.test(schedule)) {
    const n = parseInt(schedule.match(/^every:(\d+)min$/)[1], 10);
    cronExpr = `*/${n} * * * *`;
  } else if (/^every:(\d+)hour$/.test(schedule)) {
    const n = parseInt(schedule.match(/^every:(\d+)hour$/)[1], 10);
    cronExpr = `0 */${n} * * *`;
  } else {
    console.error(`Unsupported schedule on Unix: ${schedule}`);
    process.exit(1);
  }
  const tag = `# task:${name}`;
  const logPath = `/tmp/${name}.log`;
  const entry = `${cronExpr} cd "${cwd}" && node ${script} >> ${logPath} 2>&1 ${tag}`;
  try {
    let current = '';
    try { current = execSync('crontab -l', { encoding: 'utf8' }); } catch { /* empty */ }
    // Strip any prior entry with same tag
    const stripped = current.split('\n').filter(l => !l.includes(tag)).join('\n');
    const newCrontab = stripped.trimEnd() + '\n' + entry + '\n';
    execSync('crontab -', { input: newCrontab });
    console.log(`✓ Registered crontab: ${cronExpr}`);
    console.log(`  Logs: ${logPath}`);
  } catch (e) {
    console.error(`✗ crontab registration failed: ${e.message}`);
    process.exit(2);
  }
}
