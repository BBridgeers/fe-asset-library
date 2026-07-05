/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(204, 25%, 97%)',
            '100': 'hsl(204, 25%, 94%)',
            '200': 'hsl(204, 25%, 86%)',
            '300': 'hsl(204, 25%, 76%)',
            '400': 'hsl(204, 25%, 64%)',
            '500': 'hsl(204, 25%, 50%)',
            '600': 'hsl(204, 25%, 40%)',
            '700': 'hsl(204, 25%, 32%)',
            '800': 'hsl(204, 25%, 24%)',
            '900': 'hsl(204, 25%, 16%)',
            '950': 'hsl(204, 25%, 10%)',
            DEFAULT: '#7495ab'
        },
        secondary: {
            '50': 'hsl(25, 49%, 97%)',
            '100': 'hsl(25, 49%, 94%)',
            '200': 'hsl(25, 49%, 86%)',
            '300': 'hsl(25, 49%, 76%)',
            '400': 'hsl(25, 49%, 64%)',
            '500': 'hsl(25, 49%, 50%)',
            '600': 'hsl(25, 49%, 40%)',
            '700': 'hsl(25, 49%, 32%)',
            '800': 'hsl(25, 49%, 24%)',
            '900': 'hsl(25, 49%, 16%)',
            '950': 'hsl(25, 49%, 10%)',
            DEFAULT: '#bf7743'
        },
        accent: {
            '50': 'hsl(18, 40%, 97%)',
            '100': 'hsl(18, 40%, 94%)',
            '200': 'hsl(18, 40%, 86%)',
            '300': 'hsl(18, 40%, 76%)',
            '400': 'hsl(18, 40%, 64%)',
            '500': 'hsl(18, 40%, 50%)',
            '600': 'hsl(18, 40%, 40%)',
            '700': 'hsl(18, 40%, 32%)',
            '800': 'hsl(18, 40%, 24%)',
            '900': 'hsl(18, 40%, 16%)',
            '950': 'hsl(18, 40%, 10%)',
            DEFAULT: '#a86448'
        },
        'neutral-50': '#000000',
        'neutral-100': '#1d1b1b',
        'neutral-200': '#e7e7e7',
        'neutral-300': '#888888',
        'neutral-400': '#464242',
        'neutral-500': '#ffffff',
        'neutral-600': '#a1a1a1',
        'neutral-700': '#282828',
        'neutral-800': '#100e0e',
        'neutral-900': '#6e6e6e',
        background: '#fdfdfd',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Geist',
            'sans-serif'
        ],
        mono: [
            'Geist Mono',
            'sans-serif'
        ],
        font2: [
            'Exposure',
            'sans-serif'
        ],
        body: [
            'Rage Italic',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '14px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '15.7143px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '16px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '19.5px',
                letterSpacing: '-0.24px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '19.6px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '22.5px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '21.6px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.5px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '32px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '36px',
                letterSpacing: '-0.5px'
            }
        ],
        '34': [
            '34px',
            {
                lineHeight: '37.4px',
                letterSpacing: '-0.5px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '48px',
                letterSpacing: '-2.09px'
            }
        ]
    },
    spacing: {
        '10': '20px',
        '12': '24px',
        '15': '30px',
        '20': '40px',
        '24': '48px',
        '28': '56px',
        '30': '60px',
        '32': '64px',
        '40': '80px',
        '48': '96px',
        '74': '148px',
        '80': '160px',
        '96': '192px',
        '109': '218px',
        '113': '226px',
        '122': '244px',
        '173': '346px',
        '1px': '1px',
        '179px': '179px',
        '183px': '183px',
        '203px': '203px',
        '235px': '235px'
    },
    borderRadius: {
        xs: '2px',
        md: '10px',
        lg: '16px',
        full: '30px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 1px 3px 0px'
    },
    screens: {
        sm: '640px',
        lg: '1024px'
    },
    transitionDuration: {
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '680': '0.68s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0, 0, 0.2, 1)',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1220px'
    }
},
  },
};
