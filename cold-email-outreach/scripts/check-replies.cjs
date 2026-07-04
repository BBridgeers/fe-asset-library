/**
 * REPLY & BOUNCE CHECKER
 *
 * Connects to Gmail via IMAP to check for replies to outreach emails.
 * Updates outreach-tracker.json with response status.
 *
 * Run: node scripts/check-replies.cjs
 *
 * Requires: GMAIL_APP_PASSWORD in .env
 * Uses IMAP to scan inbox for replies from contacted leads.
 */

const fs = require('fs');
const path = require('path');
const { logSoftFailure } = require('../lib/soft-failure.cjs');
let ImapFlow;
try { ImapFlow = require('imapflow').ImapFlow; } catch { ImapFlow = null; }

// Load .env
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [k, ...v] = line.split('=');
    if (k.trim() && !process.env[k.trim()]) process.env[k.trim()] = v.join('=').trim();
  }
}

const TRACKER = path.join(__dirname, 'outreach-tracker.json');
const SENT_LOG = path.join(__dirname, 'outreach-sent-log.json');
const MOCKUP_SENT_LOG = path.join(__dirname, 'mockup-sent-log.json');

function loadJSON(filepath) {
  try { return JSON.parse(fs.readFileSync(filepath, 'utf8')); }
  catch { return []; }
}

function saveJSON(filepath, data) {
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
}

