/**
 * case-study-guard.cjs — gate against shipping fabricated sample case studies
 * as real social proof.
 *
 * SM-037 (2026-04-15). During self-directed output audit, discovered:
 *   content-pipeline/case-studies/sample-dental-case-study.html
 *   sample-gym-case-study.html
 *   sample-realestate-case-study.html
 * All contain invented client names, fake metrics (718%), fabricated testimonials.
 *
 * Any script that composes a proposal, email, landing page, or social post must
 * call assertNoFabricatedCaseStudy(contentOrRefs) before sending. Throws if any
 * sample-*-case-study reference detected in the payload.
 *
 * This is the enforcement layer for L-156 applied to social proof specifically.
 * L-156 caught commodity; this catches fabricated.
 */

'use strict';

// SM-312 (2026-04-29): added 'legal' to industry alternation. Pre-fix, the
// guard missed sample-legal-case-study.html (4th sample file present in
// content-pipeline/case-studies/). DO-NOT-SEND.md said "three sample files"
// but enumerable count was 4. Same fabricated-content risk as the other 3.
const FABRICATED_SIGNALS = [
  /sample-(dental|gym|realestate|plumbing|hvac|auto_repair|barbershop|roofing|landscaping|towing|daycare|legal)-case-study/i,
  /Sample Dental/,
  /Sample Gym/,
  /Sample Realestate/,
  /Sample Legal/,
  /718%\s*(increase|growth|lift)/i,
  /21 after-hours appointments/i,  // specific fabricated metric
  /— Owner, Sample /i,
];

function detectFabricated(payload) {
  if (!payload) return [];
  const s = typeof payload === 'string' ? payload : JSON.stringify(payload);
  const hits = [];
  for (const p of FABRICATED_SIGNALS) {
    const m = s.match(p);
    if (m) hits.push({ pattern: p.toString(), matched: m[0] });
  }
  return hits;
}

function assertNoFabricatedCaseStudy(payload, label = 'outbound content') {
  const hits = detectFabricated(payload);
  if (hits.length > 0) {
    const err = new Error(`case-study-guard: ${label} contains fabricated case-study content. Block send.`);
    err.code = 'FABRICATED_CASE_STUDY';
    err.hits = hits;
    throw err;
  }
}

module.exports = { assertNoFabricatedCaseStudy, detectFabricated, FABRICATED_SIGNALS };

if (require.main === module) {
  // CLI: node lib/case-study-guard.cjs scan <path>
  const fs = require('fs');
  const path = require('path');
  const [, , cmd, target] = process.argv;
  if (cmd === 'scan' && target) {
    const text = fs.readFileSync(target, 'utf8');
    const hits = detectFabricated(text);
    console.log(JSON.stringify({ file: target, hits }, null, 2));
    process.exit(hits.length > 0 ? 1 : 0);
  } else {
    console.log('Usage: node lib/case-study-guard.cjs scan <file-path>');
  }
}
