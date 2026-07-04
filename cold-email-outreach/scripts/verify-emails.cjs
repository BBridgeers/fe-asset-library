/**
 * EMAIL VERIFIER — MX record check before any outreach
 *
 * Run before EVERY batch send. No exceptions.
 *
 * Usage:
 *   node scripts/verify-emails.cjs                    — verify all pipeline emails
 *   node scripts/verify-emails.cjs --file leads.json  — verify emails from a file
 *   node scripts/verify-emails.cjs --email test@x.com — verify single email
 */

const dns = require('dns');
const fs = require('fs');
const path = require('path');

const TRACKER = path.join(__dirname, 'outreach-tracker.json');
const RESULTS_FILE = path.join(__dirname, 'email-verification-results.json');

function checkMX(domain) {
  return new Promise((resolve) => {
    dns.resolveMx(domain, (err, addresses) => {
      if (err || !addresses || addresses.length === 0) {
        resolve({ valid: false, mx: null, error: err?.code || 'NO_MX' });
      } else {
        resolve({ valid: true, mx: addresses[0].exchange, priority: addresses[0].priority });
      }
    });
  });
}

async function verifyEmail(email) {
  if (!email || !email.includes('@')) return { email, valid: false, reason: 'INVALID_FORMAT' };
  const domain = email.split('@')[1].toLowerCase();
  const result = await checkMX(domain);
  return { email, domain, ...result, checkedAt: new Date().toISOString() };
}

async function main() {
  const args = process.argv.slice(2);

  // Single email check
  const emailIdx = args.indexOf('--email');
  if (emailIdx > -1) {
    const email = args[emailIdx + 1];
    const result = await verifyEmail(email);
    console.log(result.valid ? `✅ VALID: ${email} → ${result.mx}` : `❌ INVALID: ${email} — ${result.error || result.reason}`);
    return;
  }

  // File check
  const fileIdx = args.indexOf('--file');
  let emails = [];

  if (fileIdx > -1) {
    const filePath = path.resolve(args[fileIdx + 1]);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (Array.isArray(data)) emails = data.map(l => l.email).filter(Boolean);
    else if (data.leads) emails = data.leads.map(l => l.email).filter(Boolean);
  } else {
    // Default: verify all pipeline emails
    if (fs.existsSync(TRACKER)) {
      const tracker = JSON.parse(fs.readFileSync(TRACKER, 'utf8'));
      emails = tracker.leads.map(l => l.email).filter(Boolean);
    }
  }

  if (emails.length === 0) {
    console.log('No emails to verify.');
    return;
  }

  // Dedupe
  emails = [...new Set(emails.map(e => e.toLowerCase()))];

  console.log(`\nVerifying ${emails.length} emails...\n`);

  const results = { valid: [], invalid: [], checked: new Date().toISOString() };

  for (const email of emails) {
    const result = await verifyEmail(email);
    if (result.valid) {
      results.valid.push(result);
      console.log(`  ✅ ${email} → ${result.mx}`);
    } else {
      results.invalid.push(result);
      console.log(`  ❌ ${email} — ${result.error || result.reason}`);
    }
  }

  console.log(`\n${'='.repeat(50)}`);
  console.log(`  VALID:   ${results.valid.length}`);
  console.log(`  INVALID: ${results.invalid.length}`);
  console.log(`  TOTAL:   ${emails.length}`);
  console.log(`${'='.repeat(50)}`);

  if (results.invalid.length > 0) {
    console.log(`\n⚠️  INVALID EMAILS (DO NOT SEND):`);
    results.invalid.forEach(r => console.log(`  ❌ ${r.email} — ${r.error || r.reason}`));
    console.log(`\nThese leads should be contacted by PHONE ONLY.`);
  }

  // Save results
  fs.writeFileSync(RESULTS_FILE, JSON.stringify(results, null, 2));
  console.log(`\nResults saved to email-verification-results.json`);
}

main().catch(console.error);