// Check a single IMAP inbox for replies and bounces. Updates tracker in place.
async function checkSingleInbox(email, password) {
  let client;
  try {
    client = new ImapFlow({
      host: 'imap.gmail.com',
      port: 993,
      secure: true,
      auth: { user: email, pass: password },
      logger: false
    });

    await client.connect();
    console.log(`  Connected to ${email}\n`);

    const tracker = loadJSON(TRACKER);
    const sentLog = loadJSON(SENT_LOG);
    const mockupLog = loadJSON(MOCKUP_SENT_LOG);
    const allSent = [...sentLog, ...(Array.isArray(mockupLog) ? mockupLog : [])];
    const contactedEmails = new Set(allSent.filter(s => s.email).map(s => s.email.toLowerCase()));
    for (const lead of (tracker.leads || [])) {
      if (['in_sequence', 'bounced', 'responded'].includes(lead.status) && lead.email) {
        contactedEmails.add(lead.email.toLowerCase());
      }
    }

    const lock = await client.getMailboxLock('INBOX');
    let replies = 0, bounces = 0, bouncesTracked = 0;
    try {
      const since = new Date();
      since.setDate(since.getDate() - 7);
      const messages = client.fetch({ since }, { envelope: true, source: true });

      for await (const msg of messages) {
        if (!msg.envelope) continue;
        const from = msg.envelope.from?.[0]?.address?.toLowerCase() || '';
        const subject = msg.envelope.subject || '';

        if (contactedEmails.has(from)) {
          replies++;
          const lead = (tracker.leads || []).find(l => l.email.toLowerCase() === from);
          if (lead && lead.status === 'in_sequence') {
            lead.response = 'replied';
            lead.status = 'responded';
            lead.notes = (lead.notes || '') + ` | Reply received ${new Date().toISOString().split('T')[0]}: "${subject}"`;
            console.log(`  REPLY: ${lead.business} (${from}) — "${subject}"`);
          }
        }

        if (subject.match(/undeliver|bounce|failure|rejected|returned/i) && contactedEmails.size > 0) {
          bounces++;
          const rawSource = msg.source ? msg.source.toString('utf8') : '';
          const candidates = [];
          const finalRecip = rawSource.match(/Final-Recipient:\s*rfc822;\s*<?([^\s<>\r\n]+)/gi);
          if (finalRecip) finalRecip.forEach(m => {
            const e = m.replace(/Final-Recipient:\s*rfc822;\s*<?/i, '').replace(/>$/, '').trim();
            if (e.includes('@')) candidates.push(e);
          });
          const xOrigTo = rawSource.match(/X-Original-To:\s*<?([^\s<>\r\n,]+)/gi);
          if (xOrigTo) xOrigTo.forEach(m => {
            const e = m.replace(/X-Original-To:\s*<?/i, '').replace(/>$/, '').trim();
            if (e.includes('@')) candidates.push(e);
          });
          const regexMatches = (subject + ' ' + rawSource).match(/[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
          candidates.push(...regexMatches);

          const systemAddrs = ['mailer-daemon', 'postmaster', 'noreply', 'no-reply'];
          const uniqueEmails = [...new Set(candidates.map(e => e.replace(/[<>]/g, '').toLowerCase()))]
            .filter(e => !systemAddrs.some(s => e.startsWith(s + '@')));

          let bounceReason = '';
          const diagMatch = rawSource.match(/Diagnostic-Code:\s*smtp;\s*(.+)/i);
          if (diagMatch) bounceReason = diagMatch[1].trim().slice(0, 120);
          if (!bounceReason) {
            const statusMatch = rawSource.match(/Status:\s*(\d\.\d+\.\d+)/);
            if (statusMatch) bounceReason = `DSN ${statusMatch[1]}`;
          }
          if (!bounceReason) {
            const smtpMatch = rawSource.match(/(?:550|553|554|452|421)[- ].{10,80}/);
            if (smtpMatch) bounceReason = smtpMatch[0].trim();
          }

          let matched = false;
          for (const normalized of uniqueEmails) {
            if (contactedEmails.has(normalized)) {
              const lead = (tracker.leads || []).find(l => l.email.toLowerCase() === normalized);
              if (lead && lead.status !== 'bounced') {
                lead.status = 'bounced';
                const reasonStr = bounceReason ? ` (${bounceReason})` : '';
                lead.notes = (lead.notes || '') + ` | Bounced ${new Date().toISOString().split('T')[0]}${reasonStr}`;
                lead.bounceReason = bounceReason || 'unknown';
                console.log(`  BOUNCE: ${lead.business} (${normalized})${reasonStr}`);
                bouncesTracked++;
                matched = true;
                break;
              } else if (lead && lead.status === 'bounced') {
                matched = true;
                break;
              }
            }
          }
          if (!matched) {
            const extractedStr = uniqueEmails.slice(0, 3).join(', ') || 'none extracted';
            console.log(`  BOUNCE (unmatched): subject="${subject.slice(0, 80)}" emails=[${extractedStr}]`);
          }
        }
      }

      saveJSON(TRACKER, tracker);
      console.log(`\n  ${email} results: ${replies} replies, ${bounces} bounces (${bouncesTracked} tracked)`);
      return { replies, bounces, bouncesTracked };
    } finally {
      lock.release();
    }
  } catch (e) {
    console.log(`  IMAP error for ${email}: ${e.message}`);
    return { replies: 0, bounces: 0, bouncesTracked: 0 };
  } finally {
    if (client) try { await client.logout(); } catch (e) {
      // SM-542 (2026-04-29): NoConnection on logout means the IMAP session
      // already tore down before cleanup ran (e.g. error-path disconnect).
      // It's benign — pollutes soft-failures.jsonl without actionable signal.
      // Same pattern as SM-196's ENOENT filter on pc-cleanup.
      if (e.code !== 'NoConnection') logSoftFailure('scripts/check-replies.cjs:159', e);
    }
  }
}

async function checkWithIMAP() {
  const workspaceEmail = process.env.FLUX_EMAIL || '';
  const workspacePassword = process.env.FLUX_EMAIL_PASSWORD || '';
  const gmailEmail = process.env.GMAIL_USER || 'your-personal@gmail.com';
  const gmailPassword = process.env.GMAIL_APP_PASSWORD || '';

  if (!ImapFlow) {
    console.log('  imapflow not installed. Using fallback method.\n');
    return checkFallback();
  }

  // Determine which inboxes to check
  const inboxes = [];
  if (gmailPassword && gmailEmail) {
    inboxes.push({ email: gmailEmail, password: gmailPassword, label: 'Gmail (active sender)' });
  }
  if (workspacePassword && workspaceEmail && workspaceEmail !== gmailEmail) {
    inboxes.push({ email: workspaceEmail, password: workspacePassword, label: 'Workspace' });
  }

  if (inboxes.length === 0) {
    console.log('  No inbox credentials configured. Using fallback method.\n');
    return checkFallback();
  }

  let totalReplies = 0;
  for (const inbox of inboxes) {
    console.log(`\n  Checking ${inbox.label} (${inbox.email})...`);
    const result = await checkSingleInbox(inbox.email, inbox.password);
    totalReplies += result.replies;
  }

  // Auto-respond to replies
  if (totalReplies > 0) {
    console.log('\n  Triggering auto-response for new replies...');
    try {
      const { execSync } = require('child_process');
      execSync(`node "${path.join(__dirname, 'handle-replies.cjs')}"`, {
        cwd: __dirname, timeout: 60000, stdio: 'inherit'
      });
    } catch (e) {
      console.log(`  Auto-response failed: ${e.message}`);
    }
  }
}

function checkFallback() {
  // Fallback: scan outreach-tracker for leads that should have follow-ups
  const tracker = loadJSON(TRACKER);
  const leads = tracker.leads || tracker;
  const sentLog = loadJSON(SENT_LOG);
  const today = new Date();

  console.log('  OUTREACH REPLY STATUS (manual check needed)');
  console.log('  ' + '='.repeat(50));

  const needsFollowUp = [];
  const needsCall = [];
  let inSequence = 0;

  for (const lead of leads) {
    if (lead.status !== 'in_sequence') continue;
    inSequence++;

    const start = new Date(lead.sequence_start);
    const daysSince = Math.floor((today - start) / 86400000);

    // Day 3: Email 2 follow-up
    if (daysSince >= 3 && !lead.emails_sent.includes(2)) {
      needsFollowUp.push({ ...lead, action: 'Email 2 (Day 3 follow-up)', daysSince });
    }
    // Day 7: Email 3 follow-up
    else if (daysSince >= 7 && !lead.emails_sent.includes(3)) {
      needsFollowUp.push({ ...lead, action: 'Email 3 (Day 7 follow-up)', daysSince });
    }
    // Day 10: Phone call
    if (daysSince >= 10 && !lead.called && lead.phone) {
      needsCall.push({ ...lead, daysSince });
    }
  }

  console.log(`\n  Active sequences: ${inSequence}`);
  console.log(`  Need follow-up email: ${needsFollowUp.length}`);
  console.log(`  Need phone call: ${needsCall.length}`);

  if (needsFollowUp.length > 0) {
    console.log(`\n  FOLLOW-UP EMAILS DUE:`);
    needsFollowUp.forEach(l => {
      console.log(`    ${l.business} (${l.industry}) — ${l.email} — ${l.action} (Day ${l.daysSince})`);
    });
  }

  if (needsCall.length > 0) {
    console.log(`\n  PHONE CALLS DUE:`);
    needsCall.forEach(l => {
      console.log(`    ${l.business} — ${l.phone} (Day ${l.daysSince})`);
    });
  }

  // Summary of all leads by status
  const statuses = {};
  for (const lead of leads) {
    statuses[lead.status] = (statuses[lead.status] || 0) + 1;
  }
  console.log(`\n  PIPELINE SUMMARY:`);
  Object.entries(statuses).forEach(([status, count]) => {
    console.log(`    ${status}: ${count}`);
  });

  console.log(`\n  To check for actual replies:`);
  console.log(`    1. Check your-personal@gmail.com inbox manually`);
  console.log(`    2. Install imapflow: npm install imapflow`);
  console.log(`    3. Re-run this script for automatic detection`);
  console.log('  ' + '='.repeat(50) + '\n');
}

// Run
checkWithIMAP().catch(console.error);
