/**
 * lib/mockup.cjs — Premium 3D website mockup generator
 *
 * Generates self-contained HTML mockups for local business leads.
 * Supports industries: plumbing, roofing, hvac, auto, dental, barber, cleaning, restaurant, towing, moving,
 *   pest, vet, tattoo, daycare, yoga, gym, painting, insurance, appliance, bakery, flooring, carwash,
 *   laundromat, pharmacy, dryclean, landscape, wellness, halal, pet
 *
 * Usage: const { generateMockup } = require('./mockup.cjs');
 *        const { html, slug } = generateMockup({ business: 'ABC Plumbing', industry: 'plumbing', phone: '313-555-0100' });
 */

'use strict';

// ── Industry Configs ─────────────────────────────────────────────────────────

const INDUSTRY = {
  plumbing: {
    primary: '#0284C7', accent: '#38BDF8', hue: 200,
    emoji: '\u{1F527}', badge: 'Plumbing Excellence',
    headline: ["YourCity's", "<em>Plumbing", "Experts</em>"],
    subtitle: "Leaks, clogs, installs \u2014 done right. Fair prices. No hidden fees.",
    serviceDesc: "Repair, replacement, inspection. Licensed and insured.",
    services: [
      { icon: '\u{1F6BF}', name: 'Drain Cleaning', desc: 'Clogged drains cleared fast with professional equipment. No damage to your pipes.' },
      { icon: '\u{1F4A7}', name: 'Leak Repair', desc: 'Find and fix leaks before they cause water damage. Quick response, lasting repairs.' },
      { icon: '\u{1F525}', name: 'Water Heater', desc: 'Repair or replacement for tank and tankless water heaters. Hot water restored fast.' },
      { icon: '\u{1F527}', name: 'Pipe Replace', desc: 'Old, corroded, or burst pipes replaced with modern materials that last decades.' },
      { icon: '\u{1F573}\u{FE0F}', name: 'Sewer Line', desc: 'Sewer line inspection, repair, and replacement. Camera inspection included.' },
      { icon: '\u{1F6A8}', name: '24/7 Emergency', desc: 'Burst pipe at midnight? Overflowing toilet? We\'re there within 30 minutes.' },
    ],
    marquee: ['24/7 Emergency','Proudly Serving YourCity','Licensed & Insured','Free Estimates','No Hidden Fees','Locally Owned','100% Satisfaction Guaranteed'],
    why: [
      { val: '100%', label: 'Licensed Plumbers' },
      { val: 'Local', label: 'No Hidden Fees' },
      { val: 'Pro', label: '24/7 Emergency' },
      { val: '\u2713', label: 'Work Guaranteed' },
    ],
    about: 'Your plumbing keeps your home running. Our licensed team handles everything from leaky faucets to full repiping \u2014 with transparent pricing and work you can count on.',
  },
  roofing: {
    primary: '#92400E', accent: '#F59E0B', hue: 23,
    emoji: '\u{1F3E0}', badge: 'Roofing Excellence',
    headline: ["Protecting", "YourCity", "From", "<em>the", "Top</em>"],
    subtitle: "Repair, replacement, inspection. Storm damage experts.",
    serviceDesc: "Repair, replacement, inspection. Storm damage experts.",
    services: [
      { icon: '\u{1F528}', name: 'Roof Repair', desc: 'Leak repairs, missing shingles, and storm damage fixed fast before it gets worse.' },
      { icon: '\u{1F3E0}', name: 'Replacement', desc: 'Full roof replacement with quality materials and a workmanship warranty.' },
      { icon: '\u26C8\u{FE0F}', name: 'Storm Damage', desc: 'Insurance claim assistance and emergency tarping after hail, wind, or storm damage.' },
      { icon: '\u{1F327}\u{FE0F}', name: 'Gutters', desc: 'Gutter installation, repair, and cleaning to protect your roof and foundation.' },
      { icon: '\u{1F50D}', name: 'Inspection', desc: 'Detailed roof inspection with photos and a written report. Know your roof\'s condition.' },
      { icon: '\u{1F6A8}', name: 'Emergency', desc: 'Emergency tarping and repairs available 24/7 to prevent further water damage.' },
    ],
    marquee: ['Licensed & Insured','Proudly Serving YourCity','Free Inspection','Storm Damage Experts','Financing Available','Locally Owned','100% Satisfaction Guaranteed'],
    why: [
      { val: '100%', label: 'Licensed Contractors' },
      { val: 'Local', label: 'Free Inspection' },
      { val: 'Pro', label: 'Storm Damage Experts' },
      { val: '\u2713', label: 'Warranty Included' },
    ],
    about: 'Your roof protects everything underneath it. Our licensed team delivers quality workmanship with materials that stand up to YourState weather \u2014 backed by our warranty.',
  },
  hvac: {
    primary: '#2563EB', accent: '#60A5FA', hue: 221,
    emoji: '\u2744\u{FE0F}', badge: 'HVAC Excellence',
    headline: ["Keep", "<em>YourCity", "Comfortable</em>"],
    subtitle: "Heating, cooling, ventilation. 24/7 emergency. Licensed and insured.",
    serviceDesc: "Heating, cooling, ventilation. 24/7 emergency service.",
    services: [
      { icon: '\u{1F525}', name: 'Furnace Repair', desc: 'Furnace not heating? Same-day diagnosis and repair to keep you warm.' },
      { icon: '\u2744\u{FE0F}', name: 'AC Install', desc: 'New AC system installation with energy-efficient options that lower your bills.' },
      { icon: '\u{1F4A8}', name: 'Duct Cleaning', desc: 'Clean ducts mean cleaner air. Remove dust, allergens, and buildup from your system.' },
      { icon: '\u{1F525}', name: 'Water Heater', desc: 'Tank and tankless water heater repair and replacement. Hot water restored fast.' },
      { icon: '\u{1F32C}\u{FE0F}', name: 'Air Quality', desc: 'Indoor air quality testing and filtration solutions for healthier breathing.' },
      { icon: '\u{1F6A8}', name: '24/7 Emergency', desc: 'No heat in January? No AC in July? We respond day and night.' },
    ],
    marquee: ['24/7 Emergency','Proudly Serving YourCity','Licensed & Insured','Free Estimates','All Brands','Locally Owned','100% Satisfaction Guaranteed'],
    why: [
      { val: '100%', label: 'Licensed & Insured' },
      { val: 'Local', label: '24/7 Emergency' },
      { val: 'Pro', label: 'Free Estimates' },
      { val: '\u2713', label: 'All Brands Serviced' },
    ],
    about: 'Your comfort is our business. Our NATE-certified technicians keep your home warm in winter and cool in summer \u2014 with honest pricing and same-day service.',
  },
  auto: {
    primary: '#D97706', accent: '#F59E0B', hue: 32,
    emoji: '\u{1F527}', badge: 'Auto Excellence',
    headline: ["YourCity's", "Most", "<em>Trusted", "Mechanics</em>"],
    subtitle: "ASE certified. Honest diagnostics. Fair prices. Every make and model.",
    serviceDesc: "Full-service auto repair for every make and model.",
    services: [
      { icon: '\u{1F6E2}\u{FE0F}', name: 'Oil Changes', desc: 'Quick oil changes with quality filters. Keep your engine running smooth and extend its life.' },
      { icon: '\u{1F6D1}', name: 'Brake Repair', desc: 'Brake pads, rotors, and fluid \u2014 inspected and replaced so you stop safely every time.' },
      { icon: '\u{1F50D}', name: 'Engine Diagnostics', desc: 'Computer diagnostics that pinpoint the problem fast. No guesswork, no unnecessary repairs.' },
      { icon: '\u2699\u{FE0F}', name: 'Transmission', desc: 'Fluid flushes, repairs, and rebuilds. We handle manual and automatic transmissions.' },
      { icon: '\u2744\u{FE0F}', name: 'A/C & Heating', desc: 'Stay comfortable year-round. AC recharge, heater core, and climate system repairs.' },
      { icon: '\u{1F6DE}', name: 'Tire Service', desc: 'New tires, rotations, alignments, and flat repairs. Brands you trust at fair prices.' },
    ],
    marquee: ['ASE Certified','Proudly Serving YourCity','Free Diagnostics','All Makes & Models','Honest Pricing','Locally Owned','100% Satisfaction Guaranteed'],
    why: [
      { val: '100%', label: 'ASE Certified' },
      { val: 'Local', label: 'Honest Pricing' },
      { val: 'Pro', label: 'All Makes & Models' },
      { val: '\u2713', label: 'Warranty on Work' },
    ],
    about: 'We treat every car like it\'s our own. ASE-certified mechanics, honest diagnostics, and transparent pricing \u2014 that\'s how we\'ve earned YourCity\'s trust.',
  },
  dental: {
    primary: '#0891B2', accent: '#22D3EE', hue: 188,
    emoji: '\u{1F9B7}', badge: 'Dental Excellence',
    headline: ["YourCity's", "Smile", "<em>Experts</em>"],
    subtitle: "Family dentistry, cosmetic, emergency. Gentle care you can trust.",
    serviceDesc: "Family, cosmetic, and emergency dental care.",
    services: [
      { icon: '\u{1F9B7}', name: 'Cleanings', desc: 'Routine cleanings and exams to keep your smile healthy and catch problems early.' },
      { icon: '\u2728', name: 'Whitening', desc: 'Professional teeth whitening that delivers results you can\'t get from a box.' },
      { icon: '\u{1FA7A}', name: 'Fillings', desc: 'Tooth-colored fillings that blend naturally. No more metal in your smile.' },
      { icon: '\u{1F451}', name: 'Crowns & Bridges', desc: 'Custom crowns and bridges that restore your bite and look like real teeth.' },
      { icon: '\u{1F6A8}', name: 'Emergency', desc: 'Toothache at midnight? Broken tooth? Same-day emergency appointments available.' },
      { icon: '\u{1F476}', name: 'Kids Dentistry', desc: 'Gentle, patient care for children. Making the dentist a positive experience.' },
    ],
    marquee: ['Accepting New Patients','Proudly Serving YourCity','Most Insurance Accepted','Gentle Care','Family Friendly','Locally Owned','100% Satisfaction Guaranteed'],
    why: [
      { val: '100%', label: 'Licensed Dentists' },
      { val: 'Local', label: 'Most Insurance Accepted' },
      { val: 'Pro', label: 'Same-Day Emergency' },
      { val: '\u2713', label: 'Gentle & Pain-Free' },
    ],
    about: 'Your smile matters. Our team provides gentle, judgment-free dental care for the whole family \u2014 from routine cleanings to cosmetic transformations.',
  },
  barber: {
    primary: '#991B1B', accent: '#EF4444', hue: 0,
    emoji: '\u2702\uFE0F', badge: 'Barbershop Excellence',
    headline: ["YourCity's", "Freshest", "<em>Cuts</em>"],
    subtitle: "Fades, lineups, hot towel shaves. Walk-ins welcome.",
    serviceDesc: "Expert cuts, fades, beard work, and grooming.",
    services: [
      { icon: '\u2702\uFE0F', name: 'Haircuts', desc: 'Precision cuts tailored to your style. Fades, tapers, classics \u2014 whatever you want.' },
      { icon: '\u{1F9D4}', name: 'Beard Trim', desc: 'Shape-ups, line-ups, and full beard grooming to keep you looking sharp.' },
      { icon: '\u{1F525}', name: 'Hot Towel Shave', desc: 'The classic barbershop experience. Hot towel, straight razor, smooth finish.' },
      { icon: '\u{1F476}', name: 'Kids Cuts', desc: 'Patient, friendly barbers who make haircut day fun for the little ones.' },
      { icon: '\u{1F48E}', name: 'Hair Design', desc: 'Custom designs, patterns, and creative styles that set you apart.' },
      { icon: '\u{1F9F4}', name: 'Products', desc: 'Premium grooming products to keep your look fresh between visits.' },
    ],
    marquee: ['Walk-Ins Welcome','Proudly Serving YourCity','Licensed Barbers','Fresh Fades','All Hair Types','Locally Owned','Appointments Available'],
    why: [
      { val: '100%', label: 'Licensed Barbers' },
      { val: 'Local', label: 'Walk-Ins Welcome' },
      { val: 'Pro', label: 'All Hair Types' },
      { val: '\u2713', label: 'Clean & Professional' },
    ],
    about: 'More than a haircut \u2014 it\'s an experience. Our barbers take pride in precision cuts and creating a space where everyone feels welcome.',
  },
  cleaning: {
    primary: '#059669', accent: '#34D399', hue: 160,
    emoji: '\u2728', badge: 'Cleaning Excellence',
    headline: ["Spotless", "Homes", "in", "<em>YourCity</em>"],
    subtitle: "Deep cleaning, recurring service, move-in/out. Trusted and insured.",
    serviceDesc: "Residential and commercial cleaning you can count on.",
    services: [
      { icon: '\u{1F9F9}', name: 'Deep Clean', desc: 'Top-to-bottom deep cleaning that gets into every corner and crevice.' },
      { icon: '\u{1F3E0}', name: 'Recurring Service', desc: 'Weekly, biweekly, or monthly cleaning so your home stays spotless.' },
      { icon: '\u{1F4E6}', name: 'Move In/Out', desc: 'Make your old place deposit-ready or your new place move-in fresh.' },
      { icon: '\u{1F3E2}', name: 'Office Cleaning', desc: 'Professional workspace cleaning that keeps your team healthy and focused.' },
      { icon: '\u{1FA9F}', name: 'Carpet & Floors', desc: 'Carpet shampooing, tile scrubbing, and hardwood polishing. Floors that shine.' },
      { icon: '\u{1F6BF}', name: 'Kitchen & Bath', desc: 'Grease, grime, mold \u2014 gone. Restaurant-grade clean in your kitchen and bath.' },
    ],
    marquee: ['Insured & Bonded','Proudly Serving YourCity','Free Estimates','Eco-Friendly Products','Background Checked','Locally Owned','100% Satisfaction Guaranteed'],
    why: [
      { val: '100%', label: 'Insured & Bonded' },
      { val: 'Local', label: 'Free Estimates' },
      { val: 'Pro', label: 'Eco-Friendly' },
      { val: '\u2713', label: 'Background Checked' },
    ],
    about: 'A clean home is a healthy home. Our trusted, background-checked team delivers consistent, thorough cleaning with eco-friendly products \u2014 so you can relax.',
  },
  restaurant: {
    primary: '#B91C1C', accent: '#F87171', hue: 0,
    emoji: '\u{1F37D}\uFE0F', badge: 'Dining Excellence',
    headline: ["Taste", "the", "Best", "of", "<em>YourCity</em>"],
    subtitle: "Fresh ingredients, bold flavors, unforgettable meals. Dine in or carry out.",
    serviceDesc: "Dine-in, takeout, catering, and private events.",
    services: [
      { icon: '\u{1F37D}\uFE0F', name: 'Dine In', desc: 'A welcoming atmosphere and dishes made from scratch. Your table is waiting.' },
      { icon: '\u{1F6CD}\uFE0F', name: 'Takeout', desc: 'Order online or call ahead. Your favorites, hot and ready when you arrive.' },
      { icon: '\u{1F389}', name: 'Catering', desc: 'From office lunches to weddings. Full-service catering that makes you the host.' },
      { icon: '\u{1F37B}', name: 'Bar & Drinks', desc: 'Craft cocktails, local brews, and a wine list curated to complement every dish.' },
      { icon: '\u{1F382}', name: 'Private Events', desc: 'Book our space for birthdays, anniversaries, and celebrations. We handle everything.' },
      { icon: '\u{1F374}', name: 'Daily Specials', desc: 'Chef-driven specials that change with the seasons and the freshest ingredients.' },
    ],
    marquee: ['Open 7 Days','Proudly Serving YourCity','Fresh Ingredients','Dine-In & Takeout','Catering Available','Locally Owned','Reservations Welcome'],
    why: [
      { val: '100%', label: 'Fresh Daily' },
      { val: 'Local', label: 'YourCity Owned' },
      { val: 'Pro', label: 'Catering Available' },
      { val: '\u2713', label: 'Dine-In & Takeout' },
    ],
    about: 'Good food brings people together. We use fresh, quality ingredients and bold flavors to create meals worth sharing \u2014 right here in YourCity.',
  },
  coffee: {
    primary: '#78350F', accent: '#D97706', hue: 30,
    emoji: '\u2615', badge: 'YourCity Coffee',
    headline: ["YourCity's", "Favorite", "<em>Coffee", "Stop</em>"],
    subtitle: "Single-origin beans, expert baristas, food worth sticking around for. Open early, close late.",
    serviceDesc: "Espresso bar, pour-over, pastries, and a place to actually get work done.",
    services: [
      { icon: '\u2615', name: 'Espresso Bar', desc: 'Pulled from single-origin beans. Lattes, cortados, americanos done the way they should be.' },
      { icon: '\u{1F35E}', name: 'Fresh Pastries', desc: 'Croissants, muffins, scones, and seasonal bakes from local YourCity kitchens \u2014 daily.' },
      { icon: '\u{1F375}', name: 'Pour-Over & Tea', desc: 'Hand-brewed pour-over, cold brew on tap, and a curated tea list for non-coffee mornings.' },
      { icon: '\u{1F4BB}', name: 'Wi-Fi & Workspace', desc: 'Fast wi-fi, plenty of outlets, comfortable seats. The unofficial YourCity office for remote workers.' },
      { icon: '\u{1F41D}', name: 'Local & Direct Trade', desc: 'Beans sourced direct from farmers, roasted in YourState, served in your cup within weeks.' },
      { icon: '\u{1F385}\u200D\u2640\uFE0F', name: 'Catering & Events', desc: 'Coffee bars for offices, weddings, and pop-ups. Tell us how many people; we handle the rest.' },
    ],
    marquee: ['Single-Origin Beans','Open Early','Free Wi-Fi','Local Pastries','Pour-Over','Cold Brew on Tap','YourCity Roasted'],
    why: [
      { val: 'Local', label: 'YourCity Roasted' },
      { val: 'Daily', label: 'Fresh Bake' },
      { val: 'Fast', label: 'Wi-Fi & Outlets' },
      { val: '\u2713', label: 'Direct Trade' },
    ],
    about: 'Coffee is the reason most of us get out of bed. We take it seriously \u2014 sourcing beans direct, roasting locally, and pulling shots that actually taste like the country they came from. Stop in for the cup; stay for the morning.',
  },
  cafe: {
    primary: '#78350F', accent: '#D97706', hue: 30,
    emoji: '\u2615', badge: 'YourCity Cafe',
    headline: ["YourCity's", "Favorite", "<em>Cafe</em>"],
    subtitle: "Coffee, breakfast, lunch, and the kind of slow morning you actually want to repeat.",
    serviceDesc: "Espresso, all-day breakfast, sandwiches, and a quiet place to start your day.",
    services: [
      { icon: '\u2615', name: 'Espresso & Coffee', desc: 'House-roasted beans, expert baristas, and the latte art that earns its photo.' },
      { icon: '\u{1F373}', name: 'All-Day Breakfast', desc: 'Eggs done right, avocado toast, breakfast sandwiches, fresh fruit \u2014 served until close.' },
      { icon: '\u{1F96A}', name: 'Lunch & Sandwiches', desc: 'Slow-roasted meats, fresh-baked bread, soups that change daily. Real food, real fast.' },
      { icon: '\u{1F35E}', name: 'Bakery Counter', desc: 'Croissants, scones, cinnamon rolls, vegan & GF options. Made fresh every morning before you wake up.' },
      { icon: '\u{1F4BB}', name: 'Wi-Fi & Quiet Tables', desc: 'Wi-Fi that works, plenty of outlets, and tables where you can actually focus for 3 hours.' },
      { icon: '\u{1F389}', name: 'Catering', desc: 'Coffee bars and breakfast trays for offices, baby showers, brunches \u2014 we deliver.' },
    ],
    marquee: ['All-Day Breakfast','Open Early','Free Wi-Fi','Fresh Pastries','House-Roasted Coffee','Locally Owned','Catering Available'],
    why: [
      { val: 'All-Day', label: 'Breakfast Served' },
      { val: 'Local', label: 'YourCity Owned' },
      { val: 'Fresh', label: 'Bake Daily' },
      { val: '\u2713', label: 'Wi-Fi & Outlets' },
    ],
    about: 'A cafe should feel like the third place \u2014 not home, not work. Quiet enough to think. Loud enough to feel alive. Coffee that respects the bean, food that respects the breakfast.',
  },
  towing: {
    primary: '#C2410C', accent: '#FB923C', hue: 25,
    emoji: '\u{1F69A}', badge: 'Towing Excellence',
    headline: ["YourCity's", "Fastest", "<em>Towing</em>"],
    subtitle: "24/7 towing, roadside assistance, jumpstarts. Fast response.",
    serviceDesc: "24/7 towing and roadside assistance across your local metro.",
    services: [
      { icon: '\u{1F69A}', name: 'Local Towing', desc: 'Fast, damage-free towing anywhere in your local metro. Flatbed and wheel-lift available.' },
      { icon: '\u{1F697}', name: 'Long Distance', desc: 'Need a vehicle moved across the state or beyond? Safe, insured long-haul transport.' },
      { icon: '\u{1F50B}', name: 'Jump Start', desc: 'Dead battery? We\'ll be there fast to get you running again. No appointment needed.' },
      { icon: '\u{1F512}', name: 'Lockout Service', desc: 'Locked your keys in the car? No damage entry. We get you back in quick.' },
      { icon: '\u26FD', name: 'Fuel Delivery', desc: 'Ran out of gas? We bring fuel to you so you can get to the nearest station.' },
      { icon: '\u{1F6A8}', name: '24/7 Emergency', desc: 'Accidents, breakdowns, ditches. Day or night, we respond fast.' },
    ],
    marquee: ['24/7 Available','Proudly Serving YourCity','Fast Response','All Vehicle Types','Insured & Licensed','Locally Owned','Roadside Assistance'],
    why: [
      { val: '100%', label: 'Licensed & Insured' },
      { val: 'Local', label: '24/7 Available' },
      { val: 'Pro', label: 'Fast Response' },
      { val: '\u2713', label: 'All Vehicle Types' },
    ],
    about: 'When you\'re stranded, every minute counts. Our drivers are fast, professional, and treat your vehicle like their own \u2014 24 hours a day, 7 days a week.',
  },
  moving: {
    primary: '#7C3AED', accent: '#A78BFA', hue: 263,
    emoji: '\u{1F4E6}', badge: 'Moving Excellence',
    headline: ["YourCity's", "Trusted", "<em>Movers</em>"],
    subtitle: "Local, long distance, packing. Licensed, insured, and careful.",
    serviceDesc: "Residential and commercial moving with care.",
    services: [
      { icon: '\u{1F3E0}', name: 'Local Moving', desc: 'Same-day and scheduled local moves across your local metro. No hidden fees.' },
      { icon: '\u{1F4E6}', name: 'Packing Service', desc: 'We pack everything carefully with quality materials. You don\'t lift a finger.' },
      { icon: '\u{1F69A}', name: 'Long Distance', desc: 'Moving out of state? Licensed long-distance movers with tracking and insurance.' },
      { icon: '\u{1F3E2}', name: 'Commercial', desc: 'Office and commercial moves planned to minimize downtime for your business.' },
      { icon: '\u{1F6CB}\uFE0F', name: 'Furniture Only', desc: 'Just need the heavy stuff moved? Couch, piano, safe \u2014 we handle the big items.' },
      { icon: '\u{1F4B0}', name: 'Free Estimate', desc: 'Get an accurate quote before you commit. No surprises on moving day.' },
    ],
    marquee: ['Licensed & Insured','Proudly Serving YourCity','Free Estimates','No Hidden Fees','Careful Handling','Locally Owned','100% Satisfaction Guaranteed'],
    why: [
      { val: '100%', label: 'Licensed & Insured' },
      { val: 'Local', label: 'No Hidden Fees' },
      { val: 'Pro', label: 'Careful Handling' },
      { val: '\u2713', label: 'Free Estimates' },
    ],
    about: 'Moving is stressful enough. Our professional team handles everything with care \u2014 from packing to unloading \u2014 so you can focus on settling in.',
  },
  pest: {
    primary: '#65A30D', accent: '#A3E635', hue: 84,
    emoji: '\u{1F41C}', badge: 'Pest Control Excellence',
    headline: ["Keep", "YourCity", "Homes", "<em>Pest-Free</em>"],
    subtitle: "Ants, roaches, mice, bedbugs. Safe, effective, guaranteed.",
    serviceDesc: "Residential and commercial pest elimination.",
    services: [
      { icon: '\u{1F41C}', name: 'Ant Control', desc: 'Colony elimination, not just surface spraying. Stop ants at the source.' },
      { icon: '\u{1FAB3}', name: 'Roach Treatment', desc: 'Targeted roach elimination with products safe for families and pets.' },
      { icon: '\u{1F401}', name: 'Rodent Control', desc: 'Mice and rats excluded, trapped, and prevented from returning. Seal + treat.' },
      { icon: '\u{1F6CF}\uFE0F', name: 'Bed Bug Treatment', desc: 'Heat treatment and chemical options that eliminate bed bugs completely.' },
      { icon: '\u{1F578}\uFE0F', name: 'Spider & Stinging', desc: 'Spiders, wasps, hornets \u2014 removed safely from your home and yard.' },
      { icon: '\u{1F3E0}', name: 'Prevention Plan', desc: 'Year-round protection plans that keep pests out before they get in.' },
    ],
    marquee: ['Licensed & Insured','Proudly Serving YourCity','Free Inspection','Safe for Pets & Kids','Guaranteed Results','Locally Owned','Eco-Friendly Options'],
    why: [
      { val: '100%', label: 'Licensed Technicians' },
      { val: 'Local', label: 'Free Inspection' },
      { val: 'Pro', label: 'Safe for Families' },
      { val: '\u2713', label: 'Results Guaranteed' },
    ],
    about: 'Pests don\'t belong in your home. Our licensed technicians use safe, proven methods to eliminate infestations and keep them from coming back.',
  },
  vet: {
    primary: '#0D9488', accent: '#2DD4BF', hue: 174,
    emoji: '\u{1F43E}', badge: 'Veterinary Excellence',
    headline: ["Caring", "for", "YourCity's", "<em>Pets</em>"],
    subtitle: "Wellness exams, surgery, dental, emergency. Compassionate care.",
    serviceDesc: "Full-service veterinary care for dogs, cats, and more.",
    services: [
      { icon: '\u{1F43E}', name: 'Wellness Exams', desc: 'Annual checkups, vaccinations, and preventive care to keep pets healthy.' },
      { icon: '\u{1FA7A}', name: 'Surgery', desc: 'Spay/neuter, soft tissue, and orthopedic surgery with modern anesthesia.' },
      { icon: '\u{1F9B7}', name: 'Dental Care', desc: 'Cleanings, extractions, and oral health that extends your pet\'s life.' },
      { icon: '\u{1F6A8}', name: 'Emergency', desc: 'Urgent care when your pet needs it most. Fast triage and treatment.' },
      { icon: '\u{1F48A}', name: 'Pharmacy', desc: 'In-house pharmacy for prescriptions, flea/tick, and heartworm prevention.' },
      { icon: '\u{1F436}', name: 'Senior Pet Care', desc: 'Specialized care for aging pets. Pain management, mobility, quality of life.' },
    ],
    marquee: ['Accepting New Patients','Proudly Serving YourCity','Compassionate Care','Dogs & Cats','Modern Facility','Locally Owned','Emergency Available'],
    why: [
      { val: '100%', label: 'Licensed Veterinarians' },
      { val: 'Local', label: 'Compassionate Care' },
      { val: 'Pro', label: 'Modern Facility' },
      { val: '\u2713', label: 'Emergency Available' },
    ],
    about: 'Your pet is family. Our veterinary team delivers compassionate, thorough care \u2014 from puppy\'s first visit to senior wellness \u2014 because they deserve the best.',
  },
  tattoo: {
    primary: '#6D28D9', accent: '#8B5CF6', hue: 271,
    emoji: '\u{1F3A8}', badge: 'Tattoo Excellence',
    headline: ["YourCity's", "Premier", "<em>Tattoo", "Studio</em>"],
    subtitle: "Custom designs, cover-ups, fine line, traditional. Walk-ins welcome.",
    serviceDesc: "Custom tattoos, piercings, and body art.",
    services: [
      { icon: '\u{1F3A8}', name: 'Custom Tattoos', desc: 'Original designs created just for you. Collaborate with our artists to bring your vision to life.' },
      { icon: '\u{1F504}', name: 'Cover-Ups', desc: 'Transform old or unwanted tattoos into something you love again.' },
      { icon: '\u270F\uFE0F', name: 'Fine Line', desc: 'Delicate, detailed work with clean lines. Minimal designs with maximum impact.' },
      { icon: '\u2693', name: 'Traditional', desc: 'Bold lines, bright colors, classic American traditional style.' },
      { icon: '\u{1F48E}', name: 'Piercings', desc: 'Professional piercings with sterile technique and quality jewelry.' },
      { icon: '\u{1F4CB}', name: 'Consultations', desc: 'Free consultations to discuss your idea, placement, size, and pricing.' },
    ],
    marquee: ['Walk-Ins Welcome','Proudly Serving YourCity','Health Dept Licensed','Custom Designs','Sterile Environment','Locally Owned','Free Consultations'],
    why: [
      { val: '100%', label: 'Licensed Artists' },
      { val: 'Local', label: 'Walk-Ins Welcome' },
      { val: 'Pro', label: 'Sterile & Safe' },
      { val: '\u2713', label: 'Free Consultation' },
    ],
    about: 'A tattoo is a statement. Our licensed artists create custom work in a clean, professional studio \u2014 where your vision meets their skill.',
  },
  daycare: {
    primary: '#E85D04', accent: '#FAA307', hue: 25,
    emoji: '\u{1F476}', badge: 'Childcare Excellence',
    headline: ["YourCity's", "Trusted", "<em>Childcare</em>"],
    subtitle: "Licensed daycare. Safe, nurturing, educational. Ages 0\u20135.",
    serviceDesc: "Licensed childcare with structured learning and play.",
    services: [
      { icon: '\u{1F476}', name: 'Infant Care', desc: 'Nurturing care for babies 6 weeks to 12 months in a safe, stimulating environment.' },
      { icon: '\u{1F9D2}', name: 'Toddler Program', desc: 'Play-based learning for 1\u20132 year olds that builds social and motor skills.' },
      { icon: '\u{1F4DA}', name: 'Preschool', desc: 'Structured curriculum for 3\u20135 year olds. Kindergarten readiness with fun.' },
      { icon: '\u{1F3A8}', name: 'Arts & Crafts', desc: 'Creative expression through painting, drawing, and hands-on projects every day.' },
      { icon: '\u{1F34E}', name: 'Meals Included', desc: 'Nutritious breakfast, lunch, and snacks prepared fresh daily. Allergies accommodated.' },
      { icon: '\u{1F6A8}', name: 'Flexible Hours', desc: 'Early drop-off and late pick-up available for working parents.' },
    ],
    marquee: ['State Licensed','Proudly Serving YourCity','Safe & Nurturing','Ages 0\u20135','Meals Included','Locally Owned','CPR Certified Staff'],
    why: [
      { val: '100%', label: 'State Licensed' },
      { val: 'Local', label: 'CPR Certified' },
      { val: 'Pro', label: 'Meals Included' },
      { val: '\u2713', label: 'Flexible Hours' },
    ],
    about: 'Your child deserves the best start. Our licensed, CPR-certified staff provides a safe, loving environment where kids learn, play, and thrive.',
  },
  yoga: {
    primary: '#9333EA', accent: '#C084FC', hue: 271,
    emoji: '\u{1F9D8}', badge: 'Yoga & Wellness',
    headline: ["Find", "Your", "<em>Balance</em>"],
    subtitle: "Yoga, meditation, breathwork. All levels welcome. First class free.",
    serviceDesc: "Yoga classes, private sessions, and wellness workshops.",
    services: [
      { icon: '\u{1F9D8}', name: 'Yoga Classes', desc: 'Vinyasa, Hatha, Yin, and more. Classes for beginners through advanced.' },
      { icon: '\u{1F64F}', name: 'Meditation', desc: 'Guided meditation sessions to reduce stress and sharpen focus.' },
      { icon: '\u{1F4A8}', name: 'Breathwork', desc: 'Pranayama and breathing techniques for energy, calm, and clarity.' },
      { icon: '\u{1F525}', name: 'Hot Yoga', desc: 'Heated classes that deepen flexibility and detoxify through sweat.' },
      { icon: '\u{1F9D1}\u200D\u{1F3EB}', name: 'Private Sessions', desc: 'One-on-one instruction tailored to your body, goals, and experience level.' },
      { icon: '\u{1F3AA}', name: 'Workshops', desc: 'Weekend workshops on inversions, arm balances, and specialty topics.' },
    ],
    marquee: ['First Class Free','Proudly Serving YourCity','All Levels Welcome','Certified Instructors','Clean Studio','Locally Owned','Mind Body Spirit'],
    why: [
      { val: '100%', label: 'Certified Instructors' },
      { val: 'Local', label: 'First Class Free' },
      { val: 'Pro', label: 'All Levels Welcome' },
      { val: '\u2713', label: 'Clean & Welcoming' },
    ],
    about: 'Yoga is for every body. Our certified instructors create a welcoming space where beginners and experienced practitioners grow together.',
  },
  gym: {
    primary: '#DC2626', accent: '#F87171', hue: 0,
    emoji: '\u{1F4AA}', badge: 'Fitness Excellence',
    headline: ["Train", "Hard", "in", "<em>YourCity</em>"],
    subtitle: "Weights, cardio, classes, personal training. No contracts.",
    serviceDesc: "Full gym, group classes, and personal training.",
    services: [
      { icon: '\u{1F3CB}\uFE0F', name: 'Weight Room', desc: 'Free weights, machines, and squat racks. Everything you need to get stronger.' },
      { icon: '\u{1F3C3}', name: 'Cardio', desc: 'Treadmills, bikes, rowers, and stair climbers. Get your heart rate up.' },
      { icon: '\u{1F93C}', name: 'Group Classes', desc: 'HIIT, spin, boxing, yoga. Motivating group workouts with certified trainers.' },
      { icon: '\u{1F4AA}', name: 'Personal Training', desc: 'One-on-one coaching tailored to your goals. Accountability that works.' },
      { icon: '\u{1F34E}', name: 'Nutrition Plans', desc: 'Personalized nutrition guidance to fuel your training and see results faster.' },
      { icon: '\u{1F6BF}', name: 'Locker Rooms', desc: 'Clean showers, lockers, and towel service. Show up, train, get on with your day.' },
    ],
    marquee: ['No Contracts','Proudly Serving YourCity','Open Early to Late','Personal Training','Group Classes','Locally Owned','First Week Free'],
    why: [
      { val: '100%', label: 'Certified Trainers' },
      { val: 'Local', label: 'No Contracts' },
      { val: 'Pro', label: 'Open Early to Late' },
      { val: '\u2713', label: 'First Week Free' },
    ],
    about: 'Fitness is personal. Our gym gives you the equipment, coaching, and community to reach your goals \u2014 without long-term contracts or gimmicks.',
  },
  painting: {
    primary: '#4338CA', accent: '#818CF8', hue: 239,
    emoji: '\u{1F3A8}', badge: 'Painting Excellence',
    headline: ["Transform", "Your", "<em>Space</em>"],
    subtitle: "Interior, exterior, commercial. Licensed, insured, spotless work.",
    serviceDesc: "Professional painting for homes and businesses.",
    services: [
      { icon: '\u{1F3A8}', name: 'Interior Paint', desc: 'Walls, ceilings, trim, and cabinets. Clean edges, zero mess, beautiful results.' },
      { icon: '\u{1F3E0}', name: 'Exterior Paint', desc: 'Weatherproof coatings that protect and beautify. Proper prep means it lasts.' },
      { icon: '\u{1F3E2}', name: 'Commercial', desc: 'Office, retail, and industrial painting with minimal disruption to your business.' },
      { icon: '\u{1F528}', name: 'Drywall Repair', desc: 'Holes, cracks, and water damage repaired smooth before we paint.' },
      { icon: '\u{1F30F}', name: 'Color Consult', desc: 'Not sure which color? Free color consultation to find the perfect palette.' },
      { icon: '\u{1F6E1}\uFE0F', name: 'Power Washing', desc: 'Prep surfaces right with professional power washing before any exterior work.' },
    ],
    marquee: ['Licensed & Insured','Proudly Serving YourCity','Free Estimates','Clean Work','Quality Materials','Locally Owned','100% Satisfaction Guaranteed'],
    why: [
      { val: '100%', label: 'Licensed & Insured' },
      { val: 'Local', label: 'Free Estimates' },
      { val: 'Pro', label: 'Quality Materials' },
      { val: '\u2713', label: 'Clean & Precise' },
    ],
    about: 'A fresh coat of paint transforms a space. Our licensed painters deliver clean, precise work with quality materials \u2014 on time and on budget.',
  },
  insurance: {
    primary: '#1D4ED8', accent: '#60A5FA', hue: 221,
    emoji: '\u{1F6E1}\uFE0F', badge: 'Insurance Excellence',
    headline: ["Protect", "What", "<em>Matters</em>"],
    subtitle: "Auto, home, life, business insurance. Free quotes in minutes.",
    serviceDesc: "Insurance coverage tailored to your needs and budget.",
    services: [
      { icon: '\u{1F697}', name: 'Auto Insurance', desc: 'Competitive rates for every driver. Full coverage, liability, and more.' },
      { icon: '\u{1F3E0}', name: 'Home Insurance', desc: 'Protect your home and belongings from fire, theft, storms, and liability.' },
      { icon: '\u2764\uFE0F', name: 'Life Insurance', desc: 'Term and whole life options that give your family financial security.' },
      { icon: '\u{1F3E2}', name: 'Business Insurance', desc: 'General liability, workers comp, and commercial property coverage.' },
      { icon: '\u{1F4B0}', name: 'Bundle & Save', desc: 'Combine auto + home + life for significant savings. One agent, one bill.' },
      { icon: '\u{1F4CB}', name: 'Free Quote', desc: 'Get a personalized quote in minutes. No obligation, no pressure.' },
    ],
    marquee: ['Free Quotes','Proudly Serving YourCity','All Major Carriers','Auto Home Life','Bundle & Save','Locally Owned','Trusted Since Day One'],
    why: [
      { val: '100%', label: 'Licensed Agents' },
      { val: 'Local', label: 'Free Quotes' },
      { val: 'Pro', label: 'All Major Carriers' },
      { val: '\u2713', label: 'Bundle & Save' },
    ],
    about: 'Insurance shouldn\'t be confusing. Our local agents shop multiple carriers to find you the best coverage at the best price \u2014 with someone you can call.',
  },
  appliance: {
    primary: '#4F46E5', accent: '#A5B4FC', hue: 239,
    emoji: '\u{1F9F0}', badge: 'Appliance Repair Excellence',
    headline: ["YourCity's", "Appliance", "<em>Fix-It", "Pros</em>"],
    subtitle: "Washer, dryer, fridge, oven, dishwasher. Same-day service.",
    serviceDesc: "Major appliance repair for all brands.",
    services: [
      { icon: '\u{1F9FA}', name: 'Washer Repair', desc: 'Leaks, spin issues, won\'t drain? Same-day washer repair for all brands.' },
      { icon: '\u{1F32C}\uFE0F', name: 'Dryer Repair', desc: 'Not heating, not spinning, taking too long? We diagnose and fix dryers fast.' },
      { icon: '\u{1F9CA}', name: 'Refrigerator', desc: 'Temperature problems, ice maker issues, compressor failures \u2014 fixed right.' },
      { icon: '\u{1F373}', name: 'Oven & Stove', desc: 'Won\'t heat, uneven cooking, igniter problems. Gas and electric repairs.' },
      { icon: '\u{1F4A7}', name: 'Dishwasher', desc: 'Leaks, won\'t clean, won\'t drain. Dishwasher repair and installation.' },
      { icon: '\u{1F6A8}', name: 'Same-Day Service', desc: 'Call before noon, we fix it today. Emergency service available.' },
    ],
    marquee: ['Same-Day Service','Proudly Serving YourCity','All Major Brands','Licensed Technicians','Fair Pricing','Locally Owned','Parts Warranty'],
    why: [
      { val: '100%', label: 'Licensed Technicians' },
      { val: 'Local', label: 'Same-Day Service' },
      { val: 'Pro', label: 'All Major Brands' },
      { val: '\u2713', label: 'Parts Warranty' },
    ],
    about: 'When your appliances break, your routine breaks. Our technicians get them running again the same day \u2014 all major brands, fair prices, guaranteed work.',
  },
  bakery: {
    primary: '#B45309', accent: '#FCD34D', hue: 38,
    emoji: '\u{1F370}', badge: 'Bakery Excellence',
    headline: ["Freshly", "Baked", "in", "<em>YourCity</em>"],
    subtitle: "Cakes, pastries, bread, custom orders. Baked fresh daily.",
    serviceDesc: "Fresh-baked goods made from scratch every day.",
    services: [
      { icon: '\u{1F382}', name: 'Custom Cakes', desc: 'Wedding, birthday, celebration cakes designed and decorated to your vision.' },
      { icon: '\u{1F950}', name: 'Pastries', desc: 'Croissants, danishes, muffins, scones \u2014 freshly baked every morning.' },
      { icon: '\u{1F35E}', name: 'Artisan Bread', desc: 'Sourdough, rye, whole wheat, baguettes. Real bread, no shortcuts.' },
      { icon: '\u{1F9C1}', name: 'Cupcakes', desc: 'Gourmet cupcakes in dozens of flavors. Perfect for parties and events.' },
      { icon: '\u{1F36A}', name: 'Cookies', desc: 'Classic and creative cookies baked fresh. Cookie platters for any occasion.' },
      { icon: '\u{1F4E6}', name: 'Catering Trays', desc: 'Assorted pastry and dessert trays for office events, parties, and meetings.' },
    ],
    marquee: ['Baked Fresh Daily','Proudly Serving YourCity','Custom Orders','All-Natural Ingredients','Locally Owned','Order Ahead','Catering Available'],
    why: [
      { val: '100%', label: 'Baked Fresh Daily' },
      { val: 'Local', label: 'All-Natural' },
      { val: 'Pro', label: 'Custom Orders' },
      { val: '\u2713', label: 'Catering Available' },
    ],
    about: 'Every item is baked fresh from scratch using quality ingredients. From celebration cakes to daily bread \u2014 made with care, right here in YourCity.',
  },
  flooring: {
    primary: '#78350F', accent: '#D97706', hue: 29,
    emoji: '\u{1FA9C}', badge: 'Flooring Excellence',
    headline: ["Beautiful", "Floors", "for", "<em>YourCity</em>"],
    subtitle: "Hardwood, tile, LVP, carpet. Install, refinish, repair.",
    serviceDesc: "Flooring installation, refinishing, and repair.",
    services: [
      { icon: '\u{1FA9C}', name: 'Hardwood', desc: 'Solid and engineered hardwood installation. Timeless beauty that lasts generations.' },
      { icon: '\u{1F9F1}', name: 'Tile & Stone', desc: 'Ceramic, porcelain, marble, and slate. Kitchens, baths, and entryways.' },
      { icon: '\u{1F4A7}', name: 'LVP / Vinyl', desc: 'Luxury vinyl plank that looks like wood but handles water and traffic.' },
      { icon: '\u{1F9F6}', name: 'Carpet', desc: 'Soft, warm carpet for bedrooms and living spaces. Stain-resistant options.' },
      { icon: '\u2728', name: 'Refinishing', desc: 'Sand, stain, and seal existing hardwood floors back to like-new condition.' },
      { icon: '\u{1F527}', name: 'Repair', desc: 'Cracked tiles, warped boards, torn carpet \u2014 fixed right the first time.' },
    ],
    marquee: ['Licensed & Insured','Proudly Serving YourCity','Free Estimates','All Floor Types','Quality Materials','Locally Owned','Warranty Included'],
    why: [
      { val: '100%', label: 'Licensed Installers' },
      { val: 'Local', label: 'Free Estimates' },
      { val: 'Pro', label: 'All Floor Types' },
      { val: '\u2713', label: 'Warranty Included' },
    ],
    about: 'Floors set the tone for every room. Our licensed installers work with hardwood, tile, vinyl, and carpet \u2014 delivering results you\'ll love walking on.',
  },
  carwash: {
    primary: '#0369A1', accent: '#38BDF8', hue: 201,
    emoji: '\u{1F6BF}', badge: 'Car Wash Excellence',
    headline: ["YourCity's", "Cleanest", "<em>Car", "Wash</em>"],
    subtitle: "Exterior wash, full detail, ceramic coating. Fast and spotless.",
    serviceDesc: "Car wash, detailing, and protection services.",
    services: [
      { icon: '\u{1F6BF}', name: 'Express Wash', desc: 'In and out in minutes. Exterior wash that gets your car gleaming.' },
      { icon: '\u2728', name: 'Full Detail', desc: 'Interior and exterior detailing that makes your car look showroom-new.' },
      { icon: '\u{1F48E}', name: 'Ceramic Coating', desc: 'Long-lasting ceramic protection that repels water, dirt, and UV damage.' },
      { icon: '\u{1F9F9}', name: 'Interior Clean', desc: 'Vacuum, wipe, shampoo. Seats, carpets, dash \u2014 every surface cleaned.' },
      { icon: '\u{1F697}', name: 'Monthly Plans', desc: 'Unlimited washes with a monthly membership. Drive in anytime.' },
      { icon: '\u{1F31F}', name: 'Hand Wash', desc: 'Gentle hand wash for those who want the personal touch. No brushes, no swirls.' },
    ],
    marquee: ['Open 7 Days','Proudly Serving YourCity','Fast Service','Eco-Friendly','Hand Wash Available','Locally Owned','Monthly Plans'],
    why: [
      { val: '100%', label: 'Professional Grade' },
      { val: 'Local', label: 'Open 7 Days' },
      { val: 'Pro', label: 'Eco-Friendly' },
      { val: '\u2713', label: 'Monthly Plans' },
    ],
    about: 'Your car deserves to shine. From quick express washes to full ceramic details \u2014 we treat every vehicle with care using eco-friendly products.',
  },
  laundromat: {
    primary: '#0E7490', accent: '#22D3EE', hue: 189,
    emoji: '\u{1F9FA}', badge: 'Laundry Excellence',
    headline: ["YourCity's", "Cleanest", "<em>Laundromat</em>"],
    subtitle: "Self-service, wash & fold, pickup & delivery. Clean machines, fair prices.",
    serviceDesc: "Self-service laundry, wash & fold, and delivery.",
    services: [
      { icon: '\u{1F9FA}', name: 'Self-Service', desc: 'Clean, modern machines in all sizes. Wash and dry on your schedule.' },
      { icon: '\u{1F4E6}', name: 'Wash & Fold', desc: 'Drop it off, pick it up clean and folded. Same-day service available.' },
      { icon: '\u{1F69A}', name: 'Pickup & Delivery', desc: 'We come to you. Schedule pickup and get clean laundry delivered to your door.' },
      { icon: '\u{1F455}', name: 'Commercial', desc: 'Bulk laundry for restaurants, salons, and businesses. Reliable turnaround.' },
      { icon: '\u{1F9F4}', name: 'Detergent', desc: 'Quality detergent and supplies available on-site. Or bring your own.' },
      { icon: '\u{1F4F1}', name: 'Machine Alerts', desc: 'Get notified when your load is done. No more waiting around.' },
    ],
    marquee: ['Open Early to Late','Proudly Serving YourCity','Clean Machines','Fair Prices','Free WiFi','Locally Owned','Pickup & Delivery'],
    why: [
      { val: '100%', label: 'Clean Machines' },
      { val: 'Local', label: 'Fair Prices' },
      { val: 'Pro', label: 'Wash & Fold' },
      { val: '\u2713', label: 'Pickup & Delivery' },
    ],
    about: 'Laundry shouldn\'t be a chore. Our clean, modern facility makes it easy \u2014 and our wash & fold and delivery services make it effortless.',
  },
  pharmacy: {
    primary: '#047857', accent: '#34D399', hue: 162,
    emoji: '\u{1F48A}', badge: 'Pharmacy Excellence',
    headline: ["Your", "Trusted", "YourCity", "<em>Pharmacy</em>"],
    subtitle: "Prescriptions, compounding, vaccinations. Personal service, not a big chain.",
    serviceDesc: "Full-service pharmacy with personal attention.",
    services: [
      { icon: '\u{1F48A}', name: 'Prescriptions', desc: 'Fast, accurate prescription filling. We call your doctor if there\'s a question.' },
      { icon: '\u{1F9EA}', name: 'Compounding', desc: 'Custom-compounded medications when standard options don\'t work for you.' },
      { icon: '\u{1F489}', name: 'Vaccinations', desc: 'Flu, COVID, shingles, and more. Walk in or schedule. No appointment needed.' },
      { icon: '\u{1F4E6}', name: 'Delivery', desc: 'Free prescription delivery to your home. Can\'t come to us? We come to you.' },
      { icon: '\u{1FA7A}', name: 'Health Screening', desc: 'Blood pressure, glucose, cholesterol. Quick screenings while you wait.' },
      { icon: '\u{1F5D3}\uFE0F', name: 'Med Management', desc: 'Medication synchronization and adherence packaging to simplify your routine.' },
    ],
    marquee: ['Most Insurance Accepted','Proudly Serving YourCity','Free Delivery','Walk-In Vaccinations','Personal Service','Locally Owned','No Long Wait Times'],
    why: [
      { val: '100%', label: 'Licensed Pharmacists' },
      { val: 'Local', label: 'Free Delivery' },
      { val: 'Pro', label: 'No Long Waits' },
      { val: '\u2713', label: 'Personal Service' },
    ],
    about: 'We\'re not a chain. We\'re your neighbors. Our pharmacists know your name, your medications, and your health \u2014 and they take the time to help.',
  },
  dryclean: {
    primary: '#7E22CE', accent: '#C084FC', hue: 275,
    emoji: '\u{1F455}', badge: 'Dry Cleaning Excellence',
    headline: ["YourCity's", "Premium", "<em>Dry", "Cleaners</em>"],
    subtitle: "Dry cleaning, alterations, pressing. Same-day available.",
    serviceDesc: "Professional dry cleaning, pressing, and alterations.",
    services: [
      { icon: '\u{1F455}', name: 'Dry Cleaning', desc: 'Suits, dresses, coats, delicates \u2014 cleaned with care and returned fresh.' },
      { icon: '\u{1F3BD}', name: 'Pressing', desc: 'Crisp, professional pressing for shirts, pants, and uniforms.' },
      { icon: '\u2702\uFE0F', name: 'Alterations', desc: 'Hemming, tapering, resizing. Expert alterations that fit perfectly.' },
      { icon: '\u{1F457}', name: 'Wedding Gowns', desc: 'Bridal gown cleaning and preservation. Protect your dress for generations.' },
      { icon: '\u{1F4A8}', name: 'Stain Removal', desc: 'Stubborn stains treated by specialists. Wine, grease, ink \u2014 we\'ve seen it all.' },
      { icon: '\u{1F69A}', name: 'Pickup & Delivery', desc: 'We pick up dirty, deliver clean. On your schedule, at your door.' },
    ],
    marquee: ['Same-Day Service','Proudly Serving YourCity','Expert Alterations','Pickup & Delivery','Eco-Friendly Solvents','Locally Owned','Quality Guaranteed'],
    why: [
      { val: '100%', label: 'Expert Care' },
      { val: 'Local', label: 'Same-Day Service' },
      { val: 'Pro', label: 'Pickup & Delivery' },
      { val: '\u2713', label: 'Quality Guaranteed' },
    ],
    about: 'Your clothes deserve better than a chain. Our expert team uses eco-friendly solvents and meticulous care \u2014 because details matter.',
  },
  landscape: {
    primary: '#15803D', accent: '#4ADE80', hue: 142,
    emoji: '\u{1F333}', badge: 'Landscaping Excellence',
    headline: ["Beautiful", "Yards", "Across", "<em>YourCity</em>"],
    subtitle: "Lawn care, landscaping, hardscaping, snow removal.",
    serviceDesc: "Full-service landscaping and lawn maintenance.",
    services: [
      { icon: '\u{1F33F}', name: 'Lawn Care', desc: 'Mowing, edging, fertilizing, and weed control. A perfect lawn, every week.' },
      { icon: '\u{1F333}', name: 'Landscaping', desc: 'Design and installation of beds, shrubs, trees, and mulch that transform your yard.' },
      { icon: '\u{1F9F1}', name: 'Hardscaping', desc: 'Patios, walkways, retaining walls, and fire pits. Built to last.' },
      { icon: '\u{1F4A7}', name: 'Irrigation', desc: 'Sprinkler system install, repair, and winterization. Efficient watering.' },
      { icon: '\u2744\uFE0F', name: 'Snow Removal', desc: 'Commercial and residential plowing, salting, and sidewalk clearing.' },
      { icon: '\u{1F33A}', name: 'Garden Design', desc: 'Flower beds, vegetable gardens, and pollinator gardens designed for YourState.' },
    ],
    marquee: ['Licensed & Insured','Proudly Serving YourCity','Free Estimates','Year-Round Service','Snow Removal','Locally Owned','Quality Guaranteed'],
    why: [
      { val: '100%', label: 'Licensed & Insured' },
      { val: 'Local', label: 'Free Estimates' },
      { val: 'Pro', label: 'Year-Round Service' },
      { val: '\u2713', label: 'Quality Guaranteed' },
    ],
    about: 'Your yard is the first thing people see. Our crew delivers professional landscaping and lawn care year-round \u2014 including YourState winter snow removal.',
  },
  wellness: {
    primary: '#7C3AED', accent: '#C4B5FD', hue: 263,
    emoji: '\u{1F33F}', badge: 'Wellness Excellence',
    headline: ["Heal.", "Restore.", "<em>Thrive.</em>"],
    subtitle: "Massage, acupuncture, chiropractic, holistic health. Your wellness journey.",
    serviceDesc: "Massage, bodywork, and holistic wellness services.",
    services: [
      { icon: '\u{1F48C}', name: 'Massage Therapy', desc: 'Swedish, deep tissue, sports massage. Release tension and restore your body.' },
      { icon: '\u{1F396}\uFE0F', name: 'Acupuncture', desc: 'Traditional acupuncture for pain relief, stress reduction, and whole-body balance.' },
      { icon: '\u{1F9D8}', name: 'Meditation', desc: 'Guided meditation and mindfulness sessions to quiet the noise.' },
      { icon: '\u{1F33F}', name: 'Herbal Consult', desc: 'Natural remedies and supplement guidance from certified herbalists.' },
      { icon: '\u{1FA7A}', name: 'Chiropractic', desc: 'Spinal alignment and adjustment for pain relief and better mobility.' },
      { icon: '\u2728', name: 'Facials & Skin', desc: 'Holistic skincare treatments that nourish from the outside in.' },
    ],
    marquee: ['Accepting New Clients','Proudly Serving YourCity','Licensed Practitioners','Holistic Approach','Relaxing Space','Locally Owned','Book Online'],
    why: [
      { val: '100%', label: 'Licensed Practitioners' },
      { val: 'Local', label: 'Holistic Approach' },
      { val: 'Pro', label: 'Relaxing Space' },
      { val: '\u2713', label: 'Book Online' },
    ],
    about: 'True wellness is more than the absence of pain. Our licensed practitioners offer a holistic approach to help you feel your best \u2014 body, mind, and spirit.',
  },
  halal: {
    primary: '#166534', accent: '#4ADE80', hue: 142,
    emoji: '\u{1F372}', badge: 'Halal Dining Excellence',
    headline: ["Authentic", "Halal", "in", "<em>YourCity</em>"],
    subtitle: "100% halal, fresh ingredients, bold flavors. Dine in or carry out.",
    serviceDesc: "Authentic halal cuisine. Dine in, takeout, and catering.",
    services: [
      { icon: '\u{1F356}', name: 'Halal Meats', desc: 'Hand-slaughtered, certified halal meats prepared fresh daily.' },
      { icon: '\u{1F37D}\uFE0F', name: 'Dine In', desc: 'Family-friendly dining with generous portions and authentic flavors.' },
      { icon: '\u{1F6CD}\uFE0F', name: 'Takeout', desc: 'Call ahead or order online. Hot, fresh, and ready when you arrive.' },
      { icon: '\u{1F389}', name: 'Catering', desc: 'Wedding, party, and corporate catering with full halal menus.' },
      { icon: '\u{1F955}', name: 'Fresh Salads', desc: 'Crisp, vibrant salads and sides made fresh with quality ingredients.' },
      { icon: '\u{1F9C3}', name: 'Fresh Juices', desc: 'Freshly squeezed juices and smoothies to complement your meal.' },
    ],
    marquee: ['100% Halal Certified','Proudly Serving YourCity','Fresh Daily','Dine-In & Takeout','Catering Available','Family Owned','Generous Portions'],
    why: [
      { val: '100%', label: 'Halal Certified' },
      { val: 'Local', label: 'Fresh Daily' },
      { val: 'Pro', label: 'Catering Available' },
      { val: '\u2713', label: 'Family Owned' },
    ],
    about: 'Authentic halal food made with love. Fresh ingredients, bold spices, and generous portions \u2014 serving YourCity\'s community with pride.',
  },
  pet: {
    primary: '#EA580C', accent: '#FB923C', hue: 25,
    emoji: '\u{1F43E}', badge: 'Pet Care Excellence',
    headline: ["YourCity's", "Best", "<em>Pet", "Care</em>"],
    subtitle: "Grooming, boarding, daycare, supplies. Your pet's happy place.",
    serviceDesc: "Grooming, boarding, daycare, and pet supplies.",
    services: [
      { icon: '\u{1F436}', name: 'Dog Grooming', desc: 'Baths, haircuts, nail trims, and de-shedding. Your pup leaves looking great.' },
      { icon: '\u{1F431}', name: 'Cat Grooming', desc: 'Gentle grooming for cats. Baths, brushing, nail trims in a calm environment.' },
      { icon: '\u{1F3E0}', name: 'Boarding', desc: 'Safe, comfortable overnight boarding with supervised play and belly rubs.' },
      { icon: '\u{1F43E}', name: 'Doggy Daycare', desc: 'Socialization and exercise while you work. Tired dogs are happy dogs.' },
      { icon: '\u{1F6D2}', name: 'Pet Supplies', desc: 'Food, treats, toys, and gear from brands you trust. Staff picks and advice.' },
      { icon: '\u{1F9F4}', name: 'Self-Wash', desc: 'DIY dog wash stations with everything you need. Walk in anytime.' },
    ],
    marquee: ['Locally Owned','Proudly Serving YourCity','Certified Groomers','Safe Boarding','All Breeds Welcome','Open 7 Days','Book Online'],
    why: [
      { val: '100%', label: 'Certified Groomers' },
      { val: 'Local', label: 'All Breeds Welcome' },
      { val: 'Pro', label: 'Safe Boarding' },
      { val: '\u2713', label: 'Open 7 Days' },
    ],
    about: 'Your pet deserves pampering. Our certified groomers and caring staff provide grooming, boarding, and daycare in a safe, clean facility.',
  },
};

