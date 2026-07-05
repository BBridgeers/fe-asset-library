/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#ffffff',
        'neutral-100': '#f5f5f2',
        'neutral-200': '#000000',
        background: '#f7f6f3',
        foreground: '#ffffff'
    },
    fontFamily: {
        sans: [
            'Geist',
            'sans-serif'
        ]
    },
    fontSize: {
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
                lineHeight: '28.8px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '28px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '50.4px',
                letterSpacing: '-1.68px'
            }
        ],
        '58.88': [
            '58.88px',
            {
                lineHeight: '61.824px',
                letterSpacing: '-2.0608px'
            }
        ]
    },
    spacing: {
        '3': '6px',
        '48': '96px',
        '56': '112px',
        '72': '144px',
        '80': '160px',
        '96': '192px'
    },
    borderRadius: {
        lg: '14px',
        full: '32px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.08) 0px 20px 25px -5px, oklab(0 0 0 / 0.08) 0px 8px 10px -6px'
    },
    transitionDuration: {
        '150': '0.15s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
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
