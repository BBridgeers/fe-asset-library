/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(220, 100%, 97%)',
            '100': 'hsl(220, 100%, 94%)',
            '200': 'hsl(220, 100%, 86%)',
            '300': 'hsl(220, 100%, 76%)',
            '400': 'hsl(220, 100%, 64%)',
            '500': 'hsl(220, 100%, 50%)',
            '600': 'hsl(220, 100%, 40%)',
            '700': 'hsl(220, 100%, 32%)',
            '800': 'hsl(220, 100%, 24%)',
            '900': 'hsl(220, 100%, 16%)',
            '950': 'hsl(220, 100%, 10%)',
            DEFAULT: '#b8d0ff'
        },
        secondary: {
            '50': 'hsl(46, 100%, 97%)',
            '100': 'hsl(46, 100%, 94%)',
            '200': 'hsl(46, 100%, 86%)',
            '300': 'hsl(46, 100%, 76%)',
            '400': 'hsl(46, 100%, 64%)',
            '500': 'hsl(46, 100%, 50%)',
            '600': 'hsl(46, 100%, 40%)',
            '700': 'hsl(46, 100%, 32%)',
            '800': 'hsl(46, 100%, 24%)',
            '900': 'hsl(46, 100%, 16%)',
            '950': 'hsl(46, 100%, 10%)',
            DEFAULT: '#fff3cc'
        },
        accent: {
            '50': 'hsl(27, 94%, 97%)',
            '100': 'hsl(27, 94%, 94%)',
            '200': 'hsl(27, 94%, 86%)',
            '300': 'hsl(27, 94%, 76%)',
            '400': 'hsl(27, 94%, 64%)',
            '500': 'hsl(27, 94%, 50%)',
            '600': 'hsl(27, 94%, 40%)',
            '700': 'hsl(27, 94%, 32%)',
            '800': 'hsl(27, 94%, 24%)',
            '900': 'hsl(27, 94%, 16%)',
            '950': 'hsl(27, 94%, 10%)',
            DEFAULT: '#feeee1'
        },
        'neutral-50': '#eeeff1',
        'neutral-100': '#232529',
        'neutral-200': '#ffffff',
        'neutral-300': '#75777c',
        'neutral-400': '#242629',
        'neutral-500': '#030303',
        'neutral-600': '#5c5e63',
        'neutral-700': '#e5eeff',
        'neutral-800': '#9fa1a7',
        'neutral-900': '#d1d3d6',
        background: '#ffffff',
        foreground: '#030303'
    },
    fontFamily: {
        sans: [
            'inter',
            'sans-serif'
        ],
        heading: [
            'interDisplay',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '14px',
                letterSpacing: '-0.2px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '16px',
                letterSpacing: '-0.11px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '16px',
                letterSpacing: '0.72px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '20px',
                letterSpacing: '-0.16px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '20px',
                letterSpacing: '-0.07px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '22px',
                letterSpacing: '-0.16px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '22px',
                letterSpacing: '-0.16px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '26px',
                letterSpacing: '-0.2px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '38px',
                letterSpacing: '-0.32px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '60px',
                letterSpacing: '-0.84px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '64px',
                letterSpacing: '-1.28px'
            }
        ],
        '11.3': [
            '11.3px',
            {
                lineHeight: '16px',
                letterSpacing: '-0.226px'
            }
        ]
    },
    spacing: {
        '6': '24px',
        '7': '28px',
        '8': '32px',
        '9': '36px',
        '12': '48px',
        '15': '60px',
        '16': '64px',
        '18': '72px',
        '20': '80px',
        '24': '96px',
        '25': '100px',
        '30': '120px',
        '1px': '1px',
        '19px': '19px',
        '77px': '77px',
        '109px': '109px',
        '181px': '181px',
        '343px': '343px',
        '365px': '365px'
    },
    borderRadius: {
        sm: '4px',
        md: '10px',
        lg: '16px'
    },
    boxShadow: {
        sm: 'rgba(164, 173, 186, 0.08) 0px 0px 0px 4px, rgba(28, 40, 64, 0.08) 0px 6px 20px -2px, rgba(28, 40, 64, 0.06) 0px 2px 6px 0px',
        xs: 'oklch(0 0 0 / 0.01) 0px 1px 2px 0px, oklch(0 0 0 / 0.02) 0px 2px 4px -1px, oklch(0 0 0 / 0.03) 0px 4px 8px -2px',
        xl: 'rgba(28, 40, 64, 0.08) 0px 10.85px 21.7px -4.34px, rgba(28, 40, 64, 0.08) 0px 6.51px 6.51px -6.51px, rgba(28, 40, 64, 0.12) 0px 4.34px 4.34px -4.34px'
    },
    screens: {
        lg: '992px',
        '1200px': '1200px'
    },
    transitionDuration: {
        '75': '0.075s',
        '150': '0.15s',
        '250': '0.25s',
        '300': '0.3s',
        '375': '0.375s',
        '400': '0.4s',
        '500': '0.5s',
        '700': '0.7s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.3, 0, 1, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1280px'
    }
},
  },
};
