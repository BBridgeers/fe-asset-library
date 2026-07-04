/**
 * FLUX COLD OUTREACH — Send personalized emails to YourCity leads
 *
 * Run: node scripts/send-cold-outreach.cjs
 * Preview: node scripts/send-cold-outreach.cjs --preview
 * Dry run: node scripts/send-cold-outreach.cjs --dry-run
 *
 * Sends Email 1 from the cold outreach sequence to leads.
 * Each email is personalized with the business name, industry, and gap.
 */

const nodemailer = require('nodemailer');
const { verifyBeforeSend } = require('./email-guard.cjs');

const fs = require('fs');
const path = require('path');

// Load .env
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [k, ...v] = line.split('=');
    if (k.trim() && !process.env[k.trim()]) process.env[k.trim()] = v.join('=').trim();
  }
}

const { getTransport, checkSenderDNS, getSenderEmail, canSend, logSendCount } = require('../lib/email.cjs');
const SENT_LOG = path.join(__dirname, 'outreach-sent-log.json');

function loadSentLog() {
  if (fs.existsSync(SENT_LOG)) {
    try { return JSON.parse(fs.readFileSync(SENT_LOG, 'utf8')); }
    catch { return []; }
  }
  return [];
}

function saveSentLog(log) {
  fs.writeFileSync(SENT_LOG, JSON.stringify(log, null, 2));
}

// Load leads from batch files (today + tomorrow + dated batches) + hardcoded array
function loadBatchLeads() {
  const batchFiles = ['today-send-batch.json', 'tomorrow-send-batch.json'];
  const batchLeads = [];

  // Also load dated batch files (e.g. april6-batch.json) if today >= batch date
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const datedBatches = fs.readdirSync(__dirname).filter(f => f.match(/^[a-z]+-?\d+-batch\.json$/i));
  for (const f of datedBatches) {
    const fp = path.join(__dirname, f);
    try {
      const batch = JSON.parse(fs.readFileSync(fp, 'utf8'));
      if (batch.batch_date && batch.batch_date <= today && batch.days) {
        // Find today's slice from the dated batch
        const todaySlice = batch.days.find(d => d.date === today);
        if (todaySlice && todaySlice.leads) batchLeads.push(...todaySlice.leads);
      }
    } catch { /* skip malformed */ }
  }

  for (const f of batchFiles) {
    const fp = path.join(__dirname, f);
    if (fs.existsSync(fp)) {
      try {
        const batch = JSON.parse(fs.readFileSync(fp, 'utf8'));
        if (Array.isArray(batch)) batchLeads.push(...batch);
      } catch { /* skip malformed */ }
    }
  }
  return batchLeads;
}

// H06 fix: Load untouched leads from outreach-tracker.json
// 68 of 93 tracker leads were unreachable before this fix
// Generic prefixes that hurt deliverability — personal emails only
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

function loadTrackerLeads() {
  const TRACKER = path.join(__dirname, 'outreach-tracker.json');
  if (!fs.existsSync(TRACKER)) return [];
  try {
    const tracker = JSON.parse(fs.readFileSync(TRACKER, 'utf8'));
    return (tracker.leads || []).filter(l => {
      const hasEmail = l.email && l.email.trim().length > 0;
      const isUntouched = !l.emails_sent || l.emails_sent.length === 0;
      if (l.status === 'bounced') return false;   // skip bounced
      if (l.response) return false;               // skip responded
      if (l.replied) return false;                // skip replied flag
      if (l.followup_stopped) return false;       // skip paused
      return hasEmail && isUntouched && isPersonalEmail(l.email);
    }).map(l => ({
      business: l.business || '',
      contact: '',
      email: l.email,
      industry: l.industry || 'local business',
      gap: l.gap || '',
      address: l.address || '',
      phone: l.phone || ''
    }));
  } catch { return []; }
}

// H06 fix: Sync sent emails back to outreach-tracker.json
function syncSentToTracker(email) {
  const TRACKER = path.join(__dirname, 'outreach-tracker.json');
  if (!fs.existsSync(TRACKER)) return;
  try {
    const tracker = JSON.parse(fs.readFileSync(TRACKER, 'utf8'));
    const lead = tracker.leads.find(l => l.email && l.email.toLowerCase() === email.toLowerCase());
    if (lead) {
      if (!lead.emails_sent) lead.emails_sent = [];
      if (!lead.emails_sent.includes(1)) lead.emails_sent.push(1);
      if (!lead.sequence_start) lead.sequence_start = new Date().toISOString().split('T')[0];
      lead.status = 'in_sequence';
      fs.writeFileSync(TRACKER, JSON.stringify(tracker, null, 2));
    }
  } catch { /* non-fatal */ }
}

