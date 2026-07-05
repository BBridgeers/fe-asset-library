/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#e2e2e2',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'figmaSans',
            'sans-serif'
        ],
        mono: [
            'figmaMono',
            'sans-serif'
        ]
    },
    fontSize: {
        '0': [
            '0px',
            {
                lineHeight: '0px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '12px',
                letterSpacing: '0.6px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '18.2px',
                letterSpacing: '0.5px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '23.2px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '25.2px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '31.2px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '36px',
                letterSpacing: '-0.66px'
            }
        ],
        '44': [
            '44px',
            {
                lineHeight: '48.4px',
                letterSpacing: '-0.66px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '56px',
                letterSpacing: '-1.25px'
            }
        ],
        '88': [
            '88px',
            {
                lineHeight: '88px',
                letterSpacing: '-1.25px'
            }
        ]
    },
    spacing: {
        '6': '12px',
        '8': '16px',
        '10': '20px',
        '14': '28px',
        '20': '40px',
        '23': '46px',
        '32': '64px',
        '35': '70px',
        '40': '80px',
        '60': '120px',
        '80': '160px',
        '1px': '1px',
        '203px': '203px',
        '371px': '371px'
    },
    borderRadius: {
        xs: '2px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        full: '9999px'
    },
    boxShadow: {
        sm: 'oklch(0 0 none / 0.16) 0px 0px 0px 1px inset',
        xs: 'oklch(0 0 none / 0.16) 0px 1px 0px 0px',
        lg: 'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px'
    },
    screens: {
        xs: '320px',
        sm: '480px',
        '560px': '560px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '1440px': '1440px',
        '2xl': '1600px',
        '1920px': '1920px'
    },
    transitionDuration: {
        '180': '0.18s',
        '200': '0.2s',
        '250': '0.25s',
        '400': '0.4s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.8, 0, 0.2, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '997.333px'
    }
},
  },
};
