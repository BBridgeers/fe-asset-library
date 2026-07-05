/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#999999',
        'neutral-300': '#f2f2f2',
        'neutral-400': '#d9d9d9',
        'neutral-500': '#808080',
        'neutral-600': '#262626',
        'neutral-700': '#141414',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'xVF',
            'sans-serif'
        ],
        heading: [
            'xVFDisplay',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '13.75px',
                letterSpacing: '0.1px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '18px',
                letterSpacing: '0.11px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '18px',
                letterSpacing: '0.12px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '20px',
                letterSpacing: '0.13008px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '28px',
                letterSpacing: '0.18px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '36px',
                letterSpacing: '-0.32px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '52px',
                letterSpacing: '-0.48px'
            }
        ],
        '10.2852': [
            '10.2852px',
            {
                lineHeight: '15.4278px',
                letterSpacing: '0.102852px'
            }
        ],
        '7.5755': [
            '7.5755px',
            {
                lineHeight: '11.3632px',
                letterSpacing: '0.075755px'
            }
        ]
    },
    spacing: {
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '14': '56px',
        '16': '64px',
        '20': '80px',
        '24': '96px',
        '30': '120px',
        '50': '200px',
        '70': '280px',
        '1px': '1px',
        '191px': '191px'
    },
    borderRadius: {
        lg: '14px',
        full: '9999px'
    },
    screens: {
        lg: '1024px'
    },
    transitionDuration: {
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.32, 0.72, 0, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1440px'
    }
},
  },
};
