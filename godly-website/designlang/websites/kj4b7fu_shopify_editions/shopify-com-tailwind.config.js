/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(60, 36%, 97%)',
            '100': 'hsl(60, 36%, 94%)',
            '200': 'hsl(60, 36%, 86%)',
            '300': 'hsl(60, 36%, 76%)',
            '400': 'hsl(60, 36%, 64%)',
            '500': 'hsl(60, 36%, 50%)',
            '600': 'hsl(60, 36%, 40%)',
            '700': 'hsl(60, 36%, 32%)',
            '800': 'hsl(60, 36%, 24%)',
            '900': 'hsl(60, 36%, 16%)',
            '950': 'hsl(60, 36%, 10%)',
            DEFAULT: '#f7f7ee'
        },
        secondary: {
            '50': 'hsl(60, 24%, 97%)',
            '100': 'hsl(60, 24%, 94%)',
            '200': 'hsl(60, 24%, 86%)',
            '300': 'hsl(60, 24%, 76%)',
            '400': 'hsl(60, 24%, 64%)',
            '500': 'hsl(60, 24%, 50%)',
            '600': 'hsl(60, 24%, 40%)',
            '700': 'hsl(60, 24%, 32%)',
            '800': 'hsl(60, 24%, 24%)',
            '900': 'hsl(60, 24%, 16%)',
            '950': 'hsl(60, 24%, 10%)',
            DEFAULT: '#292919'
        },
        accent: {
            '50': 'hsl(256, 100%, 97%)',
            '100': 'hsl(256, 100%, 94%)',
            '200': 'hsl(256, 100%, 86%)',
            '300': 'hsl(256, 100%, 76%)',
            '400': 'hsl(256, 100%, 64%)',
            '500': 'hsl(256, 100%, 50%)',
            '600': 'hsl(256, 100%, 40%)',
            '700': 'hsl(256, 100%, 32%)',
            '800': 'hsl(256, 100%, 24%)',
            '900': 'hsl(256, 100%, 16%)',
            '950': 'hsl(256, 100%, 10%)',
            DEFAULT: '#8051ff'
        },
        'neutral-50': '#000000',
        'neutral-100': '#dcdcd0',
        'neutral-200': '#909083',
        'neutral-300': '#ffffff',
        'neutral-400': '#5c5c4e',
        'neutral-500': '#303030',
        'neutral-600': '#434343',
        'neutral-700': '#c9c9c9',
        'neutral-800': '#6a7282',
        'neutral-900': '#9a9a92',
        background: '#000000',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'NeueMontreal',
            'sans-serif'
        ],
        heading: [
            'HWCigars',
            'sans-serif'
        ],
        body: [
            'PP Neue Montreal',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '15px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '11px',
                letterSpacing: '0%'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '12px',
                letterSpacing: '0%'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '19.5px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '21px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ],
        '17': [
            '17px',
            {
                lineHeight: '16.49px',
                letterSpacing: '-0.68px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '17.1px',
                letterSpacing: '-0.36px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '19.4px',
                letterSpacing: '-0.8px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '22.8px',
                letterSpacing: '-0.48px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '30.4px',
                letterSpacing: '-0.96px'
            }
        ],
        '176.14': [
            '176.14px',
            {
                lineHeight: '158.526px',
                letterSpacing: '-5.28421px'
            }
        ],
        '59.6141': [
            '59.6141px',
            {
                lineHeight: '53.6527px',
                letterSpacing: '-1.19228px'
            }
        ],
        '40.9825': [
            '40.9825px',
            {
                lineHeight: '39.3432px',
                letterSpacing: '-2.04912px'
            }
        ],
        '27.2456': [
            '27.2456px',
            {
                lineHeight: '26.4283px',
                letterSpacing: '-1.36228px'
            }
        ]
    },
    spacing: {
        '0': '0px',
        '15': '30px',
        '25': '50px',
        '30': '60px',
        '40': '80px',
        '44': '88px',
        '50': '100px',
        '56': '112px',
        '60': '120px',
        '65': '130px',
        '76': '152px',
        '80': '160px',
        '100': '200px',
        '108': '216px',
        '115': '230px',
        '120': '240px',
        '128': '256px',
        '140': '280px',
        '200': '400px',
        '39px': '39px'
    },
    borderRadius: {
        xs: '2px',
        md: '6px',
        lg: '12px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.13) 3px 6px 12px 0px'
    },
    screens: {
        xs: '375px',
        sm: '640px',
        md: '769px',
        '939px': '939px',
        '940px': '940px',
        lg: '1080px',
        xl: '1280px',
        '1680px': '1680px',
        '1712px': '1712px'
    },
    transitionDuration: {
        '0': '0s',
        '20': '0.02s',
        '40': '0.04s',
        '50': '0.05s',
        '60': '0.06s',
        '80': '0.08s',
        '100': '0.1s',
        '120': '0.12s',
        '140': '0.14s',
        '150': '0.15s',
        '160': '0.16s',
        '180': '0.18s',
        '200': '0.2s',
        '220': '0.22s',
        '240': '0.24s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s',
        '520': '0.52s',
        '600': '0.6s',
        '700': '0.7s',
        '1000': '1s',
        '2100': '2.1s',
        '3000': '3s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1680px'
    }
},
  },
};
