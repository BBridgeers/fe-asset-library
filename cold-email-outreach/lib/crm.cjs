/**
 * lib/crm.cjs — Single source of truth for lead/business data
 *
 * All lead operations go through this module. Never re-implement
 * lead loading, deduplication, or status management in individual scripts.
 *
 * Usage: const { loadLeads, saveLead, updateStatus, filterReady } = require('../lib/crm.cjs');
 */

'use strict';

const { loadJSON, saveJSON, log, paths } = require('./core.cjs');

// ── Lead Status Enum ───────────────────────────────────────────────────────
// Single source of truth. Typo-safe — wrong status now throws at updateStatus().
const STATUS = Object.freeze({
  QUEUED:      'queued',
  IN_SEQUENCE: 'in_sequence',
  RESPONDED:   'responded',
  // SM-297 (2026-04-29): added QUALIFIED. Pre-fix, the enum omitted it but
  // sync-pipeline-stats.cjs:52 counts leads with status='qualified', and
  // log-call.cjs:75 + call-server.cjs:301 direct-assign 'qualified' (bypassing
  // updateStatus()'s enum check). Single-source-of-truth was lying; adding
  // QUALIFIED here so reply-runner can properly mark interested email replies.
  QUALIFIED:   'qualified',
  BOOKED_CALL: 'booked_call',
  CLOSED:      'closed',
  BOUNCED:     'bounced',
  // SM-317 (2026-04-29): added UNSUBSCRIBED. CAN-SPAM gap: scripts/send-batch.cjs:106
  // already filters `l.status === 'unsubscribed'` but the enum had no such value, so
  // updateStatus() rejected it — meaning reply-runner's addToUnsubscribed() was
  // writing to memory/unsubscribed.json (which NO send-path consults) without
  // updating lead.status (which send-batch DOES consult). Recipients who replied
  // "unsubscribe" continued getting cold emails. Now: enum includes UNSUBSCRIBED
  // so reply-runner can properly transition the lead.
  UNSUBSCRIBED: 'unsubscribed',
  DEAD:        'dead',
  // SM-441 (2026-04-29): added CLIENT. lib/sequences.cjs onboarding sequence
  // (triggerStatus: ['client']) was unreachable — STATUS enum had no 'client'
  // value, so updateStatus() would throw on Stripe-webhook-driven transitions.
  // Without this, even SM-440's wired-up onboarding firing has no input.
  CLIENT:      'client',
});
const _VALID_STATUSES = new Set(Object.values(STATUS));

// ── Industry Registry ──────────────────────────────────────────────────────

const KNOWN_INDUSTRIES = [
  'dental', 'auto', 'barber', 'barbershop', 'landscape', 'landscaping',
  'wellness', 'towing', 'restaurant', 'cleaning', 'appliance', 'insurance',
  'tattoo', 'halal', 'moving', 'pet', 'daycare', 'roofing', 'hvac',
  'plumbing', 'vet', 'veterinary', 'gym', 'yoga', 'painting', 'pest',
  'carwash', 'car wash', 'laundromat', 'pharmacy', 'bakery', 'flooring',
  'salon', 'spa', 'mechanic', 'electrician', 'locksmith', 'photography',
  'catering', 'tutoring', 'childcare',
];

// ── Lead Structure ─────────────────────────────────────────────────────────

/**
 * Normalize a lead object to ensure all fields exist.
 * @param {Object} raw - Raw lead data
 * @returns {Object} Normalized lead
 */
function normalizeLead(raw) {
  // SM-146 (2026-04-27): preserve unknown fields by spreading raw first.
  // Pre-fix, normalizeLead dropped custom fields like unsubscribe_reason,
  // unsubscribed_at, audit_score, last_redteam_pass — every audit/blocklist
  // script that wrote a metadata field saw it silently disappear on next save.
  // Canonical fields below override raw, but extras survive the round-trip.
  return {
    ...raw,
    business: raw.business || raw.name || '',
    contact: raw.contact || raw.contact_name || '',
    email: (raw.email || '').trim().toLowerCase(),
    phone: raw.phone || '',
    industry: (raw.industry || 'local business').toLowerCase().trim(),
    address: raw.address || '',
    website: raw.website || '',
    gap: raw.gap || '',
    status: raw.status || 'queued',
    emails_sent: Array.isArray(raw.emails_sent) ? raw.emails_sent : [],
    called: raw.called || false,
    call_count: raw.call_count || 0,
    response: raw.response || null,
    notes: raw.notes || '',
    services_pitched: raw.services_pitched || [],
    mockup_sent: raw.mockup_sent || raw.mockupSent || false,
    mockup_sent_date: raw.mockup_sent_date || null,
    mockup_url: raw.mockup_url || raw.mockupUrl || null,
    sequence_start: raw.sequence_start || null,
    last_contact: raw.last_contact || null,
    source: raw.source || 'unknown',
    score: (typeof raw.score === 'number') ? raw.score : null,
    score_reasons: Array.isArray(raw.score_reasons) ? raw.score_reasons : [],
    scored_at: raw.scored_at || null,
  };
}

