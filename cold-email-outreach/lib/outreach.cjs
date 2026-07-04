/**
 * lib/outreach.cjs — Outreach email templates + campaign helpers
 *
 * Builds personalized email copy for each step of the sequence.
 * No sending logic here — that's in email.cjs.
 *
 * Usage: const { buildEmail, shouldSend, getSequenceStep } = require('../lib/outreach.cjs');
 */

'use strict';

const { loadJSON, paths } = require('./core.cjs');
const { buildEmail: buildBrandedEmail } = require('./email-template.cjs');
const fs = require('fs');
const path = require('path');
const { logSoftFailure } = require('./soft-failure.cjs');

// ── Constants ──────────────────────────────────────────────────────────────

const SPF_FIX_DATE = new Date('2026-04-01T17:00:00Z'); // SPF actually verified working April 1 ~5PM UTC
const DOMAIN_START = new Date('2026-03-30');
const WARMUP_LINK_SUPPRESS_DAYS = 45; // Don't include links in Email 1 until domain is this old (deliverability)

// Compile-once regex constants — previously rebuilt per call in cleanGapForEmail / cleanBusinessName hot paths.
const RE_NO_WEBSITE_CODE = /^no.?website/i;
const RE_OUTDATED = /^outdated/i;
const RE_NO_WEB_SEARCH = /does(?:n't| not) have a website.*searching for (\w+) near them/;
const RE_NEAR_THEM = /near them/g;
const RE_CAN_NOT = /can not/g;
const RE_DOES_NOT = /does not/g;
const RE_SUFFIX_COMMA = /,\s*(LLC|L\.L\.C\.|Inc\.?|Corp\.?|Co\.?|Ltd\.?|LP|LLP)\s*$/i;
const RE_SUFFIX_SPACE = /\s+(LLC|L\.L\.C\.|Inc\.?|Corp\.?|Co\.?|Ltd\.?|LP|LLP)\s*$/i;
const RE_TRAILING_PUNCT = /[.,]+\s*$/g;
const RE_CITY_TAG = /\s+[-–—]\s*[A-Z][a-z]+(\s+[A-Z][a-z]+)?\s*$/;
const RE_WORD_BOUNDARY = /\b\w/g;
const RE_SPLIT_DASH = /\s[-–—&]\s/;
const RE_HVAC = /\bHvac\b/g;
const RE_AC = /\bAc\b/g;
const RE_DBA = /\bDba\b/g;

/** Industry names that need special capitalization in email copy. */
const INDUSTRY_DISPLAY = {
  hvac: 'HVAC',
  auto: 'auto repair',
  vet: 'veterinary',
  pest: 'pest control',
  carwash: 'car wash',
};

/** Natural phrasing for "helps [industry] businesses" in email copy. */
const INDUSTRY_PLURAL = {
  dental: 'dentists',
  hvac: 'HVAC companies',
  plumbing: 'plumbers',
  roofing: 'roofers',
  auto: 'auto shops',
  cleaning: 'cleaning companies',
  pest: 'pest control companies',
  yoga: 'yoga studios',
  gym: 'gyms',
  daycare: 'daycares',
  vet: 'vets',
  towing: 'towing companies',
  moving: 'movers',
  restaurant: 'restaurants',
  barber: 'barbers',
  barbershop: 'barbershops',
  tattoo: 'tattoo studios',
  painting: 'painters',
  appliance: 'appliance repair shops',
  pharmacy: 'pharmacies',
  carwash: 'car washes',
  laundromat: 'laundromats',
  landscape: 'landscapers',
  wellness: 'wellness businesses',
  insurance: 'insurance agencies',
  halal: 'local markets',
  pet: 'pet businesses',
  bakery: 'bakeries',
  flooring: 'flooring companies',
  dryclean: 'dry cleaners',
};

/**
 * Get natural plural form for industry (e.g., "dentists", "plumbers").
 * @param {string} industry
 * @returns {string}
 */
function industryPlural(industry) {
  if (!industry) return 'local businesses';
  return INDUSTRY_PLURAL[industry.toLowerCase()] || 'local businesses';
}

/**
 * Clean auto-generated gap text into natural email copy.
 * Fixes "customers searching for X near them" → "people searching for X near me".
 * Strips "doesn't have a website — " prefix and rewrites for email context.
 * @param {string} gap
 * @param {string} business
 * @returns {string}
 */
/** Map raw industry keywords to natural Google search terms. */
const SEARCH_TERM_MAP = {
  landscape: 'landscaping',
  auto: 'auto repair',
  pest: 'pest control',
  vet: 'vet',
  hvac: 'HVAC',
  cleaning: 'cleaning service',
  wellness: 'wellness center',
  halal: 'halal market',
  pet: 'pet grooming',
  carwash: 'car wash',
};

function cleanGapForEmail(gap, business) {
  if (!gap) return '';
  if (gap === 'NO_WEBSITE' || RE_NO_WEBSITE_CODE.test(gap)) {
    return "doesn't have a website yet — customers searching nearby can't find you";
  }
  if (RE_OUTDATED.test(gap)) return 'has a website that could use a refresh';
  const noWebMatch = gap.match(RE_NO_WEB_SEARCH);
  if (noWebMatch) {
    const raw = noWebMatch[1];
    const natural = SEARCH_TERM_MAP[raw.toLowerCase()] || raw;
    return `doesn't show up when people search "${natural} near me" on Google`;
  }
  return gap.replace(RE_NEAR_THEM, 'near me').replace(RE_CAN_NOT, "can't").replace(RE_DOES_NOT, "doesn't");
}

/**
 * Format industry name for use in email copy.
 * @param {string} industry
 * @returns {string}
 */
function displayIndustry(industry) {
  if (!industry) return 'local';
  return INDUSTRY_DISPLAY[industry.toLowerCase()] || industry.toLowerCase();
}

/**
 * Clean business name for email copy.
 * Strips LLC/Inc suffixes, city tags, and trims to readable length.
 * @param {string} name
 * @returns {string}
 */
function cleanBusinessName(name) {
  if (!name) return '';
  let clean = name
    .replace(RE_SUFFIX_COMMA, '')
    .replace(RE_SUFFIX_SPACE, '')
    .replace(RE_TRAILING_PUNCT, '')
    .replace(RE_CITY_TAG, '')
    .trim();
  if (clean.length > 1 && clean === clean.toUpperCase()) {
    clean = clean.toLowerCase().replace(RE_WORD_BOUNDARY, c => c.toUpperCase());
    clean = clean.replace(RE_HVAC, 'HVAC').replace(RE_AC, 'AC').replace(RE_DBA, 'DBA');
  }
  if (clean.length > 40) {
    const shorter = clean.split(RE_SPLIT_DASH)[0].trim();
    if (shorter.length > 5) clean = shorter;
  }
  return clean;
}

/**
 * Format possessive form of business name.
 * @param {string} name
 * @returns {string}
 */
function possessive(name) {
  const clean = cleanBusinessName(name);
  if (!clean) return '';
  return clean.endsWith('s') ? clean + "'" : clean + "'s";
}

// ── Template Loading ───────────────────────────────────────────────────────

/**
 * Load industry email templates.
 * @returns {Object} Map of industry -> template data
 */
function loadIndustryTemplates() {
  const data = loadJSON(paths.industryTemplates, { templates: {} });
  return data.templates || data;
}

/**
 * Find the best industry template match.
 * @param {string} industry
 * @param {Object} templates
 * @returns {Object|null}
 */
const INDUSTRY_ALIASES = {
  hvac: 'HVAC', vet: 'veterinary', appliance: 'appliance repair',
  carwash: 'car wash', barbershop: 'barber',
};

function matchTemplate(industry, templates) {
  if (!industry || !templates) return null;
  const key = industry.toLowerCase().trim();
  if (templates[key]) return templates[key];
  // Check aliases
  const alias = INDUSTRY_ALIASES[key];
  if (alias && templates[alias]) return templates[alias];
  for (const [k, v] of Object.entries(templates)) {
    if (k.toLowerCase() === key) return v;
    if (key.includes(k.toLowerCase()) || k.toLowerCase().includes(key)) return v;
  }
  return null;
}

// ── Mockup URL Map (from host-mockups.cjs output) ────────────────────────────

const COMPETITIVE_DATA_FILE = path.join(__dirname, '..', 'scripts', 'industry-competitive-data.json');
let _competitiveData = null;

/**
 * Load industry competitive data for use in emails.
 * @param {string} industry
 * @returns {Object|null}
 */
function getCompetitiveData(industry) {
  if (!industry) return null;
  if (!_competitiveData) {
    try {
      _competitiveData = fs.existsSync(COMPETITIVE_DATA_FILE)
        ? JSON.parse(fs.readFileSync(COMPETITIVE_DATA_FILE, 'utf8'))
        : {};
    } catch { _competitiveData = {}; }
  }
  const industries = _competitiveData.industries || {};
  const key = industry.toLowerCase().trim();
  return industries[key] || null;
}

const MOCKUP_URLS_FILE = path.join(__dirname, '..', 'scripts', 'mockup-urls.json');
let _mockupUrls = null;

/**
 * Get public preview URL for a mockup (populated by scripts/host-mockups.cjs).
 * Returns null if mockup-urls.json doesn't exist or slug not found.
 * @param {string} businessName
 * @returns {string|null}
 */
function getMockupUrl(businessName) {
  if (!businessName) return null;
  const BASE_URL = process.env.MOCKUP_TUNNEL_URL || 'https://youragency-mockups.netlify.app';
  const MOCKUP_PATH = process.env.MOCKUP_DIR || './mockups';

  // Generate slug matching premium-site-generator output
  const slug = businessName.toLowerCase()
    .replace(/['']/g, '-').replace(/&/g, '').replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-').replace(/^-|-$/g, '');

  // Verify the file actually exists before returning the URL
  const filePath = path.join(MOCKUP_PATH, slug + '.html');
  if (fs.existsSync(filePath)) return `${BASE_URL}/${slug}.html`;

  // Try alternative slug (keep &)
  const slug2 = businessName.toLowerCase()
    .replace(/['']/g, '-').replace(/[^a-z0-9&]+/g, '-').replace(/&/g, '')
    .replace(/-+/g, '-').replace(/^-|-$/g, '');
  const filePath2 = path.join(MOCKUP_PATH, slug2 + '.html');
  if (fs.existsSync(filePath2)) return `${BASE_URL}/${slug2}.html`;

  // Fallback: check mockup-urls.json for legacy entries
  if (!_mockupUrls) {
    try {
      _mockupUrls = fs.existsSync(MOCKUP_URLS_FILE)
        ? JSON.parse(fs.readFileSync(MOCKUP_URLS_FILE, 'utf8'))
        : {};
    } catch { _mockupUrls = {}; }
  }
  const entry = _mockupUrls[slug] || _mockupUrls[slug2];
  if (entry) return typeof entry === 'string' ? entry : entry.url || null;

  return null;
}

// ── Mockup URL pre-flight (HEAD check, 24h cache) ────────────────────────
const MOCKUP_CHECK_CACHE = path.join(__dirname, '..', 'memory', 'mockup-url-check.json');
let _mockupCheckCache = null;
function _loadMockupCache() {
  if (_mockupCheckCache) return _mockupCheckCache;
  try { _mockupCheckCache = JSON.parse(fs.readFileSync(MOCKUP_CHECK_CACHE, 'utf8')); }
  catch { _mockupCheckCache = {}; }
  return _mockupCheckCache;
}
function _saveMockupCache() {
  try { fs.writeFileSync(MOCKUP_CHECK_CACHE, JSON.stringify(_mockupCheckCache, null, 2)); } catch (e) { logSoftFailure('lib/outreach.cjs:290', e); }
}

/**
 * Verify a mockup URL returns 200 OK. Cached for 24h.
 * @param {string} url
 * @returns {Promise<boolean>}
 */
async function checkMockupUrl(url) {
  if (!url) return false;
  const cache = _loadMockupCache();
  const entry = cache[url];
  const DAY = 24 * 60 * 60 * 1000;
  if (entry && Date.now() - entry.checked_at < DAY) return entry.ok;

  let ok = false;
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(8000) });
    ok = res.ok;
  } catch { ok = false; }
  cache[url] = { ok, checked_at: Date.now() };
  _saveMockupCache();
  return ok;
}

