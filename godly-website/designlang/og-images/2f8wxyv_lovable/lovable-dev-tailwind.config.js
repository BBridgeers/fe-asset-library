/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(42, 38%, 97%)',
            '100': 'hsl(42, 38%, 94%)',
            '200': 'hsl(42, 38%, 86%)',
            '300': 'hsl(42, 38%, 76%)',
            '400': 'hsl(42, 38%, 64%)',
            '500': 'hsl(42, 38%, 50%)',
            '600': 'hsl(42, 38%, 40%)',
            '700': 'hsl(42, 38%, 32%)',
            '800': 'hsl(42, 38%, 24%)',
            '900': 'hsl(42, 38%, 16%)',
            '950': 'hsl(42, 38%, 10%)',
            DEFAULT: '#f7f4ed'
        },
        'neutral-50': '#eceae4',
        'neutral-100': '#030303',
        'neutral-200': '#1c1c1c',
        'neutral-300': '#636363',
        background: '#fafafa',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Camera Plain Variable',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: '16px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '21px'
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
        '18': [
            '18px',
            {
                lineHeight: '24.75px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '25px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '39.6px',
                letterSpacing: '-0.9px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '48px'
            }
        ],
        '60': [
            '60px',
            {
                lineHeight: '60px'
            }
        ]
    },
    spacing: {
        '20': '80px',
        '32': '128px',
        '36': '144px',
        '40': '160px',
        '44': '176px',
        '48': '192px',
        '88': '352px',
        '91': '364px',
        '1px': '1px'
    },
    borderRadius: {
        md: '10px',
        lg: '16px',
        xl: '24px',
        full: '28px'
    },
    boxShadow: {
        sm: 'oklch(0 0 0 / 0.04) 0px 2px 2px -1px, oklch(0 0 0 / 0.02) 0px 4px 4px -2px',
        xs: 'oklch(1 0 0) 0px 2px 0px -1px inset, oklch(1 0 0 / 0.8) 0px -2px 0px -1px inset'
    },
    transitionDuration: {
        '0': '0s',
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '270': '0.27s',
        '300': '0.3s',
        '350': '0.35s',
        '500': '0.5s',
        '1200': '1.2s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.45, 0, 0.25, 1)'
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
