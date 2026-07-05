/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(240, 100%, 97%)',
            '100': 'hsl(240, 100%, 94%)',
            '200': 'hsl(240, 100%, 86%)',
            '300': 'hsl(240, 100%, 76%)',
            '400': 'hsl(240, 100%, 64%)',
            '500': 'hsl(240, 100%, 50%)',
            '600': 'hsl(240, 100%, 40%)',
            '700': 'hsl(240, 100%, 32%)',
            '800': 'hsl(240, 100%, 24%)',
            '900': 'hsl(240, 100%, 16%)',
            '950': 'hsl(240, 100%, 10%)',
            DEFAULT: '#0000ee'
        },
        'neutral-50': '#000000',
        'neutral-100': '#141414',
        'neutral-200': '#ffffff',
        'neutral-300': '#717171',
        'neutral-400': '#adadad',
        'neutral-500': '#404040',
        'neutral-600': '#ededed',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'M Saans Variable Light',
            'sans-serif'
        ],
        heading: [
            'M Saans 652',
            'sans-serif'
        ],
        body: [
            'M Saans 456',
            'sans-serif'
        ],
        font3: [
            'M Saans 600',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: 'normal'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '20px',
                letterSpacing: '0.2px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '26px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '30px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '36px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '56px',
                letterSpacing: '-0.6px'
            }
        ],
        '80': [
            '80px',
            {
                lineHeight: '80px',
                letterSpacing: '-0.6px'
            }
        ]
    },
    spacing: {
        '1': '4px',
        '12': '48px',
        '16': '64px',
        '18': '72px',
        '20': '80px',
        '24': '96px',
        '30': '120px',
        '40': '160px',
        '45': '180px',
        '50': '200px'
    },
    borderRadius: {
        lg: '16px',
        xl: '24px',
        full: '999px'
    },
    boxShadow: {
        sm: 'rgb(255, 255, 255) 0px 0px 0px 2px',
        xs: 'rgba(0, 0, 0, 0.04) 0px 1px 2px 0px',
        xl: 'rgba(0, 0, 0, 0.04) 0px 8px 40px 0px'
    },
    screens: {
        md: '810px'
    },
    transitionDuration: {
        '200': '0.2s'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '960px'
    }
},
  },
};
