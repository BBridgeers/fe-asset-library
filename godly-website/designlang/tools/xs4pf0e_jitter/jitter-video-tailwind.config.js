/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(64, 100%, 97%)',
            '100': 'hsl(64, 100%, 94%)',
            '200': 'hsl(64, 100%, 86%)',
            '300': 'hsl(64, 100%, 76%)',
            '400': 'hsl(64, 100%, 64%)',
            '500': 'hsl(64, 100%, 50%)',
            '600': 'hsl(64, 100%, 40%)',
            '700': 'hsl(64, 100%, 32%)',
            '800': 'hsl(64, 100%, 24%)',
            '900': 'hsl(64, 100%, 16%)',
            '950': 'hsl(64, 100%, 10%)',
            DEFAULT: '#f5ff63'
        },
        secondary: {
            '50': 'hsl(0, 100%, 97%)',
            '100': 'hsl(0, 100%, 94%)',
            '200': 'hsl(0, 100%, 86%)',
            '300': 'hsl(0, 100%, 76%)',
            '400': 'hsl(0, 100%, 64%)',
            '500': 'hsl(0, 100%, 50%)',
            '600': 'hsl(0, 100%, 40%)',
            '700': 'hsl(0, 100%, 32%)',
            '800': 'hsl(0, 100%, 24%)',
            '900': 'hsl(0, 100%, 16%)',
            '950': 'hsl(0, 100%, 10%)',
            DEFAULT: '#da0000'
        },
        accent: {
            '50': 'hsl(265, 69%, 97%)',
            '100': 'hsl(265, 69%, 94%)',
            '200': 'hsl(265, 69%, 86%)',
            '300': 'hsl(265, 69%, 76%)',
            '400': 'hsl(265, 69%, 64%)',
            '500': 'hsl(265, 69%, 50%)',
            '600': 'hsl(265, 69%, 40%)',
            '700': 'hsl(265, 69%, 32%)',
            '800': 'hsl(265, 69%, 24%)',
            '900': 'hsl(265, 69%, 16%)',
            '950': 'hsl(265, 69%, 10%)',
            DEFAULT: '#17082c'
        },
        'neutral-50': '#19171c',
        'neutral-100': '#ffffff',
        'neutral-200': '#000000',
        'neutral-300': '#f2f1f3',
        'neutral-400': '#97979b',
        background: '#17082c',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Inter',
            'sans-serif'
        ],
        heading: [
            'TWK Lausanne',
            'sans-serif'
        ],
        body: [
            'Helvetica Neue',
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
                lineHeight: '16.8px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.3px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.352px'
            }
        ],
        '17': [
            '17px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.34px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '18px',
                letterSpacing: '-0.36px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '30px',
                letterSpacing: '-0.4px'
            }
        ],
        '21': [
            '21px',
            {
                lineHeight: '19.95px',
                letterSpacing: '-0.42px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '30px',
                letterSpacing: '-0.6px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '48px',
                letterSpacing: '-1.92px'
            }
        ],
        '80': [
            '80px',
            {
                lineHeight: '76px',
                letterSpacing: '-2.4px'
            }
        ]
    },
    spacing: {
        '1': '5px',
        '6': '30px',
        '8': '40px',
        '12': '60px',
        '14': '70px',
        '16': '80px',
        '24': '120px',
        '32': '160px',
        '36': '180px',
        '38': '190px',
        '40': '200px',
        '42': '210px',
        '53': '265px',
        '98px': '98px'
    },
    borderRadius: {
        xl: '20px',
        full: '60px'
    },
    boxShadow: {
        xl: 'rgba(25, 23, 28, 0) 0px 69px 19px 0px, rgba(25, 23, 28, 0.01) 0px 44px 18px 0px, rgba(25, 23, 28, 0.05) 0px 25px 15px 0px, rgba(25, 23, 28, 0.09) 0px 11px 11px 0px, rgba(25, 23, 28, 0.1) 0px 3px 6px 0px'
    },
    screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px'
    },
    transitionDuration: {
        '10': '0.01s',
        '100': '0.1s',
        '160': '0.16s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s',
        '600': '0.6s',
        '800': '0.8s',
        '900': '0.9s',
        '1200': '1.2s'
    },
    transitionTimingFunction: {
        linear: 'linear',
        custom: 'cubic-bezier(0.22, 0.73, 0.3, 1.39)',
        default: 'ease'
    }
},
  },
};
