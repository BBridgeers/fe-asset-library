#!/usr/bin/env node
'use strict';

/**
 * godly-mockup-generator.cjs — Godly-tier mockups with GSAP motion.
 *
 * Elevated template: Inter font, full-bleed hero, GSAP scroll animations,
 * parallax, counter stats, marquee trust strip, card stagger. Layout varies
 * per-industry family so mockups don't all feel identical:
 *
 *   - corporate (dental, insurance, legal, vet, wellness) → centered dramatic
 *     hero + parallax bg, counter stats, card stagger
 *   - trade     (hvac, plumbing, roofing, towing, auto_repair, moving) →
 *     asymmetric split hero, bold accent slab, badge strip
 *   - lifestyle (restaurant, salon, barbershop, gym, cleaning) → full-bleed
 *     image hero with overlay, marquee strip
 *   - default   → Linear-minimal clean
 *
 * Usage:
 *   node scripts/godly-mockup-generator.cjs --business "Summit Dental" --industry dental --phone "(248) 681-3600"
 *   node scripts/godly-mockup-generator.cjs --batch 20
 *   node scripts/godly-mockup-generator.cjs --top 20     # Top 20 call-prep leads (regen)
 *   node scripts/godly-mockup-generator.cjs --all
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { log, loadEnv, paths } = require('../lib/core.cjs');
const { logSoftFailure } = require('../lib/soft-failure.cjs');

loadEnv();

const MOCKUP_DIR = process.env.MOCKUP_DIR || path.join(os.homedir(), 'OneDrive', 'Desktop', 'mockups');
const HERO_IMG_MAP = {
  dental: 'hero-images/dental.jpg', insurance: 'hero-images/insurance.jpg', vet: 'hero-images/vet.jpg',
  wellness: 'hero-images/wellness.jpg', pharmacy: 'hero-images/pharmacy.jpg', medical: 'hero-images/wellness.jpg',
  hvac: 'hero-images/hvac.jpg', plumbing: 'hero-images/plumbing.jpg', roofing: 'hero-images/roofing.jpg',
  towing: 'hero-images/towing.jpg', auto_repair: 'hero-images/auto_repair.jpg', moving: 'hero-images/moving.jpg',
  restaurant: 'hero-images/restaurant.jpg', salon: 'hero-images/salon.jpg', barbershop: 'hero-images/barbershop.jpg',
  gym: 'hero-images/gym.jpg', cleaning: 'hero-images/cleaning.jpg', daycare: 'hero-images/daycare.jpg',
  childcare: 'hero-images/daycare.jpg',
};
function getHeroImg(industry) { return HERO_IMG_MAP[industry] || 'hero-images/default.jpg'; }
const BATCH = parseInt(process.argv.find(a => a.startsWith('--batch'))?.split('=')[1] || process.argv[process.argv.indexOf('--batch') + 1] || '0', 10);
const TOP = parseInt(process.argv[process.argv.indexOf('--top') + 1] || '0', 10);
const ALL = process.argv.includes('--all');
const REGEN = process.argv.includes('--regen');

// ── Industry Themes ──────────────────────────────────────────────

const THEMES = {
  dental: {
    family: 'corporate', accent: '#7C3AED', accent2: '#5B21B6',
    heroTitle: () => `A smile\nengineered\nfor trust.`,
    heroSub: (biz) => `${biz} — precision dental care for YourState families.`,
    services: ['General Dentistry', 'Cosmetic Dentistry', 'Dental Implants', 'Emergency Care', 'Teeth Whitening', 'Invisalign'],
    cta: 'Book Your Appointment',
    trust: ['500+ Five-Star Reviews', 'Same-Day Emergency', 'Insurance Accepted', 'Free Consultation'],
    stats: [['12k+', 'patients served'], ['4.9', 'google rating'], ['20+', 'years experience'], ['24/7', 'emergency line']],
    hero_bg: 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 50%, #DDD6FE 100%)',
  },
  insurance: {
    family: 'corporate', accent: '#1E40AF', accent2: '#1E3A8A',
    heroTitle: () => `Coverage\nbuilt on\ncertainty.`,
    heroSub: (biz) => `${biz} — protecting YourCity families and businesses.`,
    services: ['Auto Insurance', 'Home Insurance', 'Life Insurance', 'Business Insurance', 'Health Plans', 'Free Quote'],
    cta: 'Get a Free Quote',
    trust: ['Independent Agent', 'Multiple Carriers', 'Claims Support', 'Personalized Plans'],
    stats: [['2k+', 'policies written'], ['30+', 'carriers'], ['98%', 'claim approval'], ['24/7', 'claims line']],
    hero_bg: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #BFDBFE 100%)',
  },
  vet: {
    family: 'corporate', accent: '#059669', accent2: '#047857',
    heroTitle: () => `Care that\nspeaks to\nevery animal.`,
    heroSub: (biz) => `${biz} — veterinary care built on compassion and science.`,
    services: ['Wellness Exams', 'Vaccinations', 'Surgery', 'Dental Care', 'Emergency Vet', 'Pet Pharmacy'],
    cta: 'Book a Visit',
    trust: ['AAHA Accredited', 'Fear-Free Certified', 'Emergency Care', 'Compassionate Team'],
    stats: [['8k+', 'pets treated'], ['4.9', 'google rating'], ['15+', 'years trusted'], ['24/7', 'emergency vet']],
    hero_bg: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 50%, #A7F3D0 100%)',
  },

  hvac: {
    family: 'trade', accent: '#DC2626', accent2: '#991B1B',
    heroTitle: () => `Comfort,\nwithout\ncompromise.`,
    heroSub: (biz) => `${biz} — 24/7 heating & cooling across YourCity.`,
    services: ['AC Repair & Install', 'Furnace Service', 'Duct Cleaning', '24/7 Emergency', 'Maintenance Plans', 'Air Quality'],
    cta: 'Get a Free Quote',
    trust: ['Licensed & Insured', '24/7 Emergency', 'Upfront Pricing', '100% Satisfaction'],
    stats: [['3k+', 'homes serviced'], ['24/7', 'availability'], ['15+', 'years experience'], ['< 2hr', 'response time']],
    hero_bg: 'linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 50%, #FECACA 100%)',
  },
  plumbing: {
    family: 'trade', accent: '#0369A1', accent2: '#0C4A6E',
    heroTitle: () => `Fast.\nReliable.\nDone right.`,
    heroSub: (biz) => `${biz} — licensed plumbing pros serving local metro.`,
    services: ['Drain Cleaning', 'Pipe Repair', 'Water Heaters', 'Sewer Line', '24/7 Emergency', 'Remodeling'],
    cta: 'Call Now',
    trust: ['Same-Day Service', 'Licensed & Bonded', 'No Hidden Fees', 'Veteran Owned'],
    stats: [['5k+', 'jobs completed'], ['< 60min', 'response'], ['100%', 'licensed crew'], ['24/7', 'dispatch']],
    hero_bg: 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 50%, #BAE6FD 100%)',
  },
  roofing: {
    family: 'trade', accent: '#1D4ED8', accent2: '#1E3A8A',
    heroTitle: () => `Protect\nwhat matters\nmost.`,
    heroSub: (biz) => `${biz} — licensed roofing contractors. Storm damage specialists.`,
    services: ['Roof Repair', 'Roof Replacement', 'Storm Damage', 'Gutters', 'Free Inspection', 'Insurance Claims'],
    cta: 'Free Inspection',
    trust: ['Licensed & Insured', 'Free Estimates', 'Storm Damage Experts', '25-Year Warranty'],
    stats: [['1.2k+', 'roofs installed'], ['25yr', 'warranty'], ['48hr', 'storm response'], ['A+', 'BBB rated']],
    hero_bg: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #BFDBFE 100%)',
  },
  towing: {
    family: 'trade', accent: '#EA580C', accent2: '#9A3412',
    heroTitle: () => `Stuck?\nWe're on\nour way.`,
    heroSub: (biz) => `${biz} — fast, affordable towing & roadside. 24/7.`,
    services: ['Emergency Towing', 'Flatbed Service', 'Jump Start', 'Lockout Service', 'Tire Change', 'Accident Recovery'],
    cta: 'Call Now — 24/7',
    trust: ['24/7 Dispatch', 'Fast Response', 'Affordable Rates', 'All Vehicles'],
    stats: [['10k+', 'tows completed'], ['< 30min', 'arrival time'], ['24/7', 'dispatch'], ['4.8', 'google rating']],
    hero_bg: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 50%, #FED7AA 100%)',
  },
  auto_repair: {
    family: 'trade', accent: '#C2410C', accent2: '#7C2D12',
    heroTitle: () => `Your car.\nOur\nexpertise.`,
    heroSub: (biz) => `${biz} — honest auto repair. ASE certified.`,
    services: ['Oil Change', 'Brake Service', 'Engine Repair', 'Diagnostics', 'Tire Service', 'AC Repair'],
    cta: 'Schedule Service',
    trust: ['ASE Certified', 'Fair Pricing', 'Same-Day Service', 'All Makes & Models'],
    stats: [['20k+', 'vehicles serviced'], ['ASE', 'certified'], ['same-day', 'most jobs'], ['4.8', 'google rating']],
    hero_bg: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 50%, #FED7AA 100%)',
  },
  moving: {
    family: 'trade', accent: '#B45309', accent2: '#78350F',
    heroTitle: () => `Moving,\nmade\nsimple.`,
    heroSub: (biz) => `${biz} — licensed movers serving YourCity and YourState.`,
    services: ['Local Moving', 'Long Distance', 'Packing Services', 'Storage', 'Commercial Moving', 'Piano Moving'],
    cta: 'Get a Free Quote',
    trust: ['Licensed & Insured', 'No Hidden Fees', 'On-Time Guarantee', 'Careful Handling'],
    stats: [['5k+', 'moves completed'], ['0', 'damage claims*'], ['on-time', 'guarantee'], ['4.9', 'google rating']],
    hero_bg: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 50%, #FDE68A 100%)',
  },

  restaurant: {
    family: 'lifestyle', accent: '#BE123C', accent2: '#881337',
    heroTitle: () => `Taste the\ndifference.`,
    heroSub: (biz) => `${biz} — authentic flavors, unforgettable experiences.`,
    services: ['Dine In', 'Takeout & Delivery', 'Catering', 'Private Events', 'Online Ordering', 'Gift Cards'],
    cta: 'View Our Menu',
    trust: ['Fresh Daily', '4.8 Stars on Google', 'Family Owned', 'Order Online'],
    stats: [['4.8', 'google rating'], ['100k+', 'meals served'], ['fresh', 'daily prep'], ['10+', 'years']],
    hero_bg: 'linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 50%, #FECDD3 100%)',
  },
  salon: {
    family: 'lifestyle', accent: '#DB2777', accent2: '#9D174D',
    heroTitle: () => `Glow up\nstarts\nhere.`,
    heroSub: (biz) => `${biz} — hair, nails, and beauty services that shine.`,
    services: ['Hair Styling', 'Color & Highlights', 'Nails', 'Waxing', 'Facials', 'Bridal Packages'],
    cta: 'Book Appointment',
    trust: ['Licensed Stylists', 'Premium Products', 'Walk-Ins Welcome', 'Gift Cards'],
    stats: [['4.9', 'google rating'], ['8k+', 'clients'], ['premium', 'products'], ['10+', 'years']],
    hero_bg: 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 50%, #FBCFE8 100%)',
  },
  barbershop: {
    family: 'lifestyle', accent: '#18181B', accent2: '#27272A',
    heroTitle: () => `Look\nsharp.\nFeel sharp.`,
    heroSub: (biz) => `${biz} — premium cuts and grooming. Walk-ins welcome.`,
    services: ['Haircuts', 'Beard Trim', 'Hot Towel Shave', 'Kids Cuts', 'Fades & Lineups', 'Hair Design'],
    cta: 'Book Now',
    trust: ['Walk-Ins Welcome', '5-Star Rated', 'Master Barbers', 'Clean Shop'],
    stats: [['5.0', 'google rating'], ['master', 'barbers'], ['walk-ins', 'welcome'], ['15+', 'years']],
    hero_bg: 'linear-gradient(135deg, #FAFAFA 0%, #F4F4F5 50%, #E4E4E7 100%)',
  },
  gym: {
    family: 'lifestyle', accent: '#16A34A', accent2: '#14532D',
    heroTitle: () => `Train hard.\nGet\nresults.`,
    heroSub: (biz) => `${biz} — modern equipment, expert trainers, zero judgment.`,
    services: ['Personal Training', 'Group Classes', 'Free Weights', 'Cardio Zone', 'Sauna & Recovery', 'Nutrition Coaching'],
    cta: 'Start Free Trial',
    trust: ['No Contract', 'Open 24/7', 'Certified Trainers', 'First Week Free'],
    stats: [['24/7', 'access'], ['500+', 'active members'], ['certified', 'trainers'], ['4.9', 'google rating']],
    hero_bg: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 50%, #BBF7D0 100%)',
  },
  cleaning: {
    family: 'lifestyle', accent: '#0D9488', accent2: '#134E4A',
    heroTitle: () => `Spotless.\nEvery\ntime.`,
    heroSub: (biz) => `${biz} — professional cleaning for homes and businesses.`,
    services: ['Deep Cleaning', 'Regular Maintenance', 'Move-In/Out', 'Office Cleaning', 'Carpet Cleaning', 'Window Cleaning'],
    cta: 'Get a Free Quote',
    trust: ['Bonded & Insured', 'Eco-Friendly', 'Satisfaction Guaranteed', 'Background Checked'],
    stats: [['2k+', 'homes cleaned'], ['eco', 'friendly'], ['bonded', '& insured'], ['4.9', 'google rating']],
    hero_bg: 'linear-gradient(135deg, #F0FDFA 0%, #CCFBF1 50%, #99F6E4 100%)',
  },

  default: {
    family: 'default', accent: '#6366F1', accent2: '#4338CA',
    heroTitle: () => `Built to\nmove your\nbusiness.`,
    heroSub: (biz) => `${biz} — professional services you can trust.`,
    services: ['Our Services', 'About Us', 'Testimonials', 'Contact', 'Free Consultation', 'Get Started'],
    cta: 'Get Started Today',
    trust: ['Trusted by 100+', 'Licensed & Insured', '5-Star Service', 'Free Estimates'],
    stats: [['100+', 'clients served'], ['4.9', 'google rating'], ['licensed', '& insured'], ['years', 'of experience']],
    hero_bg: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 50%, #C7D2FE 100%)',
  },
};

// ── Template ─────────────────────────────────────────────────────

function escapeHTML(s) { return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function renderHeroByFamily(family, theme, business, phoneClean, phone) {
  const lines = theme.heroTitle().split('\n');
  const titleHTML = lines.map((ln, i) =>
    `<span class="hero-line" data-line="${i}">${escapeHTML(ln)}</span>`
  ).join('');

  if (family === 'corporate') {
    return `
<section class="hero corporate">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-inner">
    <div class="hero-eyebrow reveal">${escapeHTML(business)}</div>
    <h1 class="hero-title">${titleHTML}</h1>
    <p class="hero-sub reveal">${escapeHTML(theme.heroSub(business))}</p>
    <div class="hero-ctas reveal">
      <a href="tel:${phoneClean}" class="btn btn-primary">${escapeHTML(theme.cta)}</a>
      <a href="#services" class="btn btn-ghost">Our services →</a>
    </div>
    <div class="hero-tags reveal">
      ${theme.services.slice(0, 4).map(s => `<span>${escapeHTML(s)}</span>`).join('')}
    </div>
  </div>
</section>`;
  }

  if (family === 'trade') {
    return `
<section class="hero trade">
  <div class="hero-grid">
    <div class="hero-left">
      <div class="hero-eyebrow reveal">${escapeHTML(business)}</div>
      <h1 class="hero-title">${titleHTML}</h1>
      <p class="hero-sub reveal">${escapeHTML(theme.heroSub(business))}</p>
      <div class="hero-ctas reveal">
        <a href="tel:${phoneClean}" class="btn btn-primary">${escapeHTML(phone || theme.cta)}</a>
        <a href="#services" class="btn btn-ghost">What we do →</a>
      </div>
    </div>
    <div class="hero-right reveal-scale" aria-hidden="true">
      <div class="accent-slab"></div>
      <div class="hero-img-tile"></div>
      <div class="badge-stack">
        ${theme.trust.slice(0, 3).map((t, i) => `<div class="badge" style="animation-delay:${0.3 + i * 0.15}s">${escapeHTML(t)}</div>`).join('')}
      </div>
    </div>
  </div>
</section>`;
  }

  if (family === 'lifestyle') {
    return `
<section class="hero lifestyle">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-overlay" aria-hidden="true"></div>
  <div class="hero-inner">
    <div class="hero-eyebrow reveal">${escapeHTML(business)}</div>
    <h1 class="hero-title">${titleHTML}</h1>
    <p class="hero-sub reveal">${escapeHTML(theme.heroSub(business))}</p>
    <div class="hero-ctas reveal">
      <a href="tel:${phoneClean}" class="btn btn-primary">${escapeHTML(theme.cta)}</a>
    </div>
  </div>
  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      ${[...theme.trust, ...theme.trust].map(t => `<span>${escapeHTML(t)}</span><span class="dot">•</span>`).join('')}
    </div>
  </div>
</section>`;
  }

  // default
  return `
<section class="hero default">
  <div class="hero-inner">
    <div class="hero-eyebrow reveal">${escapeHTML(business)}</div>
    <h1 class="hero-title">${titleHTML}</h1>
    <p class="hero-sub reveal">${escapeHTML(theme.heroSub(business))}</p>
    <div class="hero-ctas reveal">
      <a href="tel:${phoneClean}" class="btn btn-primary">${escapeHTML(theme.cta)}</a>
    </div>
  </div>
</section>`;
}

function generateMockup(business, industry, phone, email, city, contact) {
  const theme = THEMES[industry] || THEMES.default;
  const family = theme.family;
  const phoneClean = (phone || '').replace(/[^\d+]/g, '');
  const brand = business.split(/\s+/).slice(0, 2).join(' ').toLowerCase();

  const heroBlock = renderHeroByFamily(family, theme, business, phoneClean, phone);

  return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHTML(business)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  :root {
    --font-sans: 'Inter', -apple-system, system-ui, sans-serif;
    --accent: ${theme.accent};
    --accent-2: ${theme.accent2};
    --bg: #ffffff;
    --fg: #0A0A0B;
    --muted: #6B7280;
    --faint: #9CA3AF;
    --line: #E5E7EB;
    --surface: #F9FAFB;
    --surface-2: #F3F4F6;
    --hero-bg: ${theme.hero_bg};
    --hero-img: url('${getHeroImg(industry)}');
    --radius: 14px;
    --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { font-size: 16px; scroll-behavior: smooth; -webkit-text-size-adjust: none; }
  body {
    font-family: var(--font-sans);
    font-weight: 400;
    letter-spacing: -0.011em;
    line-height: 1.5;
    color: var(--fg);
    background: var(--bg);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    overflow-x: hidden;
  }
  a { color: inherit; text-decoration: none; }
  img { display: block; max-width: 100%; }

  /* Nav */
  nav.top {
    position: fixed; top: 0; left: 0; right: 0; z-index: 50;
    display: flex; justify-content: space-between; align-items: center;
    padding: 18px max(24px, 5vw);
    background: rgba(255,255,255,0.72);
    backdrop-filter: saturate(180%) blur(20px);
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    border-bottom: 1px solid rgba(0,0,0,0.05);
  }
  nav .logo { font-size: 17px; font-weight: 600; letter-spacing: -0.02em; }
  nav .links { display: flex; gap: 32px; }
  nav .links a { font-size: 14px; color: var(--muted); transition: color .2s; }
  nav .links a:hover { color: var(--fg); }
  nav .cta-mini { font-size: 13px; font-weight: 500; padding: 9px 16px; border-radius: 999px; background: var(--fg); color: #fff; }

  /* Buttons */
  .btn { display: inline-flex; align-items: center; gap: 8px; padding: 15px 26px; border-radius: 999px; font-size: 15px; font-weight: 500; letter-spacing: -0.01em; transition: transform .25s var(--ease-out), box-shadow .25s; }
  .btn-primary { background: var(--accent); color: #fff; box-shadow: 0 8px 30px -10px var(--accent); }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 40px -8px var(--accent); }
  .btn-ghost { color: var(--fg); }
  .btn-ghost:hover { color: var(--accent); }

  /* Reveal system */
  .reveal { opacity: 0; transform: translateY(24px); transition: opacity .8s var(--ease-out), transform .8s var(--ease-out); }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .reveal-scale { opacity: 0; transform: scale(0.96); transition: opacity .8s var(--ease-out), transform .8s var(--ease-out); }
  .reveal-scale.visible { opacity: 1; transform: scale(1); }

  /* Hero title shared */
  .hero-title {
    font-size: clamp(48px, 8vw, 112px);
    font-weight: 600;
    line-height: 0.95;
    letter-spacing: -0.04em;
    max-width: 12ch;
  }
  .hero-line { display: block; opacity: 0; transform: translateY(30px) skewY(2deg); filter: blur(8px); transition: opacity .9s var(--ease-out), transform .9s var(--ease-out), filter .9s var(--ease-out); }
  .hero-line.visible { opacity: 1; transform: translateY(0) skewY(0); filter: blur(0); }
  .hero-eyebrow { font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); margin-bottom: 22px; font-weight: 500; }
  .hero-sub { font-size: clamp(16px, 1.4vw, 19px); color: var(--muted); max-width: 52ch; margin-top: 28px; line-height: 1.55; }
  .hero-ctas { display: flex; gap: 14px; align-items: center; margin-top: 40px; flex-wrap: wrap; }
  .hero-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 48px; }
  .hero-tags span { font-size: 13px; padding: 8px 16px; border: 1px solid var(--line); border-radius: 999px; color: var(--muted); background: rgba(255,255,255,0.6); backdrop-filter: blur(6px); }

  /* CORPORATE hero — centered dramatic */
  .hero.corporate { position: relative; min-height: 100vh; padding: 140px max(24px, 6vw) 80px; overflow: hidden; }
  .hero.corporate .hero-bg { position: absolute; inset: -20% -10% 0 -10%; background-image: var(--hero-img); background-size: cover; background-position: center; will-change: transform; }
  .hero.corporate .hero-bg::before { content: ''; position: absolute; inset: 0; background: var(--hero-bg); opacity: 0.55; mix-blend-mode: multiply; }
  .hero.corporate .hero-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.6) 45%, rgba(255,255,255,0.95) 80%, #fff 100%); }
  .hero.corporate .hero-inner { position: relative; max-width: 1280px; margin: 0 auto; padding-top: 80px; }

  /* TRADE hero — asymmetric split */
  .hero.trade { min-height: 100vh; padding: 140px max(24px, 5vw) 60px; background: var(--surface); position: relative; overflow: hidden; }
  .hero.trade .hero-grid { max-width: 1360px; margin: 0 auto; display: grid; grid-template-columns: 1.3fr 1fr; gap: 60px; align-items: center; }
  .hero.trade .hero-left { padding-top: 60px; }
  .hero.trade .hero-right { position: relative; min-height: 560px; }
  .hero.trade .accent-slab { position: absolute; inset: 0; background: linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%); border-radius: var(--radius); transform: rotate(-2deg); box-shadow: 0 40px 80px -30px var(--accent); }
  .hero.trade .hero-img-tile { position: absolute; inset: 10px; background-image: var(--hero-img); background-size: cover; background-position: center; border-radius: var(--radius); mix-blend-mode: luminosity; opacity: 0.35; }
  .hero.trade .badge-stack { position: relative; padding: 50px 36px; display: flex; flex-direction: column; gap: 18px; }
  .hero.trade .badge { padding: 18px 22px; background: rgba(255,255,255,0.96); border-radius: 10px; font-size: 15px; font-weight: 500; color: var(--fg); box-shadow: 0 14px 34px -18px rgba(0,0,0,0.3); transform: translateX(20px); opacity: 0; animation: slideIn 0.8s var(--ease-out) forwards; }
  @keyframes slideIn { to { transform: translateX(0); opacity: 1; } }

  /* LIFESTYLE hero — full bleed overlay */
  .hero.lifestyle { position: relative; min-height: 100vh; padding: 140px max(24px, 6vw) 60px; overflow: hidden; color: #fff; }
  .hero.lifestyle .hero-bg { position: absolute; inset: 0; background-image: var(--hero-img); background-size: cover; background-position: center; will-change: transform; }
  .hero.lifestyle .hero-bg::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 60%, #000 120%); opacity: 0.65; mix-blend-mode: multiply; }
  .hero.lifestyle .hero-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.55) 100%); }
  .hero.lifestyle .hero-inner { position: relative; max-width: 1280px; margin: 0 auto; padding-top: 60px; }
  .hero.lifestyle .hero-eyebrow { color: rgba(255,255,255,0.7); }
  .hero.lifestyle .hero-sub { color: rgba(255,255,255,0.85); }
  .hero.lifestyle .btn-primary { background: #fff; color: var(--fg); box-shadow: 0 14px 40px -10px rgba(0,0,0,0.4); }
  .hero.lifestyle .marquee { position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 0; background: rgba(0,0,0,0.4); overflow: hidden; border-top: 1px solid rgba(255,255,255,0.1); }
  .hero.lifestyle .marquee-track { display: inline-flex; gap: 24px; white-space: nowrap; animation: scroll 35s linear infinite; font-size: 13px; letter-spacing: 0.04em; color: rgba(255,255,255,0.85); text-transform: uppercase; }
  .hero.lifestyle .marquee-track span { padding: 0 12px; }
  .hero.lifestyle .marquee-track .dot { color: rgba(255,255,255,0.4); }
  @keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }

  /* DEFAULT hero */
  .hero.default { padding: 180px max(24px, 6vw) 80px; background: var(--surface); }
  .hero.default .hero-inner { max-width: 1280px; margin: 0 auto; }

  /* Section */
  section.block { padding: 120px max(24px, 6vw); }
  .container { max-width: 1280px; margin: 0 auto; }
  .section-label { font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); font-weight: 600; margin-bottom: 16px; }
  .section-title { font-size: clamp(32px, 4.5vw, 56px); font-weight: 600; letter-spacing: -0.03em; line-height: 1.05; max-width: 18ch; }
  .section-sub { font-size: 18px; color: var(--muted); max-width: 52ch; margin-top: 18px; line-height: 1.6; }

  /* Stats strip */
  .stats { padding: 80px max(24px, 6vw); background: var(--fg); color: #fff; }
  .stats-grid { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 40px; }
  .stat { border-left: 2px solid rgba(255,255,255,0.1); padding-left: 24px; }
  .stat .num { font-size: clamp(36px, 4.5vw, 64px); font-weight: 600; letter-spacing: -0.03em; line-height: 1; color: #fff; }
  .stat .label { font-size: 13px; color: rgba(255,255,255,0.6); margin-top: 12px; text-transform: uppercase; letter-spacing: 0.06em; }

  /* Service grid */
  .service-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-top: 60px; }
  .service-card { padding: 36px 32px; background: var(--surface); border-radius: var(--radius); border: 1px solid var(--line); transition: transform .35s var(--ease-out), box-shadow .35s; }
  .service-card:hover { transform: translateY(-6px); box-shadow: 0 24px 50px -20px rgba(0,0,0,0.15); border-color: var(--accent); }
  .service-card .num { font-size: 13px; color: var(--accent); font-weight: 500; margin-bottom: 16px; letter-spacing: 0.05em; }
  .service-card h3 { font-size: 22px; font-weight: 600; letter-spacing: -0.02em; margin-bottom: 10px; }
  .service-card p { font-size: 15px; color: var(--muted); line-height: 1.6; }

  /* CTA slab */
  .cta-slab { padding: 120px max(24px, 6vw); text-align: center; background: linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%); color: #fff; }
  .cta-slab h2 { font-size: clamp(36px, 5vw, 64px); font-weight: 600; letter-spacing: -0.03em; max-width: 20ch; margin: 0 auto 20px; }
  .cta-slab p { font-size: 18px; color: rgba(255,255,255,0.85); max-width: 40ch; margin: 0 auto 40px; }
  .cta-slab .btn-primary { background: #fff; color: var(--fg); }

  /* Footer */
  footer { padding: 80px max(24px, 6vw) 40px; background: var(--surface); }
  .footer-grid { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 60px; }
  .footer-brand .brand { font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
  .footer-brand p { font-size: 14px; color: var(--muted); max-width: 30ch; margin-top: 12px; }
  .footer-col label { font-size: 11px; color: var(--faint); text-transform: uppercase; letter-spacing: 0.1em; display: block; margin-bottom: 16px; font-weight: 500; }
  .footer-col a { display: block; font-size: 14px; color: var(--fg); margin-bottom: 10px; transition: color .2s; }
  .footer-col a:hover { color: var(--accent); }
  .footer-bottom { max-width: 1280px; margin: 60px auto 0; padding-top: 30px; border-top: 1px solid var(--line); display: flex; justify-content: space-between; font-size: 13px; color: var(--muted); }
  .footer-bottom a { color: var(--accent); }

  @media (max-width: 900px) {
    nav .links { display: none; }
    .hero-title { font-size: clamp(44px, 12vw, 72px); }
    .hero.trade .hero-grid { grid-template-columns: 1fr; }
    .hero.trade .hero-right { min-height: 340px; margin-top: 40px; }
    .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 30px; }
    .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
    section.block { padding: 80px max(20px, 5vw); }
  }
</style>
</head><body>

<nav class="top">
  <div class="logo">${escapeHTML(brand)}</div>
  <div class="links">
    <a href="#services">Services</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>
  </div>
  ${phoneClean ? `<a href="tel:${phoneClean}" class="cta-mini">${escapeHTML(phone)}</a>` : ''}
</nav>

${heroBlock}

<section class="stats" id="about">
  <div class="stats-grid">
    ${theme.stats.map(([num, label], i) => `
    <div class="stat reveal" style="transition-delay:${i * 0.1}s">
      <div class="num" data-count="${num}">${num}</div>
      <div class="label">${escapeHTML(label)}</div>
    </div>`).join('')}
  </div>
</section>

<section class="block" id="services">
  <div class="container">
    <div class="section-label reveal">Services</div>
    <h2 class="section-title reveal">What ${escapeHTML(brand)} does best.</h2>
    <p class="section-sub reveal">${contact ? `Led by ${escapeHTML(contact)}. ` : ''}Serving ${escapeHTML(city || 'YourCity')} and the surrounding metro area with precision and care.</p>
    <div class="service-grid">
      ${theme.services.map((s, i) => `
      <div class="service-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="num">0${i + 1}</div>
        <h3>${escapeHTML(s)}</h3>
        <p>Professional ${escapeHTML(s.toLowerCase())} — built around your needs, delivered with care.</p>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="cta-slab" id="contact">
  <h2 class="reveal">${escapeHTML(theme.cta)}</h2>
  <p class="reveal">${phone ? `Call ${escapeHTML(phone)} or reach out online.` : 'Reach out to get started.'}</p>
  <div class="reveal">
    <a href="tel:${phoneClean}" class="btn btn-primary">${escapeHTML(phone || 'Contact Us')}</a>
  </div>
</section>

<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="brand">${escapeHTML(brand)}</div>
      <p>${escapeHTML(theme.heroSub(business))}</p>
    </div>
    <div class="footer-col">
      <label>Services</label>
      ${theme.services.slice(0, 5).map(s => `<a href="#">${escapeHTML(s)}</a>`).join('')}
    </div>
    <div class="footer-col">
      <label>Contact</label>
      ${phone ? `<a href="tel:${phoneClean}">${escapeHTML(phone)}</a>` : ''}
      ${email ? `<a href="mailto:${escapeHTML(email)}">${escapeHTML(email)}</a>` : ''}
      <a href="#">${escapeHTML(city || 'YourCity, XX')}</a>
    </div>
    <div class="footer-col">
      <label>Hours</label>
      <a href="#">Mon–Fri 8–6</a>
      <a href="#">Sat 9–2</a>
      <a href="#">Sun Closed</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© ${new Date().getFullYear()} ${escapeHTML(business)}. All rights reserved.</span>
    <span>Website by <a href="https://youragency.com">Your Agency</a></span>
  </div>
</footer>

<script>
  // Reveal on scroll
  const ro = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // Animate hero title lines sequentially
        if (e.target.classList.contains('hero-title')) {
          e.target.querySelectorAll('.hero-line').forEach((ln, i) => {
            setTimeout(() => ln.classList.add('visible'), 120 + i * 140);
          });
        }
        ro.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-scale, .hero-title').forEach(el => ro.observe(el));

  // Parallax on hero-bg
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBg.style.transform = 'translateY(' + (y * 0.3) + 'px) scale(1.05)';
    }, { passive: true });
  }

  // Counter animation
  const countEls = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const raw = el.dataset.count;
    const m = raw.match(/^([0-9.]+)([a-zA-Z+%]*)$/);
    if (!m) return;
    const target = parseFloat(m[1]);
    const suffix = m[2] || '';
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = (target >= 1000 ? Math.round(val).toLocaleString() : val.toFixed(target % 1 ? 1 : 0)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const co = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); co.unobserve(e.target); } });
  }, { threshold: 0.6 });
  countEls.forEach(el => co.observe(el));
</script>

</body></html>`;
}

// ── Lead sources ─────────────────────────────────────────────────

function loadLeads() {
  const sources = [
    path.join(paths.scripts, 'outreach-tracker.json'),
    ...['2026-04-11', '2026-04-10', '2026-04-09'].map(d => path.join(paths.root, 'backups', d, 'outreach-tracker.json')),
  ];
  for (const src of sources) {
    try {
      const data = JSON.parse(fs.readFileSync(src, 'utf8'));
      const leads = data.leads ? Object.values(data.leads) : (Array.isArray(data) ? data : Object.values(data));
      if (leads.length > 100) return leads;
    } catch (e) { logSoftFailure('scripts/godly-mockup-generator.cjs:621', e); }
  }
  return [];
}

function slugify(name) {
  return (name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '').replace(/^-+/, '');
}

function getTopLeads(limit) {
  return loadLeads()
    .filter(l => l.phone && l.business)
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, limit);
}

function getUnmockedLeads(limit) {
  const leads = loadLeads();
  if (!leads.length) return [];
  const existing = new Set();
  try { fs.readdirSync(MOCKUP_DIR).forEach(f => existing.add(f.replace('.html', '').toLowerCase())); } catch (e) { logSoftFailure('scripts/godly-mockup-generator.cjs:641', e); }
  const unmocked = leads.filter(l => l.business && !existing.has(slugify(l.business)))
    .sort((a, b) => (b.score || 0) - (a.score || 0));
  return limit ? unmocked.slice(0, limit) : unmocked;
}

// ── CLI ──────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const business = args.find((a, i) => args[i - 1] === '--business') || '';
const industry = args.find((a, i) => args[i - 1] === '--industry') || 'default';
const phone = args.find((a, i) => args[i - 1] === '--phone') || '';
const emailArg = args.find((a, i) => args[i - 1] === '--email') || '';
const city = args.find((a, i) => args[i - 1] === '--city') || 'YourCity, XX';
const contact = args.find((a, i) => args[i - 1] === '--contact') || '';

if (!fs.existsSync(MOCKUP_DIR)) fs.mkdirSync(MOCKUP_DIR, { recursive: true });

function writeMockup(lead) {
  const html = generateMockup(lead.business, lead.industry, lead.phone, lead.email, lead.city, lead.contact);
  const slug = slugify(lead.business);
  const outPath = path.join(MOCKUP_DIR, `${slug}.html`);
  fs.writeFileSync(outPath, html);
  return outPath;
}

if (business) {
  const out = writeMockup({ business, industry, phone, email: emailArg, city, contact });
  log.ok(`Godly mockup → ${out}`);
} else if (TOP) {
  const leads = getTopLeads(TOP);
  log.ok(`Regenerating top ${leads.length} call-prep leads with elevated template...`);
  let count = 0;
  for (const lead of leads) { writeMockup(lead); count++; if (count % 5 === 0) log.ok(`  ${count}/${leads.length}`); }
  log.ok(`Done: ${count} top mockups regenerated`);
} else if (BATCH || ALL) {
  const leads = REGEN ? (ALL ? loadLeads().filter(l => l.business) : loadLeads().filter(l => l.business).slice(0, BATCH))
                      : getUnmockedLeads(ALL ? 0 : BATCH);
  log.ok(`Generating ${leads.length} Godly-tier mockups...`);
  let count = 0;
  for (const lead of leads) { writeMockup(lead); count++; if (count % 20 === 0) log.ok(`  ${count}/${leads.length}`); }
  log.ok(`Done: ${count} mockups generated`);
} else {
  console.log('Usage:');
  console.log('  node scripts/godly-mockup-generator.cjs --business "Name" --industry dental --phone "(313) 555-1234"');
  console.log('  node scripts/godly-mockup-generator.cjs --top 20                 # Regen top 20 call-prep leads');
  console.log('  node scripts/godly-mockup-generator.cjs --batch 20               # 20 unmocked');
  console.log('  node scripts/godly-mockup-generator.cjs --all --regen            # Regen ALL existing');
}

module.exports = { generateMockup, THEMES };
