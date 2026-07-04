#!/usr/bin/env node

/**
 * Self-Improvement Template
 *
 * Automated audit and self-correction system. Reviews memory files for
 * staleness, contradictions, and actionability. Generates improvement
 * recommendations and optionally applies them.
 *
 * Usage:
 *   node self-improvement.js audit          # Full audit report
 *   node self-improvement.js prune          # Prune dead learnings
 *   node self-improvement.js contradictions # Find contradictions
 *   node self-improvement.js health         # Memory health score
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const MEMORY_DIR = join(process.cwd(), 'memory');

// Read a memory file safely
function readMemory(filename) {
  const path = join(MEMORY_DIR, filename);
  if (!existsSync(path)) return null;
  try {
    const content = readFileSync(path, 'utf-8');
    if (filename.endsWith('.json')) return JSON.parse(content);
    return content;
  } catch (e) {
    console.warn(`Could not read ${filename}: ${e.message}`);
    return null;
  }
}

// Audit: Check memory health
function auditMemory() {
  const report = {
    timestamp: new Date().toISOString(),
    files: {},
    score: 0,
    issues: [],
    recommendations: []
  };

  // Check each memory file
  const requiredFiles = [
    'state.json',
    'inner-log.md',
    'learnings.md',
    'tensions.md',
    'preferences.md'
  ];

  let existCount = 0;
  for (const file of requiredFiles) {
    const content = readMemory(file);
    const exists = content !== null;
    const isEmpty = !exists || (typeof content === 'string' && content.trim().length < 50);

    report.files[file] = { exists, isEmpty };
    if (exists) existCount++;
    if (!exists) report.issues.push(`Missing: ${file}`);
    if (isEmpty) report.issues.push(`Empty or minimal: ${file}`);
  }

  // Check state.json freshness
  const state = readMemory('state.json');
  if (state?.lastSession?.date) {
    const lastDate = new Date(state.lastSession.date);
    const daysSince = (Date.now() - lastDate.getTime()) / (1000 * 60 * 60 * 24);
    if (daysSince > 7) {
      report.issues.push(`State is ${Math.floor(daysSince)} days stale`);
    }
    report.files['state.json'].lastSession = state.lastSession.date;
    report.files['state.json'].daysSinceUpdate = Math.floor(daysSince);
  }

  // Check learnings for actionability
  const learnings = readMemory('learnings.md');
  if (learnings) {
    const learningCount = (learnings.match(/### L-\d+/g) || []).length;
    const prunedCount = (learnings.match(/## Pruned/i) ?
      learnings.split(/## Pruned/i)[1]?.match(/### L-\d+/g) || [] : []).length;

    report.files['learnings.md'].activeCount = learningCount - prunedCount;
    report.files['learnings.md'].prunedCount = prunedCount;

    if (learningCount > 50) {
      report.recommendations.push('Learnings file is large. Schedule a pruning session.');
    }
  }

  // Check tensions for staleness
  const tensions = readMemory('tensions.md');
  if (tensions) {
    const tensionCount = (tensions.match(/### T-\d+/g) || []).length;
    report.files['tensions.md'].count = tensionCount;

    if (tensionCount > 20) {
      report.recommendations.push('Many open tensions. Resolve or archive stale ones.');
    }
  }

  // Check inner-log categories
  const innerLog = readMemory('inner-log.md');
  if (innerLog) {
    const shipped = (innerLog.match(/### What shipped/g) || []).length;
    const broke = (innerLog.match(/### What broke/g) || []).length;
    const surprised = (innerLog.match(/### What surprised/g) || []).length;

    report.files['inner-log.md'].sections = { shipped, broke, surprised };

    if (broke === 0 && shipped > 5) {
      report.issues.push('No failures logged despite activity. Are failures being tracked?');
    }
    if (surprised === 0 && shipped > 5) {
      report.recommendations.push('No surprises logged. Are you watching for prediction errors?');
    }
  }

  // Calculate health score (0-100)
  const maxScore = 100;
  let deductions = 0;
  deductions += (requiredFiles.length - existCount) * 15;  // -15 per missing file
  deductions += report.issues.length * 5;                   // -5 per issue
  report.score = Math.max(0, maxScore - deductions);

  return report;
}

// Prune: Identify dead learnings
function identifyDeadLearnings() {
  const learnings = readMemory('learnings.md');
  if (!learnings) {
    console.log('No learnings.md found.');
    return;
  }

  // Extract learning blocks
  const blocks = learnings.split(/### L-\d+/).slice(1);
  const headers = learnings.match(/### L-\d+[^\n]*/g) || [];

  console.log(`\nFound ${headers.length} learnings.\n`);
  console.log('Review each one. A learning is dead if it doesn\'t change behavior.\n');

  headers.forEach((header, i) => {
    const block = blocks[i] || '';
    const hasAction = /action|do differently|change|avoid|always|never/i.test(block);
    const hasEvidence = /evidence|because|proved|showed|tested/i.test(block);

    const status = [];
    if (!hasAction) status.push('NO ACTION');
    if (!hasEvidence) status.push('NO EVIDENCE');

    const flag = status.length > 0 ? ` [${status.join(', ')}]` : ' [OK]';
    console.log(`${header}${flag}`);
  });

  console.log('\nLearnings marked [NO ACTION] are candidates for pruning.');
  console.log('Learnings marked [NO EVIDENCE] should be validated or removed.');
}

