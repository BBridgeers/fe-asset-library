'use strict';
/**
 * lib/email1-v2-builder.cjs — production Email 1 builder using the
 * SM-093 trust-5 template + SM-080 personalized opener cache.
 *
 * SM-094 (2026-04-27, post-sweep Shift 23). Sync API (no LLM call at
 * send time). Reads precomputed personalized line from cache; falls
 * back to a deterministic industry-specific opener if cache miss.
 *
 * The template structure that earned trust 5/10 from the SMB persona:
 *   - Transparent ("Cold email — I'll keep it short")
 *   - Personalized opener (cache lookup)
 *   - Specific behavior frame ("I spend an hour each week...")
 *   - Industry-specific gap reasoning (clearer service pages, mobile-
 *     first, quote form above the fold, etc — varies by industry)
 *   - Defuses phishing concern ("Static HTML preview on Netlify — no
 *     logins, nothing to install")
 *   - Mockup link (the offer)
 *   - Low-pressure CTA ("If not, no reply needed")
 *   - Signature + opt-out
 *
 * Public API:
 *   buildEmail1V2(lead) -> { subject, text, html }   // sync
 *   getPersonalizedLineSync(lead) -> string          // cache lookup
 *
 * Wiring: lib/outreach.cjs buildEmail1() is left intact for legacy
 * callers. New campaigns import this module instead, OR a feature
 * flag in lib/outreach.cjs flips the default once SM-093 ships.
 */

const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..');
const CACHE = path.join(REPO, 'memory', 'personalized-lines-cache.json');

function leadKey(lead) {
  return `${(lead.business || '').toLowerCase().replace(/[^a-z0-9]/g, '-')}__${(lead.industry || '').toLowerCase()}`;
}

function getPersonalizedLineSync(lead) {
  try {
    if (!fs.existsSync(CACHE)) return null;
    const c = JSON.parse(fs.readFileSync(CACHE, 'utf8'));
    const k = leadKey(lead);
    return c[k]?.text || null;
  } catch { return null; }
}