// ── Mockup Data Extraction ────────────────────────────────────────────────

const MOCKUP_DIR = process.env.MOCKUP_DIR || path.join(require('os').homedir(), 'OneDrive', 'Desktop', 'mockups');

/**
 * Extract service names and phone from a mockup HTML file.
 * Returns { services: string[], phone: string|null } or null if no mockup found.
 * @param {string} businessName
 * @returns {{ services: string[], phone: string|null } | null}
 */
function extractMockupDetails(businessName) {
  if (!businessName) return null;
  const slug = businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
  const mockupPath = path.join(MOCKUP_DIR, slug + '.html');
  if (!fs.existsSync(mockupPath)) return null;
  try {
    const html = fs.readFileSync(mockupPath, 'utf8');
    // Extract unique service names from <h3> tags
    const h3Matches = html.match(/<h3[^>]*>([^<]+)<\/h3>/g) || [];
    const allServices = h3Matches.map(m => m.replace(/<h3[^>]*>/, '').replace(/<\/h3>/, '').trim());
    // Dedupe and take first 3 meaningful ones (skip generic headers like "About Us")
    const skip = new Set(['about us', 'contact us', 'our location', 'get in touch', 'why choose us']);
    const services = [...new Set(allServices)].filter(s => !skip.has(s.toLowerCase())).slice(0, 3);
    // Extract phone (skip fake 555 placeholder numbers)
    const phoneMatch = html.match(/tel:(\+?\d[\d-]+)/);
    let phone = null;
    if (phoneMatch) {
      const digits = phoneMatch[1].replace(/\D/g, '');
      if (!digits.includes('5550100') && !digits.includes('5550')) {
        phone = digits.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
      }
    }
    return { services, phone };
  } catch { return null; }
}

