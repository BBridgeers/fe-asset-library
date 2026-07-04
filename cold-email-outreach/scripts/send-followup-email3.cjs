/**
 * FLUX COLD OUTREACH — Email 3 (Day 7 value-forward follow-up)
 * Run: node scripts/send-followup-email3.cjs
 * Dry run: node scripts/send-followup-email3.cjs --dry-run
 *
 * Sends to leads with Email 1+2 sent, no Email 3, 7+ days in, still in_sequence.
 *
 * Strategy shift: Email 1+2 asked leads to reply to get value (0% reply rate).
 * Email 3 GIVES the competitive insight for free in the body. No reply gate.
 * The value itself becomes proof of competence.
 */

const { verifyBeforeSend } = require('./email-guard.cjs');
const { checkSenderDNS, shouldUseGmail, getSenderEmail, hasResendFallback, getResendTransport, getTransport, canSend, logSendCount } = require('../lib/email.cjs');
const { buildEmail3, getMockupUrl, checkMockupUrl } = require('../lib/outreach.cjs');
const fs = require('fs');
const path = require('path');

const GENERIC_PREFIXES = ['info@','info.','admin@','support@','contact@','contactus@','sales@','office@','hello@','hi@','mail@','jobs@','messages@','serviceteam@','service@','noreply@','no-reply@','billing@','help@','team@','webmaster@','inquiries@','feedback@','booking@','reservations@','orders@','customerservice@'];
const FAKE_DOMAINS = ['doe.com','mystore.com','example.com','test.com','astigmatic.com','localhost','mailinator.com','guerrillamail.com','ilovelucy.com'];

function isPersonalEmail(email) {
  if (!email) return false;
  const e = email.toLowerCase().trim();
  if (GENERIC_PREFIXES.some(p => e.startsWith(p))) return false;
  const domain = e.split('@')[1];
  if (!domain || FAKE_DOMAINS.includes(domain)) return false;
  return true;
}

const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [k, ...v] = line.split('=');
    if (k.trim() && !process.env[k.trim()]) process.env[k.trim()] = v.join('=').trim();
  }
}

const TRACKER = path.join(__dirname, 'outreach-tracker.json');

function loadTracker() {
  try { return JSON.parse(fs.readFileSync(TRACKER, 'utf8')); }
  catch { return { leads: [] }; }
}

function saveTracker(data) {
  fs.writeFileSync(TRACKER, JSON.stringify(data, null, 2));
}

