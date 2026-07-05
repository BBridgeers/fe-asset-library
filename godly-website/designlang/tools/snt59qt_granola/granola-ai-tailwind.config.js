/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(71, 100%, 97%)',
            '100': 'hsl(71, 100%, 94%)',
            '200': 'hsl(71, 100%, 86%)',
            '300': 'hsl(71, 100%, 76%)',
            '400': 'hsl(71, 100%, 64%)',
            '500': 'hsl(71, 100%, 50%)',
            '600': 'hsl(71, 100%, 40%)',
            '700': 'hsl(71, 100%, 32%)',
            '800': 'hsl(71, 100%, 24%)',
            '900': 'hsl(71, 100%, 16%)',
            '950': 'hsl(71, 100%, 10%)',
            DEFAULT: '#5b6f00'
        },
        secondary: {
            '50': 'hsl(68, 50%, 97%)',
            '100': 'hsl(68, 50%, 94%)',
            '200': 'hsl(68, 50%, 86%)',
            '300': 'hsl(68, 50%, 76%)',
            '400': 'hsl(68, 50%, 64%)',
            '500': 'hsl(68, 50%, 50%)',
            '600': 'hsl(68, 50%, 40%)',
            '700': 'hsl(68, 50%, 32%)',
            '800': 'hsl(68, 50%, 24%)',
            '900': 'hsl(68, 50%, 16%)',
            '950': 'hsl(68, 50%, 10%)',
            DEFAULT: '#b2c248'
        },
        accent: {
            '50': 'hsl(4, 100%, 97%)',
            '100': 'hsl(4, 100%, 94%)',
            '200': 'hsl(4, 100%, 86%)',
            '300': 'hsl(4, 100%, 76%)',
            '400': 'hsl(4, 100%, 64%)',
            '500': 'hsl(4, 100%, 50%)',
            '600': 'hsl(4, 100%, 40%)',
            '700': 'hsl(4, 100%, 32%)',
            '800': 'hsl(4, 100%, 24%)',
            '900': 'hsl(4, 100%, 16%)',
            '950': 'hsl(4, 100%, 10%)',
            DEFAULT: '#ff736a'
        },
        'neutral-50': '#e3e3e3',
        'neutral-100': '#292929',
        'neutral-200': '#0e0f0c',
        'neutral-300': '#000000',
        'neutral-400': '#ffffff',
        'neutral-500': '#72726e',
        'neutral-600': '#4e4d4b',
        'neutral-700': '#d5d5d2',
        'neutral-800': '#acada8',
        'neutral-900': '#9e9e99',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            '__melange_3929d6',
            'sans-serif'
        ],
        heading: [
            '__quadrant_2f05b1',
            'sans-serif'
        ]
    },
    fontSize: {
        '17': [
            '17px',
            {
                lineHeight: '27.625px',
                letterSpacing: '0.17px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '25.2px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '28px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '29.7px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '25.2px',
                letterSpacing: '-0.24px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '36px',
                letterSpacing: '-0.45px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '33.6px',
                letterSpacing: '-0.32px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '39.6px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '48px'
            }
        ],
        '60': [
            '60px',
            {
                lineHeight: '60px',
                letterSpacing: '-0.9px'
            }
        ],
        '88': [
            '88px',
            {
                lineHeight: '86.24px',
                letterSpacing: '-0.88px'
            }
        ],
        '96': [
            '96px',
            {
                lineHeight: '93.12px',
                letterSpacing: '-1.92px'
            }
        ],
        '153.6': [
            '153.6px',
            {
                lineHeight: '153.6px',
                letterSpacing: '-2.304px'
            }
        ],
        '76.8': [
            '76.8px',
            {
                lineHeight: '71.424px',
                letterSpacing: '-1.536px'
            }
        ],
        '39.43': [
            '39.43px',
            {
                lineHeight: '45.336px',
                letterSpacing: '-0.3943px'
            }
        ]
    },
    spacing: {
        '7': '28px',
        '8': '32px',
        '9': '36px',
        '10': '40px',
        '12': '48px',
        '13': '52px',
        '14': '56px',
        '16': '64px',
        '24': '96px',
        '28': '112px',
        '30': '120px',
        '31': '124px',
        '32': '128px',
        '40': '160px',
        '43': '172px',
        '56': '224px',
        '1px': '1px'
    },
    borderRadius: {
        xs: '1px',
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        full: '9999px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(54, 54, 53, 0.25) 0px 4px 50px 0px',
        xs: 'rgba(0, 0, 0, 0.04) 0px 1px 2px 0px, rgba(0, 0, 0, 0.06) 0px 6px 20px 0px',
        xl: 'rgba(0, 0, 0, 0.15) 0px 8px 48px 0px'
    },
    screens: {
        xs: '320px',
        sm: '640px',
        md: '768px',
        lg: '1024px'
    },
    transitionDuration: {
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '350': '0.35s',
        '400': '0.4s',
        '500': '0.5s',
        '700': '0.7s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.87, 0, 0.13, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '100%'
    }
},
  },
};
