#!/usr/bin/env node
/*
 scripts/fetch-repo-metadata.js

 Fetches metadata for each repo listed in docs/repos-manifest.csv and writes
 an enriched CSV to docs/repos-manifest.enriched.csv with additional columns:
   gh_stars,gh_last_pushed,npm_name,npm_weekly_downloads,bundle_min_kb,bundle_gzip_kb,
   peer_react,peer_next,react_compat,next_compat,maintenance_pass,ssr_inferred

 Usage:
   GITHUB_TOKEN=ghp_xxx node scripts/fetch-repo-metadata.js

 Notes:
 - Requires Node 18+ (global fetch available).
 - Uses GitHub REST API to fetch repo metadata and package.json (if present).
 - Uses npm registry downloads API to fetch last-week downloads for detected npm package name.
 - Uses Bundlephobia public API to get minified + gzipped size estimates.
 - Best-effort SSR inference based on package.json keywords and repo topics.
 - Respects simple rate-limiting with delay between requests to avoid hitting low-rate limits.
*/

const fs = require('fs');
const path = require('path');

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';
const CSV_IN = path.resolve(__dirname, '../docs/repos-manifest.csv');
const CSV_OUT = path.resolve(__dirname, '../docs/repos-manifest.enriched.csv');

if (!fs.existsSync(CSV_IN)) {
  console.error('Input manifest not found at', CSV_IN);
  process.exit(1);
}

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

async function ghFetch(endpoint, opts = {}) {
  const headers = Object.assign({}, opts.headers || {});
  if (GITHUB_TOKEN) headers['Authorization'] = `token ${GITHUB_TOKEN}`;
  headers['User-Agent'] = headers['User-Agent'] || 'fetch-repo-metadata-script';
  const res = await fetch(`https://api.github.com${endpoint}`, { ...opts, headers });
  if (res.status === 404) return null;
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub API ${endpoint} failed: ${res.status} ${res.statusText} - ${text}`);
  }
  return res.json();
}

async function fetchPackageJson(owner, repo) {
  // Use contents API to fetch package.json (base64)
  try {
    const r = await ghFetch(`/repos/${owner}/${repo}/contents/package.json`);
    if (!r) return null;
    if (r.content && r.encoding === 'base64') {
      const json = Buffer.from(r.content, 'base64').toString('utf8');
      return JSON.parse(json);
    }
  } catch (err) {
    // ignore package.json errors
    return null;
  }
  return null;
}

function parseCSV(content) {
  // simple CSV parser supporting quoted fields and commas inside quoted fields
  const lines = content.split(/\r?\n/);
  const rows = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (i === 0 && line.toLowerCase().includes('owner_repo')) continue; // skip header handling here
    if (!line || /^\s*$/.test(line)) continue;
    const cols = [];
    let cur = '';
    let inQuotes = false;
    for (let j = 0; j < line.length; j++) {
      const ch = line[j];
      if (ch === '"') {
        if (inQuotes && line[j+1] === '"') { cur += '"'; j++; continue; }
        inQuotes = !inQuotes; continue;
      }
      if (ch === ',' && !inQuotes) { cols.push(cur); cur = ''; continue; }
      cur += ch;
    }
    cols.push(cur);
    rows.push(cols.map(x => x.trim()));
  }
  return rows;
}

function csvEscapeCell(s) {
  if (s == null) return '';
  const str = String(s);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function stringifyCSV(headerCols, rows) {
  const header = headerCols.join(',') + '\n';
  const lines = rows.map(r => r.map(csvEscapeCell).join(','));
  return header + lines.join('\n') + '\n';
}

function semverMajorFromRange(range) {
  if (!range) return null;
  // crude extract first number occurrence
  const m = range.match(/(\d+)(?:\.\d+)?(?:\.\d+)?/);
  if (m) return parseInt(m[1], 10);
  return null;
}

async function getNpmDownloads(pkgName) {
  try {
    const url = `https://api.npmjs.org/downloads/point/last-week/${encodeURIComponent(pkgName)}`;
    const res = await fetch(url, { headers: { 'user-agent': 'node-fetch' } });
    if (!res.ok) return null;
    const j = await res.json();
    return j.downloads || 0;
  } catch (err) {
    return null;
  }
}

async function getBundlephobiaSize(pkgName) {
  // Bundlephobia has an official endpoint: /api/size?package=<pkg>
  try {
    const url = `https://bundlephobia.com/api/size?package=${encodeURIComponent(pkgName)}`;
    const res = await fetch(url, { headers: { 'user-agent': 'node-fetch' } });
    if (!res.ok) return null;
    const j = await res.json();
    // j has { size, gzip, ... } where size is minified bytes
    return {
      min: j.size ? (j.size / 1024).toFixed(2) : null,
      gzip: j.gzip ? (j.gzip / 1024).toFixed(2) : null
    };
  } catch (err) {
    return null;
  }
}

function inferSsrFromPackageJson(pkgJson, repoMeta) {
  // Heuristic: keywords containing 'ssr', 'server', 'node' OR bundle targets include 'module'/'exports' indicating ESM/Node support
  try {
    const keywords = (pkgJson && pkgJson.keywords) || [];
    if (Array.isArray(keywords)) {
      for (const k of keywords) {
        const kk = String(k).toLowerCase();
        if (kk.includes('ssr') || kk.includes('server') || kk.includes('node')) return 'yes';
      }
    }
    const fields = [];
    if (pkgJson && pkgJson.exports) fields.push('exports');
    if (pkgJson && pkgJson.main) fields.push('main');
    if (pkgJson && pkgJson.module) fields.push('module');
    if (fields.length > 0) return 'yes';
    // fallback: check repo topics for server/ssr
    if (repoMeta && Array.isArray(repoMeta.topics)) {
      for (const t of repoMeta.topics) {
        const tt = String(t).toLowerCase();
        if (tt.includes('ssr') || tt.includes('server') || tt.includes('node')) return 'yes';
      }
    }
  } catch (err) {
    // ignore
  }
  return 'unknown';
}

