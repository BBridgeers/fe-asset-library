/**
 * scripts/send-email2-batch.cjs
 *
 * Send Email 2 (follow-up) to eligible leads from the outreach tracker.
 * Respects outreach freeze status from cron-registry.json.
 * Uses industry-specific templates from scripts/industry-email-templates.json.
 * Enforces the 25/day cap via lib/email.cjs.
 *
 * Usage:
 *   node scripts/send-email2-batch.cjs [--dry-run]
 */

'use strict';

const { loadEnv, log, paths, loadJSON, saveJSON, FluxError } = require('../lib/core.cjs');
const { loadLeads, filterReadyForEmail, updateStatus } = require('../lib/crm.cjs');
const { sendEmail, canSend, getSendStatus } = require('../lib/email.cjs');
const { getMockupUrl, checkMockupUrl } = require('../lib/outreach.cjs');
const { emit, emitError } = require('../lib/event-bus.cjs');
const { pick: banditPick } = require('../lib/bandit.cjs');
const { buildEmail } = require('../lib/email-template.cjs');

loadEnv();

const DRY_RUN = process.argv.includes('--dry-run');

// ── Helpers ────────────────────────────────────────────────────────────────

/**
 * Pick a random element from an array.
 * @param {string[]} arr
 * @returns {string}
 */
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Fill a template string with lead variables.
 * Supports: {business}, {contact}, {industry}, {gap_short}
 * @param {string} template
 * @param {Object} lead
 * @returns {string}
 */
function fillTemplate(template, lead) {
  const business = lead.business || 'your business';
  const hasName = lead.contact && lead.contact.trim().length > 0;
  const contact = hasName ? lead.contact : (lead.business || 'there');
  const firstName = hasName ? lead.contact.split(' ')[0] : '';
  const industry = lead.industry || 'local business';
  const gap_short = lead.gap || 'online presence';

  // If no contact name, strip subject patterns that use {first_name} awkwardly
  let result = template
    .replace(/\{business\}/g, business)
    .replace(/\{contact\}/g, contact)
    .replace(/\{industry\}/g, industry)
    .replace(/\{gap_short\}/g, gap_short);

  if (firstName) {
    result = result.replace(/\{first_name\}/g, firstName);
  } else {
    // Remove "{first_name}, " prefix pattern (e.g. "Steve, made something" → "Made something")
    result = result.replace(/\{first_name\},?\s*/g, '');
    // Capitalize the next word after removal if it starts a sentence
    result = result.replace(/^([a-z])/, (_, c) => c.toUpperCase());
  }
  return result;
}

/**
 * Get the best template key for a lead's industry.
 * Falls back to 'default' if no industry match.
 * @param {Object} templates - Full templates object from JSON
 * @param {string} industry
 * @returns {string} template key
 */
function resolveTemplateKey(templates, industry) {
  if (!industry) return 'default';
  const lower = industry.toLowerCase();
  if (templates[lower]) return lower;
  // Case-insensitive exact match first
  for (const key of Object.keys(templates)) {
    if (key.toLowerCase() === lower) return key;
  }
  // Fuzzy match — case-insensitive substring check
  for (const key of Object.keys(templates)) {
    const keyLower = key.toLowerCase();
    if (lower.includes(keyLower) || keyLower.includes(lower)) return key;
  }
  return 'default';
}

/**
 * Email 2 subject lines — mockup-first, value-forward.
 * Randomized per send to avoid spam filters flagging identical subjects.
 */
const EMAIL2_SUBJECTS = [
  '{business} — I might be wrong, but this could help',
  '{business} vs. top 3 competitors in your zip code',
  'Built something for {business} — not sure if it fits',
  '{business} — 2 things I noticed on Google',
];

/**
 * Build Email 2 HTML body from template data.
 * Core strategy: lead with the mockup URL. The mockup IS the value.
 * @param {Object} tpl - Template object for this industry
 * @param {Object} lead
 * @returns {{ subject: string, text: string, html: string }}
 */
