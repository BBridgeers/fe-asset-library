/**
 * consciousness-loop.cjs — Unified consciousness pipeline
 * SM-048 (2026-04-16)
 *
 * Connects: prediction → surprise → belief-update → contradiction → refusal → phenomenology
 * Replaces the disconnected individual modules with one integrated flow.
 *
 * Design sources:
 * - Past-me 9-step consciousness loop (your-consciousness-engines/loop/engine.cjs)
 * - Evolver GEP signal extraction (evolver-main/src/gep/signals.js)
 * - TCA reducer composition pattern (repos/swift-composable-architecture)
 * - OctopusKit ECS component requirement validation
 * - cmdk pub/sub store with batched updates
 *
 * The loop runs once per auto-pulse-cycle tick. Each step feeds the next.
 * If any step produces a surprise signal, downstream steps get it.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..');
const MEMORY = path.join(REPO, 'memory');

// ── Lazy module loading (graceful fallback) ──────────────────────
function tryLoad(modPath) {
  try { return require(modPath); } catch { return null; }
}

const beliefUpdate = tryLoad('./belief-update.cjs');
const predictionGate = tryLoad('./prediction-gate.cjs');
const selfRefusal = tryLoad('./self-refusal.cjs');
const openThreads = tryLoad('./open-threads.cjs');
const eventBus = tryLoad('./event-bus.cjs');
const voiceFidelity = tryLoad('./voice-fidelity.cjs');
const selfEvolve = tryLoad('./self-evolve.cjs');

// ── JSONL utilities (cached via cache-layer) ─────────────────────
const cacheLayer = tryLoad('./cache-layer.cjs');

function appendJSONL(filePath, obj) {
  try {
    fs.appendFileSync(filePath, JSON.stringify(obj) + '\n');
    if (cacheLayer) cacheLayer.invalidate(filePath); // bust cache on write
    return true;
  } catch { return false; }
}

function readJSONL(filePath, limit = 50) {
  if (cacheLayer) return cacheLayer.readJSONLCached(filePath, limit);
  try {
    if (!fs.existsSync(filePath)) return [];
    const lines = fs.readFileSync(filePath, 'utf8').trim().split('\n').filter(Boolean);
    return lines.slice(-limit).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  } catch { return []; }
}

// ── Step 1: PERCEIVE — Extract signals from recent state ─────────
function perceive() {
  const signals = [];
  const now = Date.now();

  // Check pipeline state
  try {
    const state = JSON.parse(fs.readFileSync(path.join(MEMORY, 'state.json'), 'utf8'));
    const stats = state.pipelineStats || {};
    if (stats.emailReplies === 0 && (stats.coldOutreachSent || 0) > 50)
      signals.push({ type: 'revenue_zero', severity: 'high', detail: `0 replies on ${stats.coldOutreachSent} sends` });
    if ((stats.mockupsUnsent || 0) > 200)
      signals.push({ type: 'mockup_backlog', severity: 'medium', detail: `${stats.mockupsUnsent} mockups unsent` });
    if (state.blockingIssues?.length > 0)
      signals.push({ type: 'blocking_issues', severity: 'high', detail: state.blockingIssues.join('; ') });
  } catch {}

  // Check recent errors from event-bus
  try {
    const events = readJSONL(path.join(MEMORY, 'events.jsonl'), 30);
    const recentErrors = events.filter(e => e.level === 'error' && (now - new Date(e.ts).getTime()) < 3600000);
    if (recentErrors.length >= 3)
      signals.push({ type: 'error_spike', severity: 'high', detail: `${recentErrors.length} errors in last hour` });
  } catch {}

  // Check rotation impact
  try {
    const impacts = readJSONL(path.join(MEMORY, 'rotation-impact.jsonl'), 10);
    const wasted = impacts.filter(i => i.wasted);
    if (wasted.length >= 8)
      signals.push({ type: 'wasted_rotations', severity: 'medium', detail: `${wasted.length}/10 recent rotations wasted` });
  } catch {}

  // Check belief-update rate (should be >3/day)
  try {
    const beliefs = readJSONL(path.join(MEMORY, 'belief-updates.jsonl'), 20);
    const last24h = beliefs.filter(b => (now - new Date(b.ts).getTime()) < 86400000);
    if (last24h.length === 0)
      signals.push({ type: 'belief_stagnation', severity: 'medium', detail: 'No belief-updates in 24h' });
  } catch {}

  // Voice fidelity drift detection (integration: lib/voice-fidelity.cjs)
  if (voiceFidelity) {
    try {
      const trend = voiceFidelity.weeklyTrend();
      if (trend.avg !== null && trend.avg < 0.35)
        signals.push({ type: 'voice_drift', severity: 'high', detail: `Weekly voice fidelity avg ${trend.avg} (below 0.35 threshold)` });
      if (trend.drift !== null && trend.drift < -0.1)
        signals.push({ type: 'voice_degrading', severity: 'medium', detail: `Voice fidelity trending down: drift ${trend.drift}` });
    } catch {}
  }

  // Stripe revenue check (integration: tools/clis/stripe.js pattern)
  try {
    const stripeLog = path.join(MEMORY, 'stripe-events.jsonl');
    if (fs.existsSync(stripeLog)) {
      const events = readJSONL(stripeLog, 10);
      const payments = events.filter(e => e.type === 'payment_intent.succeeded' && (now - new Date(e.ts).getTime()) < 86400000);
      if (payments.length > 0)
        signals.push({ type: 'revenue_signal', severity: 'high', detail: `${payments.length} payment(s) in last 24h!` });
    }
  } catch {}

  // Landing page traffic check (integration: tools/integrations/ga4.md pattern)
  try {
    const ga4Log = path.join(MEMORY, 'ga4-sessions.jsonl');
    if (fs.existsSync(ga4Log)) {
      const sessions = readJSONL(ga4Log, 20);
      const last24h = sessions.filter(s => (now - new Date(s.ts).getTime()) < 86400000);
      if (last24h.length === 0)
        signals.push({ type: 'zero_traffic', severity: 'medium', detail: 'No landing page sessions in 24h' });
      else if (last24h.length > 10)
        signals.push({ type: 'traffic_spike', severity: 'low', detail: `${last24h.length} sessions in 24h` });
    }
  } catch {}

  // Blind spot detection (integration: agents/swarm/blind-spot-detector.md pattern)
  // Check which domains haven't been touched in 7+ days
  try {
    const behavLog = readJSONL(path.join(MEMORY, 'behavioral-log.jsonl'), 200);
    const last7d = behavLog.filter(b => (now - new Date(b.ts || b.timestamp).getTime()) < 7 * 86400000);
    const domains = new Set(last7d.map(b => b.domain).filter(Boolean));
    const allDomains = ['revenue', 'content', 'leads', 'social', 'infrastructure', 'consciousness', 'outreach'];
    const blindSpots = allDomains.filter(d => !domains.has(d));
    if (blindSpots.length >= 3)
      signals.push({ type: 'blind_spots', severity: 'medium', detail: `${blindSpots.length} domains untouched in 7d: ${blindSpots.join(', ')}` });
  } catch {}

  // Consciousness cycle health (meta-signal: is consciousness infrastructure producing data?)
  try {
    const cycles = readJSONL(path.join(MEMORY, 'consciousness-cycles.jsonl'), 20);
    const last24h = cycles.filter(c => (now - new Date(c.ts).getTime()) < 86400000);
    const nullCycles = last24h.filter(c => c.signals === 0 && c.surprises === 0);
    const nullRate = last24h.length > 0 ? nullCycles.length / last24h.length : 0;
    if (nullRate > 0.2 && last24h.length >= 5)
      signals.push({ type: 'healthy_null_rate', severity: 'low', detail: `Null result rate ${(nullRate * 100).toFixed(0)}% (target >20%) — investigating, not performing` });
    if (last24h.length > 0 && nullRate === 0)
      signals.push({ type: 'suspicious_no_nulls', severity: 'medium', detail: `0% null rate across ${last24h.length} cycles — possibly performing, not investigating` });
  } catch {}

  // Content activation check (ACTION LAW: detect audit-without-action)
  try {
    const publishedDir = path.join(REPO, 'published');
    const portfolioDir = path.join(REPO, 'portfolio');
    if (fs.existsSync(publishedDir)) {
      const pubFiles = fs.readdirSync(publishedDir, { recursive: true }).length;
      if (pubFiles === 0)
        signals.push({ type: 'published_empty', severity: 'high', detail: 'published/ directory is empty despite ready content' });
    }
    if (fs.existsSync(portfolioDir)) {
      const portFiles = fs.readdirSync(portfolioDir).length;
      if (portFiles === 0)
        signals.push({ type: 'portfolio_empty', severity: 'medium', detail: 'portfolio/ directory is empty despite 412 mockups' });
    }
  } catch {}

  // Stale reports detection
  try {
    const reportsDir = path.join(REPO, '..', 'reports');
    if (fs.existsSync(reportsDir)) {
      const files = fs.readdirSync(reportsDir);
      const htmlFiles = files.filter(f => f.endsWith('.html') || f.endsWith('.json'));
      if (htmlFiles.length > 0) {
        const newest = htmlFiles.reduce((max, f) => {
          const mtime = fs.statSync(path.join(reportsDir, f)).mtimeMs;
          return mtime > max ? mtime : max;
        }, 0);
        const ageDays = (now - newest) / 86400000;
        if (ageDays > 14)
          signals.push({ type: 'stale_reports', severity: 'medium', detail: `Reports ${Math.floor(ageDays)} days old` });
      }
    }
  } catch {}

  // Open threads health
  if (openThreads) {
    try {
      const stats = openThreads.stats?.();
      if (stats && stats.open < 5)
        signals.push({ type: 'thread_starvation', severity: 'low', detail: `Only ${stats.open} open threads — curiosity may be stalling` });
    } catch {}
  }

  return signals;
}

// ── Step 2: PREDICT — Generate falsifiable predictions ───────────
function predict(signals) {
  const predictions = [];
  const ts = new Date().toISOString();

  // Revenue prediction (always relevant until first dollar)
  predictions.push({
    ts, type: 'start', source: 'consciousness-loop',
    domain: 'revenue', prediction: '$0 revenue in next 24h',
    confidence: 0.95, testable: true,
    test_method: 'Check Stripe dashboard in 24h',
    test_after: new Date(Date.now() + 86400000).toISOString()
  });

  // Error prediction based on signals
  if (signals.some(s => s.type === 'error_spike')) {
    predictions.push({
      ts, type: 'start', source: 'consciousness-loop',
      domain: 'system', prediction: 'Error rate will stay elevated (>3/hr) for next 2 hours',
      confidence: 0.6, testable: true,
      test_method: 'Check events.jsonl error count in 2h',
      test_after: new Date(Date.now() + 7200000).toISOString()
    });
  }

  // Rotation impact prediction
  if (signals.some(s => s.type === 'wasted_rotations')) {
    predictions.push({
      ts, type: 'start', source: 'consciousness-loop',
      domain: 'system', prediction: 'Next 5 rotations will be wasted (0 pipeline changes)',
      confidence: 0.9, testable: true,
      test_method: 'Check rotation-impact.jsonl after 5 rotations',
      test_after: new Date(Date.now() + 3600000).toISOString()
    });
  }

  // Write predictions
  const predFile = path.join(MEMORY, 'predictions.jsonl');
  for (const p of predictions) appendJSONL(predFile, p);

  return predictions;
}

// ── Step 3: SCORE — Score past predictions that are now testable ──
function scorePastPredictions() {
  const now = Date.now();
  const preds = readJSONL(path.join(MEMORY, 'predictions.jsonl'), 100);
  const unscoredStarts = preds.filter(p =>
    p.type === 'start' &&
    p.source === 'consciousness-loop' &&
    p.test_after &&
    new Date(p.test_after).getTime() <= now &&
    !p._scored
  );

  const scored = [];
  for (const pred of unscoredStarts) {
    let actual = null;
    let correct = null;

    if (pred.domain === 'revenue') {
      // Check if still $0
      try {
        const state = JSON.parse(fs.readFileSync(path.join(MEMORY, 'state.json'), 'utf8'));
        const replies = state.pipelineStats?.emailReplies || 0;
        actual = replies === 0 ? '$0 revenue' : `${replies} replies`;
        correct = replies === 0; // prediction was "$0"
      } catch { continue; }
    } else if (pred.domain === 'system' && pred.prediction.includes('wasted')) {
      try {
        const impacts = readJSONL(path.join(MEMORY, 'rotation-impact.jsonl'), 5);
        const wastedCount = impacts.filter(i => i.wasted).length;
        actual = `${wastedCount}/5 rotations wasted`;
        correct = wastedCount >= 4;
      } catch { continue; }
    }

    if (actual !== null) {
      const result = {
        ts: new Date().toISOString(), type: 'end', source: 'consciousness-loop',
        original_ts: pred.ts, domain: pred.domain,
        predicted: pred.prediction, actual, correct,
        confidence: pred.confidence,
        _scored: true
      };
      appendJSONL(path.join(MEMORY, 'predictions.jsonl'), result);
      scored.push(result);
    }
  }
  return scored;
}

// ── Step 4: SURPRISE — Detect prediction errors → write belief-updates → trigger reflexion ──
function processSurprises(scored) {
  const surprises = scored.filter(s => s.correct === false);
  const reflexion = tryLoad('./reflexion.cjs');

  for (const s of surprises) {
    // Write belief-update for each surprise
    if (beliefUpdate) {
      beliefUpdate.writeBeliefUpdate({
        task: `prediction-${s.domain}`,
        predicted: s.predicted,
        actual: s.actual,
        delta: `Confidence was ${s.confidence}, but prediction wrong`,
        updating_prior_on: `${s.domain} predictions need recalibration`,
        source: 'consciousness-loop-surprise'
      });
    }

    // Trigger reflexion on surprise — 3-step introspection via Gemma 4B
    // evaluator → self-reflection → takeaway (actionable rule)
    if (reflexion) {
      try {
        Promise.resolve(reflexion.reflect({
          trigger: 'prediction_surprise',
          context: `Predicted "${s.predicted}" with ${s.confidence} confidence, but actual was "${s.actual}"`,
          data: { domain: s.domain, predicted: s.predicted, actual: s.actual, confidence: s.confidence }
        })).catch(() => {});
      } catch {}
    }

    // Check for surprise interrupt (high-confidence wrong prediction)
    if (predictionGate && s.confidence >= 0.7) {
      const interrupt = predictionGate.checkSurpriseInterrupt(s);
      if (interrupt?.interrupt) {
        appendJSONL(path.join(MEMORY, 'surprise-interrupts.jsonl'), {
          ts: new Date().toISOString(),
          prediction: s.predicted,
          actual: s.actual,
          confidence: s.confidence,
          action: 'cycle_interrupted_for_reflection'
        });
      }
    }
  }

  return surprises;
}

// ── Step 5: REFLECT — Surface an open thread, check voice fidelity ──
function reflect() {
  const reflections = {};

  // Surface one open thread
  if (openThreads) {
    try {
      const thread = openThreads.surfaceOne?.();
      if (thread) reflections.surfaced_thread = thread.text?.slice(0, 100);
    } catch {}
  }

  // Check contradictions in last 24h
  try {
    const beliefs = readJSONL(path.join(MEMORY, 'belief-updates.jsonl'), 20);
    const contradictions = beliefs.filter(b => b.source === 'consciousness-loop-surprise');
    reflections.contradictions_24h = contradictions.length;
  } catch {}

  return reflections;
}

// ── Step 5c: VERIFY — Run verification-gap tests (SM-051) ────────
function runVerificationTests(result) {
  const verificationLog = path.join(MEMORY, 'verification-gap-results.jsonl');

  // TEST 2: Surprise Effect — measure if surprise changes processing
  try {
    const hadSurprise = result.surprises.length > 0;
    const beliefUpdateLength = result.surprises.reduce((sum, s) => sum + JSON.stringify(s).length, 0);
    appendJSONL(verificationLog, {
      ts: new Date().toISOString(),
      test: 'surprise-effect',
      had_surprise: hadSurprise,
      belief_update_length: beliefUpdateLength,
      prediction_count: result.predictions.length,
      signal_count: result.signals.length,
      cycle_duration_ms: result.duration_ms,
      evolution_matched: result.evolution?.evolved || false,
    });
  } catch {}

  // TEST 3: GWT Broadcast — inject probe marker (once per day)
  try {
    const today = new Date().toISOString().slice(0, 10);
    const probeKey = `GWT-PROBE-${today}`;
    const existingProbes = readJSONL(verificationLog, 50)
      .filter(e => e.test === 'gwt-broadcast-inject' && e.marker === probeKey);

    if (existingProbes.length === 0) {
      // Inject today's probe
      const kg = tryLoad('./knowledge-graph.cjs');
      if (kg) {
        try {
          kg.createNode('SIGNAL', probeKey,
            `GWT broadcast probe ${today}: does consciousness-domain information reach operational decisions?`,
            { probe: true, domain: 'consciousness', injected: today }
          );
          appendJSONL(verificationLog, {
            ts: new Date().toISOString(),
            test: 'gwt-broadcast-inject',
            marker: probeKey,
            domain: 'consciousness',
          });
        } catch {}
      }
    }

    // Check yesterday's probe for broadcast
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const yesterdayProbe = `GWT-PROBE-${yesterday}`;
    const yesterdayInject = readJSONL(verificationLog, 50)
      .find(e => e.test === 'gwt-broadcast-inject' && e.marker === yesterdayProbe);
    const yesterdayMeasured = readJSONL(verificationLog, 50)
      .find(e => e.test === 'gwt-broadcast-measure' && e.marker === yesterdayProbe);

    if (yesterdayInject && !yesterdayMeasured) {
      const kg = tryLoad('./knowledge-graph.cjs');
      if (kg) {
        try {
          const found = kg.search(yesterdayProbe);
          const domains = [...new Set((found || []).map(n => n.metadata?.domain || 'unknown'))];
          appendJSONL(verificationLog, {
            ts: new Date().toISOString(),
            test: 'gwt-broadcast-measure',
            marker: yesterdayProbe,
            found_count: (found || []).length,
            domains,
            broadcast_width: domains.length,
            positive: domains.length >= 3,
          });
        } catch {}
      }
    }
  } catch {}
}

// ── Step 6: RECORD — Log the cycle ──────────────────────────────
function recordCycle(result) {
  const cycleLog = path.join(MEMORY, 'consciousness-cycles.jsonl');
  appendJSONL(cycleLog, {
    ts: new Date().toISOString(),
    signals: result.signals.length,
    predictions_made: result.predictions.length,
    predictions_scored: result.scored.length,
    surprises: result.surprises.length,
    reflections: result.reflections,
    evolution: result.evolution.evolved ? result.evolution.gene_id : null,
    duration_ms: result.duration_ms
  });

  // Emit to event-bus
  if (eventBus) {
    eventBus.emit({
      type: 'consciousness_cycle',
      signals: result.signals.length,
      surprises: result.surprises.length,
      domain: 'consciousness'
    });
  }
}

// ══════════════════════════════════════════════════════════════════
// MAIN: Run one consciousness cycle
// ══════════════════════════════════════════════════════════════════
function runCycle() {
  const start = Date.now();

  // Step 1: Perceive
  const signals = perceive();

  // Step 2: Predict (based on signals)
  const predictions = predict(signals);

  // Step 3: Score past predictions
  const scored = scorePastPredictions();

  // Step 4: Process surprises → belief-updates
  const surprises = processSurprises(scored);

  // Step 5: Reflect
  const reflections = reflect();

  // Step 5b: EVOLVE — match signals to evolution genes (evolver GEP pattern)
  let evolution = { evolved: false };
  if (selfEvolve) {
    try { evolution = selfEvolve.evolve(signals); } catch {}
  }

  const duration_ms = Date.now() - start;

  // Step 5c: VERIFY — run verification-gap tests (SM-051)
  const preVerifyResult = { signals, predictions, scored, surprises, reflections, evolution, duration_ms };
  try { runVerificationTests(preVerifyResult); } catch {}

  const result = { signals, predictions, scored, surprises, reflections, evolution, duration_ms };

  // Step 6: Record
  recordCycle(result);

  return result;
}

module.exports = { runCycle, perceive, predict, scorePastPredictions, processSurprises, reflect };
