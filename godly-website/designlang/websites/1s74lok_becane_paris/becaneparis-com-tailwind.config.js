/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(0, 100%, 97%)',
            '100': 'hsl(0, 100%, 94%)',
            '200': 'hsl(0, 100%, 86%)',
            '300': 'hsl(0, 100%, 76%)',
            '400': 'hsl(0, 100%, 64%)',
            '500': 'hsl(0, 100%, 50%)',
            '600': 'hsl(0, 100%, 40%)',
            '700': 'hsl(0, 100%, 32%)',
            '800': 'hsl(0, 100%, 24%)',
            '900': 'hsl(0, 100%, 16%)',
            '950': 'hsl(0, 100%, 10%)',
            DEFAULT: '#ff0000'
        },
        'neutral-50': '#0a0a0a',
        'neutral-100': '#000000',
        'neutral-200': '#b2b2b2',
        'neutral-300': '#ffffff',
        'neutral-400': '#f6f6f6',
        'neutral-500': '#e6e6e6',
        background: '#f6f6f6',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Eurostile Becane',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '1': [
            '1px',
            {
                lineHeight: 'normal'
            }
        ],
        '8': [
            '8px',
            {
                lineHeight: '8.8px',
                letterSpacing: '0.32px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: 'normal'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '30px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '43': '86px',
        '50': '100px',
        '443px': '443px'
    },
    borderRadius: {
        xs: '1px'
    },
    screens: {
        '901px': '901px'
    },
    transitionDuration: {
        '300': '0.3s'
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