// Leads with known emails — add more as you find them
const hardcodedLeads = [
  {
    business: "Affordable Dentistry",
    contact: "Dr. Sedki",
    email: "affordable_dentistry@yahoo.com",
    industry: "dental",
    gap: "doesn't have online booking or an active social media presence",
    address: "2217 Springwells St, YourCity"
  },
  {
    business: "YourCity Caring Dentistry",
    contact: "Dr. Hill",
    email: "examplelead-dental@gmail.com",
    industry: "dental",
    gap: "doesn't have an active Instagram or content strategy to attract new patients",
    address: "3031 W. Grand Blvd Suite 360, YourCity"
  },
  {
    business: "YourCity Auto Center",
    contact: "",
    email: "examplelead-auto@gmail.com",
    industry: "auto repair",
    gap: "doesn't have a strong online presence to compete with larger shops in the area",
    address: "6000 YourState Ave, YourCity"
  },
  {
    business: "Unique Auto Repair",
    contact: "",
    email: "uniqueauto30@gmail.com",
    industry: "auto repair",
    gap: "has been in business 35+ years but doesn't have a modern website or social media presence",
    address: "15327 Joy Rd, YourCity"
  },
  {
    business: "The Barber Shop",
    contact: "",
    email: "17643barber@gmail.com",
    industry: "barbershop",
    gap: "doesn't have a website or online booking — customers can only find you through Yelp",
    address: "17643 Grand River Ave, YourCity"
  },
  {
    business: "GreenMile Lawncare",
    contact: "",
    email: "greenmilelawncare101@gmail.com",
    industry: "landscaping",
    gap: "doesn't have a professional website to showcase your work and generate leads",
    address: "220 W Congress St, YourCity"
  },
  {
    business: "Meta Physica Wellness Center",
    contact: "",
    email: "metaphysicawellness@gmail.com",
    industry: "wellness & spa",
    gap: "could be reaching way more clients with AI-powered social media content from your amazing space",
    address: "1701 Trumbull Ste 3, YourCity"
  },
  {
    business: "Midtown Auto Pros",
    contact: "",
    email: "",  // Removed: info@ violates personal-email-only rule
    industry: "auto repair",
    gap: "doesn't have an active social media presence to attract the Midtown/Cass Corridor crowd",
    address: "3902 Cass Ave, YourCity"
  },
  {
    business: "Campus Auto Repair",
    contact: "",
    email: "campusautorepair@yahoo.com",
    industry: "auto repair",
    gap: "has been serving YourCity for 36 years but doesn't have social media content to show it",
    address: "2960 E Grand Blvd, YourCity"
  },
  {
    business: "JaysFades Hair & Nail Salon",
    contact: "Jay",
    email: "JaysFades@Yahoo.com",
    industry: "barbershop & salon",
    gap: "has a basic website but no modern online booking or AI-powered content to grow your client base",
    address: "17178 Livernois, YourCity"
  },
  // BATCH 2 — found via deeper search
  {
    business: "Allied Towing Services",
    contact: "",
    email: "",  // Removed: info@ violates personal-email-only rule
    industry: "towing",
    gap: "doesn't have a modern website or social media to compete with bigger towing companies in the area",
    address: "5241 E McNichols Rd, YourCity"
  },
  {
    business: "Bobby's TCB Towing",
    contact: "Bobby",
    email: "Bobbys_towing@yahoo.com",
    industry: "towing",
    gap: "doesn't have a professional website — customers can only find you through Yelp listings",
    address: "10401 Lyndon St, YourCity"
  },
  {
    business: "Ferguson Landscaping",
    contact: "John",
    email: "fergusonlandscaping18@gmail.com",
    industry: "landscaping",
    gap: "has a basic website but no content strategy or social media presence to generate leads year-round",
    address: "18210 Birchcrest Dr, YourCity"
  },
  {
    business: "Oasis Kitchen",
    contact: "",
    email: "oasiskitchendearborn@gmail.com",
    industry: "restaurant",
    gap: "specializes in Yemeni cuisine but doesn't have AI-powered social media content to reach more customers in Dearborn",
    address: "13210 YourState Ave, Dearborn"
  },
  {
    business: "Rotunda Cleaning Company",
    contact: "",
    email: "",  // Removed: info@ violates personal-email-only rule
    industry: "commercial cleaning",
    gap: "has been in business 65+ years but doesn't leverage social media or AI content to generate new commercial contracts",
    address: "28650 Northline Rd, Romulus"
  },
  {
    business: "Meta Physica Wellness Center",
    contact: "",
    email: "metaphysicawellness@gmail.com",
    industry: "wellness & spa",
    gap: "could be reaching way more clients with AI-powered social media content showcasing your space in Corktown",
    address: "1701 Trumbull Ste 3, YourCity"
  },
  {
    business: "YourCity Heating & Cooling Co",
    contact: "",
    email: "",
    industry: "HVAC",
    gap: "small father-son business since 2020 that could use a professional website and content to build trust and generate leads",
    address: "West Bloomfield Township, XX"
  },
];

// Use lib/outreach.cjs for consistent templates with industry-specific subjects + hooks
const { buildEmail1: buildEmailLib } = require('../lib/outreach.cjs');
function buildEmail(lead) {
  return buildEmailLib(lead);
}