// ── Slug Generator ───────────────────────────────────────────────────────────

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/['']/g, '-')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// ── Phone Formatter ──────────────────────────────────────────────────────────

function phoneDigits(phone) {
  return (phone || '').replace(/\D/g, '');
}

function phoneDisplay(phone) {
  if (!phone) return '';
  const d = phoneDigits(phone);
  if (d.length === 10) return `(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`;
  if (d.length === 11 && d[0] === '1') return `(${d.slice(1,4)}) ${d.slice(4,7)}-${d.slice(7)}`;
  return phone;
}

// ── Hero Title Builder ───────────────────────────────────────────────────────

function buildHeroTitle(words) {
  let delay = 0;
  return words.map(w => {
    const isEm = w.startsWith('<em>');
    const isEmEnd = w.endsWith('</em>');
    let text = w.replace(/<\/?em>/g, '');
    const span = `<span class="word"><span class="word-inner" style="transition-delay:${delay}s">${text}</span></span>`;
    delay += 0.08;
    if (isEm && isEmEnd) return `<em>${span}</em>`;
    if (isEm) return `<em>${span}`;
    if (isEmEnd) return `${span}</em>`;
    return span;
  }).join(' ');
}

// ── Service Cards Builder ────────────────────────────────────────────────────

function buildServiceCards(services) {
  return services.map((s, i) => `      <div class="scard" data-cascade="${i}">
        <div class="card-spot"></div>
        <div class="sicon">${s.icon}</div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </div>`).join('\n');
}

