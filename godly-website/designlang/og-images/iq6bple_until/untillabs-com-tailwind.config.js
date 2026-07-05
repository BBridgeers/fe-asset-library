/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(80, 39%, 97%)',
            '100': 'hsl(80, 39%, 94%)',
            '200': 'hsl(80, 39%, 86%)',
            '300': 'hsl(80, 39%, 76%)',
            '400': 'hsl(80, 39%, 64%)',
            '500': 'hsl(80, 39%, 50%)',
            '600': 'hsl(80, 39%, 40%)',
            '700': 'hsl(80, 39%, 32%)',
            '800': 'hsl(80, 39%, 24%)',
            '900': 'hsl(80, 39%, 16%)',
            '950': 'hsl(80, 39%, 10%)',
            DEFAULT: '#6c853b'
        },
        secondary: {
            '50': 'hsl(39, 39%, 97%)',
            '100': 'hsl(39, 39%, 94%)',
            '200': 'hsl(39, 39%, 86%)',
            '300': 'hsl(39, 39%, 76%)',
            '400': 'hsl(39, 39%, 64%)',
            '500': 'hsl(39, 39%, 50%)',
            '600': 'hsl(39, 39%, 40%)',
            '700': 'hsl(39, 39%, 32%)',
            '800': 'hsl(39, 39%, 24%)',
            '900': 'hsl(39, 39%, 16%)',
            '950': 'hsl(39, 39%, 10%)',
            DEFAULT: '#ede5d6'
        },
        'neutral-50': '#121212',
        'neutral-100': '#f7f3ec',
        'neutral-200': '#000000',
        'neutral-300': '#ffffff',
        'neutral-400': '#bebebe',
        background: '#f7f3ec',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'neueHaasText',
            'sans-serif'
        ],
        heading: [
            'neueHaasDisplay',
            'sans-serif'
        ],
        body: [
            'Geist Mono',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: '16.8px',
                letterSpacing: '0.6px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '14px',
                letterSpacing: '-0.1225px'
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
                lineHeight: '24px',
                letterSpacing: '-0.4px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.24px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '32px',
                letterSpacing: '-0.48px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '53.2px',
                letterSpacing: '-1.68px'
            }
        ],
        '66.88': [
            '66.88px',
            {
                lineHeight: '63.536px',
                letterSpacing: '-1.68px'
            }
        ],
        '54.08': [
            '54.08px',
            {
                lineHeight: '54.08px',
                letterSpacing: '-1.352px'
            }
        ],
        '37.44': [
            '37.44px',
            {
                lineHeight: '35.568px',
                letterSpacing: '-1.68px'
            }
        ],
        '13.76': [
            '13.76px',
            {
                lineHeight: '13.76px',
                letterSpacing: '0.1376px'
            }
        ]
    },
    spacing: {
        '2': '4px',
        '40': '80px',
        '48': '96px',
        '61': '122px',
        '113': '226px',
        '371px': '371px'
    },
    borderRadius: {
        md: '6px',
        xl: '24px',
        full: '64px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(255, 255, 255, 0.1) 0px -1px 2px 0px inset, rgba(255, 255, 255, 0.1) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.1) 0px 0px 2px 0px, rgba(0, 0, 0, 0.05) 0px 3px 17px 0px',
        xs: 'rgba(255, 255, 255, 0.1) 0px 0.887px 1.773px 0px inset, rgba(255, 255, 255, 0.1) 0px -0.887px 1.773px 0px inset',
        xl: 'rgba(0, 0, 0, 0.043) 0px 7.5px 30px 0px, rgba(255, 255, 255, 0.3) 0px 1px 1px 0px inset'
    },
    screens: {
        md: '768px',
        '1920px': '1920px',
        '1921px': '1921px'
    },
    transitionDuration: {
        '150': '0.15s',
        '300': '0.3s',
        '382': '0.382s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
    },
    container: {
        center: true,
        padding: '16px'
    },
    maxWidth: {
        container: '1080px'
    }
},
  },
};
