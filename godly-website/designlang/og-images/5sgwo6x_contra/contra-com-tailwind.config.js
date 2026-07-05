/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(220, 21%, 97%)',
            '100': 'hsl(220, 21%, 94%)',
            '200': 'hsl(220, 21%, 86%)',
            '300': 'hsl(220, 21%, 76%)',
            '400': 'hsl(220, 21%, 64%)',
            '500': 'hsl(220, 21%, 50%)',
            '600': 'hsl(220, 21%, 40%)',
            '700': 'hsl(220, 21%, 32%)',
            '800': 'hsl(220, 21%, 24%)',
            '900': 'hsl(220, 21%, 16%)',
            '950': 'hsl(220, 21%, 10%)',
            DEFAULT: '#222834'
        },
        secondary: {
            '50': 'hsl(218, 96%, 97%)',
            '100': 'hsl(218, 96%, 94%)',
            '200': 'hsl(218, 96%, 86%)',
            '300': 'hsl(218, 96%, 76%)',
            '400': 'hsl(218, 96%, 64%)',
            '500': 'hsl(218, 96%, 50%)',
            '600': 'hsl(218, 96%, 40%)',
            '700': 'hsl(218, 96%, 32%)',
            '800': 'hsl(218, 96%, 24%)',
            '900': 'hsl(218, 96%, 16%)',
            '950': 'hsl(218, 96%, 10%)',
            DEFAULT: '#0451d8'
        },
        accent: {
            '50': 'hsl(248, 71%, 97%)',
            '100': 'hsl(248, 71%, 94%)',
            '200': 'hsl(248, 71%, 86%)',
            '300': 'hsl(248, 71%, 76%)',
            '400': 'hsl(248, 71%, 64%)',
            '500': 'hsl(248, 71%, 50%)',
            '600': 'hsl(248, 71%, 40%)',
            '700': 'hsl(248, 71%, 32%)',
            '800': 'hsl(248, 71%, 24%)',
            '900': 'hsl(248, 71%, 16%)',
            '950': 'hsl(248, 71%, 10%)',
            DEFAULT: '#6a57e3'
        },
        'neutral-50': '#14171f',
        'neutral-100': '#ffffff',
        'neutral-200': '#677084',
        'neutral-300': '#373f51',
        'neutral-400': '#000000',
        'neutral-500': '#e5e7eb',
        'neutral-600': '#d0d4dc',
        'neutral-700': '#f2f4f7',
        'neutral-800': '#9ba2b0',
        'neutral-900': '#4a5264',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'GT Standard M',
            'sans-serif'
        ],
        heading: [
            'GT Standard L',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '8': [
            '8px',
            {
                lineHeight: '10px',
                letterSpacing: '0.5px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: '9px',
                letterSpacing: '1.2px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '16px',
                letterSpacing: '0.6px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '20px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.15px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '19': [
            '19px',
            {
                lineHeight: '28px',
                letterSpacing: '0.38px'
            }
        ],
        '23': [
            '23px',
            {
                lineHeight: '32px',
                letterSpacing: '0.46px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '27.6px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '52.8px',
                letterSpacing: '-0.48px'
            }
        ],
        '58': [
            '58px',
            {
                lineHeight: '60.9px',
                letterSpacing: '-0.58px'
            }
        ],
        '22.4': [
            '22.4px',
            {
                lineHeight: '25.76px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '10': '20px',
        '12': '24px',
        '16': '32px',
        '18': '36px',
        '20': '40px',
        '24': '48px',
        '26': '52px',
        '30': '60px',
        '36': '72px',
        '39': '78px',
        '50': '100px',
        '132': '264px',
        '89px': '89px',
        '113px': '113px',
        '245px': '245px'
    },
    borderRadius: {
        xs: '2px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        full: '999px'
    },
    boxShadow: {
        sm: 'rgb(19, 24, 25) 0px 1px 3px 0px inset',
        xs: 'rgba(0, 0, 0, 0.2) 0px 0px 0.594px 0px inset, rgba(0, 0, 0, 0.3) 0px 0px 1.314px 0px inset, rgba(0, 0, 0, 0.15) 0px 0px 2.16px 0px inset',
        md: 'rgba(34, 40, 52, 0.05) 0px 4px 10px 0px, rgba(34, 40, 52, 0.04) -2px 18px 18px 0px',
        lg: 'rgba(0, 0, 0, 0.05) 0px 10px 20px 0px',
        xl: 'rgba(228, 232, 247, 0.4) 0px 0px 80px 0px'
    },
    screens: {
        xs: '376px',
        sm: '660px',
        '550px': '550px',
        md: '832px',
        '932px': '932px',
        lg: '1024px',
        '1100px': '1100px',
        '1150px': '1150px',
        '1175px': '1175px',
        xl: '1310px',
        '1420px': '1420px',
        '1440px': '1440px',
        '2xl': '1570px',
        '1601px': '1601px',
        '1605px': '1605px',
        '1670px': '1670px'
    },
    transitionDuration: {
        '150': '0.15s',
        '160': '0.16s',
        '170': '0.17s',
        '200': '0.2s',
        '300': '0.3s',
        '320': '0.32s',
        '350': '0.35s',
        '1000': '1s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.19, 1, 0.22, 1)',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '16px'
    },
    maxWidth: {
        container: '320px'
    }
},
  },
};
