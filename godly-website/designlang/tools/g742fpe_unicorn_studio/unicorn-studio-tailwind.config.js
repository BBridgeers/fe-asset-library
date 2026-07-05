/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(330, 100%, 97%)',
            '100': 'hsl(330, 100%, 94%)',
            '200': 'hsl(330, 100%, 86%)',
            '300': 'hsl(330, 100%, 76%)',
            '400': 'hsl(330, 100%, 64%)',
            '500': 'hsl(330, 100%, 50%)',
            '600': 'hsl(330, 100%, 40%)',
            '700': 'hsl(330, 100%, 32%)',
            '800': 'hsl(330, 100%, 24%)',
            '900': 'hsl(330, 100%, 16%)',
            '950': 'hsl(330, 100%, 10%)',
            DEFAULT: '#ff69b4'
        },
        secondary: {
            '50': 'hsl(51, 100%, 97%)',
            '100': 'hsl(51, 100%, 94%)',
            '200': 'hsl(51, 100%, 86%)',
            '300': 'hsl(51, 100%, 76%)',
            '400': 'hsl(51, 100%, 64%)',
            '500': 'hsl(51, 100%, 50%)',
            '600': 'hsl(51, 100%, 40%)',
            '700': 'hsl(51, 100%, 32%)',
            '800': 'hsl(51, 100%, 24%)',
            '900': 'hsl(51, 100%, 16%)',
            '950': 'hsl(51, 100%, 10%)',
            DEFAULT: '#ffd700'
        },
        accent: {
            '50': 'hsl(120, 100%, 97%)',
            '100': 'hsl(120, 100%, 94%)',
            '200': 'hsl(120, 100%, 86%)',
            '300': 'hsl(120, 100%, 76%)',
            '400': 'hsl(120, 100%, 64%)',
            '500': 'hsl(120, 100%, 50%)',
            '600': 'hsl(120, 100%, 40%)',
            '700': 'hsl(120, 100%, 32%)',
            '800': 'hsl(120, 100%, 24%)',
            '900': 'hsl(120, 100%, 16%)',
            '950': 'hsl(120, 100%, 10%)',
            DEFAULT: '#008000'
        },
        'neutral-50': '#aeaac0',
        'neutral-100': '#62626f',
        'neutral-200': '#8b8e9c',
        'neutral-300': '#000000',
        'neutral-400': '#dad7de',
        'neutral-500': '#08080a',
        'neutral-600': '#ffffff',
        'neutral-700': '#17171c',
        'neutral-800': '#25252d',
        background: '#08080a',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Sprat',
            'sans-serif'
        ],
        heading: [
            'Overused Grotesk',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: 'normal'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: 'normal',
                letterSpacing: '-0.12px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: 'normal'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '19.6px'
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
                lineHeight: '25.2px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: 'normal'
            }
        ],
        '26': [
            '26px',
            {
                lineHeight: '26px',
                letterSpacing: '-0.78px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '30px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '32px',
                letterSpacing: '-0.96px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '48px',
                letterSpacing: '-1.92px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '64px',
                letterSpacing: '-2.56px'
            }
        ],
        '205.798': [
            '205.798px',
            {
                lineHeight: '203.012px',
                letterSpacing: '-12.9652px'
            }
        ],
        '61.44': [
            '61.44px',
            {
                lineHeight: '61.44px',
                letterSpacing: '-2.56px'
            }
        ],
        '46.08': [
            '46.08px',
            {
                lineHeight: '46.08px',
                letterSpacing: '-1.92px'
            }
        ]
    },
    spacing: {
        '0': '2px',
        '1': '30px',
        '2': '56px',
        '3': '80px',
        '4': '96px',
        '5': '102px',
        '6': '131px',
        '7': '185px',
        '8': '225px',
        '9': '236px',
        '10': '254px',
        '11': '415px',
        '12': '425px',
        '13': '445px'
    },
    borderRadius: {
        xs: '2px',
        sm: '5px',
        md: '8px',
        full: '50px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.4) 0px 2px 4px -1.5px',
        xs: 'rgb(49, 49, 58) 0px 1px 0px 0px inset'
    },
    transitionDuration: {
        '250': '0.25s',
        '300': '0.3s'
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
