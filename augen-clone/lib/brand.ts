/**
 * Brand content — augen.pro reference build.
 * Every placeholder string the user needs to customize lives here.
 */

export const BRAND = {
  name: 'Augen Pro',
  tagline: 'Beyond Humanware.',
  heroOverhead: 'Breakthrough',
  heroBody:
    'Augen Pro is the first to engineer AI-driven, general-purpose computing designed to enhance everyday life — to improve people’s life.',
  heroCta: { label: 'Research Insight', href: '#overview' },

  ocean: {
    overhead: 'Ambient',
    tagline: 'A quiet kind of intelligence.',
    body: 'The sensor listens. The body responds. Computing that disappears into the rhythm of the world.',
    cta: { label: 'See the science', href: '#mission' },
  },

  country: 'Italy',
  domain: 'augen.pro',
  industries: 'Wearable & Neural technologies',
  coreBusiness: 'AI Wearable technologies',

  mission: [
    { marker: '0.1', title: 'Our Mission', body: 'Smarter, smaller AI health tools.' },
    { marker: '0.2', title: 'Our Vision', body: 'Lead the future of Invisible Computing.' },
    { marker: '0.3', title: 'Our Ambition', body: 'Simplify Heads-Up Computing.' },
  ],

  approach: {
    label: 'Meet Our Invisible Approach',
    products: [
      {
        id: 'sense',
        marker: 'A¹',
        name: 'Sense',
        caption: 'An ambient wearable. Health-aware, always listening, never loud.',
        src: '/products/sense.svg',
      },
      {
        id: 'eye',
        marker: 'B¹',
        name: 'Eye',
        caption: 'Heads-up computing in a pane of glass. Context over chrome.',
        src: '/products/eye.svg',
      },
    ] as const,
  },

  progress: {
    label: 'Our Progress',
    heading: 'The new Method.',
    body:
      'We took the first nine months to refuse everything a consumer electronics company normally does. No app store. No cloud account. No notifications. What remains is the part that matters — the device, the sensor, the small act of attention. The rest is noise that future owners will thank us for removing.',
    cta: { label: 'Go to Updates', href: '/updates' },
  },

  aim: {
    label: 'Our Aim',
    heading: 'A Radical Impact for our Life.',
    body:
      'Where the future is wearable, Augen Pro designs for the cortex on the shelf. The future lies in our hands — and on them, and around them — without demanding any of their attention.',
  },

  cta: [
    {
      marker: '1.0',
      title: 'Scientific Evidence',
      body: 'Wearables and insights, science-driven.',
      link: { label: 'Read the research', href: '#' },
    },
    {
      marker: '2.0',
      title: 'Driven by People',
      body: 'We believe technology is only as powerful as the people behind it.',
      link: { label: 'Meet the team', href: '#' },
    },
    {
      marker: '3.0',
      title: 'Get in Touch',
      body: 'Questions, ideas, or just a hello — we’re here.',
      link: { label: 'Say hello', href: 'mailto:hello@augen.pro' },
    },
  ],

  glossary: [
    { marker: '¹', term: 'Pha', definition: 'Pro Humanity Approach.' },
    { marker: '²', term: 'ICT', definition: 'Invisible Computing Technologies.' },
    { marker: '³', term: 'AIWC', definition: 'Artificial Intelligence Wearable Company.' },
  ],

  nav: [
    { num: '01', label: 'Wearable', href: '#approach' },
    { num: '02', label: 'Neural', href: '#mission' },
    { num: '03', label: 'Programs', href: '#progress' },
    { num: '04', label: 'Updates', href: '/updates' },
    { num: '05', label: 'Search', href: '#' },
  ],

  footer: {
    pages: [
      { label: 'A¹ Sense', href: '/products/sense' },
      { label: 'B¹ Eye', href: '/products/eye' },
      { label: 'A¹ Neuro', href: '/products/neuro' },
      { label: 'Programs', href: '#' },
      { label: 'Updates', href: '/updates' },
    ],
    follow: [
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'X', href: 'https://x.com' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Use', href: '#' },
      { label: 'Cookie Policy', href: '#' },
    ],
  },
} as const;
