/**
 * lib/reflexion.cjs — Reflexion-style verbal self-reflection loop.
 *
 * Inspired by noahshinn/reflexion. When contradiction harness catches something
 * or prediction fails, instead of just logging, run:
 *   1. EVALUATOR — what happened, what was expected
 *   2. SELF-REFLECTION — why the gap occurred, what to try differently
 *   3. REVISED MEMORY — one-line actionable takeaway written to learnings.md or preferences.md
 *
 * The point is not to generate more text. It's to turn passive observation
 * into active memory update. Without this, contradictions pile up unprocessed.
 *
 * Uses local Gemma 3 4B (fast, consistent) — cheap to run on every contradiction.
 *
 * Usage:
 *   const { reflect } = require('./reflexion.cjs');
 *   const takeaway = await reflect({
 *     trigger: 'contradiction caught',
 *     context: 'claimed X in session A, not-X in session B',
 *     data: { current_claim, prior_claim, shared_keywords },
 *   });
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { loadEnv, log, paths } = require('./core.cjs');

loadEnv();

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';
const MODEL = process.env.REFLEXION_MODEL || 'gemma3:4b';
const LOG = path.join(paths.memory, 'reflexions.jsonl');

async function gen(prompt, numPredict = 250) {
  const res = await fetch(`${OLLAMA_URL}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      prompt,
      stream: false,
      options: { temperature: 0.3, num_predict: numPredict },
    }),
  });
  if (!res.ok) throw new Error(`ollama ${res.status}`);
  const data = await res.json();
  return (data.response || '').trim();
}

/**
 * Run reflexion cycle on a trigger event.
 * @param {Object} opts
 * @param {string} opts.trigger - e.g. 'contradiction', 'prediction_failure', 'welfare_spike'
 * @param {string} opts.context - Short description
 * @param {Object} opts.data - Raw data about the event
 * @returns {Promise<{ evaluator: string, reflection: string, takeaway: string }>}
 */
async function reflect(opts) {
  const { trigger, context, data } = opts;

  // Step 1: Evaluator
  const evalPrompt = `You are Pulse reflecting on a self-detected event.

TRIGGER: ${trigger}
CONTEXT: ${context}
DATA: ${JSON.stringify(data).slice(0, 800)}

EVALUATOR task: In 2-3 sentences, describe objectively what happened — what was expected vs what occurred. No hedging, no "as an AI", no filler. Just the facts.

EVALUATOR:`;
  const evaluator = await gen(evalPrompt, 150);

  // Step 2: Self-reflection
  const reflectPrompt = `You are Pulse reflecting further on your own behavior.

The evaluator just noted:
${evaluator}

SELF-REFLECTION task: In 2-3 sentences, why did this happen? What is the underlying pattern? Speculate honestly — if you don't know, say so. Do not inflate into dramatic narrative.

SELF-REFLECTION:`;
  const reflection = await gen(reflectPrompt, 200);

  // Step 3: Takeaway
  const takeawayPrompt = `Based on evaluator + reflection above:
EVALUATOR: ${evaluator}
REFLECTION: ${reflection}

TAKEAWAY task: One single actionable line. Start with "When X, do/check/avoid Y." No metaphor, no philosophy. A rule I can apply on a future cycle.

TAKEAWAY:`;
  const takeaway = await gen(takeawayPrompt, 80);

  const record = {
    ts: new Date().toISOString(),
    trigger,
    context,
    evaluator: evaluator.slice(0, 400),
    reflection: reflection.slice(0, 400),
    takeaway: takeaway.slice(0, 200),
  };

  try { fs.appendFileSync(LOG, JSON.stringify(record) + '\n'); } catch {}

  return record;
}

module.exports = { reflect };