// ── Subject Rotation ──────────────────────────────────────────────────────

/**
 * Simple deterministic hash for subject rotation.
 * Same business always gets same variant index.
 * @param {string} str
 * @param {number} mod - number of variants
 * @returns {number}
 */
function pickVariant(str, mod) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  return Math.abs(h) % mod;
}

// ── Email Builders ─────────────────────────────────────────────────────────

/**
 * Build Email 1 — cold outreach v2 (plain text only).
 * Strategy: Lead with VALUE (competitive analysis, specific observation).
 * NO price mention. NO "quick question" subjects. Structurally unique per industry.
 * Low-friction CTA ("Want me to send you what I found?" not "Worth a call?").
 * @param {Object} lead - Lead object from crm.cjs
 * @returns {{ subject: string, text: string, html: null }}
 */
function buildEmail1(lead) {
  // SM-098 (2026-04-27, post-sweep Shift 28): route through the v2 builder
  // (lib/email1-v2-builder.cjs) when EMAIL1_V2 env flag is set OR when
  // lead._use_v2 flag is true. v2 ships the trust 6/10 template that
  // SM-093/094 produced.
  //
  // Default is OFF for now (legacy buildEmail1 stays default) so this
  // is non-breaking. Flip via:
  //   EMAIL1_V2=1 in .env, or
  //   lead._use_v2 = true at call site, or
  //   lib/outreach.cjs env-default override (line below)
  const v2Enabled = process.env.EMAIL1_V2 === '1' || lead?._use_v2 === true;
  if (v2Enabled) {
    try {
      const { buildEmail1V2 } = require('./email1-v2-builder.cjs');
      return buildEmail1V2(lead);
    } catch (e) {
      // Fail-open: fall through to legacy builder if v2 import fails
      try { require('./soft-failure.cjs').logSoftFailure('lib/outreach.cjs:buildEmail1V2', e); } catch {}
    }
  }

  const biz = cleanBusinessName(lead.business);
  const templates = loadIndustryTemplates();
  const tmpl = matchTemplate(lead.industry, templates);

  // ── Subject line: pull from template's 3 variants, replace {business} ──
  let subject;
  if (tmpl && tmpl.subjects && tmpl.subjects.length > 0) {
    const idx = pickVariant(lead.business, tmpl.subjects.length);
    subject = tmpl.subjects[idx].replace(/\{business\}/g, biz);
  } else {
    // Fallback — no "Quick question" subjects
    const fallbacks = [
      `Ran a quick audit on ${possessive(biz)} online presence`,
      `${biz} vs. the top competitors in your area on Google`,
      `Found something about ${biz} on Google Maps`,
    ];
    subject = fallbacks[pickVariant(lead.business, fallbacks.length)];
  }

  // ── Gap text: use lead.gap or pick from template gap_options ──
  let gapShort;
  if (lead.gap) {
    gapShort = cleanGapForEmail(lead.gap, lead.business);
  } else if (tmpl && tmpl.gap_options && tmpl.gap_options.length > 0) {
    const gIdx = pickVariant(lead.business + '_gap', tmpl.gap_options.length);
    gapShort = tmpl.gap_options[gIdx];
  } else {
    gapShort = 'could be reaching a lot more customers online';
  }

  // ── Mockup details (still used for specificity, but NO price) ──
  const mockupDetails = extractMockupDetails(lead.business);
  const mockupUrl = getMockupUrl(lead.business);
  const hasMockup = lead.mockup_sent || lead.mockupSent || (mockupDetails && mockupDetails.services.length > 0);

  // ── Body: structurally different per industry via body_format ──
  let body;
  const bodyFormat = (tmpl && tmpl.body_format) || 'short';
  const cta = (tmpl && tmpl.cta) || 'Want me to send you what I found?';

  if (hasMockup) {
    // Mockup path: lead with industry context + artifact, NO price
    const industryHook = getIndustryHook(lead.industry);
    const hookLine = industryHook || `I compared ${biz} to the top businesses in your area on Google.`;

    let specificsLine = '';
    if (mockupDetails && mockupDetails.services.length > 0) {
      const svcList = mockupDetails.services.join(', ');
      const phonePart = mockupDetails.phone ? `, click-to-call for ${mockupDetails.phone}` : '';
      specificsLine = `It includes your services (${svcList})${phonePart}, mobile-ready layout, and Google Maps.`;
    }

    // Suppress links in Email 1 during warmup — reply-trigger path builds reputation faster
    const domainAgeDays = Math.floor((Date.now() - DOMAIN_START.getTime()) / 86400000);
    const suppressLink = domainAgeDays < WARMUP_LINK_SUPPRESS_DAYS;

    if (mockupUrl && !suppressLink) {
      body = `${hookLine}

I put together a site for ${biz} based on what I found:

${mockupUrl}

${specificsLine ? specificsLine + '\n\n' : ''}Not a template — I used your actual business info.

Worth a quick look? If anything's off, I'll fix it for free.`;
    } else {
      body = `${hookLine}

I put together a website mockup for ${biz} based on what I found.

${specificsLine ? specificsLine + '\n\n' : ''}Not a template — it's built with your actual business info. Takes 30 seconds to look at.

Want to see it? Just reply "send it" and I'll forward the preview.`;
    }
  } else if (tmpl && tmpl.observation) {
    // Template-driven body — structurally unique per industry
    const observation = tmpl.observation
      .replace(/\{business\}/g, biz)
      .replace(/\{gap_short\}/g, gapShort);
    const valueOffer = (tmpl.value_offer || '')
      .replace(/\{business\}/g, biz);

    switch (bodyFormat) {
      case 'short':
        // Punchy, 3-4 sentences max
        body = `${observation}

${cta}`;
        break;

      case 'question':
        // Opens with a question, conversational
        body = `${observation}

${valueOffer}

${cta}`;
        break;

      case 'detailed':
        // Longer, more analytical
        body = `${observation}

${valueOffer}

${cta}`;
        break;

      case 'story':
        // Narrative/experiential
        body = `${observation}

${valueOffer}

${cta}`;
        break;

      case 'stat-lead':
        // Opens with a compelling stat
        body = `${observation}

${valueOffer}

${cta}`;
        break;

      case 'list':
        // Includes bullet points (observation has \n for lists)
        body = `${observation}

${valueOffer}

${cta}`;
        break;

      default:
        body = `${observation}

${valueOffer}

${cta}`;
    }
  } else {
    // Final fallback — generic value-first email, no price
    const plural2 = industryPlural(lead.industry);
    body = `I compared ${biz} to the top ${plural2} in your area on Google. I noticed ${biz} ${gapShort}.

I put together a one-page competitive breakdown showing exactly where ${biz} stands vs. the top ${plural2} nearby — what's working, what's missing, and what the top performers do differently.

Want me to send it over? Takes 2 minutes to read, no cost, no strings.`;
  }

  const greeting1 = lead.contact ? `Hey ${lead.contact}` : `Hi`;
  const text = `${greeting1},

${body}

You
Your Agency | YourCity
youragency.com

To opt out, reply with "remove" and I'll take you off the list.
Your Agency | YourCity, XX`;

  // Generate branded HTML version alongside plain text
  const branded = buildBrandedEmail({
    business: biz,
    firstName: lead.contact ? lead.contact.split(' ')[0] : null,
    industry: lead.industry,
    mockupUrl: mockupUrl || null,
    leadEmail: lead.email,
    type: 'email1',
  });

  return { subject, text, html: branded.html };
}

