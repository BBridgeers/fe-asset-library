import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        'bg-alt': 'var(--bg-alt)',
        fg: 'var(--fg)',
        'fg-muted': 'var(--fg-muted)',
        'fg-faint': 'var(--fg-faint)',
        line: 'var(--line)',
        accent: 'var(--accent)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui'],
        sans: ['var(--font-display)', 'ui-sans-serif', 'system-ui'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '1.4' }],
        sm: ['14px', { lineHeight: '1.5' }],
        base: ['16px', { lineHeight: '1.55' }],
        lg: ['20px', { lineHeight: '1.45' }],
        xl: ['28px', { lineHeight: '1.2' }],
        '2xl': ['40px', { lineHeight: '1.1' }],
        '3xl': ['56px', { lineHeight: '1.05' }],
        '4xl': ['80px', { lineHeight: '1' }],
        hero: ['clamp(5rem, 14vw, 16rem)', { lineHeight: '0.95' }],
      },
      letterSpacing: {
        'tight-hero': '-0.04em',
        'tight-hero-end': '-0.06em',
        'tight-display': '-0.02em',
        'tight-body': '-0.01em',
        mono: '0.02em',
        label: '0.14em',
      },
      borderRadius: {
        none: '0',
        sm: '2px',
        DEFAULT: '2px',
        md: '4px',
      },
      spacing: {
        section: '160px',
        'section-mobile': '96px',
        gutter: '32px',
        'gutter-mobile': '20px',
      },
      maxWidth: {
        container: '1440px',
        prose: '880px',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.22, 1, 0.36, 1)',
        'in-out-expo': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1000': '1000ms',
        '1200': '1200ms',
      },
      keyframes: {
        // Aceternity Spotlight sweep — animates the SVG from off-screen into
        // position with fade-in. Paired with the animate-spotlight utility below.
        spotlight: {
          '0%': { opacity: '0', transform: 'translate(-72%, -62%) scale(0.5)' },
          '100%': { opacity: '1', transform: 'translate(-50%, -40%) scale(1)' },
        },
      },
      animation: {
        spotlight: 'spotlight 2s ease 0.75s 1 forwards',
      },
    },
  },
  plugins: [],
};

export default config;