function buildHscrollCards(services) {
  return services.map(s => `    <div class="hscroll-card">
      <span class="hsc-icon">${s.icon}</span>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
    </div>`).join('\n');
}

// ── Marquee Builder ──────────────────────────────────────────────────────────

function buildMarquee(items) {
  const spans = items.map(i => `    <span class="marquee-item"><span class="dot"></span>${i}</span>`).join('\n');
  return `${spans}\n${spans}`;
}

// ── Why Cards Builder ────────────────────────────────────────────────────────

function buildWhyCards(items, businessName) {
  return items.map(w =>
    `    <div class="why-card fu"><div class="wnum" data-static="${w.val.toLowerCase().replace(/[^a-z0-9]/g,'')}">${w.val}</div><div class="wlabel">${w.label}</div></div>`
  ).join('\n');
}

// ── Main Generator ───────────────────────────────────────────────────────────

function generateMockup(opts) {
  const business = opts.business || 'Local Business';
  const industry = (opts.industry || 'auto').toLowerCase();
  const phone = opts.phone || '';
  const address = opts.address || 'YourCity, XX';
  const hours = opts.hours || 'Mon-Fri 8am-6pm | Sat 9am-2pm';

  const cfg = INDUSTRY[industry] || INDUSTRY.auto;
  const p = opts.color || cfg.primary;
  const a = opts.accent || cfg.accent;
  const hue = cfg.hue;
  const slug = slugify(business);
  const pd = phoneDigits(phone);
  const pf = phoneDisplay(phone);
  const created = Date.now();

  // Short business name for display
  const shortName = business.replace(/,?\s*(LLC|Inc\.?|Co\.?|Corp\.?|of\s+\w+)$/i, '').trim();

  const html = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${business} \u2014 ${cfg.headline.join(' ').replace(/<\/?em>/g,'')}</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Syne:wght@600;700;800&display=swap" rel="stylesheet">
<style>
:root{--p:${p};--a:${a};--pg:${p}40;--bg:hsl(${hue},20%,4%);--sf:hsl(${hue},15%,7%);--cd:hsla(${hue},20%,10%,0.5);--tp:#F1F0F5;--ts:#9B97B0;--tm:#5E5A73;--gb:${p}20;--gbh:${p}50;--ease:cubic-bezier(0.23,1,0.32,1)}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
html{overflow-x:hidden}
body{background:var(--bg);color:var(--tp);font-family:'DM Sans',sans-serif;line-height:1.6;overflow-x:hidden;opacity:0}
body.loaded{opacity:1}

/* ── LOADING SCREEN ── */
.loader{position:fixed;inset:0;z-index:99999;background:var(--bg);display:flex;align-items:center;justify-content:center;transition:opacity 0.5s,visibility 0.5s}
.loader.done{opacity:0;visibility:hidden;pointer-events:none}
.loader-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:2.5rem;color:var(--a);animation:loaderPulse 0.8s ease-in-out infinite alternate}
@keyframes loaderPulse{0%{opacity:0.3;transform:scale(0.95)}100%{opacity:1;transform:scale(1.05)}}

/* ── SCROLL PROGRESS BAR ── */
.scroll-progress{position:fixed;top:38px;left:0;height:3px;width:0%;background:linear-gradient(90deg,var(--p),var(--a));z-index:10000;transition:none;pointer-events:none}

/* ── MOCKUP BANNER ── */
.mbanner{position:fixed;top:0;left:0;right:0;z-index:99998;background:linear-gradient(90deg,var(--p),var(--a));color:#fff;text-align:center;padding:10px;font-size:13px;font-weight:700}
.mbanner a{color:#fff;text-decoration:underline}

/* ── WATERMARK ── */
.watermark{position:fixed;inset:0;z-index:99997;pointer-events:none;overflow:hidden;opacity:0.07}
.watermark-inner{position:absolute;top:-50%;left:-50%;width:200%;height:200%;display:flex;flex-wrap:wrap;gap:40px;transform:rotate(-35deg);justify-content:center;align-content:center}
.watermark-inner span{font-family:'Syne',sans-serif;font-size:28px;font-weight:800;color:var(--tp);white-space:nowrap;letter-spacing:6px;text-transform:uppercase}

/* ── FLUX BADGE (persistent, bottom-right) ── */
.youragency-badge{position:fixed;bottom:20px;right:20px;z-index:99999;background:linear-gradient(135deg,#7C3AED,#9333EA);color:#fff;padding:10px 18px;border-radius:12px;font-size:11px;font-weight:700;font-family:'Syne',sans-serif;box-shadow:0 4px 20px rgba(124,58,237,0.4);text-decoration:none;display:flex;align-items:center;gap:6px;transition:all 0.3s}
.youragency-badge:hover{transform:scale(1.05);box-shadow:0 6px 30px rgba(124,58,237,0.5)}
.youragency-badge svg{width:14px;height:14px}

/* ── EXPIRED OVERLAY ── */
.expired-overlay{position:fixed;inset:0;z-index:999999;background:rgba(8,8,16,0.97);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;text-align:center;padding:2rem}
.expired-overlay h2{font-family:'Syne',sans-serif;font-size:2rem;font-weight:800}
.expired-overlay p{color:var(--ts);font-size:1rem;max-width:400px}
.expired-overlay a{padding:14px 32px;background:linear-gradient(135deg,#7C3AED,#9333EA);color:#fff;border-radius:12px;font-weight:700;text-decoration:none}

/* ── PARTICLE CURSOR TRAIL ── */
.particle{position:fixed;width:8px;height:8px;border-radius:50%;background:var(--a);pointer-events:none;z-index:2;opacity:0;transition:none}

/* ── CURSOR SPOTLIGHT ── */
.spotlight{position:fixed;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,${p}0a,transparent 70%);pointer-events:none;z-index:1;transform:translate(-50%,-50%);will-change:left,top}

/* ── NAV ── */
nav{position:fixed;top:41px;left:0;right:0;z-index:1000;padding:0.8rem 2rem;display:flex;align-items:center;justify-content:space-between;background:hsla(${hue},20%,4%,0.8);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border-bottom:1px solid var(--gb)}
.logo{font-family:'Syne',sans-serif;font-weight:800;font-size:22px;color:var(--a);text-decoration:none;transition:transform 0.3s}
.nlinks{display:flex;gap:28px;list-style:none}
.nlinks a{color:var(--ts);text-decoration:none;font-size:14px;font-weight:500;transition:color 0.3s,transform 0.3s;position:relative;display:inline-block}
.nlinks a::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:2px;background:var(--a);transition:width 0.3s}
.nlinks a:hover{color:var(--tp)}
.nlinks a:hover::after{width:100%}
.ncta{padding:10px 24px;background:var(--p);color:#fff;border-radius:10px;font-weight:700;text-decoration:none;font-size:14px;transition:all 0.3s var(--ease);position:relative;overflow:hidden;display:inline-block}
.ncta::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,transparent,rgba(255,255,255,0.15),transparent);transform:translateX(-100%);transition:transform 0.5s}
.ncta:hover::before{transform:translateX(100%)}
.ncta:hover{box-shadow:0 0 30px var(--pg)}

/* ── HERO ── */
.hero{min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden;padding:7rem 2rem 6rem}

.hero-mesh{position:absolute;inset:0;background:
  radial-gradient(ellipse 80% 50% at 20% 40%,${p}18,transparent),
  radial-gradient(ellipse 60% 40% at 80% 60%,${a}12,transparent),
  radial-gradient(ellipse 50% 80% at 50% 100%,${p}08,transparent);
  transition:transform 0.1s linear;will-change:transform}

.hero-3d{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:0;pointer-events:none;perspective:800px;opacity:0.5}
.wireframe-obj{width:min(65vw,480px);height:auto;animation:obj3dFloat 8s ease-in-out infinite;transform-style:preserve-3d;filter:drop-shadow(0 0 40px ${p}20);will-change:transform}
@keyframes obj3dFloat{0%,100%{transform:translateY(0) rotateX(6deg) rotateY(0deg)}25%{transform:translateY(-18px) rotateX(2deg) rotateY(5deg)}50%{transform:translateY(-8px) rotateX(-4deg) rotateY(-3deg)}75%{transform:translateY(-22px) rotateX(4deg) rotateY(-5deg)}}

.shape{position:absolute;border:1px solid ${p}15;border-radius:12px;backdrop-filter:blur(4px);animation:shapeFloat 14s ease-in-out infinite}
.shape-1{width:70px;height:70px;top:12%;left:5%;background:${p}04;transform:rotate(45deg)}
.shape-2{width:45px;height:45px;bottom:25%;right:7%;border-radius:50%;background:${a}05;animation-delay:-5s}
.shape-3{width:90px;height:35px;top:65%;left:8%;background:${p}03;animation-delay:-9s}
@keyframes shapeFloat{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-12px) rotate(3deg)}}

.hero-grid{position:absolute;inset:0;background-image:
  linear-gradient(${p}08 1px,transparent 1px),
  linear-gradient(90deg,${p}08 1px,transparent 1px);
  background-size:60px 60px;mask-image:radial-gradient(ellipse 60% 50% at 50% 50%,black,transparent);-webkit-mask-image:radial-gradient(ellipse 60% 50% at 50% 50%,black,transparent);opacity:0.4}

.hcontent{position:relative;z-index:5;max-width:750px}
.hbadge{display:inline-block;padding:6px 16px;border-radius:30px;background:${p}15;border:1px solid ${p}30;color:var(--a);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:2px;margin-bottom:1.5rem;backdrop-filter:blur(8px)}

/* Hero headline character animation */
.hero h1{font-family:'Syne',sans-serif;font-size:clamp(2.8rem,7vw,4.5rem);font-weight:800;line-height:1.1;margin-bottom:1.2rem;perspective:600px}
.hero h1 em{font-style:normal;background:linear-gradient(135deg,var(--p),var(--a));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero h1 .word{display:inline-block;overflow:hidden;vertical-align:top;margin-right:0.25em}
.hero h1 .word-inner{display:inline-block;opacity:0;transform:translateY(100%) rotateX(-40deg);transition:opacity 0.6s var(--ease),transform 0.7s var(--ease);transform-origin:bottom center}
.hero h1 .word-inner.vis{opacity:1;transform:translateY(0) rotateX(0deg)}

/* Typing effect subtitle */
.hero-subtitle{color:var(--ts);font-size:1.15rem;max-width:500px;margin:0 auto 2.5rem;min-height:1.8em}
.type-cursor{display:inline-block;width:2px;height:1.1em;background:var(--a);margin-left:2px;animation:blink 0.6s step-end infinite;vertical-align:text-bottom}
@keyframes blink{50%{opacity:0}}

.hcta{display:inline-flex;align-items:center;gap:12px;padding:18px 40px;background:linear-gradient(135deg,var(--p),var(--a));color:#fff;border-radius:14px;font-weight:700;font-size:1.1rem;text-decoration:none;transition:all 0.4s var(--ease);position:relative;overflow:hidden}
.hcta::after{content:'';position:absolute;inset:-2px;border-radius:16px;background:linear-gradient(135deg,var(--p),var(--a),var(--p));z-index:-1;filter:blur(15px);opacity:0.5;transition:opacity 0.4s}
.hcta:hover::after{opacity:0.8}
.hphone{font-family:'Syne',sans-serif;font-size:1.8rem;font-weight:800;margin-top:1.5rem}
.hphone a{color:var(--a);text-decoration:none;transition:text-shadow 0.3s}
.hphone a:hover{text-shadow:0 0 30px var(--pg)}

/* ── SECTION BLOB BACKGROUNDS ── */
.sec-blob{position:absolute;width:400px;height:400px;opacity:0.06;pointer-events:none;z-index:0}
.sec-blob svg{width:100%;height:100%}

/* ── WAVE DIVIDERS ── */
.wave-divider{width:100%;overflow:hidden;line-height:0;position:relative;z-index:1}
.wave-divider svg{display:block;width:100%;height:60px;fill:none;stroke:${p}20;stroke-width:1.5}
.wave-divider.flip{transform:scaleY(-1)}

/* ── SECTIONS ── */
.sec{padding:6rem 2rem;position:relative;overflow:hidden}
.sec-inner{max-width:1060px;margin:0 auto;position:relative;z-index:1}
.slabel{display:inline-block;padding:5px 14px;border-radius:20px;background:${p}12;border:1px solid ${p}25;color:var(--a);font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:2px;margin-bottom:1rem}
.stitle{font-family:'Syne',sans-serif;font-size:clamp(2rem,4vw,2.8rem);font-weight:800;margin-bottom:0.5rem}
.sdesc{color:var(--ts);max-width:500px}

/* ── MARQUEE TRUST BAR ── */
.marquee{overflow:hidden;padding:1.5rem 0;border-top:1px solid var(--gb);border-bottom:1px solid var(--gb);position:relative}
.marquee::before,.marquee::after{content:'';position:absolute;top:0;bottom:0;width:80px;z-index:2}
.marquee::before{left:0;background:linear-gradient(90deg,var(--bg),transparent)}
.marquee::after{right:0;background:linear-gradient(-90deg,var(--bg),transparent)}
.marquee-track{display:flex;gap:3rem;animation:marqueeScroll 20s linear infinite;width:max-content}
.marquee-item{font-family:'Syne',sans-serif;font-size:0.85rem;font-weight:700;color:var(--tm);white-space:nowrap;display:flex;align-items:center;gap:8px}
.marquee-item .dot{width:6px;height:6px;border-radius:50%;background:var(--a)}
@keyframes marqueeScroll{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}

/* ── STATS with odometer ── */
.stats{display:flex;justify-content:center;gap:4rem;padding:4rem 2rem;flex-wrap:wrap;position:relative}
.stats::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent,${p}04,transparent);pointer-events:none}
.stat{text-align:center}
.stat .sn{font-family:'Syne',sans-serif;font-size:3.2rem;font-weight:800;background:linear-gradient(135deg,var(--p),var(--a));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1;overflow:hidden;display:flex;align-items:center;justify-content:center}
.stat .sl{font-size:0.7rem;color:var(--tm);text-transform:uppercase;letter-spacing:2px;margin-top:6px}
/* Odometer digit */
.odo-digit{display:inline-block;overflow:hidden;height:1.15em;position:relative;line-height:1}
.odo-digit .odo-inner{display:flex;flex-direction:column;transition:transform 1.2s cubic-bezier(0.16,1,0.3,1)}
.odo-digit .odo-inner span{display:block;height:1.15em}

/* ── 3D SERVICE CARDS with cascade ── */
.sgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;margin-top:3rem;perspective:1200px}
.scard{background:var(--cd);border:1px solid var(--gb);border-radius:20px;padding:36px;position:relative;overflow:hidden;transition:all 0.5s var(--ease);transform-style:preserve-3d;cursor:default;opacity:0}
.scard.vis-left{animation:cascadeLeft 0.7s var(--ease) forwards}
.scard.vis-right{animation:cascadeRight 0.7s var(--ease) forwards}
@keyframes cascadeLeft{from{opacity:0;transform:translateX(-60px) rotateY(15deg)}to{opacity:1;transform:translateX(0) rotateY(0)}}
@keyframes cascadeRight{from{opacity:0;transform:translateX(60px) rotateY(-15deg)}to{opacity:1;transform:translateX(0) rotateY(0)}}

.scard .card-spot{position:absolute;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,${p}15,transparent 70%);pointer-events:none;transform:translate(-50%,-50%);opacity:0;transition:opacity 0.3s}
.scard:hover .card-spot{opacity:1}
.scard::before{content:'';position:absolute;inset:0;border-radius:20px;background:linear-gradient(135deg,${p}00,${p}06);opacity:0;transition:opacity 0.5s}
.scard::after{content:'';position:absolute;top:-1px;left:20%;right:20%;height:2px;background:linear-gradient(90deg,transparent,var(--a),transparent);opacity:0;transition:all 0.5s}
.scard:hover{transform:translateY(-12px);border-color:var(--gbh);box-shadow:0 25px 60px ${p}12,0 0 0 1px var(--gbh)}
.scard:hover::before{opacity:1}
.scard:hover::after{opacity:1;left:5%;right:5%}
.scard .sicon{width:56px;height:56px;border-radius:14px;background:linear-gradient(135deg,${p}20,${a}12);display:flex;align-items:center;justify-content:center;font-size:28px;margin-bottom:16px;border:1px solid ${p}20;transition:transform 0.4s,box-shadow 0.4s;clip-path:circle(0%);transition:clip-path 0.6s var(--ease),transform 0.4s,box-shadow 0.4s}
.scard.vis-left .sicon,.scard.vis-right .sicon{clip-path:circle(100%)}
.scard:hover .sicon{transform:scale(1.1) rotate(-5deg);box-shadow:0 8px 20px ${p}20}
.scard h3{font-family:'Syne',sans-serif;font-size:1.1rem;font-weight:700;margin-bottom:8px}
.scard p{color:var(--ts);font-size:0.88rem;line-height:1.7}

