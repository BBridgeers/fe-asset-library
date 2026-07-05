/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(127, 84%, 97%)',
            '100': 'hsl(127, 84%, 94%)',
            '200': 'hsl(127, 84%, 86%)',
            '300': 'hsl(127, 84%, 76%)',
            '400': 'hsl(127, 84%, 64%)',
            '500': 'hsl(127, 84%, 50%)',
            '600': 'hsl(127, 84%, 40%)',
            '700': 'hsl(127, 84%, 32%)',
            '800': 'hsl(127, 84%, 24%)',
            '900': 'hsl(127, 84%, 16%)',
            '950': 'hsl(127, 84%, 10%)',
            DEFAULT: '#0fa821'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#000000',
        'neutral-200': '#222222',
        'neutral-300': '#f8f8f2',
        foreground: '#222222'
    },
    fontFamily: {
        body: [
            'Paper Mono',
            'sans-serif'
        ],
        heading: [
            'Matter',
            'sans-serif'
        ]
    },
    fontSize: {
        '11': [
            '11px',
            {
                lineHeight: '28px',
                letterSpacing: '0.18px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '28px',
                letterSpacing: '0.18px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '28px',
                letterSpacing: '0.18px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '28px',
                letterSpacing: '-0.32px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '28px',
                letterSpacing: '0.18px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '28.8px',
                letterSpacing: '0.18px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '36px',
                letterSpacing: '-0.36px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '48px',
                letterSpacing: '-0.96px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '64px',
                letterSpacing: '-1.28px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '12': '24px',
        '15': '30px',
        '18': '36px',
        '20': '40px',
        '30': '60px',
        '32': '64px',
        '40': '80px',
        '45': '90px',
        '60': '120px',
        '120': '240px'
    },
    borderRadius: {
        xs: '1px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '24px'
    },
    boxShadow: {
        sm: 'rgba(128, 128, 128, 0.15) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 93px 26px 0px, rgba(0, 0, 0, 0.01) 0px 59px 24px 0px, rgba(0, 0, 0, 0.05) 0px 33px 20px 0px, rgba(0, 0, 0, 0.09) 0px 15px 15px 0px, rgba(0, 0, 0, 0.1) 0px 4px 8px 0px',
        xs: 'rgba(255, 255, 255, 0.12) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.12) 0px -1px 0px 0px inset',
        md: 'rgba(0, 0, 0, 0.08) 0px 8px 8px -4px, rgba(0, 0, 0, 0.08) 0px 2px 4px -2px, rgba(0, 0, 0, 0.08) 0px 1px 1px -1px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
        xl: 'rgba(0, 0, 0, 0.12) 0px 16px 32px -16px, rgba(0, 0, 0, 0.08) 0px 8px 16px -8px, rgba(0, 0, 0, 0.04) 0px 4px 8px -4px, rgba(0, 0, 0, 0.02) 0px 2px 4px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px'
    },
    screens: {
        sm: '640px',
        md: '720px',
        '900px': '900px',
        '1140px': '1140px',
        '1471px': '1471px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '250': '0.25s',
        '300': '0.3s',
        '500': '0.5s',
        '550': '0.55s',
        '800': '0.8s',
        '1000': '1s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.34, 1.3, 0.64, 1)',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1080px'
    }
},
  },
};