async function main() {
  const isDryRun = process.argv.includes('--dry-run');
  const isPreview = process.argv.includes('--preview');

  // Pre-flight: check DNS deliverability (auto-enables Gmail fallback if SPF missing)
  const dnsCheck = await checkSenderDNS();
  if (!dnsCheck.ok) {
    console.log('\n  ⚠️  DELIVERABILITY WARNING — DNS records missing:');
    dnsCheck.warnings.forEach(w => console.log('  ⚠️ ', w));
    if (!isDryRun && !isPreview) {
      const { shouldUseGmail } = require('../lib/email.cjs');
      if (!shouldUseGmail()) {
        console.log('\n  🛑 BLOCKING SEND — Fix DNS before sending. All emails will go to spam.');
        console.log('  Run with --sender-gmail to use Gmail fallback, or --dry-run to preview.\n');
        return;
      }
      console.log('  Using Gmail fallback: ' + getSenderEmail() + '\n');
    }
  }

  const sentLog = loadSentLog();

  // Merge hardcoded + batch + tracker leads, dedupe by email
  // H06: tracker leads added — 68 previously unreachable leads now accessible
  const batchLeads = loadBatchLeads();
  const trackerLeads = loadTrackerLeads();
  const seen = new Set();
  const leads = [];
  // Priority: hardcoded (has gap) > batch > tracker (may lack gap, uses fallback)
  for (const l of [...hardcodedLeads, ...batchLeads, ...trackerLeads]) {
    if (l.email && !seen.has(l.email.toLowerCase())) {
      seen.add(l.email.toLowerCase());
      leads.push(l);
    }
  }
  console.log(`Lead sources: ${hardcodedLeads.filter(l=>l.email).length} hardcoded, ${batchLeads.length} batch, ${trackerLeads.length} tracker → ${leads.length} unique`);

  const toSend = leads.filter(l => {
    return l.email && !sentLog.find(s => s.email === l.email);
  });

  if (isPreview) {
    console.log(`\\n${toSend.length} emails ready to send:\\n`);
    toSend.forEach((l, i) => {
      const { subject, text } = buildEmail(l);
      console.log(`--- Email ${i + 1} ---`);
      console.log(`To: ${l.email}`);
      console.log(`Subject: ${subject}`);
      console.log(text);
      console.log('');
    });
    return;
  }

  if (toSend.length === 0) {
    console.log('No unsent leads with emails. Add more leads to the array in this script.');
    console.log(`Already sent: ${sentLog.length}`);
    return;
  }

  // H07 structural fix: Block NEW cold emails during domain warmup week 1.
  // Follow-up scripts (Email 2, 3, 4) bypass this check.
  // Evidence: 57 cold emails sent day 1 with 0 replies trained Gmail "no engagement = spam."
  // Use --force to override during warmup (e.g., for testing).
  const isForce = process.argv.includes('--force');
  if (canSend(1, { isFollowUp: false }).coldBlocked && !isDryRun && !isForce) {
    console.log('\n  BLOCKED: Domain warmup week 1 — new cold emails are blocked.');
    console.log('  Follow-up emails (Email 2, 3, 4) are allowed.');
    console.log('  Warm sends build reputation first. Resume cold after April 6.');
    console.log('  Use --force to override this check.\n');
    return;
  }

  const dailyRemaining = canSend(1, { isFollowUp: false }).remaining;
  if (dailyRemaining <= 0 && !isDryRun) {
    console.log('Daily send limit reached. Try again tomorrow.');
    return;
  }

  const maxToSend = isDryRun ? toSend.length : Math.min(toSend.length, dailyRemaining);
  console.log(`Sending ${maxToSend} cold outreach emails (${dailyRemaining} remaining today)...`);

  for (const lead of toSend.slice(0, maxToSend)) {
    const { subject, text, html } = buildEmail(lead);

    if (isDryRun) {
      console.log(`[DRY RUN] Would send to: ${lead.email} — ${subject}`);
      continue;
    }

    try {
      const mxOk = await verifyBeforeSend(lead.email); if (!mxOk) { console.log('[SKIP] ' + lead.business + ' — no MX record'); continue; }
      const senderAddr = getSenderEmail();
      const mailOpts = {
        from: `Your Name <${senderAddr}>`,
        to: lead.email,
        subject,
        text
      };
      if (html) mailOpts.html = html;
      await getTransport().sendMail(mailOpts);
      sentLog.push({ email: lead.email, business: lead.business, sentAt: new Date().toISOString() });
      syncSentToTracker(lead.email);
      console.log(`[SENT] ${lead.business} — ${lead.email}`);
    } catch (e) {
      console.log(`[ERROR] ${lead.business}: ${e.message}`);
    }

    // 3-6 min delay — real human pacing, protects sender reputation
    await new Promise(r => setTimeout(r, 180000 + Math.random() * 180000));
  }

  saveSentLog(sentLog);
  console.log(`Done. ${sentLog.length} total emails sent.`);
}

main().catch(console.error);
