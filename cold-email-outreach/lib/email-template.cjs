/**
 * lib/email-template.cjs — Branded HTML email template system for Your Agency
 *
 * One consistent design across all outreach: Email 1, Email 2, follow-ups, proposals.
 * Purple accent, clean typography, scannable in 5 seconds on mobile.
 *
 * Usage:
 *   const { buildEmail } = require('./email-template.cjs');
 *   const { subject, html, text } = buildEmail({
 *     business: 'Summit Dental',
 *     firstName: 'Dr. Rollins',
 *     industry: 'dental',
 *     mockupUrl: 'https://youragency-mockups.netlify.app/summit-dental-group.html',
 *     type: 'email1' | 'email2' | 'followup' | 'proposal',
 *   });
 */

'use strict';

const { getSystemsForIndustry } = require('./ai-systems.cjs');
const { logSoftFailure } = require('./soft-failure.cjs');

function esc(s) { return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

// ── Industry-specific stats (stops the scroll — L-117) ──────────

const INDUSTRY_STATS = {
  dental: '73% of patients choose a dentist based on online reviews and website quality.',
  hvac: '78% of homeowners call the first HVAC company that shows up on Google.',
  plumbing: '82% of emergency plumbing calls go to the first company that answers.',
  towing: '91% of stranded drivers call the first towing company in Google Maps.',
  roofing: '68% of homeowners get only one roofing estimate — the first company they find online.',
  auto_repair: '44% of auto repair customers call the first shop in Google Maps results.',
  insurance: '60% of quoted insurance leads never get a second touch — and go to a competitor.',
  restaurant: '77% of diners check a restaurant\'s website before deciding where to eat.',
  salon: '64% of salon clients book online — if there\'s no booking option, they move on.',
  barbershop: '72% of new barbershop clients find their barber through Google or Instagram.',
  gym: '80% of gym sign-ups happen after visiting the gym\'s website first.',
  cleaning: '70% of cleaning service inquiries go to the company with the best Google reviews.',
  vet: '69% of pet owners choose a vet based on online reviews and website.',
  default: 'Businesses that show up first on Google get 3x more calls than those on page 2.',
};

// ── AI system icons per industry ─────────────────────────────────

const SYSTEM_ICONS = ['📞', '⭐', '🤖'];  // Receptionist, Reviews, Automation

// ── Accent colors per industry ───────────────────────────────────

const ACCENT = {
  dental: '#7C3AED', insurance: '#1E40AF', vet: '#059669', legal: '#4338CA',
  hvac: '#DC2626', plumbing: '#0369A1', roofing: '#1D4ED8', towing: '#EA580C',
  auto_repair: '#C2410C', auto: '#C2410C', moving: '#B45309',
  restaurant: '#BE123C', salon: '#DB2777', barbershop: '#18181B', barber: '#18181B',
  gym: '#16A34A', cleaning: '#0D9488',
  default: '#7C3AED',
};

function getAccent(industry) {
  return ACCENT[(industry || '').toLowerCase()] || ACCENT.default;
}

// ── Content blocks by email type ─────────────────────────────────

function getContent(opts) {
  const { business, firstName, industry, mockupUrl, type, customMessage } = opts;
  const accent = getAccent(industry);
  const systems = getSystemsForIndustry(industry);
  const greeting = firstName ? `Hi ${esc(firstName)}` : 'Hi';

  switch (type) {
    case 'email1':
      return {
        badge: 'Free Website Preview',
        headline: `I built something for<br><span style="color:${accent};">${esc(business)}</span>`,
        stat: INDUSTRY_STATS[(industry || '').toLowerCase()] || INDUSTRY_STATS.default,
        intro: `${greeting}, I came across ${esc(business)} and put together a free website preview — no cost, no strings. Take a look:`,
        ctaText: 'View Your Website Preview →',
        ctaUrl: mockupUrl,
        ctaNote: 'Takes 30 seconds. The preview is yours to keep either way.',
        showSystems: false,
        closing: `If anything looks off I'll fix it free — just reply to this email.`,
        closingCta: true,
      };

    case 'email2':
      return {
        badge: 'Your Preview Is Ready',
        headline: `I compared ${esc(business)} to<br><span style="color:${accent};">the top 3 in your area</span>`,
        stat: INDUSTRY_STATS[(industry || '').toLowerCase()] || INDUSTRY_STATS.default,
        intro: `${greeting}, I put together a website preview for ${esc(business)} last week. Maybe it's not exactly what you need — but I also found a few gaps between you and the top competitors in your zip code that might be worth seeing.`,
        ctaText: 'See Your Preview + Competitor Gaps →',
        ctaUrl: mockupUrl,
        ctaNote: null,
        showSystems: true,
        systems,
        closing: `I'm not sure if all of these are the right fit — I could be wrong about what ${esc(business)} needs. But if any of it's useful, I'd love 15 minutes to walk through it.`,
        closingCta: true,
      };

    case 'followup':
      return {
        badge: 'Quick Follow-Up',
        headline: `Still thinking about<br><span style="color:${accent};">${esc(business)}</span>?`,
        stat: null,
        intro: `${greeting}, just wanted to make sure you saw the free website preview I built for ${esc(business)}. It's still live if you want to take a look:`,
        ctaText: 'View Your Preview →',
        ctaUrl: mockupUrl,
        ctaNote: 'No expiration — it\'s yours whether we work together or not.',
        showSystems: true,
        systems,
        closing: `If the timing isn't right, no worries at all. Just reply "not interested" and I won't follow up again.`,
        closingCta: true,
      };

    case 'email3':
      return {
        badge: 'Competitive Analysis',
        headline: `How <span style="color:${accent};">${esc(business)}</span><br>stacks up`,
        stat: INDUSTRY_STATS[(industry || '').toLowerCase()] || INDUSTRY_STATS.default,
        intro: `${greeting}, I compared ${esc(business)} to the top businesses in your area on Google. Here's what stood out:`,
        ctaText: mockupUrl ? 'View Your Website Preview →' : null,
        ctaUrl: mockupUrl,
        ctaNote: mockupUrl ? 'The site I built for you is still live — take a look anytime.' : null,
        showSystems: false,
        closing: `Just thought you'd want to see the data. No pitch — this is the same research I'd do for a paying client.`,
        closingCta: true,
      };

    case 'email4':
      return {
        badge: 'Final Follow-Up',
        headline: `Last note about<br><span style="color:${accent};">${esc(business)}</span>`,
        stat: null,
        intro: `${greeting}, I've reached out a few times about ${esc(business)} — I'll keep this short.`,
        ctaText: mockupUrl ? 'View Your Website Preview →' : null,
        ctaUrl: mockupUrl,
        ctaNote: mockupUrl ? 'The free preview is yours to keep either way.' : null,
        showSystems: true,
        systems,
        closing: `If the timing isn't right, no worries — I won't follow up again. But if you ever want to get ${esc(business)} found online, just reply to this email.`,
        closingCta: true,
      };

    case 'proposal':
      return {
        badge: 'Custom Proposal',
        headline: `Here's the plan for<br><span style="color:${accent};">${esc(business)}</span>`,
        intro: customMessage || `${greeting}, as discussed, here's what I'd build for ${esc(business)}:`,
        ctaText: 'View Your Website Preview →',
        ctaUrl: mockupUrl,
        ctaNote: null,
        showSystems: true,
        systems,
        closing: `Ready to get started? Reply to this email or call me anytime.`,
        closingCta: true,
      };

    default:
      return {
        badge: 'Your Agency',
        headline: `A message about<br><span style="color:${accent};">${esc(business)}</span>`,
        intro: customMessage || `${greeting},`,
        ctaText: mockupUrl ? 'View Preview →' : null,
        ctaUrl: mockupUrl,
        ctaNote: null,
        showSystems: false,
        closing: '',
        closingCta: true,
      };
  }
}

// ── HTML renderer ────────────────────────────────────────────────

function renderHTML(opts) {
  const accent = getAccent(opts.industry);
  const accentSoft = accent + '12';
  const c = getContent(opts);

  // Stat bar (industry-specific number — L-117)
  const statHTML = c.stat ? `
  <div style="padding:0 32px 20px;">
    <div style="background:${accent}0A;border-left:3px solid ${accent};padding:14px 18px;border-radius:0 8px 8px 0;">
      <p style="font-size:13px;color:#374151;margin:0;line-height:1.5;">📊 <strong style="color:#09090B;">${esc(c.stat)}</strong></p>
    </div>
  </div>` : '';

  // Mockup preview thumbnail (clickable image of the site)
  const previewHTML = c.ctaUrl ? `
  <div style="padding:0 32px 8px;">
    <a href="${c.ctaUrl}" style="display:block;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden;text-decoration:none;">
      <div style="background:linear-gradient(135deg,${accent}08,${accent}15);padding:32px 24px;text-align:center;">
        <div style="display:inline-block;background:#ffffff;border-radius:8px;padding:16px 24px;box-shadow:0 4px 16px rgba(0,0,0,0.06);">
          <p style="font-size:18px;font-weight:700;color:#09090B;margin:0 0 4px;letter-spacing:-0.02em;">${esc(opts.business)}</p>
          <p style="font-size:11px;color:${accent};margin:0;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">Click to view your free preview</p>
        </div>
      </div>
    </a>
  </div>` : '';

  // Social proof bar — honest metrics only (0 clients, no fake reviews)
  // Pull mockup count from state.json if available, fallback to 400+
  let mockupCount = '400+';
  try {
    const state = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'memory', 'state.json'), 'utf8'));
    if (state.pipelineStats?.mockupsGenerated) mockupCount = String(state.pipelineStats.mockupsGenerated);
  } catch (e) {
    // SM-376 (2026-04-29): suppress benign JSON-parse race noise. state.json
    // is atomically rewritten by sync-pipeline-stats.cjs (.tmp + rename); a
    // mid-rename read can produce "Unexpected end of JSON input". The catch
    // gracefully falls back to '400+', so the soft-failure entry was pure
    // noise. Other consumers of state.json (sync-pipeline-stats itself) would
    // loud-fail on persistent corruption; this read is purely cosmetic.
    if (!/Unexpected end of JSON input|Unexpected token/i.test(e?.message || '')) {
      logSoftFailure('lib/email-template.cjs:207', e);
    }
  }
  const proofHTML = `
  <div style="padding:8px 32px 20px;text-align:center;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td align="center" style="padding:8px 0;">
        <span style="font-size:12px;font-weight:700;color:#09090B;">${mockupCount} free previews built</span>
        <span style="font-size:12px;color:#A1A1AA;"> for YourCity businesses · </span>
        <span style="font-size:12px;font-weight:700;color:#09090B;">yours is ready</span>
      </td>
    </tr></table>
  </div>`;

  // AI systems with icons
  const systemsHTML = c.showSystems && c.systems ? `
  <div style="padding:0 32px;"><div style="border-top:1px solid #E5E7EB;"></div></div>
  <div style="padding:28px 32px;">
    <p style="font-size:12px;font-weight:600;color:${accent};text-transform:uppercase;letter-spacing:0.08em;margin:0 0 16px;">3 AI Systems I'd Build for You</p>
    <div style="background:#FAFAFA;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden;">
      ${c.systems.map((s, i) => `
      <div style="padding:18px 20px;${i < c.systems.length - 1 ? 'border-bottom:1px solid #F0F0F0;' : ''}">
        <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="36" valign="top" style="padding-right:12px;">
            <div style="width:32px;height:32px;background:${accent}12;border-radius:8px;text-align:center;line-height:32px;font-size:16px;">${SYSTEM_ICONS[i] || '⚡'}</div>
          </td>
          <td style="font-size:14px;font-weight:600;color:#09090B;">${esc(s.name)}</td>
          <td align="right" style="font-size:12px;font-weight:600;color:${accent};">${esc(s.price)}</td>
        </tr></table>
        <p style="font-size:13px;color:#6B7280;margin:6px 0 0 44px;line-height:1.5;">${esc(s.pitch)}</p>
      </div>`).join('')}
    </div>
  </div>` : '';

  // SM-596 (2026-04-30): wrap in full HTML5 document. Pre-fix the renderer
  // returned a bare <div> fragment — Gmail and other clients fall back to text
  // rendering when the multipart/alternative HTML part isn't a full document.
  // You's 2026-04-30 12:02 EDT report ("WHY ARE YOU STILL SENDING RECENT
  // EMAILS WITH JUST TEXT, WRONG FORMAT") traced here. DOCTYPE + html + head +
  // body wrapper restores rich-HTML rendering. Inline styles unchanged.
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>${esc(opts.business || 'A note from You')}</title>
</head>
<body style="margin:0;padding:0;background:#F5F5F5;">
<div style="max-width:600px;margin:0 auto;font-family:'Helvetica Neue',Arial,sans-serif;background:#FFFFFF;">

  <!-- BADGE -->
  <div style="padding:32px 32px 0;text-align:center;">
    <div style="display:inline-block;padding:8px 20px;background:${accentSoft};border-radius:999px;font-size:12px;font-weight:600;color:${accent};letter-spacing:0.05em;text-transform:uppercase;">${esc(c.badge)}</div>
  </div>

  <!-- HERO -->
  <div style="padding:28px 32px ${c.ctaUrl ? '32px' : '20px'};text-align:center;">
    <h1 style="font-size:28px;font-weight:700;color:#09090B;margin:0 0 12px;letter-spacing:-0.03em;line-height:1.15;">${c.headline}</h1>
    <p style="font-size:15px;color:#6B7280;margin:0 0 ${c.ctaUrl ? '24px' : '0'};line-height:1.6;max-width:440px;display:inline-block;">${esc(c.intro)}</p>
    ${c.ctaUrl ? `
    <div style="margin:0 0 ${c.ctaNote ? '16px' : '0'};">
      <a href="${c.ctaUrl}" style="display:inline-block;padding:14px 36px;background:${accent};color:#ffffff;font-size:15px;font-weight:600;border-radius:10px;text-decoration:none;letter-spacing:-0.01em;">${esc(c.ctaText)}</a>
    </div>
    ${c.ctaNote ? `<p style="font-size:12px;color:#A1A1AA;margin:0;">${esc(c.ctaNote)}</p>` : ''}` : ''}
  </div>

  ${statHTML}
  ${previewHTML}
  ${proofHTML}
  ${systemsHTML}

  <!-- CLOSING -->
  ${c.closing ? `
  <div style="padding:0 32px;"><div style="border-top:1px solid #E5E7EB;"></div></div>
  <div style="padding:28px 32px;text-align:center;">
    <p style="font-size:15px;color:#09090B;margin:0 0 6px;line-height:1.6;">${esc(c.closing)}</p>
    ${c.closingCta ? `
    <p style="font-size:14px;color:#6B7280;margin:0 0 20px;">15-min call, no pitch. Just reply with a time.</p>
    <a href="tel:5555550100" style="display:inline-block;padding:12px 28px;background:#09090B;color:#ffffff;font-size:14px;font-weight:500;border-radius:10px;text-decoration:none;">Or call me: (555) 555-0100</a>` : ''}
  </div>` : ''}

  <!-- FOOTER -->
  <div style="padding:24px 32px;background:#FAFAFA;border-top:1px solid #E5E7EB;text-align:center;">
    <p style="font-size:13px;font-weight:600;color:#09090B;margin:0 0 4px;">Your Name</p>
    <p style="font-size:12px;color:#A1A1AA;margin:0 0 14px;">Your Agency · YourCity, XX<br><a href="https://youragency.com" style="color:${accent};text-decoration:none;">youragency.com</a></p>

    <!-- SOCIAL PROOF (IG handle + follower count) -->
    <div style="display:inline-block;padding:10px 18px;background:#ffffff;border:1px solid #E5E7EB;border-radius:999px;margin:0 0 14px;">
      <a href="https://instagram.com/${esc(process.env.IG_HANDLE || 'your_handle')}" style="text-decoration:none;color:#09090B;font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:8px;">
        <span style="display:inline-block;width:16px;height:16px;background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF,#515BD4);border-radius:4px;vertical-align:middle;"></span>
        <span style="vertical-align:middle;">@${esc(process.env.IG_HANDLE || 'your_handle')}</span>
        ${process.env.IG_FOLLOWERS ? `<span style="color:#A1A1AA;font-weight:500;vertical-align:middle;">·</span><span style="color:${accent};vertical-align:middle;">${esc(process.env.IG_FOLLOWERS)} followers</span>` : ''}
      </a>
    </div>

    <div style="border-top:1px solid #E5E7EB;padding-top:12px;margin-top:4px;">
      <p style="font-size:10px;color:#D4D4D8;margin:0;"><a href="mailto:your@email.com?subject=unsubscribe&body=Unsubscribe%20${encodeURIComponent(opts.leadEmail || '')}" style="color:#D4D4D8;text-decoration:underline;">Unsubscribe</a> · You're receiving this because I built a free preview for your business.</p>
    </div>
  </div>

