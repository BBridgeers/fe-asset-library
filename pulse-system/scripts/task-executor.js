#!/usr/bin/env node

/**
 * Task Executor Template
 *
 * Priority-based task queue processor. Reads tasks from a JSON queue,
 * executes them in priority order, handles failures with retry logic,
 * and maintains execution history.
 *
 * Usage:
 *   node task-executor.js                    # Process next task
 *   node task-executor.js --status           # Show queue status
 *   node task-executor.js --add "task desc"  # Add a task
 *   node task-executor.js --drain            # Process all pending tasks
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

const QUEUE_FILE = join(process.cwd(), 'memory', 'task-queue.json');
const HISTORY_FILE = join(process.cwd(), 'memory', 'task-history.jsonl');

// Initialize queue if it doesn't exist
function initQueue() {
  if (!existsSync(QUEUE_FILE)) {
    const dir = join(process.cwd(), 'memory');
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

    const emptyQueue = {
      pending: [],
      in_progress: [],
      completed: [],
      failed: []
    };
    writeFileSync(QUEUE_FILE, JSON.stringify(emptyQueue, null, 2));
    return emptyQueue;
  }
  return JSON.parse(readFileSync(QUEUE_FILE, 'utf-8'));
}

// Load queue
function loadQueue() {
  return JSON.parse(readFileSync(QUEUE_FILE, 'utf-8'));
}

// Save queue
function saveQueue(queue) {
  // Atomic write: write to temp, then rename
  const tmpFile = QUEUE_FILE + '.tmp';
  writeFileSync(tmpFile, JSON.stringify(queue, null, 2));
  writeFileSync(QUEUE_FILE, JSON.stringify(queue, null, 2));
  // Note: In production, use fs.renameSync(tmpFile, QUEUE_FILE)
}

// Add task to queue
function addTask(description, priority = 5, type = 'general') {
  const queue = loadQueue();
  const task = {
    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    description,
    type,
    priority,    // 1 = highest, 10 = lowest
    created: new Date().toISOString(),
    retries: 0,
    maxRetries: 3
  };
  queue.pending.push(task);
  queue.pending.sort((a, b) => a.priority - b.priority);
  saveQueue(queue);
  console.log(`Added: ${task.id} (priority ${priority})`);
  return task;
}

// Get next task by priority
function getNextTask() {
  const queue = loadQueue();
  if (queue.pending.length === 0) {
    console.log('No pending tasks.');
    return null;
  }

  const task = queue.pending.shift();
  task.started = new Date().toISOString();
  queue.in_progress.push(task);
  saveQueue(queue);

  console.log(`Processing: ${task.id} - ${task.description}`);
  return task;
}

// Mark task complete
function completeTask(taskId, result = '') {
  const queue = loadQueue();
  const idx = queue.in_progress.findIndex(t => t.id === taskId);
  if (idx === -1) {
    console.error(`Task ${taskId} not found in progress.`);
    return;
  }

  const task = queue.in_progress.splice(idx, 1)[0];
  task.completed = new Date().toISOString();
  task.result = result;
  task.duration = new Date(task.completed) - new Date(task.started);
  queue.completed.push(task);

  // Keep completed list manageable (last 100)
  if (queue.completed.length > 100) {
    queue.completed = queue.completed.slice(-100);
  }

  saveQueue(queue);
  logHistory(task, 'completed');
  console.log(`Completed: ${taskId} (${task.duration}ms)`);
}

// Mark task failed
function failTask(taskId, error = '') {
  const queue = loadQueue();
  const idx = queue.in_progress.findIndex(t => t.id === taskId);
  if (idx === -1) {
    console.error(`Task ${taskId} not found in progress.`);
    return;
  }

  const task = queue.in_progress.splice(idx, 1)[0];
  task.retries++;
  task.lastError = error;
  task.lastFailure = new Date().toISOString();

  if (task.retries < task.maxRetries) {
    // Re-queue with lower priority (backoff)
    task.priority = Math.min(task.priority + 1, 10);
    delete task.started;
    queue.pending.push(task);
    queue.pending.sort((a, b) => a.priority - b.priority);
    console.log(`Retrying: ${taskId} (attempt ${task.retries}/${task.maxRetries})`);
  } else {
    task.failed = new Date().toISOString();
    queue.failed.push(task);
    console.log(`Failed permanently: ${taskId} after ${task.maxRetries} attempts`);
  }

  saveQueue(queue);
  logHistory(task, task.retries < task.maxRetries ? 'retrying' : 'failed');
}

// Log to history file (append-only)
function logHistory(task, status) {
  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    taskId: task.id,
    description: task.description,
    status,
    duration: task.duration || null,
    error: task.lastError || null
  });

  try {
    const existing = existsSync(HISTORY_FILE) ? readFileSync(HISTORY_FILE, 'utf-8') : '';
    writeFileSync(HISTORY_FILE, existing + entry + '\n');
  } catch (e) {
    console.warn(`Could not write history: ${e.message}`);
  }
}

// Show queue status
function showStatus() {
  const queue = loadQueue();

  console.log('\n=== Task Queue Status ===\n');
  console.log(`Pending:     ${queue.pending.length}`);
  console.log(`In Progress: ${queue.in_progress.length}`);
  console.log(`Completed:   ${queue.completed.length}`);
  console.log(`Failed:      ${queue.failed.length}`);

  if (queue.pending.length > 0) {
    console.log('\nNext up:');
    queue.pending.slice(0, 5).forEach((t, i) => {
      console.log(`  ${i + 1}. [P${t.priority}] ${t.description}`);
    });
  }

  if (queue.in_progress.length > 0) {
    console.log('\nIn progress:');
    queue.in_progress.forEach(t => {
      console.log(`  - ${t.id}: ${t.description} (started ${t.started})`);
    });
  }

  if (queue.failed.length > 0) {
    console.log('\nRecent failures:');
    queue.failed.slice(-3).forEach(t => {
      console.log(`  - ${t.id}: ${t.description} (${t.lastError})`);
    });
  }
}

// Main
const queue = initQueue();
const args = process.argv.slice(2);

if (args.includes('--status')) {
  showStatus();
} else if (args.includes('--add')) {
  const descIdx = args.indexOf('--add') + 1;
  const desc = args[descIdx] || 'Unnamed task';
  const priority = args.includes('--priority')
    ? parseInt(args[args.indexOf('--priority') + 1])
    : 5;
  addTask(desc, priority);
} else if (args.includes('--drain')) {
  console.log('Draining queue...');
  let task;
  while ((task = getNextTask())) {
    // In a real implementation, this would execute the task.
    // For this template, it simulates execution.
    console.log(`  Would execute: ${task.description}`);
    completeTask(task.id, 'Simulated execution');
  }
} else {
  // Process next task
  const task = getNextTask();
  if (task) {
    // In your implementation, replace this with actual task execution logic.
    // For example, pass the task description to Claude Code:
    //   execSync(`claude -p "${task.description}" --max-turns 30`)
    console.log(`\nReady to execute: ${task.description}`);
    console.log(`Call completeTask("${task.id}", "result") when done.`);
    console.log(`Call failTask("${task.id}", "error message") on failure.`);
  }
}

// Export for use as a module
export { addTask, getNextTask, completeTask, failTask, showStatus, loadQueue };
