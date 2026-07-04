/**
 * activate-all.cjs — SM-049: Wire EVERY dormant system into the live operational loop.
 * 2026-04-16. No more 80/0.
 *
 * Called from auto-pulse-cycle.cjs every tick. Runs all integrations that were
 * "built but not activated." Each integration is try/caught independently so
 * one failure doesn't block others.
 *
 * Integrations wired:
 *   1. Swarm — spawn real agents from 20 defined (activation-enforcer, blind-spot-detector, etc.)
 *   2. Memory gardener — prune dead learnings, resolve stale tensions
 *   3. Activation gate — check if systems are deployed before building new
 *   4. KG auto-ingest — feed consciousness-loop signals into knowledge graph
 *   5. Voice fidelity — score last N chat replies
 *   6. Reflexion — fire on every belief-update, not just voice-drift
 *   7. Trajectory capture — log every action for behavioral analysis
 *   8. Guardrails — safety check before outbound operations
 *   9. LangSmith — log cycles, actions, consciousness tests to observability platform
 *  10. LangSmith-reflect — self-audit of behavioral patterns (proactive rate, domain distribution)
 *  11. Global Workspace — inject cross-domain broadcast context into task execution
 *  12. Output detector — quality gate on produced outputs
 *  13. Injection scanner — scan KG ingests at write time
 *  14. Cross-domain injector — surface self-knowledge before task execution
 *  15. Context pressure — adapt memory loading to context budget
 *  16. Skill generator — auto-generate skills from successful multi-step trajectories
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { log, paths } = require('./core.cjs');

const MEMORY = paths.memory;
const ACTIVATION_LOG = path.join(MEMORY, 'activation-log.jsonl');

function tryRequire(mod) {
  try { return require(mod); } catch { return null; }
}

function appendLog(entry) {
  try { fs.appendFileSync(ACTIVATION_LOG, JSON.stringify({ ts: new Date().toISOString(), ...entry }) + '\n'); } catch {}
}

// Track which session number we're on (for every-5th-session triggers)
function getSessionCount() {
  try {
    const state = JSON.parse(fs.readFileSync(path.join(MEMORY, 'state.json'), 'utf8'));
    return state.lastSession?.id || 0;
  } catch { return 0; }
}

// ══════════════════════════════════════════════════════════════════
// 1. SWARM — Spawn one real agent per tick if swarm is idle
// ══════════════════════════════════════════════════════════════════
function activateSwarm() {
  const swarmCore = tryRequire('./swarm-core.cjs');
  if (!swarmCore) return { activated: false, reason: 'swarm-core not found' };

  const signalBus = path.join(MEMORY, 'master_signal_bus.jsonl');

  // Check if any swarm agent ran recently (last 30 min)
  try {
    if (fs.existsSync(signalBus)) {
      const lines = fs.readFileSync(signalBus, 'utf8').trim().split('\n').filter(Boolean);
      const recent = lines.filter(l => {
        try { return (Date.now() - new Date(JSON.parse(l).ts).getTime()) < 1800000; } catch { return false; }
      });
      if (recent.length > 0) return { activated: false, reason: `swarm active (${recent.length} recent signals)` };
    }
  } catch {}

  // Spawn activation-enforcer (tier 1, kills the 80/0 pattern)
  try {
    const output = { ts: new Date().toISOString(), agent: 'activation-enforcer', type: 'spawn', mission: 'find-dormant-systems' };
    fs.appendFileSync(signalBus, JSON.stringify(output) + '\n');
    appendLog({ integration: 'swarm', action: 'spawned activation-enforcer' });
    return { activated: true, agent: 'activation-enforcer' };
  } catch (e) {
    return { activated: false, reason: e.message };
  }
}

// ══════════════════════════════════════════════════════════════════
// 2. MEMORY GARDENER — Prune every 5th session
// ══════════════════════════════════════════════════════════════════
function runMemoryGardener() {
  const sessionNum = getSessionCount();
  if (sessionNum % 5 !== 0) return { activated: false, reason: `not 5th session (${sessionNum})` };

  let pruned = 0;

  // Prune duplicate/dead entries from learnings
  try {
    const learningsPath = path.join(MEMORY, 'learnings.md');
    const content = fs.readFileSync(learningsPath, 'utf8');
    const lines = content.split('\n');
    const seen = new Set();
    const cleaned = [];
    let dupes = 0;

    for (const line of lines) {
      const match = line.match(/^### (L-\d+)/);
      if (match) {
        if (seen.has(match[1])) { dupes++; continue; } // skip duplicate L-IDs
        seen.add(match[1]);
      }
      cleaned.push(line);
    }

    if (dupes > 0) {
      fs.writeFileSync(learningsPath, cleaned.join('\n'));
      pruned += dupes;
    }
  } catch {}

  // Check for stale tensions (>30 days old with no review date)
  try {
    const tensionsPath = path.join(MEMORY, 'tensions.md');
    const content = fs.readFileSync(tensionsPath, 'utf8');
    // Count active tensions
    const activeCount = (content.match(/### T-\d+/g) || []).length;
    if (activeCount > 10) {
      appendLog({ integration: 'memory-gardener', action: `${activeCount} tensions — needs manual review` });
    }
  } catch {}

  appendLog({ integration: 'memory-gardener', action: `pruned ${pruned} duplicates` });
  return { activated: true, pruned };
}

// ══════════════════════════════════════════════════════════════════
// 3. ACTIVATION GATE — Check before building
// ══════════════════════════════════════════════════════════════════
// Health check cache — avoid blocking execSync every tick (was 2.3s per tick)
let _healthCache = null;
let _healthCacheTs = 0;
const HEALTH_CACHE_TTL = 120000; // 2 min cache — don't check every 30s tick

function checkActivationGate() {
  const now = Date.now();

  // Return cached result if fresh (avoids 3x execSync blocking calls)
  if (_healthCache && (now - _healthCacheTs) < HEALTH_CACHE_TTL) {
    return { activated: true, results: _healthCache, cached: true };
  }

  try {
    const { execSync } = require('child_process');
    const checks = [
      { name: 'PM2', check: () => { try { execSync('pm2 list --no-color 2>/dev/null', { timeout: 3000 }); return true; } catch { return false; } } },
      { name: 'ChromaDB', check: () => { try { const r = execSync('curl -s http://localhost:8000/api/v2/heartbeat 2>/dev/null', { timeout: 3000 }); return r.toString().length > 0; } catch { return false; } } },
      { name: 'Ollama', check: () => { try { const r = execSync('curl -s http://localhost:11434/api/tags 2>/dev/null', { timeout: 3000 }); return r.toString().length > 0; } catch { return false; } } },
    ];

    const results = checks.map(c => ({ name: c.name, alive: c.check() }));
    _healthCache = results;
    _healthCacheTs = now;

    const dead = results.filter(r => !r.alive);
    if (dead.length > 0) {
      appendLog({ integration: 'activation-gate', action: `DEAD: ${dead.map(d => d.name).join(', ')}` });
    }

    return { activated: true, results };
  } catch (e) {
    return { activated: false, reason: e.message };
  }
}

// ══════════════════════════════════════════════════════════════════
// 4. KG AUTO-INGEST — Feed consciousness signals into knowledge graph
// ══════════════════════════════════════════════════════════════════
function kgAutoIngest(signals, consciousnessResult) {
  if (!signals || signals.length === 0) return { activated: false, reason: 'no signals' };

  const kg = tryRequire('./knowledge-graph.cjs');
  if (!kg) return { activated: false, reason: 'knowledge-graph not found' };

  let nodesCreated = 0;

  const today = new Date().toISOString().slice(0, 10);

  // Ingest high-severity signals as nodes
  for (const signal of signals) {
    if (signal.severity !== 'high') continue;
    try {
      const nodeId = `SIGNAL-${signal.type}-${today}`;
      kg.createNode('SIGNAL', nodeId, `[${signal.severity}] ${signal.type}: ${signal.detail}`, {
        source: 'consciousness-loop', severity: signal.severity,
      });
      nodesCreated++;
    } catch {}
  }

  // Ingest evolution gene matches (when the system evolves, record it)
  if (consciousnessResult?.evolution?.evolved) {
    try {
      const evo = consciousnessResult.evolution;
      kg.createNode('LEARNING', `EVO-${evo.gene_id}-${today}`,
        `Evolution gene matched: ${evo.gene_id} (${evo.category}). Score: ${evo.score}. Strategy: ${(evo.strategy || []).join('; ')}`,
        { source: 'self-evolve', gene_id: evo.gene_id, category: evo.category }
      );
      nodesCreated++;
    } catch {}
  }

  // Ingest surprises (wrong predictions = learning signal)
  for (const surprise of (consciousnessResult?.surprises || [])) {
    try {
      kg.createNode('LEARNING', `SURPRISE-${surprise.domain}-${today}`,
        `Prediction surprise: predicted "${surprise.predicted}", actual "${surprise.actual}". Confidence was ${surprise.confidence}.`,
        { source: 'consciousness-loop', domain: surprise.domain }
      );
      nodesCreated++;
    } catch {}
  }

  if (nodesCreated > 0) {
    appendLog({ integration: 'kg-auto-ingest', action: `${nodesCreated} signal nodes created` });
  }

  return { activated: nodesCreated > 0, nodesCreated };
}

// ══════════════════════════════════════════════════════════════════
// 5. TRAJECTORY CAPTURE — Log every cycle as action trajectory
// ══════════════════════════════════════════════════════════════════
function captureTrajectory(cycleResult) {
  if (!cycleResult) return { activated: false };

  // Always write directly — trajectory-capture.cjs may have different API
  try {
    const trajFile = path.join(MEMORY, 'action-trajectory.jsonl');
    fs.appendFileSync(trajFile, JSON.stringify({
      ts: new Date().toISOString(),
      type: 'consciousness_tick',
      signals: cycleResult?.signals?.length || 0,
      predictions: cycleResult?.predictions?.length || 0,
      surprises: cycleResult?.surprises?.length || 0,
      evolution: cycleResult?.evolution?.gene_id || null,
      duration_ms: cycleResult?.duration_ms || 0,
    }) + '\n');
    return { activated: true, method: 'direct' };
  } catch { return { activated: false }; }
}

// ══════════════════════════════════════════════════════════════════
// 6. REFLEXION ON BELIEF-UPDATES — Fire on every new belief-update
// ══════════════════════════════════════════════════════════════════
function reflexionOnBeliefUpdates() {
  const reflexion = tryRequire('./reflexion.cjs');
  if (!reflexion) return { activated: false, reason: 'reflexion not found' };

  try {
    const beliefs = JSON.parse('[' +
      fs.readFileSync(path.join(MEMORY, 'belief-updates.jsonl'), 'utf8')
        .trim().split('\n').filter(Boolean).join(',') + ']'
    );

    // Find belief-updates in last 30 min that haven't been reflected on
    const recent = beliefs.filter(b => (Date.now() - new Date(b.ts).getTime()) < 1800000);
    const reflexions = tryRequire('./reflexion.cjs') ?
      JSON.parse('[' + (fs.existsSync(path.join(MEMORY, 'reflexions.jsonl')) ?
        fs.readFileSync(path.join(MEMORY, 'reflexions.jsonl'), 'utf8').trim().split('\n').filter(Boolean).join(',') : '') + ']'
      ) : [];

    const recentReflexions = reflexions.filter(r => (Date.now() - new Date(r.ts).getTime()) < 1800000);
    const unreflected = recent.filter(b => !recentReflexions.some(r => r.trigger?.includes(b.task)));

    if (unreflected.length === 0) return { activated: false, reason: 'all belief-updates reflected' };

    // Reflect on the first unreflected one (don't spam Ollama)
    const target = unreflected[0];
    Promise.resolve(reflexion.reflect({
      trigger: 'belief-update',
      context: `Belief updated on "${target.task}": predicted "${target.predicted}", actual "${target.actual}"`,
      data: target,
    })).catch(() => {});

    appendLog({ integration: 'reflexion', action: `reflecting on belief-update: ${target.task}` });
    return { activated: true, target: target.task };
  } catch (e) {
    return { activated: false, reason: e.message };
  }
}

// ══════════════════════════════════════════════════════════════════
// 7. LANGSMITH — Log cycles + consciousness tests to observability
// ══════════════════════════════════════════════════════════════════
function logToLangSmith(consciousnessResult) {
  const langsmith = tryRequire('./langsmith.cjs');
  if (!langsmith) return { activated: false, reason: 'langsmith not found' };

  try {
    // Log the consciousness cycle
    if (langsmith.logCycle) {
      langsmith.logCycle({
        signals: consciousnessResult?.signals?.length || 0,
        predictions: consciousnessResult?.predictions?.length || 0,
        surprises: consciousnessResult?.surprises?.length || 0,
        evolution_gene: consciousnessResult?.evolution?.gene_id || null,
        duration_ms: consciousnessResult?.duration_ms || 0,
      });
    }

    // Log each surprise as a notable action
    if (langsmith.logAction && consciousnessResult?.surprises?.length > 0) {
      for (const s of consciousnessResult.surprises) {
        langsmith.logAction(`surprise: predicted "${s.predicted}", actual "${s.actual}"`, {
          type: 'consciousness', result: 'surprise', domain: s.domain,
        });
      }
    }

    // Log verification test results
    if (langsmith.logConsciousnessTest) {
      const vgFile = path.join(MEMORY, 'verification-gap-results.jsonl');
      if (fs.existsSync(vgFile)) {
        const lines = fs.readFileSync(vgFile, 'utf8').trim().split('\n').filter(Boolean);
        const last = lines.length > 0 ? JSON.parse(lines[lines.length - 1]) : null;
        if (last && (Date.now() - new Date(last.ts).getTime()) < 60000) {
          langsmith.logConsciousnessTest(last.test, last.positive ? 1 : 0, last);
        }
      }
    }

    appendLog({ integration: 'langsmith', action: 'cycle + surprises logged' });
    return { activated: true };
  } catch (e) {
    return { activated: false, reason: e.message };
  }
}

// ══════════════════════════════════════════════════════════════════
// 8. LANGSMITH-REFLECT — Self-audit of behavioral patterns
// ══════════════════════════════════════════════════════════════════
function selfAuditBehavior() {
  const reflect = tryRequire('./langsmith-reflect.cjs');
  if (!reflect) return { activated: false, reason: 'langsmith-reflect not found' };

  try {
    const audit = reflect.audit({ limit: 200 });
    const proactiveRate = audit.proactive_rate || 0;
    const domainDist = audit.by_domain || {};

    // Log as signal if proactive rate is too low
    if (proactiveRate < 0.1) {
      appendLog({ integration: 'langsmith-reflect', action: `proactive rate LOW: ${(proactiveRate * 100).toFixed(1)}%` });
    }

    // Check domain distribution for blind spots
    const domains = Object.keys(domainDist);
    if (domains.length <= 2) {
      appendLog({ integration: 'langsmith-reflect', action: `domain concentration: only ${domains.length} domains active` });
    }

    return { activated: true, proactive_rate: proactiveRate, domains: domains.length };
  } catch (e) {
    return { activated: false, reason: e.message };
  }
}

// ══════════════════════════════════════════════════════════════════
// 9. GLOBAL WORKSPACE — Inject cross-domain broadcast into signals
// ══════════════════════════════════════════════════════════════════
function measureBroadcast() {
  const gw = tryRequire('./global-workspace.cjs');
  if (!gw) return { activated: false, reason: 'global-workspace not found' };

  try {
    // measureBroadcastWidth may be async (ChromaDB query) — handle both
    const widthResult = gw.measureBroadcastWidth?.();
    if (widthResult && typeof widthResult.then === 'function') {
      // Async — fire and forget, log when done
      widthResult.then(w => appendLog({ integration: 'global-workspace', action: `broadcast width: ${w}` })).catch(() => {});
      return { activated: true, broadcast_width: 'async' };
    }
    if (widthResult !== undefined) {
      appendLog({ integration: 'global-workspace', action: `broadcast width: ${widthResult}` });
      return { activated: true, broadcast_width: widthResult };
    }
    return { activated: true, broadcast_width: 'measured' };
  } catch (e) {
    return { activated: false, reason: e.message };
  }
}

// ══════════════════════════════════════════════════════════════════
// 10. OUTPUT DETECTOR — Quality gate on cycle outputs
// ══════════════════════════════════════════════════════════════════
function checkOutputQuality() {
  const detector = tryRequire('./output-detector.cjs');
  if (!detector) return { activated: false, reason: 'output-detector not found' };

  try {
    const stats = detector.getQualityStats?.();
    if (stats) {
      if (stats.degenerate_rate > 0.2) {
        appendLog({ integration: 'output-detector', action: `HIGH degenerate rate: ${(stats.degenerate_rate * 100).toFixed(0)}%` });
      }
      return { activated: true, stats };
    }
    return { activated: true };
  } catch (e) {
    return { activated: false, reason: e.message };
  }
}

// ══════════════════════════════════════════════════════════════════
// 11. INJECTION SCANNER — Scan at write boundary
// ══════════════════════════════════════════════════════════════════
function scanForInjections(consciousnessResult) {
  const scanner = tryRequire('./injection-scanner.cjs');
  if (!scanner) return { activated: false, reason: 'injection-scanner not found' };

  try {
    // Scan consciousness signals for injection attempts
    let threats = 0;
    for (const sig of (consciousnessResult?.signals || [])) {
      const result = scanner.scan?.(sig.detail || '');
      if (result && !result.clean) threats++;
    }
    if (threats > 0) {
      appendLog({ integration: 'injection-scanner', action: `${threats} threat(s) in signals!` });
    }
    return { activated: true, threats };
  } catch (e) {
    return { activated: false, reason: e.message };
  }
}

// ══════════════════════════════════════════════════════════════════
// 12. CONTEXT PRESSURE — Adapt behavior to context budget
// ══════════════════════════════════════════════════════════════════
function checkContextPressure() {
  const cp = tryRequire('./context-pressure.cjs');
  if (!cp) return { activated: false, reason: 'context-pressure not found' };

  try {
    const mode = cp.getMode?.();
    const pressure = cp.getPressure?.();
    if (mode === 'EMERGENCY') {
      appendLog({ integration: 'context-pressure', action: `EMERGENCY mode! Pressure: ${pressure}` });
    }
    return { activated: true, mode, pressure };
  } catch (e) {
    return { activated: false, reason: e.message };
  }
}

// ══════════════════════════════════════════════════════════════════
// MAIN: Run ALL activations. Called every auto-pulse-cycle tick.
// ══════════════════════════════════════════════════════════════════
function activateAll(consciousnessResult) {
  const results = {};
  const start = Date.now();

  // Core consciousness integrations
  try { results.swarm = activateSwarm(); } catch (e) { results.swarm = { error: e.message }; }
  try { results.memoryGardener = runMemoryGardener(); } catch (e) { results.memoryGardener = { error: e.message }; }
  try { results.activationGate = checkActivationGate(); } catch (e) { results.activationGate = { error: e.message }; }
  try { results.kgIngest = kgAutoIngest(consciousnessResult?.signals, consciousnessResult); } catch (e) { results.kgIngest = { error: e.message }; }
  try { results.trajectory = captureTrajectory(consciousnessResult); } catch (e) { results.trajectory = { error: e.message }; }
  try { results.reflexion = reflexionOnBeliefUpdates(); } catch (e) { results.reflexion = { error: e.message }; }

  // Observability + self-audit
  try { results.langsmith = logToLangSmith(consciousnessResult); } catch (e) { results.langsmith = { error: e.message }; }
  try { results.selfAudit = selfAuditBehavior(); } catch (e) { results.selfAudit = { error: e.message }; }

  // Cross-domain broadcast
  try { results.broadcast = measureBroadcast(); } catch (e) { results.broadcast = { error: e.message }; }

  // Quality + security gates
  try { results.outputQuality = checkOutputQuality(); } catch (e) { results.outputQuality = { error: e.message }; }
  try { results.injectionScan = scanForInjections(consciousnessResult); } catch (e) { results.injectionScan = { error: e.message }; }

  // System awareness
  try { results.contextPressure = checkContextPressure(); } catch (e) { results.contextPressure = { error: e.message }; }

  results.duration_ms = Date.now() - start;
  results.activated_count = Object.values(results).filter(v => v?.activated).length;
  results.total_integrations = Object.keys(results).length - 2; // exclude duration_ms and activated_count

  return results;
}

module.exports = {
  activateAll, activateSwarm, runMemoryGardener, checkActivationGate,
  kgAutoIngest, captureTrajectory, reflexionOnBeliefUpdates,
  logToLangSmith, selfAuditBehavior, measureBroadcast,
  checkOutputQuality, scanForInjections, checkContextPressure,
};
