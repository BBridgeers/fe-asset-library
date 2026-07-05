/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(125, 100%, 97%)',
            '100': 'hsl(125, 100%, 94%)',
            '200': 'hsl(125, 100%, 86%)',
            '300': 'hsl(125, 100%, 76%)',
            '400': 'hsl(125, 100%, 64%)',
            '500': 'hsl(125, 100%, 50%)',
            '600': 'hsl(125, 100%, 40%)',
            '700': 'hsl(125, 100%, 32%)',
            '800': 'hsl(125, 100%, 24%)',
            '900': 'hsl(125, 100%, 16%)',
            '950': 'hsl(125, 100%, 10%)',
            DEFAULT: '#00e013'
        },
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#efefef',
        background: '#00e013',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Arial',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '11px',
                letterSpacing: '-0.1px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '12px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '13px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '15px'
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
                lineHeight: '20px'
            }
        ],
        '28': [
            '28px',
            {
                lineHeight: '33.6px',
                letterSpacing: '-2%'
            }
        ],
        '60': [
            '60px',
            {
                lineHeight: '60px',
                letterSpacing: '-2%'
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
        '2': '4px',
        '15': '30px',
        '18': '36px',
        '20': '40px',
        '24': '48px',
        '29': '58px',
        '35': '70px',
        '40': '80px',
        '53px': '53px',
        '133px': '133px'
    },
    borderRadius: {
        lg: '12px',
        full: '50px'
    },
    screens: {
        '391px': '391px',
        md: '760px',
        '1400px': '1400px',
        '1440px': '1440px',
        '2xl': '1480px',
        '1680px': '1680px'
    },
    transitionDuration: {
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '500': '0.5s',
        '600': '0.6s',
        '1000': '1s',
        '1400': '1.4s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.77, 0, 0.175, 1)'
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