async function process() {
  const content = fs.readFileSync(CSV_IN, 'utf8');
  const allLines = content.split(/\r?\n/);
  const headerLine = allLines.find(line => /owner_repo/i.test(line));
  const rows = parseCSV(content);

  const outRows = [];
  // header for enriched CSV
  const headerCols = [
    'owner_repo','category','lifecycle','priority','stars','last_pushed','ssr_safe','bundle_class','one_line_rationale',
    // enriched
    'gh_stars','gh_last_pushed','npm_name','npm_weekly_downloads','bundle_min_kb','bundle_gzip_kb','peer_react','peer_next','react_compat','next_compat','maintenance_pass','ssr_inferred'
  ];

  console.log(`Processing ${rows.length} rows from ${CSV_IN} ...`);
  let idx = 0;
  for (const cols of rows) {
    idx++;
    // Reconstruct fields robustly: if there are more than 9 columns, assume the last columns are part of rationale
    const expected = 9;
    let fields = cols.slice(0, expected);
    if (cols.length > expected) {
      // merge extras into last field
      const rest = cols.slice(expected - 1).join(',');
      fields = cols.slice(0, expected - 1).concat([rest]);
    }
    const [owner_repo, category, lifecycle, priority, stars, last_pushed, ssr_safe, bundle_class, rationale] = fields;
    const [owner, repo] = owner_repo.split('/');

    console.log(`[${idx}/${rows.length}] ${owner_repo}`);

    // default enriched values
    let gh_stars = '';
    let gh_last_pushed = '';
    let npm_name = '';
    let npm_weekly_downloads = '';
    let bundle_min_kb = '';
    let bundle_gzip_kb = '';
    let peer_react = '';
    let peer_next = '';
    let react_compat = '';
    let next_compat = '';
    let maintenance_pass = '';
    let ssr_inferred = '';

    try {
      // 1) fetch repo metadata
      const repoMeta = await ghFetch(`/repos/${owner}/${repo}`);
      if (repoMeta) {
        gh_stars = repoMeta.stargazers_count || '';
        gh_last_pushed = repoMeta.pushed_at || repoMeta.updated_at || '';
        // maintenance: last push within 6 months
        if (gh_last_pushed) {
          const last = new Date(gh_last_pushed);
          const sixMonthsAgo = new Date(); sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
          maintenance_pass = last >= sixMonthsAgo ? 'yes' : 'no';
        } else {
          maintenance_pass = 'unknown';
        }
      }

      // small delay to avoid hitting low rate limit
      await sleep(200);

      // 2) fetch package.json from repo (if present)
      const pkg = await fetchPackageJson(owner, repo);
      if (pkg) {
        // package.json name (npm package name)
        npm_name = pkg.name || '';
        if (pkg.peerDependencies) {
          peer_react = pkg.peerDependencies.react || '';
          peer_next = pkg.peerDependencies.next || pkg.peerDependencies['next'] || '';
          // infer compat (crude)
          const reactMajor = semverMajorFromRange(peer_react);
          const nextMajor = semverMajorFromRange(peer_next);
          react_compat = (peer_react === '' || reactMajor === null) ? 'unknown' : (reactMajor >= 19 ? 'pass' : 'fail');
          next_compat = (peer_next === '' || nextMajor === null) ? 'unknown' : (nextMajor >= 15 ? 'pass' : 'fail');
        }
        ssr_inferred = inferSsrFromPackageJson(pkg, null);
      }

      // 3) if we have npm_name, fetch npm downloads and bundlephobia
      if (npm_name) {
        await sleep(200);
        const downloads = await getNpmDownloads(npm_name);
        npm_weekly_downloads = downloads != null ? String(downloads) : '';
        await sleep(200);
        const sizes = await getBundlephobiaSize(npm_name);
        if (sizes) {
          bundle_min_kb = sizes.min || '';
          bundle_gzip_kb = sizes.gzip || '';
        }
      }

      // If we couldn't find package.json, try to infer npm package name from repo name
      if (!npm_name) {
        const guess = repo; // naive guess
        await sleep(200);
        const downloads = await getNpmDownloads(guess);
        if (downloads) {
          npm_name = guess;
          npm_weekly_downloads = String(downloads);
          const sizes = await getBundlephobiaSize(guess);
          if (sizes) { bundle_min_kb = sizes.min || ''; bundle_gzip_kb = sizes.gzip || ''; }
        }
      }

    } catch (err) {
      console.error(`Error processing ${owner_repo}:`, err.message || err);
    }

    const out = [owner_repo, category, lifecycle, priority, stars, last_pushed, ssr_safe, bundle_class, rationale,
                 gh_stars, gh_last_pushed, npm_name, npm_weekly_downloads, bundle_min_kb, bundle_gzip_kb,
                 peer_react, peer_next, react_compat, next_compat, maintenance_pass, ssr_inferred];
    outRows.push(out);

    // short pause between repos to be polite
    await sleep(150);
  }

  // write enriched CSV
  const csvOut = stringifyCSV(headerCols, outRows);
  fs.writeFileSync(CSV_OUT, csvOut, 'utf8');
  console.log('Wrote enriched manifest to', CSV_OUT);
}

process().catch(err => { console.error(err); process.exit(1); });