/**
 * Get industry-specific hook from templates for use in emails.
 * Returns first 1-2 sentences of the hook (micro case study).
 * @param {string} industry
 * @returns {string}
 */
function getIndustryHook(industry) {
  if (!industry) return '';
  const templates = loadIndustryTemplates();
  const tmpl = matchTemplate(industry, templates);
  if (!tmpl || !tmpl.hook) return '';
  // Take first two sentences for a complete argument
  const sentences = tmpl.hook.split(/\.\s/);
  const trim = s => s.replace(/\.+$/, '');
  if (sentences.length >= 2) return trim(sentences[0]) + '. ' + trim(sentences[1]) + '.';
  return trim(sentences[0]) + '.';
}

/**
 * Build Email 2 — Day 3: Send the mockup UNSOLICITED (no reply gate).
 * Strategy: "I went ahead and built this for you." Lead with the artifact.
 * NO price mention. Structurally: short opener → mockup link → soft CTA.
 * @param {Object} lead - Lead object from crm.cjs
 * @returns {{ subject: string, text: string, html: null }}
 */
function buildEmail2(lead) {
  const biz = cleanBusinessName(lead.business);
  const plural = industryPlural(lead.industry);
  const mockupUrl = getMockupUrl(lead.business);
  const mockupDetails = extractMockupDetails(lead.business);

  // Industry-specific subject lines (mirrors buildMockupFirst approach)
  const industryE2Subjects = {
    dental: [
      `${biz} — your online patient funnel`,
      `What I built for ${biz}`,
      `${biz}, here's the site`,
    ],
    auto: [
      `${biz} — built this for your shop`,
      `${biz}, here's what I made`,
      `Your site is ready, ${biz}`,
    ],
    roofing: [
      `${biz} — homeowners are searching`,
      `Built this for ${biz}`,
      `${biz}, your site is ready`,
    ],
    hvac: [
      `${biz} — built this for emergency calls`,
      `${biz}, here's the site`,
      `What I put together for ${biz}`,
    ],
    barber: [
      `${biz} — built this for online booking`,
      `${biz}, check this out`,
      `Your site is ready, ${biz}`,
    ],
    restaurant: [
      `${biz} — built this for online orders`,
      `${biz}, here's what I made`,
      `Your site is ready, ${biz}`,
    ],
    cleaning: [
      `${biz} — built this for recurring clients`,
      `${biz}, your site is ready`,
      `What I put together for ${biz}`,
    ],
    towing: [
      `${biz} — built this for after-hours calls`,
      `${biz}, your site is ready`,
      `What I made for ${biz}`,
    ],
    plumbing: [
      `${biz} — built this for emergency calls`,
      `${biz}, your site is ready`,
      `What I put together for ${biz}`,
    ],
  };

  const genericE2Subjects = [
    `Built this for ${biz}`,
    `${biz} — take a look`,
    `Here's what ${biz} could look like`,
  ];

  // Use contact name subjects when available, then industry, then generic
  const contactE2Subjects = lead.contact ? [
    `${lead.contact}, built this for ${biz}`,
    `${lead.contact} — your site is ready`,
    `${lead.contact}, take a look at this`,
  ] : null;

  const subjectPool = contactE2Subjects
    || industryE2Subjects[lead.industry]
    || genericE2Subjects;
  const subject = subjectPool[pickVariant(lead.business + '_e2', subjectPool.length)];

  const greeting = lead.contact ? `Hey ${lead.contact}` : `Hi`;

  // Industry hook — problem anchoring before the mockup
  const industryHook = getIndustryHook(lead.industry);

  // Extract mockup specifics for personalization
  let specificsLine = '';
  if (mockupDetails && mockupDetails.services.length > 0) {
    const svcList = mockupDetails.services.join(', ');
    const phonePart = mockupDetails.phone ? `, click-to-call for ${mockupDetails.phone}` : '';
    specificsLine = `\nIt has your actual services (${svcList})${phonePart}, mobile-ready layout, and Google Maps built in.`;
  }

  let body;
  if (mockupUrl) {
    // Best case: we have the live preview URL — lead with industry context, then artifact
    const hookLine = industryHook ? `${industryHook}\n\n` : '';
    body = `${hookLine}I went ahead and built a site for ${biz} based on what I found:

${mockupUrl}
${specificsLine}

Built from your real business info — not a template.

Worth a 5-minute look? If anything's off I'll fix it free — just reply to this email.`;
  } else if (mockupDetails && mockupDetails.services.length > 0) {
    // Have mockup but no hosted URL — describe what we built
    const hookLine = industryHook ? `${industryHook}\n\n` : '';
    body = `${hookLine}I put together a website for ${biz}. Used your real business info — ${mockupDetails.services.join(', ')}, Google Maps, mobile layout.

Want me to send the preview? Takes 30 seconds to look at.`;
  } else {
    // No mockup — lead with industry context + offer to build
    const hookLine = industryHook ? `${industryHook}\n\n` : '';
    body = `${hookLine}I put together a sample site for ${biz} based on what I found.

Built from your actual business info — not a generic template.

Want me to send the preview? Takes 30 seconds to look at.`;
  }

  // P.S. line — industry-specific stat (highest-readership spot in cold email)
  const compData = getCompetitiveData(lead.industry);
  let psLine = '';
  if (compData) {
    const searches = compData.google_searches_monthly;
    const convStat = compData.conversion_stat;
    if (searches && searches.local_metro_estimate) {
      psLine = `\nP.S. — "${searches.keyword}" gets ${searches.local_metro_estimate.toLocaleString()}+ searches/month in your local metro. ${biz} doesn't show up for any of them yet.`;
    } else if (convStat) {
      psLine = `\nP.S. — ${convStat}`;
    }
  }

  const text = `${greeting},

${body}
${psLine}

Your Name
Your Agency | YourCity, XX
youragency.com

To opt out, reply with "remove" and I'll take you off the list.`;

  // Generate branded HTML version alongside plain text
  const branded = buildBrandedEmail({
    business: biz,
    firstName: lead.contact ? lead.contact.split(' ')[0] : null,
    industry: lead.industry,
    mockupUrl: mockupUrl || null,
    leadEmail: lead.email,
    type: 'email2',
  });

  // SM-709 (2026-05-04): You rule — initial outreach is HTML, follow-ups
  // (Email 2/3/4) are TEXT ONLY. Plain-text follow-ups feel like a real
  // human reply-thread continuation; HTML follow-ups read as a branded
  // marketing email and tank reply rate. Drop the HTML on follow-ups.
  return { subject, text, html: null };
}

