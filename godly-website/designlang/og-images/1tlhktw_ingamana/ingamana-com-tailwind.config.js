/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#a8a8a8',
        'neutral-300': '#dfdfdf',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'ABCMonumentGrotesk',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '10px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '14.3px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '12px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '14px',
                letterSpacing: '-0.24px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '15px',
                letterSpacing: '-0.24px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '26': [
            '26px',
            {
                lineHeight: '26px'
            }
        ]
    },
    spacing: {
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '15': '60px',
        '38': '152px',
        '40': '160px',
        '3px': '3px',
        '101px': '101px',
        '441px': '441px'
    },
    borderRadius: {
        full: '50px'
    },
    screens: {
        lg: '1024px',
        xl: '1280px',
        '1440px': '1440px',
        '1800px': '1800px'
    },
    transitionDuration: {
        '100': '0.1s',
        '200': '0.2s',
        '300': '0.3s',
        '350': '0.35s',
        '400': '0.4s',
        '500': '0.5s',
        '600': '0.6s',
        '700': '0.7s',
        '750': '0.75s',
        '800': '0.8s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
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
