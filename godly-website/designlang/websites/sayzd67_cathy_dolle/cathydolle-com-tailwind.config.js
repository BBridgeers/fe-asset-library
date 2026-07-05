/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#e5e7eb',
        'neutral-100': '#000000',
        'neutral-200': '#171717',
        'neutral-300': '#ffffff',
        background: '#000000',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'neuemontreal',
            'sans-serif'
        ]
    },
    fontSize: {
        '11': [
            '11px',
            {
                lineHeight: '16.5px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ]
    },
    spacing: {
        '106': '212px',
        '159': '318px',
        '7px': '7px'
    },
    screens: {
        md: '768px',
        lg: '1024px'
    },
    transitionDuration: {
        '200': '0.2s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }
},
  },
};