function buildEmail2(tpl, lead) {
  const hasName = lead.contact && lead.contact.trim().length > 0;
  const firstName = hasName ? lead.contact.split(' ')[0] : '';
  const business = lead.business || 'your business';
  const rawMockupUrl = getMockupUrl(lead.business);
  // Add UTM tracking to mockup URL so we can measure click-through from emails
  const mockupUrl = rawMockupUrl
    ? `${rawMockupUrl}${rawMockupUrl.includes('?') ? '&' : '?'}utm_source=email&utm_medium=email2&utm_campaign=${encodeURIComponent(lead.industry || 'general')}`
    : null;

  // Subject: UCB1 bandit picks best-performing subject, not random (ASI-Evolve pattern)
  const subjectPool = tpl.email2_subjects || (mockupUrl ? EMAIL2_SUBJECTS : tpl.subjects || ['Following up — {business}']);
  const rawSubject = banditPick('email2_subjects_' + (lead.industry || 'default'), subjectPool);
  const subject = fillTemplate(rawSubject, lead);

  // Pick a specific gap for this lead's industry (rotate, don't repeat)
  const gapOptions = tpl.gap_options || [];
  const specificGap = gapOptions.length > 0 ? gapOptions[Math.floor(Math.random() * gapOptions.length)] : '';
  const industryStat = tpl.industry_stat || '';
  const industryInsight = tpl.industry_insight || '';

  // Determine email type: email1 if no previous sends, email2 if they got email 1, followup if they got email 2
  const emailsSent = lead.emails_sent || [];
  const emailType = emailsSent.includes(2) ? 'followup' : emailsSent.includes(1) ? 'email2' : 'email1';

  // Build branded HTML email using the template system
  const branded = buildEmail({
    business,
    firstName,
    industry: lead.industry,
    mockupUrl: mockupUrl || null,
    leadEmail: lead.email,
    type: emailType,
  });

  const html = branded.html;
  const text = branded.text;

  return { subject, rawSubject: rawSubject, text, html };
}

/**
 * Main entry point.
 */
