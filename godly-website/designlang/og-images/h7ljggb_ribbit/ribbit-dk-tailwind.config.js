/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(256, 92%, 97%)',
            '100': 'hsl(256, 92%, 94%)',
            '200': 'hsl(256, 92%, 86%)',
            '300': 'hsl(256, 92%, 76%)',
            '400': 'hsl(256, 92%, 64%)',
            '500': 'hsl(256, 92%, 50%)',
            '600': 'hsl(256, 92%, 40%)',
            '700': 'hsl(256, 92%, 32%)',
            '800': 'hsl(256, 92%, 24%)',
            '900': 'hsl(256, 92%, 16%)',
            '950': 'hsl(256, 92%, 10%)',
            DEFAULT: '#a88bfa'
        },
        secondary: {
            '50': 'hsl(263, 69%, 97%)',
            '100': 'hsl(263, 69%, 94%)',
            '200': 'hsl(263, 69%, 86%)',
            '300': 'hsl(263, 69%, 76%)',
            '400': 'hsl(263, 69%, 64%)',
            '500': 'hsl(263, 69%, 50%)',
            '600': 'hsl(263, 69%, 40%)',
            '700': 'hsl(263, 69%, 32%)',
            '800': 'hsl(263, 69%, 24%)',
            '900': 'hsl(263, 69%, 16%)',
            '950': 'hsl(263, 69%, 10%)',
            DEFAULT: '#5b21b6'
        },
        accent: {
            '50': 'hsl(19, 51%, 97%)',
            '100': 'hsl(19, 51%, 94%)',
            '200': 'hsl(19, 51%, 86%)',
            '300': 'hsl(19, 51%, 76%)',
            '400': 'hsl(19, 51%, 64%)',
            '500': 'hsl(19, 51%, 50%)',
            '600': 'hsl(19, 51%, 40%)',
            '700': 'hsl(19, 51%, 32%)',
            '800': 'hsl(19, 51%, 24%)',
            '900': 'hsl(19, 51%, 16%)',
            '950': 'hsl(19, 51%, 10%)',
            DEFAULT: '#502b1a'
        },
        'neutral-50': '#2f2f2f',
        'neutral-100': '#ffffff',
        'neutral-200': '#000000',
        'neutral-300': '#b9aaa3',
        'neutral-400': '#a7958c',
        background: '#fafafa',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Times New Roman',
            'sans-serif'
        ],
        heading: [
            'FKTEcho',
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
        '10': [
            '10px',
            {
                lineHeight: 'normal'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '12px',
                letterSpacing: '0.36px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '19.6px',
                letterSpacing: '0.21px'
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
                lineHeight: '14.4px',
                letterSpacing: '0.54px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '32px',
                letterSpacing: '0.36px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '30.24px',
                letterSpacing: '-1.25px'
            }
        ],
        '62': [
            '62px',
            {
                lineHeight: '52.08px',
                letterSpacing: '-0.275px'
            }
        ],
        '120': [
            '120px',
            {
                lineHeight: '105.6px',
                letterSpacing: '-3.3px'
            }
        ],
        '240': [
            '240px',
            {
                lineHeight: '201.6px',
                letterSpacing: '-0.3px'
            }
        ],
        '249.6': [
            '249.6px',
            {
                lineHeight: '234.624px',
                letterSpacing: '-6.4px'
            }
        ]
    },
    spacing: {
        '12': '24px',
        '17': '34px',
        '20': '40px',
        '24': '48px',
        '36': '72px',
        '48': '96px',
        '50': '100px',
        '60': '120px',
        '80': '160px',
        '114': '228px',
        '130': '260px',
        '1px': '1px',
        '81px': '81px',
        '85px': '85px',
        '105px': '105px',
        '117px': '117px',
        '129px': '129px'
    },
    borderRadius: {
        sm: '5px',
        md: '8px',
        lg: '12px',
        xl: '24px',
        full: '113px'
    },
    screens: {
        lg: '1001px'
    },
    transitionDuration: {
        '50': '0.05s',
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s',
        '600': '0.6s',
        '800': '0.8s',
        '1000': '1s',
        '1200': '1.2s',
        '1500': '1.5s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.25, 1, 0.5, 1)'
    }
},
  },
};
