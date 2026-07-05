/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#ffffff',
        'neutral-100': '#a6a6a6',
        'neutral-200': '#505050',
        'neutral-300': '#000000',
        background: '#000000',
        foreground: '#ffffff'
    },
    fontFamily: {
        body: [
            'franklin-gothic-urw-cond',
            'sans-serif'
        ],
        heading: [
            'area-normal',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '10px',
                letterSpacing: '0.2px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '15px',
                letterSpacing: '0.48px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '25px',
                letterSpacing: '0.8px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '56px'
            }
        ]
    },
    spacing: {
        '0': '12px',
        '1': '150px'
    },
    borderRadius: {
        lg: '14px'
    },
    screens: {
        sm: '428px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '1440px': '1440px',
        '1920px': '1920px'
    },
    transitionDuration: {
        '500': '0.5s',
        '1000': '1s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0, 0, 0.2, 1)'
    },
    container: {
        center: true,
        padding: '20px'
    },
    maxWidth: {
        container: '100%'
    }
},
  },
};