// ── Load/Save ──────────────────────────────────────────────────────────────

/**
 * Load all leads from the tracker file.
 * @returns {Object[]} Array of normalized leads
 */
function loadTracker() {
  const data = loadJSON(paths.tracker, { leads: [] });
  const leads = data.leads || (Array.isArray(data) ? data : []);
  return leads.map(normalizeLead);
}

/**
 * Save leads back to the tracker file.
 * @param {Object[]} leads - Array of lead objects
 */
function saveTracker(leads) {
  const data = loadJSON(paths.tracker, {});
  data.leads = leads;
  saveJSON(paths.tracker, data);
}

/**
 * Load leads from a specific source.
 * @param {'tracker'|'batch'|'all'} source
 * @returns {Object[]}
 */
function loadLeads(source = 'tracker') {
  if (source === 'tracker') return loadTracker();

  if (source === 'batch') {
    const today = loadJSON(paths.todayBatch, []);
    const tomorrow = loadJSON(paths.tomorrowBatch, []);
    return [...(Array.isArray(today) ? today : []), ...(Array.isArray(tomorrow) ? tomorrow : [])].map(normalizeLead);
  }

  if (source === 'all') {
    const tracker = loadTracker();
    const batch = loadLeads('batch');
    return dedupeByEmail([...tracker, ...batch]);
  }

  return loadTracker();
}

// ── Deduplication ──────────────────────────────────────────────────────────

/**
 * Deduplicate leads by email, keeping the one with more data.
 * @param {Object[]} leads
 * @returns {Object[]}
 */
function dedupeByEmail(leads) {
  const map = new Map();
  for (const lead of leads) {
    if (!lead.email) continue;
    const key = lead.email.toLowerCase();
    const existing = map.get(key);
    if (!existing || lead.emails_sent.length > existing.emails_sent.length) {
      map.set(key, lead);
    }
  }
  return Array.from(map.values());
}

// ── Querying ───────────────────────────────────────────────────────────────

/**
 * Find a lead by email.
 * @param {string} email
 * @returns {Object|null}
 */
function findLead(email) {
  if (!email) return null;
  const leads = loadTracker();
  return leads.find(l => l.email === email.toLowerCase()) || null;
}

/**
 * Filter leads by status.
 * @param {Object[]} leads
 * @param {string} status
 * @returns {Object[]}
 */
function filterByStatus(leads, status) {
  return leads.filter(l => l.status === status);
}

/**
 * Filter leads by industry.
 * @param {Object[]} leads
 * @param {string} industry
 * @returns {Object[]}
 */
function filterByIndustry(leads, industry) {
  const key = industry.toLowerCase();
  return leads.filter(l => l.industry.includes(key) || key.includes(l.industry));
}

/**
 * Get leads ready for a specific email number.
 * @param {Object[]} leads
 * @param {number} emailNum - Email number (1, 2, 3, 4)
 * @param {number} minDaysSince - Minimum days since sequence_start
 * @returns {Object[]}
 */
function filterReadyForEmail(leads, emailNum, minDaysSince = 0) {
  const now = Date.now();
  return leads.filter(l => {
    // Email 1 can target queued leads; all others require in_sequence
    if (emailNum === 1) {
      if (l.status !== 'in_sequence' && l.status !== 'queued') return false;
    } else {
      if (l.status !== 'in_sequence') return false;
    }
    if (!l.email) return false;
    if (l.emails_sent.includes(emailNum)) return false;
    if (emailNum > 1 && !l.emails_sent.includes(emailNum - 1)) return false;
    if (minDaysSince > 0 && l.sequence_start) {
      const daysSince = (now - new Date(l.sequence_start).getTime()) / 86400000;
      if (daysSince < minDaysSince) return false;
    }
    return true;
  }).sort((a, b) => (b.score || 0) - (a.score || 0));
}

