/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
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
        secondary: {
            '50': 'hsl(36, 100%, 97%)',
            '100': 'hsl(36, 100%, 94%)',
            '200': 'hsl(36, 100%, 86%)',
            '300': 'hsl(36, 100%, 76%)',
            '400': 'hsl(36, 100%, 64%)',
            '500': 'hsl(36, 100%, 50%)',
            '600': 'hsl(36, 100%, 40%)',
            '700': 'hsl(36, 100%, 32%)',
            '800': 'hsl(36, 100%, 24%)',
            '900': 'hsl(36, 100%, 16%)',
            '950': 'hsl(36, 100%, 10%)',
            DEFAULT: '#ffa41c'
        },
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#f1f1f1',
        'neutral-300': '#999999',
        'neutral-400': '#aaaaaa',
        'neutral-500': '#121212',
        'neutral-600': '#262626',
        'neutral-700': '#1d1d1d',
        'neutral-800': '#767676',
        background: '#000000',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Inter Regular',
            'sans-serif'
        ],
        heading: [
            'Tomorrow',
            'sans-serif'
        ]
    },
    fontSize: {
        '11': [
            '11px',
            {
                lineHeight: '17.6px',
                letterSpacing: '0.11px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: 'normal'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '22.1px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '14px',
                letterSpacing: '1.4px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '24px',
                letterSpacing: '0.2px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '33.6px',
                letterSpacing: '-0.8px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '48px',
                letterSpacing: '0.4px'
            }
        ]
    },
    spacing: {
        '4': '8px',
        '12': '24px',
        '15': '30px',
        '19': '38px',
        '25': '50px',
        '30': '60px',
        '1px': '1px',
        '27px': '27px'
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        xl: '20px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 1px inset'
    },
    screens: {
        sm: '641px'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1000px'
    }
},
  },
};