// Industry-specific gap reasoning (deterministic fallbacks). Each block
// is what a real YourCity web designer would actually say about that
// vertical. Phrasing intentionally specific — generic = trust killer.
// SM-111 (2026-04-27): deeper per-vertical context. Veterinary was scoring
// 2.7/10 avg in SM-110 multi-run regression guard — the weakest vertical.
// The reasoning block was generic ("calmer photography"). Replaced with
// real practitioner pain points: emergency triage line, vaccine reminders,
// new-puppy flow, since vets compete on emotional trust more than price.
// Same upgrade applied to roofing (storm-season specifics), HVAC (financing
// rebate detail), dental (insurance carrier list).
const INDUSTRY_REASONING = {
  roofing: 'an AI receptionist that captures roof-leak emergency calls 24/7 (homeowners search "roof leak [city]" within an hour of seeing water on the ceiling — when their 9 PM Sunday call hits voicemail, they call the next roofer on Google before yours opens Monday morning), a storm-damage photo gallery because that traffic spikes 5-8x after wind events and converts at 2-3x normal rates, an AI follow-up sequence that nudges the prospect 24/72/168 hours later if they go silent (insurance-approval drags can stall the decision for weeks and warm leads cool fast), and "we work with your insurance" surfaced before pricing',
  plumbing: 'a click-to-call button visible without scrolling on mobile (most plumbing leads happen one-handed), the words "drain", "water heater", and "sewer" surfaced as service categories so Google ranks each one, and an emergency-line so you stop losing the 3 AM jobs to whoever ranks above you',
  hvac: 'an emergency/after-hours line above the fold (90% of urgent HVAC searches happen between 6 PM and 11 PM, when most websites already pushed the call button below the menu), financing options surfaced with the actual YourState rebate amounts because customers price-shop before they call, and a real "AC vs furnace" decision page — every HVAC site has these scattered, none have them in one tap',
  veterinary: 'a one-tap online booker (parents Googling at 9 PM with a sick pet do not call, they book and leave), a new-puppy/kitten welcome page since that traffic converts at 3-5x other sources, and your after-hours emergency line surfaced before the menu — every vet in town has these, but most bury them',
  dental: 'online booking that shows insurance verification before the patient finishes booking (most dental sites force a phone call to verify, which loses 30-40% of after-hours bookers), the actual insurance carriers listed by name (BCBS / Delta / Cigna) so a patient knows in 10 seconds whether you take theirs, and a real "first visit" walkthrough — what to expect, who they meet, parking — every dental site claims "we welcome new patients" but few show the experience',
  electrical: 'state-licensed/bonded badges up top, panel-upgrade and EV-charger service categories surfaced, 24/7 emergency callout highlighted, and mobile-first design',
  cleaning: 'transparent recurring vs one-time pricing, a real before/after gallery (not stock photos), online booking with day/time selection, and clear COI/insured language for commercial clients',
  landscaping: 'seasonal services calendar (spring cleanup, mulching, mowing schedule, fall cleanup), a real photo gallery of completed properties, a quote-request form above the fold, before/after pairs',
  // SM-516 (2026-04-29): swapped to AI-systems framing per You directive
  // ("pitch of ai systems"). Validated A/B: OLD avg 3.00 / 1-of-3 trash vs NEW
  // avg 3.67 / 0-of-3 trash on Mike's Auto Repair lead, 3 redteam runs each.
  // Net +0.67 trust, trash dropped 1→0. Reverts cleanly: see SM-515 commit.
  auto: 'an AI receptionist that answers after-hours calls and books appointments while the shop is closed (most auto-repair leads dial between 5-9 PM on the drive home from work, exactly when most shops are already shut — those calls go to voicemail and the customer just calls the next number on Google), service categories surfaced cleanly so Google ranks oil change, brakes, transmission, and AC as separate landing pages, a quick-quote form that lets a customer snap a photo of the dashboard warning light before the call, and mobile-first because car-trouble searches happen on phone',
  // SM-274 (2026-04-29): added per T-044. 6 active insurance leads were getting
  // generic 'default' copy (trust 3/10 baseline). Local independent agencies
  // compete against captives on carrier-match speed + claims-process clarity.
  insurance: 'a "get a quote in 60 seconds" form above the fold (auto-insurance shoppers are price-comparing 3-5 sites in one sitting after a renewal letter arrives — 4-thumb-scroll forms lose them), the actual carriers you write surfaced by name (Progressive / State Farm / Allstate / GEICO / Travelers) so visitors know in 5 seconds whether you can match their existing rate, a real "what happens when you file a claim" walkthrough — every insurance site pretends claims never happen, the agencies that show the process win the trust call, and mobile-first because car-insurance shopping happens on phones after the renewal letter arrives',
  // SM-523 (2026-04-29): added per SM-522 default-fallback audit. 24 active
  // moving leads were getting trust 2.33 / 2-of-3 trash on default copy.
  moving: 'a same-day/next-day availability checker visible above the fold (most local moving sites force a phone call just to learn whether the 9 AM Saturday slot is open — the 30-40% of customers who want a yes/no in ten seconds bounce to the next mover), transparent hourly plus flat-rate breakdowns surfaced cleanly since hidden fees and bait-and-switch are the moving industry\'s #1 trust problem and customers who see flat numbers up front book at 2-3x the rate, COI (Certificate of Insurance) availability shown clearly because every high-rise and most condo buildings require it before move day and many movers scramble to produce one, and packing add-ons plus supply pricing in the same flow so the customer is not surprised on move day',
  restaurant: 'a live, dated menu (last-updated visible — most local restaurant sites show 2019 prices and the kale salad the customer wanted is gone, which sends them to Yelp), online-ordering buttons surfaced cleanly with whatever platform the restaurant runs on (Toast / Square / DoorDash / Uber Eats — most sites bury these in a footer link), photos that actually look like this restaurant on this plate (not stock food the customer can spot in two seconds and trusts less), and dietary tags on every item (gluten-free / vegan / halal / kosher) so the calls asking "is this gf?" stop and the confused customers actually order',
  towing: 'click-to-call as the primary CTA above the fold (most towing leads happen one-handed on the shoulder of I-94 — a contact form costs you the call), live ETA or "average response time" surfaced visibly because stranded drivers are price-shopping less and shopping for whoever can be there first, the actual roadside-program affiliations you accept named up top (AAA / AARP / Geico / State Farm) so the customer knows in 5 seconds whether their plan covers the call, and service categories segmented (light-duty / heavy-duty / motorcycle / EV-tow) since most towing sites lump everything together and lose the niche searches',
  yoga: 'a live, dated class schedule with instructor names plus style and level tags (vinyasa / hatha / hot / restorative — beginner / intermediate / advanced) so first-timers can find a class they will not get crushed in, drop-in pricing visible without forcing an account creation since most yoga sites gate prices behind a signup form and lose 40-60% of the price-curious browsers, an intro offer prominently above the fold (free first week or $20 first month) since trial-to-membership conversion runs 30-50% on yoga and the offer is the single biggest lever, and online booking that takes a phone number not an account so a curious newcomer can book one class without committing to a profile',
  flooring: 'real photos of completed local jobs (not stock manufacturer renders that the customer can spot in two seconds and trust less) with the actual rooms and finishes you installed, separate landing pages for each material category — hardwood, LVP, tile, carpet — since Google ranks each independently and lumped "flooring" loses the niche searches, transparent per-square-foot pricing ranges surfaced cleanly because customers expect to be priced and walk when they have to call to find out, and a "free in-home estimate" CTA above the fold since the industry expectation is set and sites that bury it look more expensive',
  painting: 'real before-during-after project galleries (not stock paint-can photos) with the actual YourCity homes and color palettes you painted, separate landing pages for each service so Google ranks interior, exterior, cabinet refinishing, and deck staining independently, transparent per-room or per-sqft estimate ranges surfaced cleanly so the customer is not forced to call just to learn whether it is a $2K or $12K job, and EPA RRP / lead-paint-safe certification surfaced visibly since most YourCity homes pre-date 1978 and the customer who knows about lead exposure trusts the certified painter first',
  barber: 'per-barber profile pages with portfolio photos and style specialties (fades / line-ups / classic taper / beard work) so customers pick the chair they want by aesthetic instead of getting whoever is open, online booking that lets a customer book with a specific barber not just any chair (loyalty + repeat rate climb when the customer can rebook the same person), transparent service-menu pricing surfaced cleanly because most barbershop sites force a phone call to find out a basic cut is $35 or $55, and a walk-in current-wait-time signal so customers can decide between booking and waiting',
  bakery: 'a custom-cake order form with photo upload and lead-time picker (most local bakery sites force a phone call for any custom order and lose the late-evening browser planning the weekend birthday), dietary tags on every item (gluten-free / vegan / nut-free / kosher) so the calls asking "is this safe for my kid?" stop and confused customers actually order, a wholesale-account inquiry path for cafes and restaurants surfaced separately from the retail flow since wholesale orders are 5-10x retail and most bakery sites bury the wholesale ask, and same-day pickup-window indicators for fresh-baked items so customers know whether the croissants from the morning bake are still available at 2 PM',
  pharmacy: 'an online refill-request form that takes the prescription number and a pickup-or-delivery selection (most independent pharmacy sites still force a phone call for refills, which costs the staff 30-60 minutes a day and frustrates working customers who can\'t call during business hours), a vaccine-appointment booker with insurance verification surfaced before the booking completes (independents compete with chain pharmacies on personal-service depth, not price), transparent over-the-counter and compounding-service pricing for the customers comparing across pharmacies, and an immunization-records portal for parents tracking school requirements so the questions about "what shots does my kid still need" stop hitting the counter',
  appliance: 'same-day diagnostic dispatch surfaced as the primary offer (most appliance customers are calling because the freezer is dripping or the dryer just stopped — the shop that gets there first wins the job), parts-on-truck stock for common Whirlpool / Samsung / LG / Maytag failures so the diagnostic visit closes the repair instead of becoming a return-trip ticket, brand-authorized certifications surfaced because customers under warranty look for those badges first, and transparent diagnostic-fee structure with the standard waived-on-repair language since most appliance sites force a phone call to find out the trip charge',
  tattoo: 'per-artist portfolio pages with style and specialty tags (traditional / neo-traditional / realism / fine-line / blackwork / Japanese) so customers find the artist whose aesthetic matches their idea instead of getting whoever has open chair time, an online consultation-and-deposit flow with reference-photo upload (most shops still force a walk-in or DM exchange before a deposit, which costs the off-hours bookings), bloodborne-pathogen training plus current health-department inspection surfaced visibly since that is the single most-asked customer question and shops that bury it look sketchy, and an aftercare resource hub with the studio\'s actual aftercare SOP so the texts asking "is this normal" stop hitting the artist\'s phone',
  laundromat: 'a wash-and-fold drop-off scheduling flow surfaced as the primary repeat-customer offer (drop-off service is 3-5x the LTV of single self-serve visits and most laundromat sites still bury the option in a service page nobody reads), a live capacity signal so customers can check whether machines are open before driving over (the customers who walk in to find it packed don\'t come back), a pickup-and-delivery option for the working customers who would pay 30-50% more for it, and modern card / app / mobile-pay support surfaced visibly because the quarters-only signal is what loses the under-30 customer to the competitor 4 blocks over',
  default: 'a single clear CTA above the fold, contact form within 2 thumb-scrolls on mobile, faster page-load, and clearer service-category language',
};

