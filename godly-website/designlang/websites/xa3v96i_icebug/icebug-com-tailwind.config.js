/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#262626',
        'neutral-100': '#ffffff',
        'neutral-200': '#ececec',
        'neutral-300': '#808080',
        'neutral-400': '#444444',
        'neutral-500': '#000000',
        'neutral-600': '#cecece',
        'neutral-700': '#f6f6f6',
        background: '#ffffff',
        foreground: '#262626'
    },
    fontFamily: {
        sans: [
            'suisseIntlMono',
            'sans-serif'
        ],
        heading: [
            'suisseIntlMedium',
            'sans-serif'
        ],
        body: [
            'suisseIntlRegular',
            'sans-serif'
        ],
        font4: [
            'suisseIntlSemiBold',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: 'normal'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: 'normal',
                letterSpacing: '-0.13px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '19.5px',
                letterSpacing: '-0.13px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: 'normal',
                letterSpacing: '-0.13px'
            }
        ],
        '28': [
            '28px',
            {
                lineHeight: '33.6px',
                letterSpacing: '-0.28px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '67.2px',
                letterSpacing: '-1.28px'
            }
        ],
        '88': [
            '88px',
            {
                lineHeight: '79.2px',
                letterSpacing: '-1.76px'
            }
        ],
        '13.5': [
            '13.5px',
            {
                lineHeight: 'normal',
                letterSpacing: '-0.13px'
            }
        ],
        '12.15': [
            '12.15px',
            {
                lineHeight: 'normal',
                letterSpacing: '-0.13px'
            }
        ],
        '10.5': [
            '10.5px',
            {
                lineHeight: 'normal',
                letterSpacing: '-0.13px'
            }
        ],
        '9.45': [
            '9.45px',
            {
                lineHeight: 'normal',
                letterSpacing: '-0.13px'
            }
        ]
    },
    spacing: {
        '5': '10px',
        '7': '14px',
        '12': '24px',
        '15': '30px',
        '18': '36px',
        '20': '40px',
        '23': '46px',
        '28': '56px',
        '90': '180px',
        '1px': '1px',
        '19px': '19px',
        '43px': '43px',
        '59px': '59px',
        '71px': '71px',
        '99px': '99px'
    },
    borderRadius: {
        sm: '5px',
        full: '999px'
    },
    boxShadow: {
        lg: 'rgba(0, 0, 0, 0.12) 0px 5px 20px 0px'
    },
    screens: {
        md: '768px',
        lg: '1025px'
    },
    transitionDuration: {
        '100': '0.1s',
        '120': '0.12s',
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.165, 0.84, 0.44, 1)',
        linear: 'linear'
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
