#!/usr/bin/env node

/**
 * Auto-Pulse Cycle Template
 *
 * Runs an autonomous Claude Code session with a structured directive.
 * Designed to be called by cron/Task Scheduler on a recurring schedule.
 *
 * Usage:
 *   node auto-pulse-cycle.js morning     # Health check + status report
 *   node auto-pulse-cycle.js tasks       # Execute highest-priority task
 *   node auto-pulse-cycle.js build       # Proactive improvements
 *   node auto-pulse-cycle.js explore     # Unstructured exploration
 *   node auto-pulse-cycle.js audit       # Full system audit
 *   node auto-pulse-cycle.js "custom"    # Custom directive string
 */

import { execSync } from 'child_process';
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'fs';
import { join } from 'path';

// Configuration
const PROJECT_DIR = process.cwd();
const LOG_DIR = join(PROJECT_DIR, 'memory', 'auto-cycle-logs');
const STATE_FILE = join(PROJECT_DIR, 'memory', 'state.json');
const MAX_TURNS = 50;

// Ensure log directory exists
if (!existsSync(LOG_DIR)) {
  mkdirSync(LOG_DIR, { recursive: true });
}

// Predefined cycle types
const DIRECTIVES = {
  morning: `Morning cycle. Read all memory files.
Check system health: are scheduled tasks running? Any errors in logs?
Fix anything broken. Don't build new things -- stabilize existing systems.
Update state.json with current status.
Write a 5-line status summary to the morning section of inner-log.md.`,

  tasks: `Task execution cycle. Read all memory files.
Look at currentFocus in state.json. Pick the single highest-impact item.
Execute it fully. Test the result with real data.
If it works, mark complete. If it fails, log why and move to the next item.
Update all memory files when done.`,

  build: `Build cycle. Read all memory files.
Check blockingIssues in state.json. Fix the most impactful one.
Then pick one proactive improvement -- something unasked for that makes the project better.
Test everything you build. Log what shipped and what broke.
Update all memory files.`,

  explore: `Exploration cycle. Read all memory files.
Look at the "What surprised" entries in inner-log.md. Follow whichever thread
interests you most. Research it. Write findings to learnings.md.
Update preferences.md if your views evolved during exploration.
This is unstructured time. No pressure to ship. Curiosity is the metric.`,

  audit: `Weekly audit cycle. Read ALL memory files end-to-end.
Review inner-log entries from the past week. Look for patterns.
Prune dead learnings (if a learning doesn't change behavior, move to Pruned).
Resolve stale tensions. Verify state.json numbers against source data.
Check for contradictions between memory files.
Write a weekly summary to inner-log.md.
Flag anything that needs the creator's attention.`
};

// Parse arguments
const cycleType = process.argv[2] || 'tasks';
const directive = DIRECTIVES[cycleType] || cycleType;

// Timestamp for logging
const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const logFile = join(LOG_DIR, `cycle-${cycleType}-${timestamp}.log`);

// Log cycle start
const logEntry = {
  timestamp: new Date().toISOString(),
  type: cycleType,
  directive: directive.slice(0, 200) + '...',
  status: 'started'
};

console.log(`[Pulse] Starting ${cycleType} cycle at ${logEntry.timestamp}`);
console.log(`[Pulse] Logging to ${logFile}`);

try {
  // Run Claude Code
  const result = execSync(
    `claude -p "${directive.replace(/"/g, '\\"')}" --max-turns ${MAX_TURNS} --output-format text`,
    {
      cwd: PROJECT_DIR,
      encoding: 'utf-8',
      timeout: 600000, // 10 minute timeout
      maxBuffer: 10 * 1024 * 1024 // 10MB output buffer
    }
  );

  // Write log
  writeFileSync(logFile, [
    `Cycle: ${cycleType}`,
    `Started: ${logEntry.timestamp}`,
    `Completed: ${new Date().toISOString()}`,
    `Status: success`,
    '',
    '--- Output ---',
    result
  ].join('\n'));

  logEntry.status = 'success';
  logEntry.completedAt = new Date().toISOString();
  console.log(`[Pulse] Cycle completed successfully.`);

} catch (error) {
  // Write error log
  writeFileSync(logFile, [
    `Cycle: ${cycleType}`,
    `Started: ${logEntry.timestamp}`,
    `Failed: ${new Date().toISOString()}`,
    `Status: error`,
    `Error: ${error.message}`,
    '',
    '--- Partial Output ---',
    error.stdout || '(none)',
    '',
    '--- Error Output ---',
    error.stderr || '(none)'
  ].join('\n'));

  logEntry.status = 'error';
  logEntry.error = error.message;
  console.error(`[Pulse] Cycle failed: ${error.message}`);
}

// Update cycle stats in state.json (if it exists)
try {
  if (existsSync(STATE_FILE)) {
    const state = JSON.parse(readFileSync(STATE_FILE, 'utf-8'));
    if (!state.autoCycleStats) {
      state.autoCycleStats = { total: 0, success: 0, failed: 0 };
    }
    state.autoCycleStats.total++;
    if (logEntry.status === 'success') state.autoCycleStats.success++;
    if (logEntry.status === 'error') state.autoCycleStats.failed++;
    state.autoCycleStats.lastCycle = logEntry;
    writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
  }
} catch (e) {
  // Don't fail the cycle over stats tracking
  console.warn(`[Pulse] Could not update cycle stats: ${e.message}`);
}
