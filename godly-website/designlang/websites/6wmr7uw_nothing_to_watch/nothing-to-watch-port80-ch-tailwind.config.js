/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#262626',
        'neutral-100': '#fafafa',
        'neutral-200': '#000000',
        'neutral-300': '#c8c8c8',
        'neutral-400': '#0a0a0a',
        'neutral-500': '#171717',
        'neutral-600': '#a8a8b0',
        background: '#0a0a0a',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'DM Sans',
            'sans-serif'
        ]
    },
    fontSize: {
        '8': [
            '8px',
            {
                lineHeight: '10.6667px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '22.4px'
            }
        ],
        '38.4': [
            '38.4px',
            {
                lineHeight: '38.4px'
            }
        ],
        '14.4': [
            '14.4px',
            {
                lineHeight: '22.4px'
            }
        ],
        '12.8': [
            '12.8px',
            {
                lineHeight: '19.2px'
            }
        ],
        '11.2': [
            '11.2px',
            {
                lineHeight: '16px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '13': '26px',
        '19': '38px',
        '13px': '13px'
    },
    borderRadius: {
        sm: '5px',
        md: '10px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px'
    },
    transitionDuration: {
        '150': '0.15s',
        '300': '0.3s',
        '1000': '1s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }
},
  },
};
