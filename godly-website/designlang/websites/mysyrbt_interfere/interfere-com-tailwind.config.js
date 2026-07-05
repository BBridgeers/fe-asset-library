/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(207, 100%, 97%)',
            '100': 'hsl(207, 100%, 94%)',
            '200': 'hsl(207, 100%, 86%)',
            '300': 'hsl(207, 100%, 76%)',
            '400': 'hsl(207, 100%, 64%)',
            '500': 'hsl(207, 100%, 50%)',
            '600': 'hsl(207, 100%, 40%)',
            '700': 'hsl(207, 100%, 32%)',
            '800': 'hsl(207, 100%, 24%)',
            '900': 'hsl(207, 100%, 16%)',
            '950': 'hsl(207, 100%, 10%)',
            DEFAULT: '#0086f0'
        },
        secondary: {
            '50': 'hsl(153, 100%, 97%)',
            '100': 'hsl(153, 100%, 94%)',
            '200': 'hsl(153, 100%, 86%)',
            '300': 'hsl(153, 100%, 76%)',
            '400': 'hsl(153, 100%, 64%)',
            '500': 'hsl(153, 100%, 50%)',
            '600': 'hsl(153, 100%, 40%)',
            '700': 'hsl(153, 100%, 32%)',
            '800': 'hsl(153, 100%, 24%)',
            '900': 'hsl(153, 100%, 16%)',
            '950': 'hsl(153, 100%, 10%)',
            DEFAULT: '#00713f'
        },
        accent: {
            '50': 'hsl(151, 100%, 97%)',
            '100': 'hsl(151, 100%, 94%)',
            '200': 'hsl(151, 100%, 86%)',
            '300': 'hsl(151, 100%, 76%)',
            '400': 'hsl(151, 100%, 64%)',
            '500': 'hsl(151, 100%, 50%)',
            '600': 'hsl(151, 100%, 40%)',
            '700': 'hsl(151, 100%, 32%)',
            '800': 'hsl(151, 100%, 24%)',
            '900': 'hsl(151, 100%, 16%)',
            '950': 'hsl(151, 100%, 10%)',
            DEFAULT: '#008f4a'
        },
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#e8e8e8',
        'neutral-300': '#d4d4d4',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'InterVariable',
            'sans-serif'
        ],
        body: [
            'Redaction35',
            'sans-serif'
        ]
    },
    fontSize: {
        '8': [
            '8px',
            {
                lineHeight: '12px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: '14px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '16px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '16px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '16px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '24px'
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
                lineHeight: '32px',
                letterSpacing: '-0.24px'
            }
        ],
        '28': [
            '28px',
            {
                lineHeight: '36px',
                letterSpacing: '-0.28px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '56px',
                letterSpacing: '-0.56px'
            }
        ],
        '59': [
            '59px',
            {
                lineHeight: '59px',
                letterSpacing: '-3%'
            }
        ]
    },
    spacing: {
        '16': '64px',
        '20': '80px',
        '24': '96px',
        '30': '120px',
        '36': '144px',
        '40': '160px',
        '1px': '1px',
        '251px': '251px',
        '263px': '263px',
        '315px': '315px'
    },
    borderRadius: {
        xs: '2px',
        md: '10px',
        lg: '16px',
        full: '300px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.811864 0.0000370353 0.0000162631 / 0.294118) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.06) 0px 2px 3px -2px, rgba(0, 0, 0, 0.1) 0px 3px 12px -4px, rgba(0, 0, 0, 0.05) 0px 4px 16px -8px'
    },
    transitionDuration: {
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.22, 1, 0.36, 1)'
    },
    container: {
        center: true,
        padding: '22px'
    },
    maxWidth: {
        container: '1244px'
    }
},
  },
};