/**
 * Get leads with phone numbers that haven't been called.
 * @param {Object[]} leads
 * @returns {Object[]}
 */
function filterUncalled(leads) {
  return leads.filter(l => l.phone && !l.called);
}

/**
 * Get leads that have no website.
 * @param {Object[]} leads
 * @returns {Object[]}
 */
function filterNoWebsite(leads) {
  return leads.filter(l => !l.website || l.website === '');
}

// ── Status Management ──────────────────────────────────────────────────────

/**
 * Update a lead's status in the tracker. Saves immediately.
 * @param {string} email
 * @param {string} newStatus - queued | in_sequence | responded | booked_call | closed | bounced | dead
 * @param {Object} [updates={}] - Additional fields to update
 * @returns {boolean} True if lead was found and updated
 */
function updateStatus(email, newStatus, updates = {}) {
  if (!email) return false;
  if (!_VALID_STATUSES.has(newStatus)) {
    throw new Error(`Invalid lead status: "${newStatus}". Use STATUS.* constants. Valid: ${[..._VALID_STATUSES].join(', ')}`);
  }
  const leads = loadTracker();
  const lead = leads.find(l => l.email === email.toLowerCase());
  if (!lead) return false;

  lead.status = newStatus;
  lead.last_contact = new Date().toISOString();
  Object.assign(lead, updates);
  saveTracker(leads);
  return true;
}

/**
 * Mark that an email was sent to a lead.
 * @param {string} email
 * @param {number} emailNum
 * @returns {boolean}
 */
function markEmailSent(email, emailNum) {
  const leads = loadTracker();
  const lead = leads.find(l => l.email === email.toLowerCase());
  if (!lead) return false;

  if (!lead.emails_sent.includes(emailNum)) {
    lead.emails_sent.push(emailNum);
  }
  if (!lead.sequence_start) {
    lead.sequence_start = new Date().toISOString().split('T')[0];
  }
  lead.status = 'in_sequence';
  lead.last_contact = new Date().toISOString();
  saveTracker(leads);
  return true;
}

/**
 * Mark that a lead was called.
 * @param {string} email
 * @param {string} [notes='']
 * @returns {boolean}
 */
function markCalled(email, notes = '') {
  const leads = loadTracker();
  const lead = leads.find(l => l.email === email.toLowerCase());
  if (!lead) return false;

  lead.called = true;
  lead.call_count = (lead.call_count || 0) + 1;
  lead.last_contact = new Date().toISOString();
  if (notes) lead.notes = (lead.notes ? lead.notes + ' | ' : '') + notes;
  saveTracker(leads);
  return true;
}

// ── Statistics ──────────────────────────────────────────────────────────────

/**
 * Get pipeline statistics from current tracker data.
 * @returns {Object}
 */
function getPipelineStats() {
  const leads = loadTracker();
  const stats = {
    total: leads.length,
    byStatus: {},
    byIndustry: {},
    withEmail: 0,
    withPhone: 0,
    withMockup: 0,
    inSequence: 0,
    responded: 0,
    booked: 0,
    closed: 0,
    uncalled: 0,
  };

  for (const lead of leads) {
    stats.byStatus[lead.status] = (stats.byStatus[lead.status] || 0) + 1;
    stats.byIndustry[lead.industry] = (stats.byIndustry[lead.industry] || 0) + 1;
    if (lead.email) stats.withEmail++;
    if (lead.phone) stats.withPhone++;
    if (lead.mockup_sent) stats.withMockup++;
    if (lead.status === 'in_sequence') stats.inSequence++;
    if (lead.status === 'responded') stats.responded++;
    if (lead.status === 'booked_call') stats.booked++;
    if (lead.status === 'closed') stats.closed++;
    if (lead.phone && !lead.called) stats.uncalled++;
  }

  return stats;
}

// ── Exports ────────────────────────────────────────────────────────────────

module.exports = {
  loadTracker,
  saveTracker,
  loadLeads,
  findLead,
  normalizeLead,
  dedupeByEmail,
  filterByStatus,
  filterByIndustry,
  filterReadyForEmail,
  filterUncalled,
  filterNoWebsite,
  updateStatus,
  markEmailSent,
  markCalled,
  getPipelineStats,
  KNOWN_INDUSTRIES,
  STATUS,
};
