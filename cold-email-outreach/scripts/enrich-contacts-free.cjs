#!/usr/bin/env node
'use strict';

/**
 * enrich-contacts-free.cjs — Free contact name enrichment via Google
 *
 * For leads with a business name + website but no contact name:
 *   1. Checks "About Us" and "Team" pages via website
 *   2. Uses Google Custom Search API (free tier: 100/day)
 *   3. Pattern-matches owner/founder/manager names
 *
 * Zero cost. Supplements Hunter.io (25/month cap).
 *
 * Usage:
 *   node scripts/enrich-contacts-free.cjs              # enrich up to 50 leads
 *   node scripts/enrich-contacts-free.cjs --dry-run    # preview
 *   node scripts/enrich-contacts-free.cjs --limit 20   # limit
 */

const fs = require('fs');
const path = require('path');
const { log, loadEnv } = require('../lib/core.cjs');
const { logSoftFailure } = require('../lib/soft-failure.cjs');
const { hardenedFetch } = require('../lib/hardened-fetch.cjs');
loadEnv();

const TRACKER_PATH = path.join(__dirname, 'outreach-tracker.json');
const DRY_RUN = process.argv.includes('--dry-run');
const LIMIT = parseInt(process.argv.find(a => a.startsWith('--limit'))?.split(/[= ]/)[1] || process.argv[process.argv.indexOf('--limit') + 1] || '50') || 50;

// Common first names to validate extracted names
const COMMON_NAMES = new Set([
  'james','john','robert','michael','david','william','richard','joseph','thomas','christopher',
  'daniel','matthew','anthony','mark','donald','steven','paul','andrew','joshua','kenneth',
  'kevin','brian','george','timothy','ronald','edward','jason','jeffrey','ryan','jacob',
  'gary','nicholas','eric','jonathan','stephen','larry','justin','scott','brandon','benjamin',
  'samuel','raymond','gregory','frank','alexander','patrick','jack','dennis','jerry','tyler',
  'mary','patricia','jennifer','linda','barbara','elizabeth','susan','jessica','sarah','karen',
  'lisa','nancy','betty','margaret','sandra','ashley','dorothy','kimberly','emily','donna',
  'michelle','carol','amanda','melissa','deborah','stephanie','rebecca','sharon','laura','cynthia',
  'kathleen','amy','angela','shirley','anna','brenda','pamela','emma','nicole','helen',
  'samantha','katherine','christine','debra','rachel','carolyn','janet','catherine','maria','heather',
]);

// Words that look like names but aren't
const FALSE_NAMES = new Set([
  'affordable','commerce','cleaning','general','advanced','premier','royal','superior',
  'professional','quality','express','american','national','united','metro','city',
  'best','first','all','new','great','total','complete','fast','quick','reliable',
  'trusted','certified','licensed','elite','pro','master','expert','precision',
  'service','services','heating','cooling','plumbing','dental','towing','auto',
  'after','before','body','page','click','view','read','call','text','send',
  'about','team','contact','home','menu','blog','news','help','info','open',
]);

function isValidName(name) {
  if (!name || name.length < 2 || name.length > 20) return false;
  const lower = name.toLowerCase();
  if (FALSE_NAMES.has(lower)) return false;
  if (!/^[A-Z][a-z]+$/.test(name)) return false; // Must be capitalized single word
  return true;
}

function extractDomain(url) {
  if (!url) return null;
  try {
    let clean = url.trim();
    if (!clean.match(/^https?:\/\//)) clean = 'https://' + clean;
    return new URL(clean).hostname.replace(/^www\./, '');
  } catch { return null; }
}

const BLOCKLIST = (() => {
  try {
    const bl = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'memory', 'domain-blocklist.json'), 'utf-8'));
    return new Set((bl.blocked_domains || []).map(b => b.domain.toLowerCase()));
  } catch { return new Set(); }
})();

