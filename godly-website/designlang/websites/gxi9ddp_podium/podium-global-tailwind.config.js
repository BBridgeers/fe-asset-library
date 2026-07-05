/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#c4c4c4',
        'neutral-300': '#d9d9d9',
        background: '#000000',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Futura',
            'sans-serif'
        ],
        heading: [
            'Univers Condensed',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '15px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '13.2px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '14px',
                letterSpacing: '-0.42px'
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
                lineHeight: '20px',
                letterSpacing: '-0.6px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '21.6px',
                letterSpacing: '-0.24px'
            }
        ],
        '60': [
            '60px',
            {
                lineHeight: '54px',
                letterSpacing: '-0.126px'
            }
        ],
        '57.408': [
            '57.408px',
            {
                lineHeight: '51.6672px'
            }
        ],
        '50.992': [
            '50.992px',
            {
                lineHeight: '50.992px'
            }
        ],
        '18.8': [
            '18.8px',
            {
                lineHeight: '18.8px',
                letterSpacing: '-0.564px'
            }
        ]
    },
    spacing: {
        '0': '3px',
        '1': '30px',
        '2': '46px',
        '3': '81px',
        '4': '107px',
        '5': '115px',
        '6': '124px',
        '7': '315px'
    },
    screens: {
        md: '768px',
        '2xl': '1512px'
    },
    transitionDuration: {
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '420': '0.42s',
        '480': '0.48s',
        '500': '0.5s',
        '520': '0.52s',
        '580': '0.58s',
        '700': '0.7s',
        '1050': '1.05s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.16, 1, 0.3, 1)',
        default: 'ease'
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
