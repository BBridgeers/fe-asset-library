/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(241, 96%, 97%)',
            '100': 'hsl(241, 96%, 94%)',
            '200': 'hsl(241, 96%, 86%)',
            '300': 'hsl(241, 96%, 76%)',
            '400': 'hsl(241, 96%, 64%)',
            '500': 'hsl(241, 96%, 50%)',
            '600': 'hsl(241, 96%, 40%)',
            '700': 'hsl(241, 96%, 32%)',
            '800': 'hsl(241, 96%, 24%)',
            '900': 'hsl(241, 96%, 16%)',
            '950': 'hsl(241, 96%, 10%)',
            DEFAULT: '#312dfb'
        },
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'HelveticaNowDisplay',
            'sans-serif'
        ],
        heading: [
            'LocomotiveNew',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '0': [
            '0px',
            {
                lineHeight: '0px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '19.5px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '26': [
            '26px',
            {
                lineHeight: '31.2px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '70.4px'
            }
        ],
        '70': [
            '70px',
            {
                lineHeight: '98px'
            }
        ],
        '102.4': [
            '102.4px',
            {
                lineHeight: '102.4px'
            }
        ],
        '97.7778': [
            '97.7778px',
            {
                lineHeight: '97.7778px'
            }
        ]
    },
    spacing: {
        '2': '4px',
        '80': '160px',
        '125': '250px',
        '71px': '71px',
        '133px': '133px'
    },
    screens: {
        xs: '380px',
        sm: '700px',
        lg: '1025px',
        '1200px': '1200px',
        '2xl': '1600px',
        '2000px': '2000px',
        '2400px': '2400px'
    },
    transitionDuration: {
        '0': '0s',
        '150': '0.15s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.23, 1, 0.32, 1)'
    }
},
  },
};
