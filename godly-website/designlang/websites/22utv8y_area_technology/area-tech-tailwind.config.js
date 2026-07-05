/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#8696a4',
        'neutral-200': '#ffffff',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontSize: {
        '11': [
            '11px',
            {
                lineHeight: '15px',
                letterSpacing: '0.275px'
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
        '0': '8px'
    },
    transitionDuration: {
        '300': '0.3s',
        '700': '0.7s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: 'min(1800px, 100%)'
    }
},
  },
};
