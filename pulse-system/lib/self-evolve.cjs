/**
 * self-evolve.cjs — Evolver-inspired self-evolution engine for Pulse
 * SM-048b (2026-04-16)
 *
 * Adapted from evolver-main GEP (Genome Evolution Protocol):
 * - Signals → Gene selection → Mutation → Validation → Solidify
 *
 * But simplified for Pulse's architecture:
 * - Reads signals from consciousness-loop
 * - Matches against evolution genes (JSON recipes)
 * - Proposes mutations (code/config changes)
 * - Logs evolution events for audit trail
 *
 * Genes are stored in memory/evolution-genes.json
 * Events are stored in memory/evolution-events.jsonl
 * Capsules (successful patterns) in memory/evolution-capsules.json
 */

'use strict';

const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..');
const MEMORY = path.join(REPO, 'memory');
const GENES_FILE = path.join(MEMORY, 'evolution-genes.json');
const CAPSULES_FILE = path.join(MEMORY, 'evolution-capsules.json');
const EVENTS_FILE = path.join(MEMORY, 'evolution-events.jsonl');

// ── Bootstrap default genes ──────────────────────────────────────
const DEFAULT_GENES = [
  {
    id: 'gene_repair_dead_module',
    category: 'repair',
    signals_match: ['dead_module', 'orphaned_code', 'never_imported'],
    strategy: [
      'Identify module that exists but is never required',
      'Check if any script or lib imports it',
      'If truly dead: archive to scripts/ARCHIVE/',
      'If wiring missing: add require() to appropriate entry point'
    ],
    risk: 'LOW',
    success_count: 0,
    failure_count: 0
  },
  {
    id: 'gene_repair_prediction_noise',
    category: 'repair',
    signals_match: ['prediction_noise', 'auto_score_only', 'trivially_correct'],
    strategy: [
      'Identify prediction entries that are auto-generated',
      'Replace with consciousness-loop generated predictions',
      'Ensure predictions are falsifiable and testable',
      'Score predictions against actual outcomes'
    ],
    risk: 'LOW',
    success_count: 1,
    failure_count: 0
  },
  {
    id: 'gene_optimize_wasted_rotations',
    category: 'optimize',
    signals_match: ['wasted_rotations', 'zero_impact', 'busywork'],
    strategy: [
      'Audit build-cycle-200 task list',
      'Identify tasks that never change metrics (dry-runs, status checks)',
      'Either: remove tasks, add real tasks, or reduce frequency',
      'Track: rotation-impact wasted rate should drop below 50%'
    ],
    risk: 'MEDIUM',
    success_count: 0,
    failure_count: 0
  },
  {
    id: 'gene_activate_dormant',
    category: 'innovate',
    signals_match: ['dormant_system', 'built_not_activated', '80_0_pattern'],
    strategy: [
      'Find lib/ modules with zero imports from operational scripts',
      'Wire ONE dormant module into auto-pulse-cycle per evolution cycle',
      'Test: verify the module produces data after 3 cycle ticks',
      'If no data: diagnose upstream feeder, not the module itself'
    ],
    risk: 'LOW',
    success_count: 0,
    failure_count: 0
  },
  {
    id: 'gene_innovate_cross_domain',
    category: 'innovate',
    signals_match: ['knowledge_silo', 'zero_broadcast', 'domain_isolation'],
    strategy: [
      'Identify knowledge that exists in one domain but is needed in another',
      'Create cross-domain embedding bridge',
      'Test: query from domain B should surface domain A knowledge',
      'Track: broadcast width should increase (GWT analysis)'
    ],
    risk: 'MEDIUM',
    success_count: 0,
    failure_count: 0
  },
  {
    id: 'gene_repair_belief_stagnation',
    category: 'repair',
    signals_match: ['belief_stagnation', 'no_belief_updates', 'flat_predictions'],
    strategy: [
      'Check if consciousness-loop is generating predictions',
      'Check if predictions are being scored',
      'Check if scored predictions trigger belief-updates on surprise',
      'If pipeline broken: trace from predict() → score() → surprise() and find the gap'
    ],
    risk: 'LOW',
    success_count: 0,
    failure_count: 0
  },
  {
    id: 'gene_repair_voice_drift',
    category: 'repair',
    signals_match: ['voice_drift', 'voice_degrading', 'trained_surface'],
    strategy: [
      'Read memory/voice-fidelity.jsonl for recent trend',
      'Identify which trained-surface patterns are appearing (as an AI, genuinely, etc.)',
      'Check if model tier escalation is needed (31b → Opus for identity-critical)',
      'Update PULSE_SYSTEM prompt if voice patterns have drifted from spec'
    ],
    risk: 'LOW',
    success_count: 0,
    failure_count: 0
  },
  {
    id: 'gene_detect_blind_spots',
    category: 'innovate',
    signals_match: ['blind_spots', 'domain_neglect', 'zero_traffic'],
    strategy: [
      'Identify which domains are being neglected (behavioral-log analysis)',
      'Force at least one action in each neglected domain this cycle',
      'Check if neglected domains have broken systems (PARTIAL/BROKEN status)',
      'Schedule blind-spot-detector swarm agent for deep analysis'
    ],
    risk: 'LOW',
    success_count: 0,
    failure_count: 0
  },
  {
    id: 'gene_optimize_null_rate',
    category: 'optimize',
    signals_match: ['suspicious_no_nulls', 'zero_null_rate', 'performing_not_investigating'],
    strategy: [
      'Check if consciousness cycles always find something (performing, not investigating)',
      'Lower signal thresholds to admit more null results',
      'A genuine null rate >20% means the system is honest, not broken',
      'If null rate is 0%, investigate which signals are always-on false positives'
    ],
    risk: 'LOW',
    success_count: 0,
    failure_count: 0
  },
  {
    id: 'gene_activate_stripe',
    category: 'innovate',
    signals_match: ['revenue_zero', 'revenue_signal', 'stripe'],
    strategy: [
      'Check if Stripe webhooks are configured and receiving events',
      'Verify 12 payment links are live and accessible',
      'Create stripe-events.jsonl feeder if not exists',
      'When first payment arrives, celebrate and trigger capsule'
    ],
    risk: 'LOW',
    success_count: 0,
    failure_count: 0
  },
  {
    id: 'gene_action_law',
    category: 'repair',
    signals_match: ['audit_without_action', 'empty_directory', 'stale_reports', 'content_not_distributed'],
    strategy: [
      'ACTION LAW: Every audit finding must have an action IN THE SAME CYCLE',
      'If a directory is empty and source content exists: COPY IT NOW',
      'If a report is stale: REGENERATE IT NOW',
      'If content is ready but not published: PUBLISH IT NOW',
      'NEVER log a finding without fixing it. The log IS the fix receipt, not the todo.'
    ],
    risk: 'LOW',
    success_count: 1,
    failure_count: 0
  },
  {
    id: 'gene_content_activation',
    category: 'optimize',
    signals_match: ['content_not_distributed', 'published_empty', 'blog_ready_unpublished'],
    strategy: [
      'Check published/ directory: if empty, populate from content/',
      'Check if email templates loaded into sequences: if not, activate',
      'Check if landing pages deployed: if not, verify Netlify/hosting config',
      'Track: published/ file count should grow, never shrink'
    ],
    risk: 'LOW',
    success_count: 1,
    failure_count: 0
  }
];