/* ── HORIZONTAL SCROLL GALLERY ── */
.hscroll-wrap{position:relative;overflow:hidden;padding:4rem 0}
.hscroll-track{display:flex;gap:24px;padding:0 5vw;will-change:transform}
.hscroll-card{flex:0 0 340px;background:var(--cd);border:1px solid var(--gb);border-radius:20px;padding:40px 32px;position:relative;overflow:hidden;transition:all 0.4s var(--ease)}
.hscroll-card:hover{border-color:var(--gbh);transform:translateY(-8px);box-shadow:0 20px 50px ${p}10}
.hscroll-card .hsc-icon{font-size:2.5rem;margin-bottom:16px;display:block}
.hscroll-card h3{font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:700;margin-bottom:8px}
.hscroll-card p{color:var(--ts);font-size:0.9rem;line-height:1.7}
.hscroll-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--p),var(--a));transform:scaleX(0);transition:transform 0.4s;transform-origin:left}
.hscroll-card:hover::after{transform:scaleX(1)}

/* ── WHY CHOOSE US ── */
.why-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;max-width:800px;margin:2.5rem auto 0}
.why-card{padding:24px;border-radius:16px;border:1px solid var(--gb);background:var(--cd);text-align:center;transition:all 0.4s var(--ease)}
.why-card:hover{border-color:var(--gbh);transform:translateY(-6px);box-shadow:0 12px 30px ${p}08}
.why-card .wnum{font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--a);margin-bottom:4px}
.why-card .wlabel{font-size:0.8rem;color:var(--ts)}

