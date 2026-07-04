#!/usr/bin/env node
/**
 * FLUX MOCKUP HOSTING — Deploy all mockups to Netlify via Deploy API
 * Uses atomic deploys (SHA1 digests + file upload) — the correct approach.
 *
 * Run: node scripts/host-mockups.cjs
 * Dry run: node scripts/host-mockups.cjs --dry-run
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const https = require('https');

const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [k, ...v] = line.split('=');
    if (k.trim() && !process.env[k.trim()]) process.env[k.trim()] = v.join('=').trim();
  }
}

const NETLIFY_TOKEN = process.env.NETLIFY_TOKEN;
const NETLIFY_SITE_ID = process.env.NETLIFY_SITE_ID;
const MOCKUP_DIR = path.join(os.homedir(), 'OneDrive', 'Desktop', 'mockups');
const URL_REGISTRY = path.join(__dirname, 'mockup-urls.json');

function log(...args) { console.log('  ', ...args); }
function error(...args) { console.error('  ❌', ...args); }

function sha1(content) {
  return crypto.createHash('sha1').update(content).digest('hex');
}

function netlifyRequest(method, apiPath, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const options = {
      hostname: 'api.netlify.com',
      path: apiPath,
      method,
      headers: {
        'Authorization': `Bearer ${NETLIFY_TOKEN}`,
        'Content-Type': 'application/json',
        ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {})
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try { resolve(JSON.parse(data)); }
          catch { resolve(data); }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${data.slice(0, 200)}`));
        }
      });
    });

    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

function netlifyUploadFile(deployId, filePath, content) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.netlify.com',
      path: `/api/v1/deploys/${deployId}/files${filePath}`,
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${NETLIFY_TOKEN}`,
        'Content-Type': 'application/octet-stream',
        'Content-Length': Buffer.byteLength(content)
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(true);
        } else {
          reject(new Error(`Upload HTTP ${res.statusCode}: ${data.slice(0, 200)}`));
        }
      });
    });

    req.on('error', reject);
    req.write(content);
    req.end();
  });
}

async function main() {
  const isDryRun = process.argv.includes('--dry-run');

  if (!NETLIFY_TOKEN) { error('NETLIFY_TOKEN not in .env'); process.exit(1); }
  if (!NETLIFY_SITE_ID) { error('NETLIFY_SITE_ID not in .env'); process.exit(1); }

  if (!fs.existsSync(MOCKUP_DIR)) {
    error('Mockups dir not found:', MOCKUP_DIR);
    process.exit(1);
  }

  const mockupFiles = fs.readdirSync(MOCKUP_DIR).filter(f => f.endsWith('.html')).sort();
  if (mockupFiles.length === 0) { error('No .html mockups found'); process.exit(1); }

  log(`Found ${mockupFiles.length} mockups in ${MOCKUP_DIR}`);

  // Build index.html — simple directory listing
  const indexHtml = `<!DOCTYPE html><html><head><title>YourAgency Mockups</title>
<style>body{font-family:system-ui;max-width:800px;margin:2rem auto;padding:0 1rem}
a{display:block;padding:4px 0;color:#0066cc}</style></head>
<body><h1>Your Agency — Website Previews</h1>
<p>${mockupFiles.length} custom mockups</p>
${mockupFiles.map(f => `<a href="/${f}">${f.replace('.html','').replace(/-/g,' ')}</a>`).join('\n')}
</body></html>`;

  // Step 1: Build file digest map (SHA1 of each file)
  log('Computing file digests...');
  const files = {};
  const fileContents = {};

  // Add netlify.toml for pretty URLs (serves /foo.html at /foo)
  const netlifyToml = `[build]\n  publish = "."\n\n[[headers]]\n  for = "/*"\n  [headers.values]\n    X-Frame-Options = "SAMEORIGIN"\n\n# Pretty URLs: /slug serves /slug.html\n`;
  files['/netlify.toml'] = sha1(netlifyToml);
  fileContents['/netlify.toml'] = netlifyToml;

  // Add _redirects for clean URLs fallback
  const redirects = mockupFiles.map(f => {
    const slug = f.replace('.html', '');
    return `/${slug}  /${f}  200`;
  }).join('\n');
  files['/_redirects'] = sha1(redirects);
  fileContents['/_redirects'] = redirects;

  // Add index
  files['/index.html'] = sha1(indexHtml);
  fileContents['/index.html'] = indexHtml;

  for (const f of mockupFiles) {
    const content = fs.readFileSync(path.join(MOCKUP_DIR, f));
    const filePath = `/${f}`;
    files[filePath] = sha1(content);
    fileContents[filePath] = content;
  }

  log(`${Object.keys(files).length} files hashed (${mockupFiles.length} mockups + index)`);

  if (isDryRun) {
    log('[DRY RUN] Would deploy to youragency-mockups.netlify.app');
    log(`Files: ${Object.keys(files).length}`);
    const totalSize = Object.values(fileContents).reduce((s, c) => s + (c.length || c.byteLength || 0), 0);
    log(`Total size: ${(totalSize / 1024 / 1024).toFixed(1)} MB`);
    return;
  }

  // Step 2: Create deploy with file digests
  log('Creating Netlify deploy...');
  const deploy = await netlifyRequest('POST', `/api/v1/sites/${NETLIFY_SITE_ID}/deploys`, { files });

  const deployId = deploy.id;
  const required = deploy.required || [];
  log(`Deploy ${deployId} created. ${required.length} files need upload (${Object.keys(files).length - required.length} already cached).`);

  // Step 3: Upload required files
  if (required.length > 0) {
    // Map SHA1 back to file paths
    const sha1ToPath = {};
    for (const [filePath, hash] of Object.entries(files)) {
      sha1ToPath[hash] = filePath;
    }

    let uploaded = 0;
    const total = required.length;
    const BATCH_SIZE = 10;

    for (let i = 0; i < required.length; i += BATCH_SIZE) {
      const batch = required.slice(i, i + BATCH_SIZE);
      await Promise.all(batch.map(async (sha) => {
        const filePath = sha1ToPath[sha];
        if (!filePath) {
          error(`No file for SHA ${sha}`);
          return;
        }
        try {
          await netlifyUploadFile(deployId, filePath, fileContents[filePath]);
          uploaded++;
          if (uploaded % 50 === 0 || uploaded === total) {
            log(`Uploaded ${uploaded}/${total}`);
          }
        } catch (e) {
          error(`Failed ${filePath}: ${e.message}`);
        }
      }));
    }

    log(`Upload complete: ${uploaded}/${total} files`);
  }

  // Step 4: Update URL registry
  const urlRegistry = {};
  for (const f of mockupFiles) {
    const slug = f.replace('.html', '');
    urlRegistry[slug] = {
      url: `https://youragency-mockups.netlify.app/${slug}`,
      name: slug.replace(/-/g, ' '),
      file: f
    };
  }
  fs.writeFileSync(URL_REGISTRY, JSON.stringify(urlRegistry, null, 2));

  log(`\n✅ Deploy complete: https://youragency-mockups.netlify.app`);
  log(`${mockupFiles.length} mockups live. URL registry updated.`);
}

main().catch(e => { error(e.message); process.exit(1); });
