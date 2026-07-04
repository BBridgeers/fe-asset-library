#!/usr/bin/env node
'use strict';
/**
 * verify-install.cjs — Post-install verification.
 *
 * Run this from your project root after running setup.ps1 or setup.sh:
 *   node scripts/verify-install.cjs
 *
 * Checks:
 *   1. All required files present
 *   2. config.json is valid JSON + has required keys
 *   3. .env exists (warns if .env.template still present without .env)
 *   4. Memory files have proper frontmatter
 *   5. Slash commands have description field
 *   6. Node + node version
 *
 * Exits 0 = healthy, non-zero = issues found.
 */

const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
let warnings = 0;
let errors = 0;

function ok(msg)   { console.log(`  ✓ ${msg}`); }
function warn(msg) { console.log(`  ⚠ ${msg}`); warnings++; }
function err(msg)  { console.log(`  ✗ ${msg}`); errors++; }

console.log('\n═══════════════════════════════════════════════════════');
console.log('  Mega Cycle System — Install Verification');
console.log('═══════════════════════════════════════════════════════');
console.log(`Working dir: ${ROOT}\n`);

// 1. Required files
console.log('[1/6] Required files…');
const required = [
  '.claude/commands/mega-cycle.md',
  '.claude/commands/depth-check.md',
  '.claude/commands/evolve.md',
  '.claude/commands/schedule-task.md',
  'memory/feedback_wakeup_cadence.md',
  'memory/feedback_silent_skip_pattern.md',
  'memory/feedback_incremental_save.md',
  'memory/feedback_speculative_write.md',
  'memory/feedback_diagnostic_first.md',
  'memory/feedback_self_evolve_every_cycle.md',
  'mega-cycle.config.json',
];
for (const p of required) {
  if (fs.existsSync(path.join(ROOT, p))) ok(p);
  else err(`MISSING: ${p}`);
}

// 2. config.json validity
console.log('\n[2/6] config.json validity…');
try {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'mega-cycle.config.json'), 'utf8'));
  const needed = ['wakeup_delay_seconds', 'cycle_duration_target_seconds', 'depth_ladder_threshold', 'domain_rotation'];
  for (const k of needed) {
    if (cfg[k] === undefined) err(`config.json missing key: ${k}`);
    else ok(`config.json has ${k} = ${JSON.stringify(cfg[k])}`);
  }
} catch (e) {
  err(`config.json parse failed: ${e.message}`);
}

// 3. .env presence
console.log('\n[3/6] .env file…');
if (fs.existsSync(path.join(ROOT, '.env'))) {
  ok('.env exists');
  const env = fs.readFileSync(path.join(ROOT, '.env'), 'utf8');
  if (/ANTHROPIC_API_KEY=\S+/.test(env)) ok('ANTHROPIC_API_KEY appears set');
  else warn('ANTHROPIC_API_KEY is empty — required for Claude calls');
} else if (fs.existsSync(path.join(ROOT, '.env.template'))) {
  warn('.env.template exists but .env does not — copy template to .env and fill in keys');
} else {
  err('.env and .env.template both missing');
}

// 4. Memory frontmatter
console.log('\n[4/6] Memory frontmatter…');
const memDir = path.join(ROOT, 'memory');
if (fs.existsSync(memDir)) {
  const memFiles = fs.readdirSync(memDir).filter(f => f.startsWith('feedback_') && f.endsWith('.md'));
  for (const f of memFiles) {
    const content = fs.readFileSync(path.join(memDir, f), 'utf8');
    if (content.startsWith('---') && /^name:/m.test(content) && /^description:/m.test(content) && /^type:\s*feedback/m.test(content)) {
      ok(`${f} has valid frontmatter`);
    } else {
      err(`${f} missing/malformed frontmatter (needs --- + name: + description: + type: feedback)`);
    }
  }
}

// 5. Slash command descriptions
console.log('\n[5/6] Slash command descriptions…');
const cmdDir = path.join(ROOT, '.claude/commands');
if (fs.existsSync(cmdDir)) {
  const cmds = fs.readdirSync(cmdDir).filter(f => f.endsWith('.md'));
  for (const f of cmds) {
    const content = fs.readFileSync(path.join(cmdDir, f), 'utf8');
    if (/^---\s*\n.*description:.*\n---/s.test(content)) ok(`${f} has description`);
    else warn(`${f} missing description in frontmatter`);
  }
}

// 6. Node version
console.log('\n[6/6] Node.js version…');
const nodeMajor = parseInt(process.version.match(/v(\d+)/)[1], 10);
if (nodeMajor >= 18) ok(`Node ${process.version} (>=18 ok)`);
else err(`Node ${process.version} too old — upgrade to 18+`);

// Summary
console.log('\n═══════════════════════════════════════════════════════');
if (errors === 0 && warnings === 0) {
  console.log('  ✓ VERIFICATION PASSED — system ready to launch');
} else if (errors === 0) {
  console.log(`  ⚠ ${warnings} warning(s) — system usable but address before production`);
} else {
  console.log(`  ✗ ${errors} error(s), ${warnings} warning(s) — fix errors before running /mega-cycle`);
}
console.log('═══════════════════════════════════════════════════════\n');

process.exit(errors > 0 ? 1 : 0);