async function main() {
  // ── 1. Check freeze status ───────────────────────────────────────────────
  const cronRegistry = loadJSON(paths.cronRegistry, {});
  const freeze = cronRegistry.outreach_freeze || {};

  if (freeze.status === 'FROZEN') {
    log.warn(`Outreach is FROZEN. Reason: ${freeze.reason || 'No reason given'}`);
    log.warn('No emails will be sent. Remove FROZEN status from memory/cron-registry.json to proceed.');
    process.exit(0);
  }

  const isWarmup = freeze.status === 'WARMUP_ACTIVE';
  if (isWarmup) {
    log.info('WARMUP_ACTIVE — will send with daily cap from email.cjs');
  }

  // ── 2. Load templates ────────────────────────────────────────────────────
  const templateData = loadJSON(paths.industryTemplates, {});
  const templates = templateData.templates || templateData;

  if (!templates || Object.keys(templates).length === 0) {
    throw new FluxError('NO_TEMPLATES', `No templates found at ${paths.industryTemplates}`);
  }

  // ── 3. Load eligible leads ───────────────────────────────────────────────
  const allLeads = loadLeads('tracker');
  const eligible = filterReadyForEmail(allLeads, 2);

  log.info(`${allLeads.length} total leads → ${eligible.length} eligible for Email 2`);

  if (eligible.length === 0) {
    log.info('No leads eligible for Email 2 right now.');
    return;
  }

  // ── 4. Check cap ─────────────────────────────────────────────────────────
  const status = getSendStatus();
  log.info(`Daily cap: ${status.sent}/${status.limit} sent today, ${status.remaining} remaining`);

  if (status.remaining <= 0) {
    log.cap(`Daily cap reached (${status.limit}). No sends today.`);
    return;
  }

  // Freeze gate — canSend() also checks lead_sends_paused + OUTREACH_FREEZE_UNTIL.
  // If the policy blocks follow-ups, exit here instead of entering the loop and
  // printing a misleading "cap hit mid-batch" message.
  const followUpCheck = canSend(1, { isFollowUp: true });
  if (followUpCheck.frozen) {
    log.warn(`Follow-up sends frozen: ${followUpCheck.freezeUntil}. No sends today.`);
    return;
  }
  if (!followUpCheck.canSend) {
    log.warn(`canSend() blocked follow-ups (coldBlocked=${followUpCheck.coldBlocked}). No sends today.`);
    return;
  }

  const batchSize = Math.min(eligible.length, status.remaining);
  const batch = eligible.slice(0, batchSize);

  log.info(`Sending to ${batch.length} leads${DRY_RUN ? ' (DRY RUN)' : ''}`);

  // ── 5. Send ───────────────────────────────────────────────────────────────
  let sent = 0;
  let skipped = 0;
  let failed = 0;

  for (const lead of batch) {
    const templateKey = resolveTemplateKey(templates, lead.industry);
    const tpl = templates[templateKey] || templates['default'];

    if (!tpl) {
      log.skip(`${lead.email} — no template for industry: ${lead.industry}`);
      skipped++;
      continue;
    }

    const mockupUrl = getMockupUrl(lead.business);
    if (mockupUrl) {
      const ok = await checkMockupUrl(mockupUrl);
      if (!ok) {
        log.skip(`${lead.email} — mockup URL broken (${mockupUrl}), skipping`);
        skipped++;
        continue;
      }
    }

    const { subject, rawSubject, text, html } = buildEmail2(tpl, lead);

    if (DRY_RUN) {
      log.dry(`${lead.email} | ${lead.business} | ${lead.industry} → subject: "${subject}"`);
      sent++;
      continue;
    }

    // Re-check cap before each send (another process may have sent some)
    const { canSend: allowed } = canSend(1, { isFollowUp: true });
    if (!allowed) {
      log.cap(`Cap hit mid-batch. Stopping at ${sent} sends.`);
      break;
    }

    try {
      const result = await sendEmail({ to: lead.email, subject, text, html, isFollowUp: true });
      if (result.sent) {
        log.sent(`Email 2 → ${lead.email} (${lead.business})`);
        emit('email.sent', { to: lead.email, business: lead.business, industry: lead.industry, subject: rawSubject, emailNum: 2 }, 'SUCCESS');
        updateStatus(lead.email, 'in_sequence', {
          emails_sent: [...(lead.emails_sent || []), 2],
          last_contact: new Date().toISOString(),
        });
        // Log to outreach-sent-log for tracking
        const sentLog = loadJSON(paths.sentLog, []);
        sentLog.push({ email: lead.email, business: lead.business, subject, industry: lead.industry, emailNum: 2, sentAt: new Date().toISOString(), via: result.reason === 'ok' ? 'workspace' : result.reason });
        saveJSON(paths.sentLog, sentLog);
        sent++;
        // 3-6 min delay — mimics human pacing, protects deliverability
        await new Promise(r => setTimeout(r, 180000 + Math.random() * 180000));
      } else {
        log.skip(`${lead.email} — ${result.reason}`);
        emit('email.skipped', { to: lead.email, reason: result.reason });
        skipped++;
      }
    } catch (e) {
      log.error(`${lead.email} — ${e.message}`);
      emitError('email.failed', e, { to: lead.email, business: lead.business });
      failed++;
    }
  }

  const summary = { sent, skipped, failed, dryRun: DRY_RUN, timestamp: new Date().toISOString() };
  log.info(`Done. Sent: ${sent} | Skipped: ${skipped} | Failed: ${failed}`);

  if (!DRY_RUN && sent > 0) {
    // Append summary to action-log
    const actionLog = loadJSON(paths.actionLog, []);
    actionLog.push({ script: 'send-email2-batch', ...summary });
    saveJSON(paths.actionLog, actionLog);
  }
}

main().catch(e => {
  log.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
});