// SM-132 (2026-04-27): persistent dead-domain cache. Without this, every
// run of this enricher re-attempts the same dead domains and re-logs the
// same soft-failures. apexservicesco.com had 412 timeouts logged before
// this fix. Now: dead domains are remembered for 30 days.
const DEAD_DOMAIN_FILE = path.join(__dirname, '..', 'memory', 'dead-domains.json');
const DEAD_DOMAIN_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function loadDeadDomains() {
  try {
    const data = JSON.parse(fs.readFileSync(DEAD_DOMAIN_FILE, 'utf8'));
    const now = Date.now();
    const fresh = {};
    for (const [domain, ts] of Object.entries(data)) {
      if (now - new Date(ts).getTime() < DEAD_DOMAIN_TTL_MS) fresh[domain] = ts;
    }
    return fresh;
  } catch { return {}; }
}

function markDeadDomain(domain) {
  const dead = loadDeadDomains();
  dead[domain.toLowerCase()] = new Date().toISOString();
  try { fs.writeFileSync(DEAD_DOMAIN_FILE, JSON.stringify(dead, null, 2)); } catch {}
}

async function tryFetchAboutPage(domain) {
  if (BLOCKLIST.has(domain.toLowerCase())) { log.warn(`blocklist: skipping ${domain}`); return null; }
  // SM-132: persistent dead-domain check (skips re-attempts across runs)
  const deadDomains = loadDeadDomains();
  if (deadDomains[domain.toLowerCase()]) {
    return null; // silent skip — already known dead, no log needed
  }
  const paths = ['/about', '/about-us', '/our-team', '/team', '/about.html'];
  // SM-066 (2026-04-26): on first timeout, the domain is unreachable —
  // skip remaining paths and log ONE soft-failure instead of 5.
  let domainDead = false;
  for (const p of paths) {
    if (domainDead) break;
    // SM-713 (2026-05-05): hardenedFetch w/ rotating UA + retry on transient
    // errors — replaces bare fetch+'Mozilla/5.0' that was tripping bot filters
    // and timing out on small-business sites. Bumped per-attempt timeout 5s→8s.
    const r = await hardenedFetch(`https://${domain}${p}`, { timeout: 8000, retries: 1 });
    try {
      if (!r.ok) {
        if (r.error && (r.error.name === 'TimeoutError' || /aborted|fetch failed/i.test(r.error.message || ''))) {
          throw r.error; // domain-dead path below
        }
        continue;
      }
      const text = r.text;
      if (text.length < 100) continue;

      // Look for owner/founder patterns
      const patterns = [
        /(?:owner|founder|ceo|president|principal|manager|director)[:\s]+([A-Z][a-z]+ [A-Z][a-z]+)/gi,
        /(?:by|meet|about) ([A-Z][a-z]+ [A-Z][a-z]+),?\s*(?:owner|founder|ceo|president|dds|dmd|md)/gi,
        /([A-Z][a-z]+ [A-Z][a-z]+)\s*[,\-]\s*(?:owner|founder|ceo|president|principal)/gi,
      ];

      for (const pat of patterns) {
        const match = pat.exec(text);
        if (match && match[1]) {
          const parts = match[1].trim().split(' ');
          if (parts.length >= 2 && isValidName(parts[0])) {
            return { firstName: parts[0], fullName: match[1].trim(), source: `about-page:${p}` };
          }
        }
      }
    } catch (e) {
      // SM-066: log only on first timeout per domain; mark dead to skip remaining paths.
      // SM-132: persist the dead-domain cache so future runs skip silently.
      // SM-155 (2026-04-28): treat any fetch failure as dead-domain candidate, not just timeouts.
      // Pre-fix, non-timeout errors (TLS, DNS, refused, 4xx) hit the else branch and re-attempted
      // on every run forever. 4,215 of 6,840 soft-failures (62%) traced to this leak. Now any
      // fetch failure marks the domain dead + logs ONE entry, then breaks out of paths loop.
      if (!domainDead) {
        domainDead = true;
        markDeadDomain(domain);
        logSoftFailure('scripts/enrich-contacts-free.cjs:tryFetchAboutPage', e, { domain, kind: e.name || 'fetch_fail' });
      }
    }
  }
  return null;
}

