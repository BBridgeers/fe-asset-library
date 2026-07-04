'use strict';
/**
 * lib/mockup-lite.cjs — minimal HTML mockup for low-bucket leads.
 *
 * SM-117 (2026-04-27, post-sweep Shift 53). The full lib/mockup.cjs
 * generateMockup() produces 54 KB of polished, custom-styled HTML per
 * prospect. That's the right move for top-bucket leads. For the 321
 * low-bucket leads (per SM-077 scorer), it burns disk + Netlify deploy
 * budget on prospects unlikely to convert.
 *
 * This builder produces a 5-8 KB single-file HTML preview with:
 *   - Industry-appropriate header gradient
 *   - Business name, hours, phone (if present)
 *   - Three service cards
 *   - Mobile-responsive layout
 *   - Same FLUX badge + mockup banner as full version (so it reads as
 *     a preview, not a real site)
 *
 * Same generateMockup() signature so callers can swap. Returns HTML.
 *
 * When to use:
 *   - bucket(lead) === 'low' OR
 *   - explicit --lite flag in mockup-queue
 *   - mockup-deployer respects the size signal and treats lite + full
 *     interchangeably for upload
 */

function slugify(name) {
  return String(name || 'mockup').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

const INDUSTRY_COLORS = {
  roofing:    { p: '#A855F7', a: '#F59E0B' },
  plumbing:   { p: '#3B82F6', a: '#06B6D4' },
  hvac:       { p: '#EF4444', a: '#F97316' },
  veterinary: { p: '#10B981', a: '#84CC16' },
  dental:     { p: '#06B6D4', a: '#0EA5E9' },
  electrical: { p: '#F59E0B', a: '#FCD34D' },
  cleaning:   { p: '#8B5CF6', a: '#A78BFA' },
  landscaping:{ p: '#22C55E', a: '#A3E635' },
  auto:       { p: '#1E40AF', a: '#3B82F6' },
  default:    { p: '#7C3AED', a: '#9333EA' },
};

const INDUSTRY_SERVICES = {
  roofing: ['Roof Inspections', 'Storm Damage Repair', 'New Roof Install'],
  plumbing: ['24/7 Emergency', 'Drain Cleaning', 'Water Heater Service'],
  hvac: ['AC & Furnace Service', 'Tune-Ups', 'Replacement & Install'],
  veterinary: ['Wellness Visits', 'Surgery & Dental', 'Emergency Care'],
  dental: ['Cleanings & Exams', 'Cosmetic Dentistry', 'Insurance Welcomed'],
  electrical: ['Panel Upgrades', '24/7 Emergency', 'EV Charger Install'],
  cleaning: ['Recurring Service', 'Move-In/Out Deep Clean', 'Insured & Bonded'],
  landscaping: ['Spring/Fall Cleanup', 'Mowing & Mulching', 'Hardscape Design'],
  auto: ['Oil & Brakes', 'Diagnostics', 'AC & Transmission'],
  default: ['Free Estimates', 'Quality Workmanship', 'Local & Trusted'],
};

function generateMockupLite(opts) {
  const business = opts.business || 'Local Business';
  const industry = String(opts.industry || 'default').toLowerCase();
  const phone = opts.phone || '';
  const phoneDigits = String(phone).replace(/\D/g, '');
  const address = opts.address || 'YourCity, XX';
  const hours = opts.hours || 'Mon-Fri 8am-6pm';

  const colors = INDUSTRY_COLORS[industry] || INDUSTRY_COLORS.default;
  const services = INDUSTRY_SERVICES[industry] || INDUSTRY_SERVICES.default;
  const shortName = String(business).replace(/,?\s*(LLC|Inc\.?|Co\.?|Corp\.?)$/i, '').trim();

  const html = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${shortName} — Preview</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#1f2937;line-height:1.6;background:#f9fafb}
  .mbanner{position:fixed;top:0;left:0;right:0;z-index:99998;background:linear-gradient(90deg,${colors.p},${colors.a});color:#fff;text-align:center;padding:8px;font-size:12px;font-weight:700}
  .youragency-badge{position:fixed;bottom:16px;right:16px;z-index:99999;background:linear-gradient(135deg,#7C3AED,#9333EA);color:#fff;padding:8px 14px;border-radius:8px;font-size:11px;font-weight:700;text-decoration:none;box-shadow:0 4px 12px rgba(124,58,237,0.4)}
  header.hero{background:linear-gradient(135deg,${colors.p} 0%,${colors.a} 100%);color:#fff;padding:80px 24px 64px;text-align:center;margin-top:32px}
  header.hero h1{font-size:2.5rem;font-weight:800;margin-bottom:12px;line-height:1.1}
  header.hero p{font-size:1.1rem;opacity:0.95;max-width:600px;margin:0 auto 24px}
  header.hero .cta{display:inline-block;background:#fff;color:${colors.p};padding:14px 28px;border-radius:8px;font-weight:700;text-decoration:none;font-size:1rem}
  .info-bar{background:#fff;padding:18px 24px;text-align:center;border-bottom:1px solid #e5e7eb;font-size:14px}
  .info-bar span{margin:0 12px;color:#4b5563}
  .info-bar a{color:${colors.p};text-decoration:none;font-weight:700}
  main{max-width:1100px;margin:0 auto;padding:48px 24px}
  h2{font-size:1.8rem;font-weight:700;margin-bottom:32px;text-align:center;color:#111827}
  .services{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin-bottom:48px}
  .service{background:#fff;padding:28px 22px;border-radius:12px;box-shadow:0 1px 3px rgba(0,0,0,0.06);border-top:4px solid ${colors.p};transition:transform 0.2s}
  .service:hover{transform:translateY(-3px)}
  .service h3{font-size:1.2rem;font-weight:700;margin-bottom:10px;color:#111827}
  .service p{color:#6b7280;font-size:0.95rem}
  footer{background:#111827;color:#9ca3af;text-align:center;padding:32px 24px;font-size:14px}
  footer strong{color:#fff}
  @media(max-width:600px){
    header.hero{padding:60px 20px 48px}
    header.hero h1{font-size:1.8rem}
    main{padding:32px 16px}
  }
</style>
</head><body>
<div class="mbanner">PREVIEW MOCKUP — built by Your Agency for ${shortName}</div>

<header class="hero">
  <h1>${shortName}</h1>
  <p>Trusted ${industry === 'default' ? 'local' : industry} services in ${address.split(',')[0] || 'YourCity'}.</p>
  ${phone ? `<a href="tel:${phoneDigits}" class="cta">Call ${phone}</a>` : `<a href="#contact" class="cta">Get a Free Quote</a>`}
</header>

<div class="info-bar">
  ${phone ? `<span>📞 <a href="tel:${phoneDigits}">${phone}</a></span>` : ''}
  <span>📍 ${address}</span>
  <span>🕐 ${hours}</span>
</div>

<main>
  <h2>What We Do</h2>
  <div class="services">
    ${services.map(s => `<div class="service"><h3>${s}</h3><p>Professional ${s.toLowerCase()} for homeowners and businesses across the local metro area.</p></div>`).join('')}
  </div>
</main>

<footer>
  <strong>${shortName}</strong><br>
  ${address} · ${phone || ''} · ${hours}<br><br>
  <em>This is a preview mockup. Real site coming with your approval.</em>
</footer>

<a href="https://youragency.com" class="youragency-badge">⚡ Built by Your Agency</a>
</body></html>`;

  return html;
}

module.exports = { generateMockupLite, slugify, INDUSTRY_COLORS, INDUSTRY_SERVICES };

// CLI
if (require.main === module) {
  const lead = {
    business: process.argv[2] || "Pauley's Sewer & Drain",
    industry: process.argv[3] || 'plumbing',
    phone: process.argv[4] || '(248) 555-0123',
    address: 'YourCity, XX',
  };
  const html = generateMockupLite(lead);
  console.log(`Generated ${html.length} bytes for ${lead.business}`);
  console.log('First 600 chars:');
  console.log(html.slice(0, 600));
}