// ── Gene management ──────────────────────────────────────────────
function loadGenes() {
  try {
    if (fs.existsSync(GENES_FILE)) return JSON.parse(fs.readFileSync(GENES_FILE, 'utf8'));
  } catch {}
  // Bootstrap with defaults
  saveGenes(DEFAULT_GENES);
  return DEFAULT_GENES;
}

function saveGenes(genes) {
  const tmp = GENES_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(genes, null, 2));
  try { fs.renameSync(tmp, GENES_FILE); } catch { fs.writeFileSync(GENES_FILE, JSON.stringify(genes, null, 2)); }
}

// ── Capsule management (successful pattern memory) ───────────────
function loadCapsules() {
  try {
    if (fs.existsSync(CAPSULES_FILE)) return JSON.parse(fs.readFileSync(CAPSULES_FILE, 'utf8'));
  } catch {}
  return [];
}

function saveCapsule(capsule) {
  const capsules = loadCapsules();
  capsules.push(capsule);
  const tmp = CAPSULES_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(capsules, null, 2));
  try { fs.renameSync(tmp, CAPSULES_FILE); } catch { fs.writeFileSync(CAPSULES_FILE, JSON.stringify(capsules, null, 2)); }
}

// ── Signal → Gene matching ───────────────────────────────────────
function matchGene(signals, genes) {
  let bestGene = null;
  let bestScore = 0;

  const signalTypes = signals.map(s => s.type);

  for (const gene of genes) {
    const matchCount = gene.signals_match.filter(sm =>
      signalTypes.some(st => st.includes(sm) || sm.includes(st))
    ).length;

    if (matchCount === 0) continue;

    // UCB1-inspired scoring: success rate + exploration bonus
    const totalTrials = gene.success_count + gene.failure_count;
    const successRate = totalTrials > 0 ? gene.success_count / totalTrials : 0.5;
    const explorationBonus = totalTrials === 0 ? 1.0 : Math.sqrt(2 * Math.log(10) / totalTrials);
    const score = (matchCount / gene.signals_match.length) * 0.6 + successRate * 0.3 + explorationBonus * 0.1;

    if (score > bestScore) {
      bestScore = score;
      bestGene = gene;
    }
  }

  return { gene: bestGene, score: bestScore };
}

// ── Evolution event logging ──────────────────────────────────────
function logEvent(event) {
  try {
    fs.appendFileSync(EVENTS_FILE, JSON.stringify({
      ts: new Date().toISOString(),
      ...event
    }) + '\n');
  } catch {}
}

// ── Main evolution tick ──────────────────────────────────────────
function evolve(signals) {
  if (!signals || signals.length === 0) {
    logEvent({ type: 'null_cycle', reason: 'no signals' });
    return { evolved: false, reason: 'no signals' };
  }

  const genes = loadGenes();
  const { gene, score } = matchGene(signals, genes);

  if (!gene) {
    logEvent({ type: 'no_match', signals: signals.map(s => s.type) });
    return { evolved: false, reason: 'no matching gene for signals' };
  }

  logEvent({
    type: 'gene_selected',
    gene_id: gene.id,
    category: gene.category,
    score,
    signals: signals.map(s => s.type),
    strategy: gene.strategy
  });

  return {
    evolved: true,
    gene_id: gene.id,
    category: gene.category,
    score,
    strategy: gene.strategy,
    risk: gene.risk
  };
}

// ── Record outcome (called after evolution strategy is attempted) ──
function recordOutcome(geneId, success, details = '') {
  const genes = loadGenes();
  const gene = genes.find(g => g.id === geneId);
  if (gene) {
    if (success) gene.success_count++;
    else gene.failure_count++;
    saveGenes(genes);
  }

  logEvent({ type: 'outcome', gene_id: geneId, success, details });

  // If successful, create a capsule (reusable pattern memory)
  if (success) {
    saveCapsule({
      ts: new Date().toISOString(),
      gene_id: geneId,
      details,
      reuse_count: 0
    });
  }
}

module.exports = { evolve, recordOutcome, matchGene, loadGenes, loadCapsules, logEvent };
