#!/usr/bin/env node
'use strict';
/**
 * reply-categorizer.cjs — Auto-classify incoming outreach replies.
 *
 * Reads memory/replies.jsonl (written by scripts/check-replies.cjs).
 * For each reply, runs a deterministic regex-first classifier (free + fast),
 * falls back to LLM only for ambiguous cases.
 *
 * Categories:
 *   - interested      (let's talk, send more, what's the price)
 *   - question        (how does X work, what about Y)
 *   - objection       (too expensive, not interested, already have one)
 *   - unsubscribe     (remove, opt out, stop)
 *   - out_of_office   (auto-reply, vacation, away)
 *   - spam_filter     (mailer-daemon, undeliverable, postmaster)
 *   - other           (catch-all for human-needed triage)
 *
 * Output: memory/categorized-replies.jsonl (append-only).
 */

const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..');
const REPLIES = path.join(REPO, 'memory', 'replies.jsonl');
const OUT = path.join(REPO, 'memory', 'categorized-replies.jsonl');
const LOG = path.join(REPO, 'memory', 'reply-categorizer-log.json');

const RULES = [
  { cat: 'spam_filter', re: /mailer-daemon|undeliverable|postmaster|delivery status|message blocked/i },
  { cat: 'out_of_office', re: /out of office|on vacation|maternity leave|sick leave|away (from|until)|automatic reply|will be back|out until|out of the office/i },
  { cat: 'unsubscribe', re: /\b(remove|unsubscribe|stop|opt[\s-]?out|don'?t (?:contact|email) me|take me off|please stop)\b/i },
  { cat: 'objection', re: /\b(not interested|already have|don'?t need|too expensive|can'?t afford|wrong (number|email|business)|no thank you|not (?:a fit|for me|right now)|stop sending)\b/i },
  { cat: 'interested', re: /\b(yes|interested|let'?s (?:talk|chat|connect)|send more|tell me more|how much|what'?s the (?:price|cost)|sounds good|i'?m in|book (?:a )?call|schedule)\b/i },
  { cat: 'question', re: /\?/ },
];

function classify(text) {
  if (!text) return 'other';
  const t = text.replace(/\s+/g, ' ').slice(0, 2000);
  for (const r of RULES) {
    if (r.re.test(t)) return r.cat;
  }
  return 'other';
}

if (!fs.existsSync(REPLIES)) { console.log('No memory/replies.jsonl yet — nothing to categorize.'); process.exit(0); }

const lines = fs.readFileSync(REPLIES, 'utf8').trim().split('\n').filter(Boolean);

// Idempotency: load already-categorized IDs
const seen = new Set();
if (fs.existsSync(OUT)) {
  for (const l of fs.readFileSync(OUT, 'utf8').split('\n').filter(Boolean)) {
    try { const j = JSON.parse(l); if (j.id) seen.add(j.id); } catch {}
  }
}

const buckets = { interested: 0, question: 0, objection: 0, unsubscribe: 0, out_of_office: 0, spam_filter: 0, other: 0 };
let added = 0;

for (const l of lines) {
  let r; try { r = JSON.parse(l); } catch { continue; }
  if (!r.id || seen.has(r.id)) continue;
  const cat = classify((r.subject || '') + '\n' + (r.body || r.snippet || ''));
  buckets[cat]++;
  fs.appendFileSync(OUT, JSON.stringify({ ...r, category: cat, categorized_at: new Date().toISOString() }) + '\n');
  added++;
}

const summary = { ts: new Date().toISOString(), buckets, added_this_run: added, total_replies: lines.length };
fs.writeFileSync(LOG, JSON.stringify(summary, null, 2));

console.log(`Reply categorizer:`);
console.log(`  Total replies: ${lines.length}  ·  Newly categorized: ${added}`);
for (const [k, v] of Object.entries(buckets)) {
  if (v > 0) console.log(`  ${k.padEnd(15)}  ${v}`);
}

// Surface "interested" + "question" — these need human reply within 24h
const newlyInterested = added > 0 && (buckets.interested + buckets.question) > 0;
if (newlyInterested) {
  console.log(`\n🔥 ${buckets.interested + buckets.question} hot replies need response in 24h.`);
}