async function main() {
  const isDryRun = process.argv.includes('--dry-run');

  // Pre-flight DNS check
  const dnsCheck = await checkSenderDNS();
  if (!dnsCheck.ok) {
    console.log('\n  DNS WARNING:');
    dnsCheck.warnings.forEach(w => console.log('  ', w));
    if (!isDryRun && !shouldUseGmail()) {
      console.log('\n  BLOCKING — Fix DNS or use --sender-gmail.\n');
      return;
    }
  }

  const data = loadTracker();
  const now = Date.now();
  let sent = 0;
  // Use global daily cap — prevents overage when multiple scripts run same day
  const dailyRemaining = canSend(1, { isFollowUp: true }).remaining;

  // Filter eligible leads
  const eligible = data.leads.filter(lead => {
    if (lead.status !== 'in_sequence') return false;
    if (lead.status === 'bounced') return false;           // never re-send to bounced
    if (lead.response) return false;                       // already replied — stop sequence
    if (lead.replied) return false;                        // replied flag
    if (lead.followup_stopped) return false;               // manual pause
    if (!lead.emails_sent || !lead.emails_sent.includes(1) || !lead.emails_sent.includes(2)) return false;
    if (lead.emails_sent.includes(3)) return false;
    if (!lead.email || !isPersonalEmail(lead.email)) return false;
    if (!lead.sequence_start) return false;
    const daysSinceStart = (now - new Date(lead.sequence_start).getTime()) / 86400000;
    return daysSinceStart >= 7;
  });

  // Priority: mockup leads > contact name > high-value industry > personal email provider
  function scoreLead(l) {
    let s = 0;
    if (l.mockup_sent) s += 10;
    if (l.contact) s += 4;
    if (['dental','hvac','auto','plumbing','roofing'].includes(l.industry)) s += 3;
    if (/@(gmail|yahoo|aol|hotmail|outlook)\.com$/i.test(l.email)) s += 2;
    return s;
  }
  eligible.sort((a, b) => scoreLead(b) - scoreLead(a));

  console.log(`${eligible.length} leads eligible for Email 3 (7+ days, Email 1+2 sent).`);

  if (eligible.length === 0) {
    console.log('No leads ready for Email 3 yet.');
    return;
  }

  for (const lead of eligible) {
    // Real-time cap check
    const liveRemaining = canSend(1, { isFollowUp: true }).remaining;
    if (!isDryRun && (sent >= dailyRemaining || liveRemaining <= 0)) {
      console.log(`Daily limit reached after ${sent}. Rest queued for tomorrow.`);
      break;
    }

    const mockupUrlCheck = getMockupUrl(lead.business);
    if (mockupUrlCheck) {
      const ok = await checkMockupUrl(mockupUrlCheck);
      if (!ok) { console.log(`[SKIP] ${lead.business} — mockup URL broken`); continue; }
    }

    const { subject, text, html } = buildEmail3(lead);

    if (isDryRun) {
      console.log(`[DRY RUN] Email 3 -> ${lead.email} (${lead.business})`);
      console.log(`  Subject: ${subject}`);
      sent++;
      continue;
    }

    try {
      const mxOk = await verifyBeforeSend(lead.email);
      if (!mxOk) { console.log('[SKIP] ' + lead.business + ' — no MX'); continue; }

      const senderAddr = getSenderEmail();
      const mailOpts = {
        from: `Your Name <${senderAddr}>`,
        to: lead.email,
        subject,
        text
      };
      if (html) mailOpts.html = html;

      let failoverVia = '';
      try {
        await getTransport().sendMail(mailOpts);
      } catch (smtpErr) {
        const is550 = smtpErr.message && (
          smtpErr.message.includes('550') ||
          smtpErr.message.includes('Daily user sending limit') ||
          smtpErr.responseCode === 550
        );
        if (!is550) throw smtpErr;

        let recovered = false;

        // Failover 1: Resend
        if (hasResendFallback()) {
          try {
            console.log(`  [FAILOVER] Gmail blocked -> Resend...`);
            const resendFrom = process.env.RESEND_FROM || process.env.FLUX_EMAIL || 'your@email.com';
            await getResendTransport().sendMail({ ...mailOpts, from: `Your Name <${resendFrom}>` });
            failoverVia = 'resend';
            recovered = true;
          } catch (resendErr) {
            console.log(`  [FAILOVER] Resend failed: ${resendErr.message.slice(0, 60)}`);
          }
        }

        // Failover 2: Personal Gmail
        if (!recovered && !shouldUseGmail() && process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
          const primary = (process.env.FLUX_EMAIL || '').toLowerCase();
          const personal = (process.env.GMAIL_USER || '').toLowerCase();
          if (primary && personal && primary !== personal) {
            try {
              console.log(`  [FAILOVER] Trying ${personal}...`);
              await getTransport(true).sendMail({ ...mailOpts, from: `Your Name <${personal}>` });
              failoverVia = 'personal-gmail';
              recovered = true;
            } catch (gmailErr) {
              console.log(`  [FAILOVER] Gmail failed: ${gmailErr.message.slice(0, 60)}`);
            }
          }
        }

        if (!recovered) throw smtpErr;
      }

      lead.emails_sent.push(3);
      lead.last_contacted = new Date().toISOString();
      logSendCount(1);
      const tag = failoverVia ? ` [${failoverVia}]` : '';
      console.log(`[SENT] Email 3 -> ${lead.business} (${lead.email})${tag}`);
      sent++;
    } catch (e) {
      console.log(`[ERROR] ${lead.business}: ${e.message}`);
    }

    // 3-6 min delay — real human pacing, protects sender reputation
    await new Promise(r => setTimeout(r, 180000 + Math.random() * 180000));
  }

  if (sent > 0) saveTracker(data);
  console.log(`\nEmail 3: ${sent} sent.`);
}

main().catch(console.error);
