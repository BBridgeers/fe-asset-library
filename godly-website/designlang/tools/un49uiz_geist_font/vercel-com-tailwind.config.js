/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(212, 100%, 97%)',
            '100': 'hsl(212, 100%, 94%)',
            '200': 'hsl(212, 100%, 86%)',
            '300': 'hsl(212, 100%, 76%)',
            '400': 'hsl(212, 100%, 64%)',
            '500': 'hsl(212, 100%, 50%)',
            '600': 'hsl(212, 100%, 40%)',
            '700': 'hsl(212, 100%, 32%)',
            '800': 'hsl(212, 100%, 24%)',
            '900': 'hsl(212, 100%, 16%)',
            '950': 'hsl(212, 100%, 10%)',
            DEFAULT: '#0070f3'
        },
        secondary: {
            '50': 'hsl(358, 66%, 97%)',
            '100': 'hsl(358, 66%, 94%)',
            '200': 'hsl(358, 66%, 86%)',
            '300': 'hsl(358, 66%, 76%)',
            '400': 'hsl(358, 66%, 64%)',
            '500': 'hsl(358, 66%, 50%)',
            '600': 'hsl(358, 66%, 40%)',
            '700': 'hsl(358, 66%, 32%)',
            '800': 'hsl(358, 66%, 24%)',
            '900': 'hsl(358, 66%, 16%)',
            '950': 'hsl(358, 66%, 10%)',
            DEFAULT: '#cb2a2f'
        },
        'neutral-50': '#171717',
        'neutral-100': '#ebebeb',
        'neutral-200': '#4d4d4d',
        'neutral-300': '#666666',
        'neutral-400': '#8f8f8f',
        'neutral-500': '#ffffff',
        'neutral-600': '#a8a8a8',
        'neutral-700': '#000000',
        'neutral-800': '#7d7d7d',
        'neutral-900': '#383838',
        background: '#fafafa',
        foreground: '#171717'
    },
    fontFamily: {
        sans: [
            'Geist',
            'sans-serif'
        ],
        body: [
            'GeistPixelLine',
            'sans-serif'
        ],
        font2: [
            'GeistSans',
            'sans-serif'
        ]
    },
    fontSize: {
        '8': [
            '8px',
            {
                lineHeight: '8px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '18px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '20px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '21px'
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
                lineHeight: '28px',
                letterSpacing: '-0.36px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '32px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '48px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '40px',
                letterSpacing: '-1.6px'
            }
        ],
        '160': [
            '160px',
            {
                lineHeight: '160px',
                letterSpacing: '-4.8px'
            }
        ],
        '22.4': [
            '22.4px',
            {
                lineHeight: '33.6px'
            }
        ],
        '15.4286': [
            '15.4286px',
            {
                lineHeight: '22.0408px'
            }
        ]
    },
    spacing: {
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '18': '72px',
        '30': '120px',
        '40': '160px',
        '1px': '1px',
        '141px': '141px'
    },
    borderRadius: {
        xs: '2px',
        md: '6px',
        full: '128px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.04) 0px 2px 2px 0px, rgba(0, 0, 0, 0.04) 0px 8px 8px -8px',
        xs: 'rgba(0, 0, 0, 0.04) 0px 1px 2px 0px'
    },
    screens: {
        '401px': '401px',
        sm: '601px',
        md: '769px',
        lg: '961px',
        '2xl': '1560px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.3, 0.57, 0.07, 0.95)'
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