/* ── TESTIMONIAL CAROUSEL ── */
.testimonial-wrap{max-width:700px;margin:3rem auto 0;position:relative;min-height:220px}
.testimonial{position:absolute;inset:0;background:var(--cd);border:1px solid var(--gb);border-radius:20px;padding:2.5rem;backdrop-filter:blur(12px);opacity:0;transform:translateX(30px);transition:opacity 0.6s var(--ease),transform 0.6s var(--ease);pointer-events:none}
.testimonial.active{opacity:1;transform:translateX(0);pointer-events:auto}
.testimonial::before{content:'\\201C';position:absolute;top:16px;left:24px;font-size:4rem;color:${p}15;font-family:serif;line-height:1}
.testimonial blockquote{font-size:1rem;color:var(--ts);font-style:italic;line-height:1.7;margin-bottom:1rem;padding-left:2rem}
.testimonial .tauthor{display:flex;align-items:center;gap:12px;padding-left:2rem}
.testimonial .tav{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--p),var(--a));display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:800;color:#fff}
.testimonial .tname{font-weight:700;font-size:0.9rem}
.testimonial .trole{font-size:0.75rem;color:var(--tm)}
.testi-dots{display:flex;justify-content:center;gap:8px;margin-top:1rem;position:relative;z-index:2}
.testi-dot{width:8px;height:8px;border-radius:50%;background:var(--gb);border:none;cursor:pointer;transition:all 0.3s;padding:0}
.testi-dot.active{background:var(--a);transform:scale(1.3)}

