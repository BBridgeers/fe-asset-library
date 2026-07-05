/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(280, 48%, 97%)',
            '100': 'hsl(280, 48%, 94%)',
            '200': 'hsl(280, 48%, 86%)',
            '300': 'hsl(280, 48%, 76%)',
            '400': 'hsl(280, 48%, 64%)',
            '500': 'hsl(280, 48%, 50%)',
            '600': 'hsl(280, 48%, 40%)',
            '700': 'hsl(280, 48%, 32%)',
            '800': 'hsl(280, 48%, 24%)',
            '900': 'hsl(280, 48%, 16%)',
            '950': 'hsl(280, 48%, 10%)',
            DEFAULT: '#b074ce'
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
            '50': 'hsl(8, 100%, 97%)',
            '100': 'hsl(8, 100%, 94%)',
            '200': 'hsl(8, 100%, 86%)',
            '300': 'hsl(8, 100%, 76%)',
            '400': 'hsl(8, 100%, 64%)',
            '500': 'hsl(8, 100%, 50%)',
            '600': 'hsl(8, 100%, 40%)',
            '700': 'hsl(8, 100%, 32%)',
            '800': 'hsl(8, 100%, 24%)',
            '900': 'hsl(8, 100%, 16%)',
            '950': 'hsl(8, 100%, 10%)',
            DEFAULT: '#ff3716'
        },
        'neutral-50': '#000000',
        'neutral-100': '#262626',
        'neutral-200': '#ffffff',
        'neutral-300': '#616161',
        'neutral-400': '#d7d5d0',
        'neutral-500': '#ededed',
        background: '#faf9f5',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Arial',
            'sans-serif'
        ],
        font3: [
            'Serrif Condensed',
            'sans-serif'
        ]
    },
    fontSize: {
        '8': [
            '8px',
            {
                lineHeight: '11px',
                letterSpacing: '0.16px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '15px',
                letterSpacing: '-0.09px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '15px',
                letterSpacing: '-0.09px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '20px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '20px',
                letterSpacing: '-0.09px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.09px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '32px',
                letterSpacing: '-0.09px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '50px',
                letterSpacing: '-0.48px'
            }
        ],
        '110': [
            '110px',
            {
                lineHeight: '110px',
                letterSpacing: '-2.2px'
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
        '14': '28px',
        '20': '40px',
        '24': '48px',
        '28': '56px',
        '30': '60px',
        '32': '64px',
        '40': '80px',
        '54': '108px',
        '64': '128px',
        '75': '150px',
        '80': '160px',
        '90': '180px',
        '1px': '1px'
    },
    borderRadius: {
        xs: '2px',
        md: '6px',
        lg: '16px',
        full: '60px'
    },
    boxShadow: {
        sm: 'rgba(38, 38, 38, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0px 2px 8px -4px',
        md: 'rgba(0, 0, 0, 0.2) 0px 2px 8px -4px'
    },
    screens: {
        '1101px': '1101px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '160': '0.16s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.16, 1, 0.3, 1)'
    },
    container: {
        center: true,
        padding: '20px'
    },
    maxWidth: {
        container: '1266px'
    }
},
  },
};