// SM-275 (2026-04-29): industry-key alias table. The CRM stores leads with
// short forms ('vet') but the reasoning table is keyed on full forms
// ('veterinary'). Pre-fix, 12 active vet leads silently got generic copy
// despite veterinary-specific reasoning being right there in the table.
const INDUSTRY_ALIASES = {
  vet: 'veterinary',
  electrician: 'electrical',
  plumber: 'plumbing',
  hvac_contractor: 'hvac',
  dentist: 'dental',
  roofer: 'roofing',
  cleaner: 'cleaning',
  landscaper: 'landscaping',
  auto_repair: 'auto',
  mechanic: 'auto',
};

function pickIndustryReasoning(industry) {
  let k = (industry || '').toLowerCase();
  if (INDUSTRY_ALIASES[k]) k = INDUSTRY_ALIASES[k];
  return INDUSTRY_REASONING[k] || INDUSTRY_REASONING.default;
}

function pluralizeIndustry(industry) {
  const k = (industry || '').toLowerCase();
  const map = {
    roofing: 'roofers',
    plumbing: 'plumbers',
    hvac: 'HVAC contractors',
    veterinary: 'vets',
    dental: 'dentists',
    electrical: 'electricians',
    cleaning: 'cleaning services',
    landscaping: 'landscapers',
    auto: 'auto shops',
    insurance: 'insurance agencies',
    moving: 'moving companies',
    restaurant: 'restaurants',
    towing: 'towing companies',
    yoga: 'yoga studios',
    flooring: 'flooring contractors',
    painting: 'painters',
    barber: 'barbershops',
    bakery: 'bakeries',
    pharmacy: 'independent pharmacies',
    appliance: 'appliance-repair shops',
    tattoo: 'tattoo studios',
    laundromat: 'laundromats',
  };
  return map[k] || `${k || 'local'} businesses`;
}