/* ── ABOUT with glass card ── */
.about-card{background:var(--cd);border:1px solid var(--gb);border-radius:24px;padding:3rem;max-width:700px;margin:3rem auto 0;position:relative;overflow:hidden;backdrop-filter:blur(12px)}
.about-card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--a),transparent)}
.about-card h2{font-family:'Syne',sans-serif;font-size:1.5rem;font-weight:800;margin-bottom:1rem}
.about-card p{color:var(--ts);font-size:0.95rem;margin-bottom:0.5rem}

/* ── CONTACT ── */
.cgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:2.5rem auto;max-width:700px}
.ccard{background:var(--cd);border:1px solid var(--gb);border-radius:16px;padding:24px;text-align:center;transition:all 0.4s var(--ease);position:relative;overflow:hidden}
.ccard::before{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--p),var(--a));transform:scaleX(0);transition:transform 0.4s;transform-origin:left}
.ccard:hover{border-color:var(--gbh);transform:translateY(-6px);box-shadow:0 15px 30px ${p}10}
.ccard:hover::before{transform:scaleX(1)}
.ccard .cl{font-size:10px;color:var(--tm);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:6px}
.ccard .cv{font-size:1rem;font-weight:700;color:var(--a)}
.ccard .cv a{color:var(--a);text-decoration:none}

/* ── FINAL CTA with animated border ── */
.fcta{padding:6rem 2rem;text-align:center;position:relative}
.fcta::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 50% 50% at 50% 50%,${p}08,transparent);pointer-events:none}
.fcta .stitle{margin-bottom:1rem}
.fcta-box{max-width:600px;margin:0 auto;padding:3rem;border-radius:24px;border:1px solid var(--gb);background:var(--cd);position:relative;overflow:hidden}
.fcta-box::before{content:'';position:absolute;inset:-2px;border-radius:26px;background:conic-gradient(from 0deg,${p},${a},${p});z-index:-1;animation:borderSpin 4s linear infinite}
.fcta-box::after{content:'';position:absolute;inset:1px;border-radius:23px;background:var(--bg);z-index:-1}
@keyframes borderSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}

/* ── FOOTER with animated gradient border ── */
footer{padding:2.5rem 2rem;text-align:center;color:var(--tm);font-size:12px;position:relative}
footer::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--p),var(--a),var(--p));background-size:200% 100%;animation:footerGrad 3s linear infinite}
footer a{color:var(--a);text-decoration:none}
@keyframes footerGrad{0%{background-position:0% 0%}100%{background-position:200% 0%}}

/* ── ANIMATIONS ── */
.fu{opacity:0;transform:translateY(40px);transition:all 0.9s var(--ease)}
.fu.vis{opacity:1;transform:none}
.fu:nth-child(2){transition-delay:0.1s}
.fu:nth-child(3){transition-delay:0.2s}
.fu:nth-child(4){transition-delay:0.3s}
.fu:nth-child(5){transition-delay:0.15s}
.fu:nth-child(6){transition-delay:0.25s}

/* ── RESPONSIVE ── */
@media(max-width:768px){
  .nlinks{display:none}
  .hero h1{font-size:2.4rem}
  .stats{gap:2rem}
  .stat .sn{font-size:2rem}
  .cgrid{grid-template-columns:1fr}
  .shape{display:none}
  .why-grid{grid-template-columns:1fr 1fr}
  .fcta-box{margin:0 1rem}
  .sgrid{grid-template-columns:1fr}
  .hscroll-card{flex:0 0 280px}
  .particle{display:none}
}
</style>
</head><body>

