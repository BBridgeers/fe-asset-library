/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#8c8c8c',
        'neutral-200': '#ffffff',
        'neutral-300': '#a0a0a0',
        'neutral-400': '#323232',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'GT-Corporate-Web',
            'sans-serif'
        ],
        body: [
            'GT-Sectra-Regular',
            'sans-serif'
        ]
    },
    fontSize: {
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '27px'
            }
        ],
        '42.496': [
            '42.496px',
            {
                lineHeight: '42.496px',
                letterSpacing: '-0.63744px'
            }
        ]
    },
    spacing: {
        '0': '1px',
        '1': '9px',
        '2': '40px',
        '3': '50px',
        '4': '109px'
    },
    borderRadius: {
        sm: '5px'
    },
    screens: {
        sm: '600px',
        '1100px': '1100px',
        '1800px': '1800px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '300': '0.3s'
    },
    transitionTimingFunction: {
        default: 'ease'
    }
},
  },
};
