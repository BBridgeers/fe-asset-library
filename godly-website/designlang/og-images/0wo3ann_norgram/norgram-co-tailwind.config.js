/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(15, 100%, 97%)',
            '100': 'hsl(15, 100%, 94%)',
            '200': 'hsl(15, 100%, 86%)',
            '300': 'hsl(15, 100%, 76%)',
            '400': 'hsl(15, 100%, 64%)',
            '500': 'hsl(15, 100%, 50%)',
            '600': 'hsl(15, 100%, 40%)',
            '700': 'hsl(15, 100%, 32%)',
            '800': 'hsl(15, 100%, 24%)',
            '900': 'hsl(15, 100%, 16%)',
            '950': 'hsl(15, 100%, 10%)',
            DEFAULT: '#ff4000'
        },
        'neutral-50': '#000000',
        'neutral-100': '#777777',
        'neutral-200': '#efefef',
        'neutral-300': '#1a1a1a',
        'neutral-400': '#cecece',
        'neutral-500': '#f3f3f3',
        'neutral-600': '#232323',
        'neutral-700': '#ffffff',
        'neutral-800': '#555555',
        'neutral-900': '#5e5e5e',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Helvetica Now Display - Medium',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '11px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '14px',
                letterSpacing: '-0.065px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '20px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '39.6px',
                letterSpacing: '-0.72px'
            }
        ],
        '77.4589': [
            '77.4589px',
            {
                lineHeight: '85.2048px',
                letterSpacing: '-0.72px'
            }
        ]
    },
    spacing: {
        '15': '30px',
        '25': '50px',
        '30': '60px',
        '34': '68px',
        '40': '80px',
        '45': '90px',
        '50': '100px',
        '59': '118px',
        '115': '230px',
        '1px': '1px',
        '25px': '25px'
    },
    borderRadius: {
        xs: '2px',
        sm: '5px',
        md: '10px',
        full: '50px'
    },
    screens: {
        sm: '700px',
        lg: '1000px',
        '1200px': '1200px'
    },
    transitionDuration: {
        '100': '0.1s',
        '400': '0.4s',
        '600': '0.6s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.87, 0, 0.13, 1)'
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
