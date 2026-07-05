/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(218, 12%, 97%)',
            '100': 'hsl(218, 12%, 94%)',
            '200': 'hsl(218, 12%, 86%)',
            '300': 'hsl(218, 12%, 76%)',
            '400': 'hsl(218, 12%, 64%)',
            '500': 'hsl(218, 12%, 50%)',
            '600': 'hsl(218, 12%, 40%)',
            '700': 'hsl(218, 12%, 32%)',
            '800': 'hsl(218, 12%, 24%)',
            '900': 'hsl(218, 12%, 16%)',
            '950': 'hsl(218, 12%, 10%)',
            DEFAULT: '#99a1af'
        },
        secondary: {
            '50': 'hsl(240, 100%, 97%)',
            '100': 'hsl(240, 100%, 94%)',
            '200': 'hsl(240, 100%, 86%)',
            '300': 'hsl(240, 100%, 76%)',
            '400': 'hsl(240, 100%, 64%)',
            '500': 'hsl(240, 100%, 50%)',
            '600': 'hsl(240, 100%, 40%)',
            '700': 'hsl(240, 100%, 32%)',
            '800': 'hsl(240, 100%, 24%)',
            '900': 'hsl(240, 100%, 16%)',
            '950': 'hsl(240, 100%, 10%)',
            DEFAULT: '#0000ee'
        },
        accent: {
            '50': 'hsl(13, 30%, 97%)',
            '100': 'hsl(13, 30%, 94%)',
            '200': 'hsl(13, 30%, 86%)',
            '300': 'hsl(13, 30%, 76%)',
            '400': 'hsl(13, 30%, 64%)',
            '500': 'hsl(13, 30%, 50%)',
            '600': 'hsl(13, 30%, 40%)',
            '700': 'hsl(13, 30%, 32%)',
            '800': 'hsl(13, 30%, 24%)',
            '900': 'hsl(13, 30%, 16%)',
            '950': 'hsl(13, 30%, 10%)',
            DEFAULT: '#1e1310'
        },
        'neutral-50': '#000000',
        'neutral-100': '#f9fafb',
        'neutral-200': '#767676',
        'neutral-300': '#44546b',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Saans Variable',
            'sans-serif'
        ],
        heading: [
            'Serrif Condensed Regular',
            'sans-serif'
        ],
        body: [
            'Saans Regular',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: 'normal'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: 'normal'
            }
        ],
        '21': [
            '21px',
            {
                lineHeight: '24.15px',
                letterSpacing: '-0.21px'
            }
        ],
        '28': [
            '28px',
            {
                lineHeight: '30.8px',
                letterSpacing: '-0.28px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '58.8px',
                letterSpacing: '-1.12px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '67.2px',
                letterSpacing: '-1.28px'
            }
        ],
        '17.5': [
            '17.5px',
            {
                lineHeight: '20.125px',
                letterSpacing: '-0.175px'
            }
        ],
        '12.25': [
            '12.25px',
            {
                lineHeight: '13.475px',
                letterSpacing: '-0.1225px'
            }
        ],
        '10.5': [
            '10.5px',
            {
                lineHeight: '10.5px',
                letterSpacing: '-0.105px'
            }
        ]
    },
    spacing: {
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '13': '52px',
        '14': '56px',
        '16': '64px',
        '1px': '1px'
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        full: '90px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.05) 0px 0px 0px 1px inset'
    },
    screens: {
        '0px': '0px'
    },
    transitionDuration: {
        '300': '0.3s',
        '400': '0.4s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.12, 0.23, 0.5, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1440px'
    }
},
  },
};