<!-- LOADING SCREEN -->
<div class="loader" id="loader"><div class="loader-logo">${cfg.emoji} ${shortName}</div></div>

<!-- SCROLL PROGRESS BAR -->
<div class="scroll-progress" id="scrollProg"></div>

<!-- MOCKUP BANNER -->
<!-- THIS IS A PREVIEW MOCKUP GENERATED BY YOUR AGENCY. NOT A PRODUCTION WEBSITE. Contact your@email.com to get the real version built. -->
<div class="mbanner">FREE preview for <strong>${business}</strong>. Want this built? <strong>$500, 48 hours.</strong> \u2014 <a href="https://youragency.com">Your Agency</a></div>

<!-- WATERMARK -->
<div class="watermark"><div class="watermark-inner">
${Array(60).fill('<span>PREVIEW \u2014 youragency.com</span>').join('')}
</div></div>

<!-- FLUX BADGE -->
<a href="https://youragency.com" class="youragency-badge" target="_blank">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
  Built by Your Agency
</a>

<!-- EXPIRATION CHECK (7 days from generation) -->
<div class="expired-overlay" id="expiredOverlay" style="display:none">
  <h2>This Preview Has Expired</h2>
  <p>This mockup was a free preview from Your Agency. Ready to get the real version built?</p>
  <a href="https://youragency.com">Get Your Website \u2014 $500</a>
  <p style="margin-top:1rem;font-size:12px;color:#5E5A73">Contact: your@email.com</p>
</div>

<!-- PARTICLE TRAIL -->
<div id="particles">${Array.from({length:10},(_,i)=>`<div class="particle" id="p${i}"></div>`).join('')}</div>

<!-- CURSOR SPOTLIGHT -->
<div class="spotlight" id="spot"></div>

<nav>
  <a href="#" class="logo">${shortName}</a>
  <ul class="nlinks">
    <li><a href="#services">Services</a></li>
    <li><a href="#reviews">Reviews</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <a href="tel:${pd}" class="ncta">Call Now</a>
</nav>

<section class="hero" id="heroSection">
  <div class="hero-mesh" id="heroMesh"></div>
  <div class="hero-grid"></div>

    <div class="hero-3d">
      <svg viewBox="0 0 300 300" class="wireframe-obj">
        <g stroke="${p}" fill="none" stroke-width="1.5" opacity="0.25">
          <polygon points="150,30 270,100 270,220 150,270 30,220 30,100" stroke-width="2" fill="${p}03"/>
          <polygon points="150,60 240,110 240,200 150,240 60,200 60,110" stroke-dasharray="4,4"/>
          <line x1="150" y1="30" x2="150" y2="270" stroke-dasharray="6,6" opacity="0.3"/>
          <line x1="30" y1="100" x2="270" y2="220" stroke-dasharray="6,6" opacity="0.3"/>
          <line x1="270" y1="100" x2="30" y2="220" stroke-dasharray="6,6" opacity="0.3"/>
          <circle cx="150" cy="150" r="40" stroke-dasharray="3,3"/>
        </g>
      </svg>
    </div>
  <div class="shape shape-1"></div>
  <div class="shape shape-2"></div>
  <div class="shape shape-3"></div>
  <div class="hcontent">
    <div class="hbadge fu">${cfg.emoji} ${cfg.badge}</div>
    <h1 id="heroTitle">${buildHeroTitle(cfg.headline)}</h1>
    <p class="hero-subtitle" id="heroSub"><span class="type-cursor"></span></p>
    <a href="tel:${pd}" class="hcta fu">
      <span>Call Us Today</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>
    </a>
    <div class="hphone fu"><a href="tel:${pd}">${pf}</a></div>
  </div>
</section>

<!-- WAVE DIVIDER -->
<div class="wave-divider">
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
    <path class="wave-path" d="M0,30 C240,10 480,50 720,30 C960,10 1200,50 1440,30" />
  </svg>
</div>

<!-- MARQUEE TRUST BAR -->
<div class="marquee">
  <div class="marquee-track">
${buildMarquee(cfg.marquee)}
  </div>
</div>

<!-- STATS -->
<div class="stats">
  <div class="stat fu"><div class="sn">\u2605</div><div class="sl">Your Google Rating</div></div>
  <div class="stat fu"><div class="sn" style="font-size:1.2rem">\u{1F4CD}</div><div class="sl">Serving ${address.split(',')[0] || 'YourCity'}</div></div>
  <div class="stat fu"><div class="sn" style="font-size:1.2rem">\u{1F4DE}</div><div class="sl">Call us today for a free estimate</div></div>
  <div class="stat fu"><div class="sn" style="font-size:1.2rem">\u26A1</div><div class="sl">Fast Response Time</div></div>
</div>

<!-- SERVICES -->
<section class="sec" id="services">
  <svg class="sec-blob" style="top:-100px;left:-150px"><path fill="${p}" d="M44.5,-76.3C56.3,-67.5,63.8,-52.8,70.5,-38.2C77.2,-23.6,83.1,-9.1,81.6,4.6C80.1,18.3,71.2,31.2,61.1,41.8C51,52.3,39.7,60.5,27,66.9C14.3,73.3,0.2,77.9,-14.6,77.2C-29.4,76.5,-44.9,70.5,-56.2,60C-67.5,49.5,-74.6,34.5,-78.2,18.6C-81.8,2.7,-81.9,-14.1,-76.1,-28.5C-70.3,-42.9,-58.6,-54.9,-45.2,-63.1C-31.8,-71.3,-16.7,-75.7,0.2,-76C17.1,-76.3,32.7,-85.1,44.5,-76.3Z" transform="translate(200,200)"/></svg>
  <div class="sec-inner" style="text-align:center">
    <span class="slabel fu">Our Services</span>
    <h2 class="stitle fu">What We Do</h2>
    <p class="sdesc fu" style="margin:0 auto">${cfg.serviceDesc}</p>
    <div class="sgrid" id="serviceGrid">
${buildServiceCards(cfg.services)}
    </div>
  </div>
</section>

<!-- WAVE DIVIDER -->
<div class="wave-divider flip">
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
    <path class="wave-path" d="M0,30 C240,50 480,10 720,30 C960,50 1200,10 1440,30" />
  </svg>
</div>

<!-- HORIZONTAL SCROLL GALLERY -->
<div class="hscroll-wrap" id="hscrollWrap">
  <div class="hscroll-track" id="hscrollTrack">
${buildHscrollCards(cfg.services)}
  </div>
</div>

<!-- WAVE DIVIDER -->
<div class="wave-divider">
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
    <path class="wave-path" d="M0,30 C360,0 720,60 1080,30 C1260,15 1380,40 1440,30" />
  </svg>
</div>

<!-- WHY CHOOSE US -->
<section class="sec" style="text-align:center">
  <svg class="sec-blob" style="top:-50px;right:-150px"><path fill="${a}" d="M38.9,-65.7C50.1,-58.6,58.6,-47.3,65.7,-35C72.8,-22.7,78.5,-9.3,77.4,3.4C76.3,16.1,68.4,28.1,59.5,38.6C50.6,49.1,40.7,58.1,28.9,63.9C17.1,69.7,3.4,72.3,-10.3,71.3C-24,70.3,-37.7,65.7,-48.7,57.2C-59.7,48.7,-68,36.3,-72.7,22.5C-77.4,8.7,-78.5,-6.5,-74.4,-20C-70.3,-33.5,-61,-45.3,-49,-53.3C-37,-61.3,-22.3,-65.5,-7.5,-65.3C7.3,-65.1,27.7,-72.8,38.9,-65.7Z" transform="translate(200,200)"/></svg>
  <span class="slabel fu">Why Us</span>
  <h2 class="stitle fu">Why Choose ${shortName}?</h2>
  <div class="why-grid">
${buildWhyCards(cfg.why, shortName)}
  </div>
</section>

<!-- WAVE DIVIDER -->
<div class="wave-divider flip">
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
    <path class="wave-path" d="M0,30 C240,10 480,50 720,30 C960,10 1200,50 1440,30" />
  </svg>
</div>

<!-- TESTIMONIALS \u2014 Honest placeholder, not fabricated reviews -->
<section class="sec" id="reviews" style="text-align:center">
  <span class="slabel fu">Social Proof Section</span>
  <h2 class="stitle fu">Your Customer Reviews Here</h2>
  <div class="testimonial-wrap" id="testiWrap">
    <div class="testimonial active" data-testi="0">
      <blockquote>"This section displays your real Google and Yelp reviews. We'll pull your actual customer testimonials so visitors see genuine social proof \u2014 not placeholder text."</blockquote>
      <div class="tauthor">
        <div class="tav" style="background:var(--gb)">\u2605</div>
        <div><div class="tname">Your Real Customers</div><div class="trole">Google Reviews \u2014 <span style="color:var(--a)">\u2605\u2605\u2605\u2605\u2605</span></div></div>
      </div>
    </div>
    <div class="testimonial" data-testi="1">
      <blockquote>"We connect to your Google Business Profile and display real reviews automatically. New reviews show up here without you lifting a finger."</blockquote>
      <div class="tauthor">
        <div class="tav" style="background:var(--gb)">\u2605</div>
        <div><div class="tname">Auto-Updated</div><div class="trole">Google Business Integration \u2014 <span style="color:var(--a)">\u2605\u2605\u2605\u2605\u2605</span></div></div>
      </div>
    </div>
    <div class="testimonial" data-testi="2">
      <blockquote>"Real reviews from real customers build real trust. This is what separates a professional website from a template."</blockquote>
      <div class="tauthor">
        <div class="tav" style="background:var(--gb)">\u2605</div>
        <div><div class="tname">Genuine Social Proof</div><div class="trole">Your Reviews \u2014 <span style="color:var(--a)">\u2605\u2605\u2605\u2605\u2605</span></div></div>
      </div>
    </div>
  </div>
  <div class="testi-dots" id="testiDots">
    <button class="testi-dot active" data-dot="0"></button><button class="testi-dot" data-dot="1"></button><button class="testi-dot" data-dot="2"></button>
  </div>
</section>

<!-- ABOUT -->
<section class="sec" id="about" style="text-align:center">
  <span class="slabel fu">About Us</span>
  <h2 class="stitle fu">Our Story</h2>
  <div class="about-card fu">
    <h2>Proudly Serving YourCity & Wayne County</h2>
    <p>${cfg.about}</p>
    <p>Located at <strong style="color:var(--a)">${address}</strong></p>
    <p style="color:var(--a);font-weight:600;margin-top:1rem;font-size:0.9rem">${hours}</p>
  </div>
</section>

<!-- CONTACT -->
<section class="sec" id="contact" style="text-align:center">
  <span class="slabel fu">Get In Touch</span>
  <h2 class="stitle fu">Contact Us Today</h2>
  <div class="cgrid">
    <div class="ccard fu"><div class="cl">Call Us</div><div class="cv"><a href="tel:${pd}">${pf}</a></div></div>
    <div class="ccard fu"><div class="cl">Visit Us</div><div class="cv">${address}</div></div>
    <div class="ccard fu"><div class="cl">Hours</div><div class="cv">${hours.split('|')[0].trim()}</div></div>
  </div>
  <a href="tel:${pd}" class="hcta fu" style="margin-top:1.5rem">Call ${pf}</a>
</section>

<!-- FINAL CTA with animated spinning border -->
<section class="fcta">
  <div class="fcta-box fu">
    <h2 class="stitle" style="margin-bottom:0.5rem">Ready to Get Started?</h2>
    <p style="color:var(--ts);margin-bottom:1.5rem">${cfg.serviceDesc} Call us today for a free estimate.</p>
    <a href="tel:${pd}" class="hcta">Call Now \u2014 ${pf}</a>
  </div>
</section>

<footer>
  &copy; 2026 ${business} \u2014 ${address}<br>
  <span style="opacity:0.4;display:inline-block;margin-top:6px">Website by <a href="https://youragency.com">Your Agency</a></span>
</footer>

