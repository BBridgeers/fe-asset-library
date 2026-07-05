/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#fafafa',
        'neutral-100': '#0a0a0a',
        background: '#0a0a0a',
        foreground: '#fafafa'
    },
    fontFamily: {
        body: [
            'Indivisible',
            'sans-serif'
        ]
    },
    fontSize: {
        '1': [
            '1px',
            {
                lineHeight: '1px',
                letterSpacing: '-0.04px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '14px',
                letterSpacing: '-0.72px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '16px',
                letterSpacing: '-0.72px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '18px',
                letterSpacing: '-0.72px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.72px'
            }
        ],
        '80': [
            '80px',
            {
                lineHeight: '80px',
                letterSpacing: '-4px'
            }
        ],
        '81.2': [
            '81.2px',
            {
                lineHeight: '81.2px',
                letterSpacing: '-0.72px'
            }
        ]
    },
    spacing: {
        '2': '4px',
        '7': '14px',
        '10': '20px',
        '245': '490px',
        '45px': '45px'
    },
    borderRadius: {
        xl: '24px',
        full: '100px'
    },
    boxShadow: {
        md: 'rgba(0, 0, 0, 0.2) 0px 4px 8px 0px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '350': '0.35s',
        '500': '0.5s',
        '800': '0.8s',
        '900': '0.9s',
        '1000': '1s'
    },
    transitionTimingFunction: {
        default: 'ease',
        linear: 'linear',
        custom: 'cubic-bezier(0.455, 0.03, 0.515, 0.955)'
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