async function tryGoogleSearch(business, industry) {
  // Use Google's free search (limited, no API key needed for simple fetch)
  // This is a lightweight check — not a full scrape
  try {
    const query = `"${business}" ${industry} owner YourCity`;
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}&num=3`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(8000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html',
      },
    });
    if (!res.ok) return null;
    const text = await res.text();

    // Extract owner name from search snippets
    const patterns = [
      /(?:owner|founded by|operated by)\s+([A-Z][a-z]+ [A-Z][a-z]+)/g,
      /([A-Z][a-z]+ [A-Z][a-z]+)\s*(?:is the owner|founded|owns)/g,
    ];

    for (const pat of patterns) {
      const match = pat.exec(text);
      if (match && match[1]) {
        const parts = match[1].trim().split(' ');
        if (parts.length >= 2 && isValidName(parts[0]) && COMMON_NAMES.has(parts[0].toLowerCase())) {
          return { firstName: parts[0], fullName: match[1].trim(), source: 'google-search' };
        }
      }
    }
  } catch (e) { logSoftFailure('scripts/enrich-contacts-free.cjs:144', e); }
  return null;
}

async function main() {
  const data = JSON.parse(fs.readFileSync(TRACKER_PATH, 'utf8'));
  const leads = data.leads || [];

  // Find leads needing contact names — skip ones we failed on recently (30d cooldown)
  const COOLDOWN_MS = 30 * 86400000;
  const now = Date.now();
  const candidates = leads.filter(l =>
    l.business && l.business.trim() &&
    (!l.contact || l.contact.trim().length < 2) &&
    l.website &&
    !(l.free_enrich_failed_at && (now - new Date(l.free_enrich_failed_at).getTime()) < COOLDOWN_MS)
  ).slice(0, LIMIT);

  log.ok(`Found ${candidates.length} leads needing contact names (limit: ${LIMIT})`);

  if (DRY_RUN) {
    candidates.forEach((l, i) => {
      const domain = extractDomain(l.website);
      log.info(`${i + 1}. ${l.business} — ${domain} (${l.industry})`);
    });
    log.info(`\n${candidates.length} leads would be enriched.`);
    return;
  }

  let enriched = 0;
  let failed = 0;

  for (let i = 0; i < candidates.length; i++) {
    const lead = candidates[i];
    const domain = extractDomain(lead.website);
    process.stdout.write(`[${i + 1}/${candidates.length}] ${lead.business}... `);

    // Try about page first (most reliable)
    let result = domain ? await tryFetchAboutPage(domain) : null;

    // Fallback to Google search
    if (!result) {
      result = await tryGoogleSearch(lead.business, lead.industry);
    }

    if (result && result.firstName) {
      // Update tracker
      const idx = data.leads.findIndex(l => l.business === lead.business);
      if (idx !== -1) {
        data.leads[idx].contact = result.firstName;
        data.leads[idx].free_enriched = {
          date: new Date().toISOString(),
          fullName: result.fullName,
          source: result.source,
        };
        enriched++;
        console.log(`FOUND: ${result.fullName} (${result.source})`);
      }
    } else {
      failed++;
      const idx = data.leads.findIndex(l => l.business === lead.business);
      if (idx !== -1) data.leads[idx].free_enrich_failed_at = new Date().toISOString();
      console.log('no name found');
    }

    await new Promise(r => setTimeout(r, 500)); // Be polite
  }

  if (enriched > 0 || failed > 0) {
    const backup = TRACKER_PATH + '.pre-free-enrich-backup';
    fs.copyFileSync(TRACKER_PATH, backup);
    fs.writeFileSync(TRACKER_PATH, JSON.stringify(data, null, 2));
    log.ok(`Updated tracker. Backup: ${path.basename(backup)}`);
  }

  log.ok(`\nEnriched: ${enriched} | Not found: ${failed}`);
}

main().catch(e => { log.error(e.message); process.exit(1); });
