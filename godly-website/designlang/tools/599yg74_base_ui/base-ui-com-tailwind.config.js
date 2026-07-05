/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#2e2e2e',
        'neutral-100': '#000000',
        'neutral-200': '#767676',
        'neutral-300': '#8c8c8c',
        'neutral-400': '#f3f3f3',
        'neutral-500': '#f9f9f9',
        'neutral-600': '#e0e0e0',
        background: '#fcfcfc',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'die grotesk a',
            'sans-serif'
        ],
        body: [
            'Paper Mono',
            'sans-serif'
        ],
        heading: [
            'die grotesk b',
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
        '13': [
            '13px',
            {
                lineHeight: '13px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '22px'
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
                lineHeight: '25px'
            }
        ],
        '42': [
            '42px',
            {
                lineHeight: '44px'
            }
        ]
    },
    spacing: {
        '1': '4px',
        '8': '32px',
        '12': '48px',
        '18': '72px'
    },
    borderRadius: {
        sm: '4px',
        lg: '16px'
    },
    boxShadow: {
        xs: 'rgba(0, 0, 0, 0.12) 0px 0.5px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 3px -1px, rgba(0, 0, 0, 0.04) 0px 2px 4px -1px, rgba(0, 0, 0, 0.04) 0px 4px 8px -2px, rgba(0, 0, 0, 0.04) 0px 12px 14px -4px, rgba(0, 0, 0, 0.04) 0px 24px 64px -8px, rgba(0, 0, 0, 0.04) 0px 40px 48px -32px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1480px'
    }
},
  },
};