/**
 * Build Email 3 — Day 7: Competitive analysis with real data from industry-competitive-data.json.
 * Strategy: "I compared [Business] to the top 3 [industry] businesses in your area."
 * NO price. Structurally: numbered findings → specific stat → quick-win tip → soft CTA.
 * @param {Object} lead
 * @returns {{ subject: string, text: string, html: null }}
 */
function buildEmail3(lead) {
  const biz = cleanBusinessName(lead.business);
  const plural = industryPlural(lead.industry);
  const compData = getCompetitiveData(lead.industry);
  const mockupUrl = getMockupUrl(lead.business);

  // Subject variants — data-forward, curiosity-driven
  const e3Subjects = [
    `${biz} vs. the top 3 ${plural} nearby`,
    `Compared ${biz} to your competitors — here's what I found`,
    `${biz} — the numbers don't lie`,
    `What ${biz}'s top competitors do differently`,
  ];
  const subject = e3Subjects[pickVariant(lead.business, e3Subjects.length)];

  const greeting = lead.contact ? `Hey ${lead.contact}` : `Hi`;

  let body;
  if (compData) {
    // Build data-rich body from competitive data
    const searches = compData.google_searches_monthly;
    const searchLine = searches
      ? `"${searches.keyword}" gets ${(searches.local_metro_estimate || 0).toLocaleString()}+ searches/month in your local metro.`
      : '';
    const pctLine = compData.pct_without_website
      ? `About ${compData.pct_without_website.value}% of ${plural} in your area don't have a website — which means if you do, you're already ahead of almost half your competition.`
      : '';
    const painLine = compData.pain_point || '';
    const conversionLine = compData.conversion_stat || '';
    const quickWin = compData.quick_win || '';

    body = `I compared ${biz} to the top 3 ${plural} in your area. Here's what I found:

${searchLine ? `1. ${searchLine}` : `1. People search for ${plural} nearby thousands of times per month in your local metro.`}
${painLine ? `2. The #1 pain point: ${painLine}` : `2. Most of your competitors make it hard to contact them online — that's an opportunity.`}
${conversionLine ? `3. Key stat: ${conversionLine}` : `3. Businesses that show up first on Google get 3-5x more calls than everyone else.`}

${pctLine ? pctLine + '\n\n' : ''}${quickWin ? `Quick win you could do this week: ${quickWin}` : `The fastest fix: make sure people searching nearby can actually find ${biz}.`}

Just thought you'd want to see the data. No pitch — this is the same research I'd do for a paying client.`;
  } else {
    // Fallback when no competitive data for this industry
    body = `I compared ${biz} to the top 3 ${plural} in your area. Here's what stood out:

1. The top ${plural} nearby all show up when people search Google — ${biz} doesn't yet
2. They have 30+ reviews with recent activity (Google rewards consistency)
3. They make it easy to book or reach out online without a phone call

The biggest gap is visibility. When someone searches for ${plural} nearby, the businesses that show up first get 3-5x more calls than everyone else.

Just thought you'd want to see the data. No pitch — this is the same research I'd do for a paying client.`;
  }

  // Optional mockup reference (soft, not the focus)
  if (mockupUrl) {
    body += `\n\nP.S. — The site I built for ${biz} is still here if you want to take a look: ${mockupUrl}`;
  }

  const text = `${greeting},

${body}

You
Your Agency | YourCity
youragency.com

To opt out, reply with "remove" and I'll take you off the list.
Your Agency | YourCity, XX`;

  // Generate branded HTML version alongside plain text
  const branded = buildBrandedEmail({
    business: biz,
    firstName: lead.contact ? lead.contact.split(' ')[0] : null,
    industry: lead.industry,
    mockupUrl: mockupUrl || null,
    leadEmail: lead.email,
    type: 'email3',
  });

  // SM-709: follow-up = text-only (see Email 2 comment)
  return { subject, text, html: null };
}

/**
 * Build Email 4 — Day 14: Case study + social proof + soft price mention.
 * Strategy: "Here's what happened when a [industry] business like yours upgraded."
 * Price mentioned softly. Structurally: story → result → link → "no pressure" close.
 * @param {Object} lead
 * @returns {{ subject: string, text: string, html: null }}
 */
function buildEmail4(lead) {
  const biz = cleanBusinessName(lead.business);
  const plural = industryPlural(lead.industry);
  const ind = displayIndustry(lead.industry);
  const mockupUrl = getMockupUrl(lead.business);
  const compData = getCompetitiveData(lead.industry);

  // Subject variants — story-driven, curiosity
  const e4Subjects = [
    `What happened when a ${ind} business went online`,
    `${biz} — thought you'd find this useful`,
    `A ${ind} business like yours did this — here's what happened`,
    `Quick story about a ${ind} business in your area`,
  ];
  const subject = e4Subjects[pickVariant(lead.business, e4Subjects.length)];

  const greeting = lead.contact ? `Hey ${lead.contact}` : `Hi`;

  // Build industry-specific case study narrative using competitive data
  const searchVolume = compData && compData.google_searches_monthly
    ? (compData.google_searches_monthly.local_metro_estimate || 0).toLocaleString()
    : null;
  const convStat = compData && compData.conversion_stat ? compData.conversion_stat : null;

  // Industry-tailored mini case studies (composite/anonymized)
  const caseStudies = {
    dental: `A dental practice in your local metro launched a modern website with online booking last year. Within 90 days, they went from 0 to 40+ new patient inquiries per month — all from Google searches. Their secret wasn't a big ad budget. It was just showing up when people searched "dentist near me."`,
    auto: `An auto shop in your local metro put up a professional website with their services and pricing listed clearly. Within 60 days, they started getting 15-20 quote requests per week through the site — customers who previously would have called the first shop that showed up on Google.`,
    roofing: `A roofer outside YourCity launched a site with before/after photos and a quote request form. Within one storm season, they booked $180K in jobs that came directly through Google — leads that used to go to the bigger companies with websites.`,
    hvac: `An HVAC company in your local metro added a website with 24/7 booking. During the first summer, they captured $90K in emergency AC repair calls that previously went to competitors — because they were the first to show up AND let people book online at 2am.`,
    plumbing: `A plumber in the YourCity suburbs launched a simple site with emergency services listed and a click-to-call button. Within 3 months, after-hours emergency calls doubled — those are $300-500 jobs, every time.`,
    cleaning: `A cleaning company in your local metro went from referrals-only to a website with instant online quotes. Within 90 days, they added 25 recurring clients — all from people who searched "cleaning service near me" at 10pm and booked with whoever made it easiest.`,
    barber: `A barbershop in YourCity added online booking through their website. Within 2 months, their no-show rate dropped 40% (prepaid deposits) and they filled 15+ more chairs per week from walk-in-to-online conversions.`,
    restaurant: `A restaurant in your local metro added online ordering to their website. Takeout revenue jumped 25% in the first month — turns out people who can order at their desk during lunch order more than people who call in.`,
    towing: `A towing company in your local metro started showing up for "tow truck near me" with a professional site. They went from 5 calls/day to 12 — the extra 7 were all people searching Google at 11pm who needed someone NOW.`,
    pest: `A pest control company in your local metro launched a site highlighting same-day service. During spring season, they booked 35% more jobs — all from frantic Google searches like "pest control near me" from homeowners who found something in their kitchen at midnight.`,
  };

  const defaultCase = `A ${ind} business similar to ${biz} launched a professional website and started showing up on Google for "${ind} near me" searches. Within 90 days, they were getting 20+ new inquiries per month from people who never would have found them otherwise.`;

  const caseStudy = caseStudies[lead.industry] || defaultCase;

  // Supporting data line
  let dataLine = '';
  if (searchVolume && convStat) {
    dataLine = `\nThe numbers back it up: "${compData.google_searches_monthly.keyword}" gets ${searchVolume}+ searches/month in your local metro. ${convStat}`;
  } else if (searchVolume) {
    dataLine = `\nThe numbers back it up: people search for ${plural} nearby ${searchVolume}+ times per month in your local metro alone. Most of those searches go to whoever shows up first.`;
  }

  // Mockup callback (if available)
  let mockupLine = '';
  if (mockupUrl) {
    mockupLine = `\nThe site I built for ${biz} is still live here: ${mockupUrl}`;
  }

  // Soft price mention — positioned as context, not a pitch
  const priceLine = `If you ever want to get ${biz} online, a custom site like the one I built runs $500 flat — I handle everything from setup to hosting. But no rush.`;

  const text = `${greeting},

Here's what happened when a ${ind} business like yours upgraded their online presence:

${caseStudy}
${dataLine}

No pressure — just thought you'd find it useful.${mockupLine}

${priceLine}

Either way, I'm around if you ever have questions about getting ${biz} found online.

You
Your Agency | YourCity
youragency.com

To opt out, reply with "remove" and I'll take you off the list.
Your Agency | YourCity, XX`;

  // Generate branded HTML version alongside plain text
  const branded = buildBrandedEmail({
    business: biz,
    firstName: lead.contact ? lead.contact.split(' ')[0] : null,
    industry: lead.industry,
    mockupUrl: mockupUrl || null,
    leadEmail: lead.email,
    type: 'email4',
  });

  // SM-709: follow-up = text-only (see Email 2 comment)
  return { subject, text, html: null };
}

