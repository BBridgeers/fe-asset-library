/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(168, 15%, 97%)',
            '100': 'hsl(168, 15%, 94%)',
            '200': 'hsl(168, 15%, 86%)',
            '300': 'hsl(168, 15%, 76%)',
            '400': 'hsl(168, 15%, 64%)',
            '500': 'hsl(168, 15%, 50%)',
            '600': 'hsl(168, 15%, 40%)',
            '700': 'hsl(168, 15%, 32%)',
            '800': 'hsl(168, 15%, 24%)',
            '900': 'hsl(168, 15%, 16%)',
            '950': 'hsl(168, 15%, 10%)',
            DEFAULT: '#0e1312'
        },
        secondary: {
            '50': 'hsl(50, 100%, 97%)',
            '100': 'hsl(50, 100%, 94%)',
            '200': 'hsl(50, 100%, 86%)',
            '300': 'hsl(50, 100%, 76%)',
            '400': 'hsl(50, 100%, 64%)',
            '500': 'hsl(50, 100%, 50%)',
            '600': 'hsl(50, 100%, 40%)',
            '700': 'hsl(50, 100%, 32%)',
            '800': 'hsl(50, 100%, 24%)',
            '900': 'hsl(50, 100%, 16%)',
            '950': 'hsl(50, 100%, 10%)',
            DEFAULT: '#ffdb2a'
        },
        accent: {
            '50': 'hsl(3, 100%, 97%)',
            '100': 'hsl(3, 100%, 94%)',
            '200': 'hsl(3, 100%, 86%)',
            '300': 'hsl(3, 100%, 76%)',
            '400': 'hsl(3, 100%, 64%)',
            '500': 'hsl(3, 100%, 50%)',
            '600': 'hsl(3, 100%, 40%)',
            '700': 'hsl(3, 100%, 32%)',
            '800': 'hsl(3, 100%, 24%)',
            '900': 'hsl(3, 100%, 16%)',
            '950': 'hsl(3, 100%, 10%)',
            DEFAULT: '#ff5f57'
        },
        'neutral-50': '#ededec',
        'neutral-100': '#1a1a1c',
        'neutral-200': '#958d82',
        'neutral-300': '#ffffff',
        'neutral-400': '#000000',
        'neutral-500': '#7c8e86',
        'neutral-600': '#6e6a64',
        'neutral-700': '#1c1a18',
        'neutral-800': '#e0e0de',
        background: '#0e1312',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'TASA Orbiter',
            'sans-serif'
        ],
        mono: [
            'Geist Mono',
            'sans-serif'
        ]
    },
    fontSize: {
        '11': [
            '11px',
            {
                lineHeight: '11px',
                letterSpacing: '1.1px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '18.6px',
                letterSpacing: '0.12px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '19.5px',
                letterSpacing: '-0.13px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '21.7px',
                letterSpacing: '-0.14px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '18px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: 'normal',
                letterSpacing: '-0.2px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '27.5px',
                letterSpacing: '-0.44px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '26.4px',
                letterSpacing: '-0.24px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: 'normal',
                letterSpacing: '-0.4px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '48px',
                letterSpacing: '-2.4px'
            }
        ],
        '52': [
            '52px',
            {
                lineHeight: '52px',
                letterSpacing: '-1.3px'
            }
        ],
        '230.4': [
            '230.4px',
            {
                lineHeight: '184.32px',
                letterSpacing: '-10.368px'
            }
        ],
        '11.5': [
            '11.5px',
            {
                lineHeight: '14.375px',
                letterSpacing: '1.84px'
            }
        ],
        '11.05': [
            '11.05px',
            {
                lineHeight: '16.575px',
                letterSpacing: '-0.3315px'
            }
        ]
    },
    spacing: {
        '16': '32px',
        '18': '36px',
        '20': '40px',
        '25': '50px',
        '28': '56px',
        '32': '64px',
        '40': '80px',
        '55': '110px',
        '60': '120px',
        '75': '150px',
        '1px': '1px',
        '95px': '95px'
    },
    borderRadius: {
        sm: '3px',
        md: '10px',
        full: '999px'
    },
    boxShadow: {
        xl: 'rgba(0, 0, 0, 0.5) 0px 24px 48px -18px, rgba(0, 0, 0, 0.28) 0px 10px 20px -8px'
    },
    screens: {
        '1200px': '1200px'
    },
    transitionDuration: {
        '120': '0.12s',
        '150': '0.15s',
        '160': '0.16s',
        '180': '0.18s',
        '200': '0.2s',
        '240': '0.24s',
        '250': '0.25s',
        '450': '0.45s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.25, 0, 0, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '980px'
    }
},
  },
};
