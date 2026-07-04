#!/usr/bin/env node
'use strict';
/**
 * drip-health-monitor.cjs — Reference implementation
 *
 * Catches the silent-zero-output pattern: scheduled task fires, exit code 0
 * (success), but the script's actual output stream (sends, writes, log
 * entries) shows nothing in the window after the run.
 *
 * Mirrors the production bug shape: a script's filter required a field
 * that was always null. Task ran daily, exit code 0, but 0 actual work.
 * Hidden for 2-3 weeks. This watchdog would have caught it in <60min.
 *
 * Configure WATCHED_TASKS + OUTPUT_LOG_PATH below for your pipeline.
 *
 * Run: node scripts/drip-health-monitor.cjs
 * Schedule: every 30 min.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const ACTIONS = path.join(ROOT, 'memory', 'operator-actions-required.md');
const STATE = path.join(ROOT, 'memory', 'drip-health-state.json');

// ── Configure these for your pipeline ─────────────────────────────────
const WATCHED_TASKS = [
  // Examples — replace with your own scheduled tasks
  { name: 'YourDripTask', output_log: 'memory/recent-sends.jsonl', output_signal: 'send' },
  { name: 'YourSyncTask', output_log: 'memory/sync-log.jsonl',    output_signal: 'sync' },
];
const WINDOW_AFTER_RUN_MIN = 30;   // count outputs in this window after task fires
const MIN_DELAY_BEFORE_CHECK_MIN = 15; // don't evaluate runs <15min old (give time for output to log)
// ──────────────────────────────────────────────────────────────────────

function getTaskInfo(name) {
  try {
    // POSIX cron equivalent: check the cron log + last run time
    // This example uses Windows Task Scheduler; adapt for your scheduler
    const out = execSync(
      `powershell -Command "Get-ScheduledTaskInfo -TaskName '${name}' | Select-Object LastRunTime, LastTaskResult | ConvertTo-Json"`,
      { encoding: 'utf8', timeout: 8000 }
    );
    const o = JSON.parse(out);
    const lastRunStr = o.LastRunTime?.value?.match(/\/Date\((\d+)\)/)?.[1];
    const lastRun = lastRunStr ? new Date(parseInt(lastRunStr)) : new Date(o.LastRunTime);
    return { lastRun, lastResult: o.LastTaskResult };
  } catch (e) {
    return null;
  }
}

function readJSONL(p) {
  try {
    return fs.readFileSync(p, 'utf8').trim().split('\n').filter(Boolean)
      .map(l => { try { return JSON.parse(l); } catch { return null; } })
      .filter(Boolean);
  } catch { return []; }
}

const state = (() => { try { return JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch { return { runs: {} }; } })();
const issues = [];

for (const task of WATCHED_TASKS) {
  const info = getTaskInfo(task.name);
  if (!info) {
    issues.push({ task: task.name, kind: 'unreachable', detail: 'could not read task info' });
    continue;
  }
  const minutesSinceRun = Math.floor((Date.now() - info.lastRun.getTime()) / 60000);
  if (minutesSinceRun < MIN_DELAY_BEFORE_CHECK_MIN) continue;

  const lastRunIso = info.lastRun.toISOString();
  const seenKey = `${task.name}|${lastRunIso}`;
  if (state.runs[seenKey]) continue; // already evaluated

  const outputs = readJSONL(path.join(ROOT, task.output_log));
  const windowEnd = new Date(info.lastRun.getTime() + WINDOW_AFTER_RUN_MIN * 60000).toISOString();
  const inWindow = outputs.filter(o => o.ts >= lastRunIso && o.ts <= windowEnd);

  state.runs[seenKey] = { evaluated_at: new Date().toISOString(), in_window: inWindow.length, result: info.lastResult };

  if (inWindow.length === 0 && info.lastResult === 0) {
    issues.push({
      task: task.name,
      kind: 'zero_output',
      detail: `Task fired ${minutesSinceRun}min ago (exit=0=success) but 0 ${task.output_signal} entries in ${WINDOW_AFTER_RUN_MIN}min window. Likely silent skip — run --preview to diagnose.`,
      ran_at: lastRunIso,
    });
  } else if (inWindow.length === 0 && info.lastResult !== 0) {
    issues.push({
      task: task.name,
      kind: 'task_error',
      detail: `Task fired ${minutesSinceRun}min ago with exit=${info.lastResult}. 0 ${task.output_signal} entries in window. Check scheduler log.`,
      ran_at: lastRunIso,
    });
  }
}

// Trim state
const keys = Object.keys(state.runs).sort();
if (keys.length > 30) for (const k of keys.slice(0, keys.length - 30)) delete state.runs[k];
fs.writeFileSync(STATE, JSON.stringify({ ...state, last_check: new Date().toISOString() }, null, 2) + '\n');

console.log(`Drip health: ${WATCHED_TASKS.length} tasks checked, ${issues.length} ${issues.length === 1 ? 'issue' : 'issues'}`);
for (const i of issues) console.log(`  ⚠️ ${i.task}: ${i.kind} — ${i.detail}`);

if (issues.length > 0) {
  try {
    const existing = fs.existsSync(ACTIONS) ? fs.readFileSync(ACTIONS, 'utf8') : '';
    const stripped = existing.replace(/\n### Drip Health Alert[\s\S]*?(?=\n### |\n## |\n---|$)/g, '');
    const block = [
      `\n### Drip Health Alert (${new Date().toISOString().slice(0, 16)})`,
      ``,
      `⚠️ **${issues.length} drip task(s)** fired but produced no output:`,
      ``,
      ...issues.map(i => `- **${i.task}** · ${i.kind} · ran ${i.ran_at?.slice(11, 16) || '?'}\n  - ${i.detail}`),
      ``,
    ].join('\n');
    fs.writeFileSync(ACTIONS, stripped + block);
  } catch { /* fail-open */ }
}