// ── Main Builder ───────────────────────────────────────────────────────────

/**
 * Build an outreach email for any step in the sequence.
 * @param {Object} lead - Lead object
 * @param {number} emailNum - 1, 2, 3, or 4
 * @returns {{ subject: string, text: string, html: string|null }}
 */
function buildEmail(lead, emailNum) {
  switch (emailNum) {
    case 1: {
      // SM-590 (2026-04-30): EMAIL1_IMAGE flag uses image-forward builder
      // (T-062 item B). Higher precedence than EMAIL1_V2 because it's a strict
      // superset — internally calls buildEmail1V2 to derive subject + mockup URL.
      // Requires `memory/mockup-screenshots/<slug>.png` to exist; if missing,
      // gracefully falls back to v2 text-with-URL format.
      if (process.env.EMAIL1_IMAGE === '1' || lead?._use_image === true) {
        try {
          const path = require('path');
          const fs = require('fs');
          const business = (lead.business || '').replace(/,?\s*(LLC|Inc\.?|Corp\.?|Co\.?)$/i, '').trim();
          const slug = business.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          const screenshotPath = path.join(__dirname, '..', 'memory', 'mockup-screenshots', `${slug}.png`);
          if (fs.existsSync(screenshotPath)) {
            const { buildEmail1Image } = require('./email1-image-builder.cjs');
            return buildEmail1Image(lead, screenshotPath);
          }
          // SM-626 (2026-04-30): missing screenshot is a graceful-fallback
          // signal, not a soft-failure. v2 builder takes over below. Log to
          // memory/screenshot-misses.jsonl instead so the regen job can pick
          // it up, but don't pollute soft-failures.jsonl which is for
          // genuine pipeline-blocking errors.
          try {
            const missLog = path.join(__dirname, '..', 'memory', 'screenshot-misses.jsonl');
            fs.appendFileSync(missLog, JSON.stringify({ ts: new Date().toISOString(), slug, business }) + '\n');
          } catch {}
        } catch (e) {
          try { require('./soft-failure.cjs').logSoftFailure('lib/outreach.cjs:buildEmail1Image', e); } catch {}
          // fall through to v2/legacy below
        }
      }
      // SM-098 (2026-04-27): EMAIL1_V2 flag short-circuits the legacy
      // mockupFirst path. v2 builder is the trust 6/10 template — never
      // fall through to legacy buildMockupFirst when v2 enabled.
      if (process.env.EMAIL1_V2 === '1' || lead?._use_v2 === true) {
        try {
          const { buildEmail1V2 } = require('./email1-v2-builder.cjs');
          return buildEmail1V2(lead);
        } catch (e) {
          try { require('./soft-failure.cjs').logSoftFailure('lib/outreach.cjs:buildEmail1V2', e); } catch {}
          // fall through to legacy below
        }
      }
      // SM-009 fix: for post-SPF leads with mockups, use the direct buildMockupFirst
      // instead of the wishy-washy "want to see it?" email. Leads the sequence with
      // the artifact itself — more direct, more coherent.
      const postSPF = !lead.sequence_start || new Date(lead.sequence_start) >= SPF_FIX_DATE;
      const mockup = postSPF ? buildMockupFirst(lead) : null;
      return mockup || buildEmail1(lead);
    }
    case 2: return buildEmail2(lead);
    case 3: return buildEmail3(lead);
    case 4: return buildEmail4(lead);
    default: return buildEmail1(lead);
  }
}

