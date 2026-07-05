/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(47, 100%, 97%)',
            '100': 'hsl(47, 100%, 94%)',
            '200': 'hsl(47, 100%, 86%)',
            '300': 'hsl(47, 100%, 76%)',
            '400': 'hsl(47, 100%, 64%)',
            '500': 'hsl(47, 100%, 50%)',
            '600': 'hsl(47, 100%, 40%)',
            '700': 'hsl(47, 100%, 32%)',
            '800': 'hsl(47, 100%, 24%)',
            '900': 'hsl(47, 100%, 16%)',
            '950': 'hsl(47, 100%, 10%)',
            DEFAULT: '#fff6d5'
        },
        secondary: {
            '50': 'hsl(180, 100%, 97%)',
            '100': 'hsl(180, 100%, 94%)',
            '200': 'hsl(180, 100%, 86%)',
            '300': 'hsl(180, 100%, 76%)',
            '400': 'hsl(180, 100%, 64%)',
            '500': 'hsl(180, 100%, 50%)',
            '600': 'hsl(180, 100%, 40%)',
            '700': 'hsl(180, 100%, 32%)',
            '800': 'hsl(180, 100%, 24%)',
            '900': 'hsl(180, 100%, 16%)',
            '950': 'hsl(180, 100%, 10%)',
            DEFAULT: '#ceffff'
        },
        accent: {
            '50': 'hsl(180, 100%, 97%)',
            '100': 'hsl(180, 100%, 94%)',
            '200': 'hsl(180, 100%, 86%)',
            '300': 'hsl(180, 100%, 76%)',
            '400': 'hsl(180, 100%, 64%)',
            '500': 'hsl(180, 100%, 50%)',
            '600': 'hsl(180, 100%, 40%)',
            '700': 'hsl(180, 100%, 32%)',
            '800': 'hsl(180, 100%, 24%)',
            '900': 'hsl(180, 100%, 16%)',
            '950': 'hsl(180, 100%, 10%)',
            DEFAULT: '#a1ffff'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#000000',
        'neutral-200': '#f4f4f4',
        'neutral-300': '#5a5a5a',
        'neutral-400': '#a3a3a3',
        'neutral-500': '#101010',
        'neutral-600': '#737373',
        'neutral-700': '#d4d4d5',
        'neutral-800': '#404040',
        'neutral-900': '#cbc5c1',
        background: '#101010',
        foreground: '#ffffff'
    },
    fontFamily: {
        sans: [
            'Suisse Intl',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: '16px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '18px'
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
                lineHeight: '24px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '28px'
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
                lineHeight: '36px'
            }
        ],
        '60': [
            '60px',
            {
                lineHeight: '60px'
            }
        ]
    },
    spacing: {
        '6': '24px',
        '14': '56px',
        '16': '64px',
        '21': '84px',
        '24': '96px',
        '1px': '1px',
        '127px': '127px'
    },
    borderRadius: {
        xs: '2px',
        md: '6px',
        lg: '14px',
        xl: '24px',
        full: '32px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0.579 0.2497 257.07) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '350': '0.35s',
        '500': '0.5s',
        '1000': '1s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)',
        linear: 'linear',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '896px'
    }
},
  },
};