function buildEmail1V2(lead) {
  if (!lead?.business) throw new Error('lead.business required');

  const business = (lead.business || '').replace(/,?\s*(LLC|Inc\.?|Corp\.?|Co\.?)$/i, '').trim();
  const industry = (lead.industry || '').toLowerCase();
  const industryPlural = pluralizeIndustry(industry);
  const reasoning = pickIndustryReasoning(industry);
  const mockupUrl = lead.mockupUrl || (lead.mockup_path
    ? `https://youragency-mockups.netlify.app/${lead.mockup_path.replace(/^\/+/, '')}`
    : `https://youragency-mockups.netlify.app/${business.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`);
  const greeting = lead.contact ? `Hi ${lead.contact.split(' ')[0]}` : 'Hi';

  // Subject: industry-aware, no fake "Re:", no urgency
  const subject = `Quick note on ${business}'s website`;

  // Optional personalized first line (from cache). If missing, the
  // standard transparent opener still works.
  const personalizedLine = getPersonalizedLineSync(lead);

  const lines = [];
  lines.push(`${greeting},`);
  lines.push('');
  if (personalizedLine && personalizedLine.length > 10) {
    // SM-153 (2026-04-28): strip leading "Hi <name> —" or "Hello <name>," from
    // cached opener — we already pushed the greeting on line above. Pre-fix,
    // emails read "Hi Franklin,\n\nHi Franklin — noticed Family Auto..." which
    // is amateur-hour and trust-score 3/10.
    const cleanedLine = personalizedLine
      .replace(/^(Hi|Hello|Hey|Dear)\s+\S+\s*[—,–-]\s*/i, '')
      .replace(/^(Hi|Hello|Hey|Dear)\s+\S+,?\s*/i, '');
    lines.push(cleanedLine.charAt(0).toUpperCase() + cleanedLine.slice(1));
  } else {
    lines.push(`Cold email — I'll keep it short.`);
  }
  lines.push('');
  lines.push(`I'm a web designer in YourCity and I spend an hour each week picking a few local ${industryPlural} and sketching what their site could look like if it were built to convert leads — ${reasoning}.`);
  lines.push('');
  lines.push(`I made one for ${business}. It's a static HTML preview hosted on Netlify — no logins, nothing to install, no form to fill out:`);
  lines.push('');
  lines.push(mockupUrl);
  lines.push('');
  // SM-114: inject active social-proof testimonial when first-deal-to-
  // testimonial pipeline has activated one. Empty when no deals closed yet.
  // Only fires when ENABLE_SOCIAL_PROOF=1 in env (off by default to avoid
  // shipping fake-feeling proof when there's no real deal yet).
  if (process.env.ENABLE_SOCIAL_PROOF === '1') {
    try {
      const proofFile = path.join(REPO, 'memory', 'social-proof-active.json');
      if (fs.existsSync(proofFile)) {
        const proof = JSON.parse(fs.readFileSync(proofFile, 'utf8'));
        const variantText = proof[`variant_${proof.current_variant || 'a'}`];
        if (variantText && variantText.length > 20) {
          lines.push(variantText);
          lines.push('');
        }
      }
    } catch { /* fail-open: ship without social proof */ }
  }
  lines.push(`If it's useful, tell me what you'd change and I'll send the updated version. If not, no reply needed.`);
  lines.push('');
  lines.push('You');
  lines.push('Your Agency | YourCity, XX');
  lines.push('youragency.com');
  lines.push('');
  lines.push('Reply "remove" and I\'ll take you off the list.');

  const text = lines.join('\n');

  // SM-702 (2026-05-03): replaced the bare-<p> rendering with a proper
  // branded HTML document. Pre-fix: V2 was producing
  //   <p>Hi Joe</p><p>Cold email...</p>
  // which Gmail rendered nearly identical to plain text. You's complaint
  // ("just text saying if u want website pay $500"). Post-fix: full
  // DOCTYPE-wrapped HTML with inline-styled body, clickable mockup preview
  // card, accent-colored CTA, and signature block. Mirrors the styling of
  // lib/email-template.cjs without re-running its content logic (V2 already
  // has industry-specific copy that's better than the template's getContent).
  const accent = '#7c3aed'; // YourAgency purple
  const safeBiz = String(lead.business || '').replace(/[<>"']/g, '');
  const paragraphs = text.split('\n\n').filter(Boolean);
  const bodyHTML = paragraphs.map((p, i) => {
    // Last 4 paragraphs are signature/opt-out — render smaller + muted
    if (i >= paragraphs.length - 4) {
      return `<p style="margin:8px 0;font-size:13px;color:#71717a;line-height:1.55;">${p.replace(/\n/g, '<br>')}</p>`;
    }
    let html = p.replace(/\n/g, '<br>');
    if (mockupUrl && html.includes(mockupUrl)) {
      html = html.replace(mockupUrl, `<a href="${mockupUrl}" style="color:${accent};text-decoration:underline;">${mockupUrl}</a>`);
    }
    return `<p style="margin:14px 0;font-size:15px;color:#0f172a;line-height:1.6;">${html}</p>`;
  }).join('');

  const previewCard = mockupUrl ? `
    <div style="margin:24px 0;">
      <a href="${mockupUrl}" style="display:block;text-decoration:none;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;background:linear-gradient(135deg,${accent}08,${accent}15);padding:28px 24px;">
        <div style="background:#fff;border-radius:8px;padding:18px 22px;box-shadow:0 4px 16px rgba(0,0,0,0.04);text-align:center;">
          <div style="font-size:18px;font-weight:700;color:#09090B;margin-bottom:6px;letter-spacing:-0.02em;">${safeBiz}</div>
          <div style="font-size:11px;color:${accent};font-weight:600;text-transform:uppercase;letter-spacing:0.08em;">Click to view your free preview</div>
        </div>
      </a>
    </div>` : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safeBiz}</title>
</head>
<body style="margin:0;padding:0;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f8fafc;padding:32px 0;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff;border-radius:14px;box-shadow:0 1px 3px rgba(0,0,0,0.05);max-width:600px;width:100%;">
<tr><td style="padding:32px 36px;">
${bodyHTML}
${previewCard}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return { subject, text, html };
}

module.exports = { buildEmail1V2, getPersonalizedLineSync, pickIndustryReasoning, pluralizeIndustry };

// CLI for inspection
if (require.main === module) {
  const lead = {
    business: process.argv[2] || 'Cornerstone Roofing & Home Improvements',
    industry: process.argv[3] || 'roofing',
    contact: process.argv[4] || 'Chet',
    // Mockup URL omitted on purpose — exercise the slug-fallback path
  };
  const r = buildEmail1V2(lead);
  console.log('=== SUBJECT ===');
  console.log(r.subject);
  console.log('\n=== TEXT ===');
  console.log(r.text);
}
