/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(53, 92%, 97%)',
            '100': 'hsl(53, 92%, 94%)',
            '200': 'hsl(53, 92%, 86%)',
            '300': 'hsl(53, 92%, 76%)',
            '400': 'hsl(53, 92%, 64%)',
            '500': 'hsl(53, 92%, 50%)',
            '600': 'hsl(53, 92%, 40%)',
            '700': 'hsl(53, 92%, 32%)',
            '800': 'hsl(53, 92%, 24%)',
            '900': 'hsl(53, 92%, 16%)',
            '950': 'hsl(53, 92%, 10%)',
            DEFAULT: '#f5d90a'
        },
        secondary: {
            '50': 'hsl(206, 100%, 97%)',
            '100': 'hsl(206, 100%, 94%)',
            '200': 'hsl(206, 100%, 86%)',
            '300': 'hsl(206, 100%, 76%)',
            '400': 'hsl(206, 100%, 64%)',
            '500': 'hsl(206, 100%, 50%)',
            '600': 'hsl(206, 100%, 40%)',
            '700': 'hsl(206, 100%, 32%)',
            '800': 'hsl(206, 100%, 24%)',
            '900': 'hsl(206, 100%, 16%)',
            '950': 'hsl(206, 100%, 10%)',
            DEFAULT: '#0091ff'
        },
        accent: {
            '50': 'hsl(53, 96%, 97%)',
            '100': 'hsl(53, 96%, 94%)',
            '200': 'hsl(53, 96%, 86%)',
            '300': 'hsl(53, 96%, 76%)',
            '400': 'hsl(53, 96%, 64%)',
            '500': 'hsl(53, 96%, 50%)',
            '600': 'hsl(53, 96%, 40%)',
            '700': 'hsl(53, 96%, 32%)',
            '800': 'hsl(53, 96%, 24%)',
            '900': 'hsl(53, 96%, 16%)',
            '950': 'hsl(53, 96%, 10%)',
            DEFAULT: '#fbe32d'
        },
        'neutral-50': '#000000',
        'neutral-100': '#eeeeec',
        'neutral-200': '#b5b3ad',
        'neutral-300': '#a0a0a0',
        'neutral-400': '#505050',
        'neutral-500': '#0f0f0f',
        'neutral-600': '#282828',
        'neutral-700': '#7c7b74',
        'neutral-800': '#191918',
        'neutral-900': '#3a3a3a',
        background: '#0f0f0f',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Arial',
            'sans-serif'
        ],
        font2: [
            'Geist',
            'sans-serif'
        ],
        font4: [
            'Geist Medium',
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
                lineHeight: '20px'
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
                lineHeight: '24px',
                letterSpacing: '-0.54px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '22px',
                letterSpacing: '-1px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.7px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '40px',
                letterSpacing: '-1px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '47px',
                letterSpacing: '-1.2px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '60px',
                letterSpacing: '-1.2px'
            }
        ]
    },
    spacing: {
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '32': '128px',
        '3px': '3px'
    },
    borderRadius: {
        xs: '1px',
        sm: '4px',
        lg: '16px',
        full: '10000px'
    },
    boxShadow: {
        sm: 'rgba(76, 196, 138, 0.12) 0px 0px 0px 0px, rgb(76, 196, 138) 0px 0px 0px 0px'
    },
    screens: {
        '1px': '1px',
        md: '810px'
    },
    transitionDuration: {
        '180': '0.18s'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1168px'
    }
},
  },
};