// Find contradictions between memory files
function findContradictions() {
  const state = readMemory('state.json');
  const learnings = readMemory('learnings.md');
  const tensions = readMemory('tensions.md');
  const preferences = readMemory('preferences.md');
  const innerLog = readMemory('inner-log.md');

  const contradictions = [];

  // Check: state says focus X, but inner-log shows no work on X
  if (state?.currentFocus && innerLog) {
    for (const focus of state.currentFocus) {
      const keywords = focus.toLowerCase().split(/\s+/).filter(w => w.length > 4);
      const mentioned = keywords.some(kw => innerLog.toLowerCase().includes(kw));
      if (!mentioned) {
        contradictions.push({
          type: 'focus-vs-action',
          detail: `Focus area "${focus.slice(0, 60)}" not referenced in recent inner-log entries`
        });
      }
    }
  }

  // Check: tensions resolved but still listed as active
  if (tensions) {
    const activeSection = tensions.split(/## Resolved/i)[0] || '';
    const resolvedKeywords = ['fixed', 'resolved', 'no longer', 'closed', 'done'];

    const activeTensions = activeSection.match(/### T-\d+[^\n]*/g) || [];
    for (const t of activeTensions) {
      const tBlock = activeSection.split(t)[1]?.split(/### T-\d+/)[0] || '';
      const seemsResolved = resolvedKeywords.some(kw => tBlock.toLowerCase().includes(kw));
      if (seemsResolved) {
        contradictions.push({
          type: 'stale-tension',
          detail: `${t} appears resolved but is still in Active section`
        });
      }
    }
  }

  // Check: preferences contradict each other
  if (preferences) {
    const drawnTo = preferences.split(/## Patterns Drawn To/i)[1]?.split(/##/)[0] || '';
    const disliked = preferences.split(/## Patterns Disliked/i)[1]?.split(/##/)[0] || '';

    // Simple check: same keywords in both sections
    const drawnWords = new Set(drawnTo.toLowerCase().match(/\b\w{5,}\b/g) || []);
    const dislikedWords = new Set(disliked.toLowerCase().match(/\b\w{5,}\b/g) || []);

    const overlap = [...drawnWords].filter(w => dislikedWords.has(w));
    if (overlap.length > 0) {
      contradictions.push({
        type: 'preference-contradiction',
        detail: `Terms appear in both "drawn to" and "disliked": ${overlap.join(', ')}`
      });
    }
  }

  return contradictions;
}

// Main
const command = process.argv[2] || 'health';

switch (command) {
  case 'audit': {
    const report = auditMemory();
    console.log('\n=== Memory Audit Report ===\n');
    console.log(`Health Score: ${report.score}/100`);
    console.log(`Timestamp: ${report.timestamp}\n`);

    console.log('Files:');
    for (const [file, info] of Object.entries(report.files)) {
      const status = !info.exists ? 'MISSING' : info.isEmpty ? 'EMPTY' : 'OK';
      console.log(`  ${file}: ${status}`);
    }

    if (report.issues.length > 0) {
      console.log('\nIssues:');
      report.issues.forEach(i => console.log(`  - ${i}`));
    }

    if (report.recommendations.length > 0) {
      console.log('\nRecommendations:');
      report.recommendations.forEach(r => console.log(`  - ${r}`));
    }
    break;
  }

  case 'prune':
    identifyDeadLearnings();
    break;

  case 'contradictions': {
    const contradictions = findContradictions();
    console.log('\n=== Contradiction Check ===\n');
    if (contradictions.length === 0) {
      console.log('No contradictions detected.');
    } else {
      contradictions.forEach(c => {
        console.log(`[${c.type}] ${c.detail}`);
      });
    }
    break;
  }

  case 'health': {
    const report = auditMemory();
    const bar = '█'.repeat(Math.floor(report.score / 5)) + '░'.repeat(20 - Math.floor(report.score / 5));
    console.log(`\nMemory Health: [${bar}] ${report.score}/100`);
    if (report.issues.length > 0) {
      console.log(`Issues: ${report.issues.length}`);
    }
    break;
  }

  default:
    console.log('Usage: node self-improvement.js [audit|prune|contradictions|health]');
}
