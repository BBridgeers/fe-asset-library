/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        background: '#000000',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Cirka',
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
        '18': [
            '18px',
            {
                lineHeight: 'normal'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ]
    },
    spacing: {
        '0': '6px',
        '1': '8px'
    },
    screens: {
        sm: '500px',
        md: '768px',
        lg: '1024px',
        '1360px': '1360px',
        '1920px': '1920px'
    },
    transitionDuration: {
        '250': '0.25s',
        '300': '0.3s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        default: 'ease'
    }
},
  },
};
