/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#666666',
        'neutral-200': '#ffffff',
        'neutral-300': '#707070',
        'neutral-400': '#362e3d',
        'neutral-500': '#222222',
        'neutral-600': '#5b5b5b',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '0': [
            '0px',
            {
                lineHeight: '0px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: 'normal'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '36px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '48px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '57.6px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '56px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '76.8px'
            }
        ],
        '96': [
            '96px',
            {
                lineHeight: '105.6px'
            }
        ],
        '7.68': [
            '7.68px',
            {
                lineHeight: '11.52px'
            }
        ]
    },
    spacing: {
        '1': '4px',
        '20': '80px',
        '25': '100px',
        '48': '192px',
        '98': '392px',
        '105': '420px',
        '373px': '373px',
        '403px': '403px'
    },
    screens: {
        md: '768px',
        '1440px': '1440px'
    },
    transitionDuration: {
        '450': '0.45s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '800px'
    }
},
  },
};