</div>
</body>
</html>`;
}

// ── Plain text fallback ──────────────────────────────────────────

function renderText(opts) {
  const c = getContent(opts);
  const systemsText = c.showSystems && c.systems
    ? '\n\n' + c.systems.map((s, i) => `${i + 1}. ${s.name} (${s.price}) — ${s.pitch}`).join('\n')
    : '';

  const ig = process.env.IG_HANDLE || 'your_handle';
  const igFollow = process.env.IG_FOLLOWERS ? ` (${process.env.IG_FOLLOWERS} followers)` : '';
  return `${c.intro}${c.ctaUrl ? '\n\n' + c.ctaUrl : ''}${systemsText}\n\n${c.closing}\n\n— Your Name\nYour Agency\n(555) 555-0100\nyouragency.com\nIG: @${ig}${igFollow}`;
}

// ── Public API ───────────────────────────────────────────────────

/**
 * Build a branded email for any outreach type.
 * @param {Object} opts
 * @param {string} opts.business - Business name
 * @param {string} opts.firstName - Contact first name (falls back to 'there')
 * @param {string} opts.industry - Industry key
 * @param {string} [opts.mockupUrl] - Mockup preview URL
 * @param {string} [opts.leadEmail] - Lead's email (for unsubscribe link)
 * @param {'email1'|'email2'|'followup'|'proposal'} [opts.type='email1'] - Email type
 * @param {string} [opts.customMessage] - Custom message (for proposal type)
 * @returns {{ html: string, text: string }}
 */
function buildEmail(opts) {
  const o = {
    business: opts.business || 'your business',
    firstName: opts.firstName || opts.contact?.split(' ')[0] || '',
    industry: opts.industry || 'default',
    mockupUrl: opts.mockupUrl || null,
    leadEmail: opts.leadEmail || opts.email || '',
    type: opts.type || 'email1',
    customMessage: opts.customMessage || null,
  };

  return {
    html: renderHTML(o),
    text: renderText(o),
  };
}

module.exports = { buildEmail, getAccent };