// ── Sequence Helpers ───────────────────────────────────────────────────────

/**
 * Determine the next step for a lead.
 * @param {Object} lead
 * @returns {{ step: string, emailNum: number|null, daysSince: number, action: string }}
 */
function getSequenceStep(lead) {
  const now = Date.now();
  const daysSince = lead.sequence_start
    ? (now - new Date(lead.sequence_start).getTime()) / 86400000
    : 0;

  if (!lead.emails_sent.includes(1)) {
    return { step: 'email1', emailNum: 1, daysSince, action: 'Send Email 1 (cold outreach)' };
  }
  if (!lead.emails_sent.includes(2) && daysSince >= 3) {
    return { step: 'email2', emailNum: 2, daysSince, action: 'Send Email 2 (Day 3 follow-up)' };
  }
  if (!lead.emails_sent.includes(3) && daysSince >= 7) {
    return { step: 'email3', emailNum: 3, daysSince, action: 'Send Email 3 (Day 7 value-add)' };
  }
  if (!lead.called && lead.phone && daysSince >= 10) {
    return { step: 'call', emailNum: null, daysSince, action: 'Phone call (Day 10)' };
  }
  if (!lead.emails_sent.includes(4) && daysSince >= 14) {
    return { step: 'email4', emailNum: 4, daysSince, action: 'Send Email 4 (Day 14 case study + social proof)' };
  }

  return { step: 'waiting', emailNum: null, daysSince, action: 'Waiting for next touchpoint' };
}

/**
 * Check if a lead should receive a specific email now.
 * @param {Object} lead
 * @param {number} emailNum
 * @returns {{ should: boolean, reason: string }}
 */
function shouldSend(lead, emailNum) {
  if (!lead.email) return { should: false, reason: 'no email' };
  // Block generic emails (info@, support@, etc.) — they don't reach decision-makers
  const BLOCKED = ['info@', 'support@', 'noreply@', 'no-reply@', 'admin@', 'contact@', 'hello@', 'sales@', 'help@', 'office@', 'service@'];
  const emailLower = lead.email.toLowerCase();
  if (BLOCKED.some(p => emailLower.startsWith(p))) return { should: false, reason: 'generic email (info@/contact@)' };
  if (lead.status === 'bounced') return { should: false, reason: 'bounced' };
  if (lead.status === 'responded') return { should: false, reason: 'already responded' };
  if (lead.status === 'closed') return { should: false, reason: 'already closed' };
  if (lead.status === 'dead') return { should: false, reason: 'marked dead' };
  if (lead.emails_sent.includes(emailNum)) return { should: false, reason: `email ${emailNum} already sent` };

  const step = getSequenceStep(lead);
  if (step.emailNum !== emailNum) return { should: false, reason: `not ready for email ${emailNum} yet (current step: ${step.step})` };

  return { should: true, reason: 'ready' };
}

// ── Exports ────────────────────────────────────────────────────────────────

/**
 * Build Mockup-First Email — leads with the artifact, not the pitch.
 * Subject: direct. Body: what's in the mockup + price + CTA. No "reply to see it."
 * @param {Object} lead - Lead object from crm.cjs
 * @returns {{ subject: string, text: string, html: null } | null}
 */
