/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#2c2c2c',
        'neutral-200': '#ffffff',
        'neutral-300': '#c8c8c8',
        'neutral-400': '#d0d6d8',
        background: '#ffffff',
        foreground: '#010101'
    },
    fontFamily: {
        body: [
            'Geist',
            'sans-serif'
        ],
        heading: [
            'displayFont',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: '16px',
                letterSpacing: '0.12px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '19.5px'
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
        '20': [
            '20px',
            {
                lineHeight: '28px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '40px'
            }
        ],
        '44': [
            '44px',
            {
                lineHeight: '48px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '52px',
                letterSpacing: '-0.48px'
            }
        ]
    },
    spacing: {
        '10': '40px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
        '32': '128px',
        '36': '144px',
        '66': '264px',
        '1px': '1px',
        '79px': '79px',
        '223px': '223px',
        '275px': '275px'
    },
    borderRadius: {
        xs: '2px',
        md: '6px',
        lg: '11px',
        xl: '22px',
        full: '34px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px'
    },
    transitionDuration: {
        '150': '0.15s',
        '200': '0.2s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
    },
    container: {
        center: true,
        padding: '96px'
    },
    maxWidth: {
        container: '1536px'
    }
},
  },
};