<script>
(function(){
  // 1. LOADING SCREEN
  window.addEventListener('load',function(){
    document.body.classList.add('loaded');
    setTimeout(function(){ document.getElementById('loader').classList.add('done'); },800);
  });

  // 2. SMOOTH SCROLL ENGINE (Lenis-style lerp)
  var smoothState = { current:0, target:0, ease:0.08, running:false };
  function lerpScroll(){
    smoothState.current += (smoothState.target - smoothState.current) * smoothState.ease;
    if(Math.abs(smoothState.target - smoothState.current) < 0.5){
      smoothState.current = smoothState.target;
      smoothState.running = false;
    } else {
      smoothState.running = true;
      requestAnimationFrame(lerpScroll);
    }
    window.scrollTo(0, smoothState.current);
  }
  window.addEventListener('wheel',function(e){
    e.preventDefault();
    smoothState.target = Math.max(0, Math.min(
      document.documentElement.scrollHeight - window.innerHeight,
      smoothState.target + e.deltaY
    ));
    if(!smoothState.running){ smoothState.running=true; smoothState.current=window.scrollY; requestAnimationFrame(lerpScroll); }
  },{passive:false});
  window.addEventListener('scroll',function(){
    if(!smoothState.running){ smoothState.target=window.scrollY; smoothState.current=window.scrollY; }
  },{passive:true});

  // Anchor smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      var t=document.querySelector(a.getAttribute('href'));
      if(t){
        smoothState.target = t.getBoundingClientRect().top + window.scrollY - 100;
        if(!smoothState.running){ smoothState.running=true; smoothState.current=window.scrollY; requestAnimationFrame(lerpScroll); }
      }
    });
  });

  // 3. SCROLL PROGRESS BAR
  var progBar = document.getElementById('scrollProg');
  function updateProgress(){
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? (window.scrollY / h) * 100 : 0;
    progBar.style.width = p + '%';
  }

  // 4. MOUSE TRACKING: spotlight, particles, hero mesh, 3D object
  var spot = document.getElementById('spot');
  var heroMesh = document.getElementById('heroMesh');
  var particles = [];
  for(var pi=0;pi<10;pi++) particles.push(document.getElementById('p'+pi));
  var mouseHistory = [];
  var mx=0,my=0;

  document.addEventListener('mousemove',function(e){
    mx=e.clientX; my=e.clientY;
    spot.style.left=mx+'px'; spot.style.top=my+'px';
    if(heroMesh){
      var rx=(mx/window.innerWidth-0.5)*0.02;
      var ry=(my/window.innerHeight-0.5)*0.02;
      heroMesh.style.transform='translate('+(rx*40)+'px,'+(ry*40)+'px)';
    }
    var obj=document.querySelector('.wireframe-obj');
    if(obj){
      var orx=(my/window.innerHeight-0.5)*8;
      var ory=(mx/window.innerWidth-0.5)*8;
      obj.style.transform='rotateX('+(6+orx)+'deg) rotateY('+ory+'deg) translateY('+(window.scrollY*-0.18)+'px)';
    }
    mouseHistory.push({x:mx,y:my,t:Date.now()});
    if(mouseHistory.length>30) mouseHistory.shift();
  });

  // Particle trail animation loop
  function animateParticles(){
    for(var i=0;i<particles.length;i++){
      var idx = Math.max(0, mouseHistory.length - 1 - (i*3));
      var pos = mouseHistory[idx];
      if(pos){
        var age = (Date.now()-pos.t)/400;
        var opacity = Math.max(0, 1 - age - (i*0.08));
        var scale = Math.max(0.2, 1 - i*0.08);
        particles[i].style.left=pos.x+'px';
        particles[i].style.top=pos.y+'px';
        particles[i].style.opacity=opacity;
        particles[i].style.transform='translate(-50%,-50%) scale('+scale+')';
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // 5. HERO TEXT SPLIT ANIMATION (3D cascade)
  setTimeout(function(){
    var words = document.querySelectorAll('#heroTitle .word-inner');
    words.forEach(function(w){ w.classList.add('vis'); });
    setTimeout(function(){ startTyping(); }, words.length*80 + 400);
  },900);

  // 6. TYPING EFFECT on subtitle
  function startTyping(){
    var text = ${JSON.stringify(cfg.subtitle)};
    var el = document.getElementById('heroSub');
    var idx = 0;
    var cursor = '<span class="type-cursor"></span>';
    function typeChar(){
      if(idx <= text.length){
        el.innerHTML = text.slice(0,idx) + cursor;
        idx++;
        setTimeout(typeChar, 25 + Math.random()*20);
      } else {
        setTimeout(function(){ el.innerHTML = text; },2000);
      }
    }
    typeChar();
  }

  // 7. SCROLL REVEAL (IntersectionObserver)
  var obs=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('vis');obs.unobserve(x.target)}})},{threshold:0.08,rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.fu').forEach(function(el){obs.observe(el)});

  // 8. STAGGERED CARD CASCADE (alternating sides)
  var cardObs=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        var card=entry.target;
        var idx=parseInt(card.dataset.cascade)||0;
        var dir=idx%2===0?'vis-left':'vis-right';
        setTimeout(function(){ card.classList.add(dir); }, idx*150);
        cardObs.unobserve(card);
      }
    });
  },{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.scard').forEach(function(el){cardObs.observe(el)});

  // 9. ANIMATED NUMBER COUNTERS
  var counterObs=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        var el=entry.target;
        var end=parseInt(el.dataset.count);
        var suffix=el.dataset.suffix||'';
        if(!end)return;
        var dur=1500,st=performance.now();
        (function tick(now){
          var p=Math.min((now-st)/dur,1);
          var ease=1-Math.pow(1-p,3);
          el.textContent=Math.round(end*ease)+suffix;
          if(p<1)requestAnimationFrame(tick);
        })(performance.now());
        counterObs.unobserve(el);
      }
    });
  },{threshold:0.3});
  document.querySelectorAll('[data-count]').forEach(function(el){counterObs.observe(el)});

  // 10. 3D TILT + SPOTLIGHT on service cards
  document.querySelectorAll('.scard').forEach(function(c){
    var sp=c.querySelector('.card-spot');
    c.addEventListener('mousemove',function(e){
      var r=c.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-0.5;
      var y=(e.clientY-r.top)/r.height-0.5;
      c.style.transform='translateY(-12px) rotateX('+(-y*12)+'deg) rotateY('+(x*12)+'deg)';
      if(sp){sp.style.left=(e.clientX-r.left)+'px';sp.style.top=(e.clientY-r.top)+'px'}
    });
    c.addEventListener('mouseleave',function(){c.style.transform=''});
  });

  // 11. MAGNETIC NAV LINKS + CTA BUTTONS
  document.querySelectorAll('.hcta,.ncta,.nlinks a').forEach(function(btn){
    btn.addEventListener('mousemove',function(e){
      var r=btn.getBoundingClientRect();
      var x=e.clientX-r.left-r.width/2;
      var y=e.clientY-r.top-r.height/2;
      btn.style.transform='translate('+(x*0.2)+'px,'+(y*0.2)+'px)';
    });
    btn.addEventListener('mouseleave',function(){btn.style.transform=''});
  });

  // 12. HORIZONTAL SCROLL GALLERY
  var hWrap=document.getElementById('hscrollWrap');
  var hTrack=document.getElementById('hscrollTrack');
  if(hWrap && hTrack){
    window.addEventListener('scroll',function(){
      var rect=hWrap.getBoundingClientRect();
      var wh=window.innerHeight;
      if(rect.top < wh && rect.bottom > 0){
        var progress = (wh - rect.top) / (wh + rect.height);
        progress = Math.max(0, Math.min(1, progress));
        var maxShift = hTrack.scrollWidth - hWrap.offsetWidth;
        hTrack.style.transform = 'translateX(-'+(progress*maxShift)+'px)';
      }
    },{passive:true});
  }

  // 13. MORPHING BLOB BACKGROUNDS
  var blobPaths=[
    'M44.5,-76.3C56.3,-67.5,63.8,-52.8,70.5,-38.2C77.2,-23.6,83.1,-9.1,81.6,4.6C80.1,18.3,71.2,31.2,61.1,41.8C51,52.3,39.7,60.5,27,66.9C14.3,73.3,0.2,77.9,-14.6,77.2C-29.4,76.5,-44.9,70.5,-56.2,60C-67.5,49.5,-74.6,34.5,-78.2,18.6C-81.8,2.7,-81.9,-14.1,-76.1,-28.5C-70.3,-42.9,-58.6,-54.9,-45.2,-63.1C-31.8,-71.3,-16.7,-75.7,0.2,-76C17.1,-76.3,32.7,-85.1,44.5,-76.3Z',
    'M38.9,-65.7C50.1,-58.6,58.6,-47.3,65.7,-35C72.8,-22.7,78.5,-9.3,77.4,3.4C76.3,16.1,68.4,28.1,59.5,38.6C50.6,49.1,40.7,58.1,28.9,63.9C17.1,69.7,3.4,72.3,-10.3,71.3C-24,70.3,-37.7,65.7,-48.7,57.2C-59.7,48.7,-68,36.3,-72.7,22.5C-77.4,8.7,-78.5,-6.5,-74.4,-20C-70.3,-33.5,-61,-45.3,-49,-53.3C-37,-61.3,-22.3,-65.5,-7.5,-65.3C7.3,-65.1,27.7,-72.8,38.9,-65.7Z',
    'M42.7,-73.4C54.5,-66.4,62.8,-53.2,69.2,-39.5C75.6,-25.8,80.1,-11.6,79.1,2.1C78.1,15.8,71.6,29,63.1,40.2C54.6,51.4,44.1,60.6,31.8,66.6C19.5,72.6,5.4,75.4,-9.2,74.6C-23.8,73.8,-38.9,69.4,-50.3,60.9C-61.7,52.4,-69.4,39.8,-74.1,25.9C-78.8,12,-80.5,-3.2,-77.1,-17.1C-73.7,-31,-65.2,-43.6,-53.9,-51.1C-42.6,-58.6,-28.5,-61,-15.3,-67.8C-2.1,-74.6,10.2,-85.8,22.9,-84.7C35.6,-83.6,30.9,-80.4,42.7,-73.4Z'
  ];
  var blobSvgs = document.querySelectorAll('.sec-blob path');
  var blobIdx = 0;
  function morphBlobs(){
    blobIdx = (blobIdx+1) % blobPaths.length;
    blobSvgs.forEach(function(p){
      p.setAttribute('d', blobPaths[blobIdx]);
    });
  }
  setInterval(morphBlobs, 3000);

  // 14. WAVE DIVIDER ANIMATION ON SCROLL
  var wavePaths = document.querySelectorAll('.wave-path');
  window.addEventListener('scroll',function(){
    var s = window.scrollY;
    wavePaths.forEach(function(wp,i){
      var shift = Math.sin(s*0.003 + i)*15;
      var d = 'M0,'+(30+shift)+' C240,'+(10-shift)+' 480,'+(50+shift)+' 720,'+(30-shift)+' C960,'+(10+shift)+' 1200,'+(50-shift)+' 1440,'+(30+shift);
      wp.setAttribute('d', d);
    });
  },{passive:true});

  // 15. TESTIMONIAL CAROUSEL
  var testiIdx=0;
  var testis=document.querySelectorAll('[data-testi]');
  var dots=document.querySelectorAll('.testi-dot');
  function showTesti(idx){
    testis.forEach(function(t,i){
      t.classList.toggle('active',i===idx);
    });
    dots.forEach(function(d,i){
      d.classList.toggle('active',i===idx);
    });
    testiIdx=idx;
  }
  dots.forEach(function(d){
    d.addEventListener('click',function(){ showTesti(parseInt(d.dataset.dot)); });
  });
  setInterval(function(){
    showTesti((testiIdx+1)%testis.length);
  },4000);

  // 16. PARALLAX SHAPES ON SCROLL
  window.addEventListener('scroll',function(){
    var s=window.scrollY;
    updateProgress();
    document.querySelectorAll('.shape').forEach(function(el,i){
      el.style.transform='translateY('+(s*[0.12,-0.08,0.06][i])+'px) rotate('+(s*0.02)+'deg)';
    });
  },{passive:true});

})();

// MOCKUP PROTECTION

(function(){
  // 1. DOMAIN LOCK
  var loc = window.location;
  var allowed = loc.protocol === 'file:' || loc.hostname === 'localhost' || loc.hostname === '127.0.0.1' || loc.hostname.indexOf('youragency.com') !== -1;
  if(!allowed){
    document.body.innerHTML = '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;background:#080810;color:#F1F0F5;font-family:Syne,sans-serif;text-align:center;padding:2rem"><h1 style="font-size:2rem;margin-bottom:1rem">This Preview Cannot Be Hosted</h1><p style="color:#9B97B0;max-width:400px;margin-bottom:2rem">This is a preview mockup by Your Agency. It can only be viewed locally. To get a live website, contact us.</p><a href="https://youragency.com" style="padding:14px 32px;background:linear-gradient(135deg,#7C3AED,#9333EA);color:#fff;border-radius:12px;font-weight:700;text-decoration:none">Get Your Website \\u2014 $500</a><p style="margin-top:1rem;font-size:12px;color:#5E5A73">your@email.com</p></div>';
    return;
  }

  // 2. EXPIRATION \u2014 dies after 7 days
  var created = ${created};
  var days = (Date.now() - created) / 86400000;
  if(days > 7){
    document.getElementById('expiredOverlay').style.display = 'flex';
    document.body.style.overflow = 'hidden';
    return;
  }

  // 3. Disable right-click
  document.addEventListener('contextmenu', function(e){ e.preventDefault(); });

  // 4. Disable save/source keyboard shortcuts
  document.addEventListener('keydown', function(e){
    if(e.ctrlKey && (e.key==='s'||e.key==='u'||e.key==='S'||e.key==='U'||e.key==='c'||e.key==='C')) e.preventDefault();
    if(e.key==='F12') e.preventDefault();
    if(e.ctrlKey && e.shiftKey && (e.key==='I'||e.key==='i'||e.key==='J'||e.key==='j')) e.preventDefault();
  });

  // 5. Disable text selection
  document.body.style.userSelect = 'none';
  document.body.style.webkitUserSelect = 'none';

  // 6. Disable drag
  document.addEventListener('dragstart', function(e){ e.preventDefault(); });

  // 7. Anti-tamper \u2014 reinsert protections every 2 seconds
  setInterval(function(){
    if(window.location.protocol !== 'file:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1' && window.location.hostname.indexOf('youragency.com') === -1){
      document.body.innerHTML = '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#080810;color:#F1F0F5;font-family:sans-serif;text-align:center"><h1>This preview cannot be hosted.</h1></div>';
      return;
    }
    if(!document.querySelector('.watermark')){
      var w=document.createElement('div');w.className='watermark';
      w.innerHTML='<div class="watermark-inner">' + Array(80).fill('<span>PREVIEW \\u2014 youragency.com</span>').join('') + '</div>';
      document.body.appendChild(w);
    }
    if(!document.querySelector('.youragency-badge')){
      var b=document.createElement('a');b.className='youragency-badge';b.href='https://youragency.com';b.target='_blank';
      b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> Built by Your Agency';
      document.body.appendChild(b);
    }
    if(!document.querySelector('.mbanner')){
      var m=document.createElement('div');m.className='mbanner';
      m.innerHTML='FREE preview. Want this built? <strong>$500.</strong> \\u2014 <a href="https://youragency.com">Your Agency</a>';
      document.body.prepend(m);
    }
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';
  },2000);

  // 8. Detect DevTools open (debugger trap)
  (function dtCheck(){
    var d = new Date();
    debugger;
    if(new Date() - d > 100){
      console.clear();
      console.log('%c\\u26D4 STOP', 'font-size:60px;color:red;font-weight:bold');
      console.log('%cThis is a PREVIEW MOCKUP by Your Agency.\\nIt is protected and cannot be copied.\\nContact your@email.com to get your real website built.', 'font-size:14px;color:#7C3AED');
    }
    setTimeout(dtCheck, 4000);
  })();

  // 9. Prevent iframe embedding
  if(window.self !== window.top){
    window.top.location.href = 'https://youragency.com';
  }

})();
</script>
</body></html>`;

  return { html, slug };
}

module.exports = { generateMockup, slugify, INDUSTRY };