function buildMockupFirst(lead) {
  const biz = cleanBusinessName(lead.business);
  const mockupUrl = getMockupUrl(lead.business);
  const mockupDetails = extractMockupDetails(lead.business);

  // Work with EITHER a hosted URL or local HTML — don't require both
  if (!mockupUrl && (!mockupDetails || mockupDetails.services.length === 0)) return null;

  const svcList = mockupDetails && mockupDetails.services.length > 0
    ? mockupDetails.services.slice(0, 2).join(' and ')
    : null;
  const plural = industryPlural(lead.industry);

  // Subject variants — high diversity to avoid spam filter pattern-matching
  // With 3 generic subjects, Gmail detected "Quick question for X" as mass email.
  // Industry-specific + varied syntax breaks the pattern.
  const industryMfSubjects = {
    dental: [
      `${biz} — new patient idea`,
      `Made a site for ${biz}`,
      `${biz}, saw your Google listing`,
      `Thought about ${biz} this week`,
      `${biz} — your online presence`,
      `Free website for ${biz}`,
      `${biz} — quick one about your practice`,
      `Something for ${biz}`,
    ],
    auto: [
      `${biz} — more customers from Google`,
      `Built a site for ${biz}`,
      `${biz}, noticed something online`,
      `Idea for ${biz}`,
      `${biz} — your Google visibility`,
      `Made something for ${biz}`,
      `${biz} — thought about your shop`,
      `Free site for ${biz}`,
    ],
    roofing: [
      `${biz} — homeowners can't find you`,
      `Built a site for ${biz}`,
      `${biz}, quick thought about leads`,
      `Made something for ${biz}`,
      `${biz} — your Google presence`,
      `Idea for getting ${biz} more jobs`,
      `${biz} — saw your area`,
      `Free website for ${biz}`,
    ],
    hvac: [
      `${biz} — after-hours calls`,
      `Built a site for ${biz}`,
      `${biz}, thought about your market`,
      `Made something for ${biz}`,
      `${biz} — your online visibility`,
      `Idea for ${biz}`,
      `${biz} — getting found on Google`,
      `Free site for ${biz}`,
    ],
    plumbing: [
      `${biz} — emergency call idea`,
      `Built a site for ${biz}`,
      `${biz}, quick thought`,
      `Made something for ${biz}`,
      `${biz} — your Google listing`,
      `Idea for ${biz}`,
      `${biz} — thought about your area`,
      `Free website for ${biz}`,
    ],
    cleaning: [
      `${biz} — more recurring clients`,
      `Built a site for ${biz}`,
      `${biz}, noticed something`,
      `Made something for ${biz}`,
      `${biz} — your online presence`,
      `Idea for getting ${biz} more clients`,
      `${biz} — quick one`,
      `Free site for ${biz}`,
    ],
    pest: [
      `${biz} — seasonal window idea`,
      `Built a site for ${biz}`,
      `${biz}, quick thought`,
      `Made something for ${biz}`,
      `${biz} — evening call opportunity`,
      `Idea for ${biz}`,
      `${biz} — your Google visibility`,
      `Free website for ${biz}`,
    ],
    towing: [
      `${biz} — you're missing calls`,
      `Built a site for ${biz}`,
      `${biz}, thought about after-hours`,
      `Made something for ${biz}`,
      `${biz} — getting found faster`,
      `Idea for ${biz}`,
      `${biz} — your online presence`,
      `Free site for ${biz}`,
    ],
    moving: [
      `${biz} — more quote requests`,
      `Built a site for ${biz}`,
      `${biz}, quick thought`,
      `Made something for ${biz}`,
      `${biz} — your Google visibility`,
      `Idea for ${biz}`,
      `${biz} — thought about your market`,
      `Free website for ${biz}`,
    ],
    restaurant: [
      `${biz} — online ordering idea`,
      `Built a site for ${biz}`,
      `${biz}, noticed something on Google`,
      `Made something for ${biz}`,
      `${biz} — your online presence`,
      `Idea for ${biz}`,
      `${biz} — quick thought about diners`,
      `Free site for ${biz}`,
    ],
    barber: [
      `${biz} — online booking idea`,
      `Built a site for ${biz}`,
      `${biz}, quick thought`,
      `Made something for ${biz}`,
      `${biz} — filling more chairs`,
      `Idea for ${biz}`,
      `${biz} — your online presence`,
      `Free site for ${biz}`,
    ],
    tattoo: [
      `${biz} — portfolio visibility`,
      `Built a site for ${biz}`,
      `${biz}, quick thought about bookings`,
      `Made something for ${biz}`,
      `${biz} — filling empty slots`,
      `Idea for ${biz}`,
      `${biz} — your online presence`,
      `Free site for ${biz}`,
    ],
    daycare: [
      `${biz} — what parents search for`,
      `Built a site for ${biz}`,
      `${biz}, quick thought`,
      `Made something for ${biz}`,
      `${biz} — your online presence`,
      `Idea for ${biz}`,
      `${biz} — getting found by families`,
      `Free site for ${biz}`,
    ],
  };

  const genericMfSubjects = [
    `${biz} — your online presence`,
    `Built a site for ${biz}`,
    `${biz}, quick thought`,
    `Made something for ${biz}`,
    `Idea for ${biz}`,
    `${biz} — getting found on Google`,
    `Free website for ${biz}`,
    `Something for ${biz}`,
  ];

  const contactMfSubjects = [
    `${lead.contact}, quick question`,
    `${lead.contact} — built something for ${biz}`,
    `${lead.contact}, 30-second question`,
    `${lead.contact}, thought about ${biz}`,
    `${lead.contact} — made this for you`,
    `${lead.contact}, idea for ${biz}`,
    `Hey ${lead.contact} — free site for ${biz}`,
    `${lead.contact} — your online presence`,
  ];

  const mfSubjects = lead.contact
    ? contactMfSubjects
    : (industryMfSubjects[lead.industry] || genericMfSubjects);
  const subject = mfSubjects[pickVariant(lead.business, mfSubjects.length)];

  const greeting = lead.contact ? `Hey ${lead.contact}` : `Hi`;
  const gapLine = lead.gap
    ? `I noticed ${biz} ${cleanGapForEmail(lead.gap, lead.business)}.`
    : `I work with ${plural} in YourCity — ${biz} isn't showing up when people search for ${plural} nearby.`;

  const previewLine = mockupUrl
    ? `Here's what I built:\n${mockupUrl}`
    : `I can send you the preview — takes 30 seconds to look at, no cost.`;

  const ctaLine = mockupUrl
    ? `Worth a quick look? If anything's off, I'll fix it for free.`
    : `Want to see it? Reply "show me" and I'll send it right over.`;

  const text = `${greeting},

${gapLine}

I put together a sample site for ${biz} — ${svcList ? `has your ${svcList} info, ` : ''}Google Maps, mobile layout. Built from your actual business info.

${previewLine}${ctaLine ? '\n\n' + ctaLine : ''}

You
Your Agency | YourCity
youragency.com

To opt out, reply with "remove" and I'll take you off the list.
Your Agency | YourCity, XX`;

  // Generate branded HTML version alongside plain text
  const branded = buildBrandedEmail({
    business: biz,
    firstName: lead.contact ? lead.contact.split(' ')[0] : null,
    industry: lead.industry,
    mockupUrl: mockupUrl || null,
    leadEmail: lead.email,
    type: 'email1',
  });

  return { subject, text, html: branded.html };
}

module.exports = {
  buildEmail,
  buildEmail1,
  buildEmail2,
  buildEmail3,
  buildEmail4,
  getSequenceStep,
  shouldSend,
  loadIndustryTemplates,
  matchTemplate,
  SPF_FIX_DATE,
  cleanBusinessName,
  possessive,
  displayIndustry,
  industryPlural,
  cleanGapForEmail,
  extractMockupDetails,
  getMockupUrl,
  checkMockupUrl,
  buildMockupFirst,
};
