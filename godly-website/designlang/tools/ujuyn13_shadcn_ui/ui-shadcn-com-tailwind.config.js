/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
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
            DEFAULT: '#ffc5c5'
        },
        secondary: {
            '50': 'hsl(23, 100%, 97%)',
            '100': 'hsl(23, 100%, 94%)',
            '200': 'hsl(23, 100%, 86%)',
            '300': 'hsl(23, 100%, 76%)',
            '400': 'hsl(23, 100%, 64%)',
            '500': 'hsl(23, 100%, 50%)',
            '600': 'hsl(23, 100%, 40%)',
            '700': 'hsl(23, 100%, 32%)',
            '800': 'hsl(23, 100%, 24%)',
            '900': 'hsl(23, 100%, 16%)',
            '950': 'hsl(23, 100%, 10%)',
            DEFAULT: '#ff7e2b'
        },
        accent: {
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
            DEFAULT: '#ffedd2'
        },
        'neutral-50': '#000000',
        'neutral-100': '#2c2c2c',
        'neutral-200': '#e9e9e9',
        'neutral-300': '#c8c8c8',
        'neutral-400': '#0d0d0d',
        'neutral-500': '#161616',
        'neutral-600': '#100101',
        'neutral-700': '#a8a8a8',
        'neutral-800': '#020517',
        'neutral-900': '#f7f7f7',
        background: '#e9e9e9',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Geist',
            'sans-serif'
        ],
        body: [
            'Geist Mono',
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
                lineHeight: '20px'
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
                lineHeight: '18px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '32px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '36px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '40px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '52.8px',
                letterSpacing: '-2.4px'
            }
        ],
        '12.8': [
            '12.8px',
            {
                lineHeight: '19.2px'
            }
        ],
        '11.2': [
            '11.2px',
            {
                lineHeight: '14.9333px'
            }
        ]
    },
    spacing: {
        '2': '4px',
        '4': '8px',
        '5': '10px',
        '6': '12px',
        '7': '14px',
        '8': '16px',
        '10': '20px',
        '12': '24px',
        '22': '44px',
        '24': '48px',
        '40': '80px',
        '102': '204px',
        '128': '256px',
        '129': '258px',
        '1px': '1px',
        '85px': '85px',
        '91px': '91px',
        '211px': '211px',
        '245px': '245px'
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '14px',
        xl: '22px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.921998 -0.00000908971 0.0000215769 / 0.8) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px'
    },
    screens: {
        lg: '1024px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)',
        linear: 'linear'
    },
    container: {
        center: true,
        padding: '24px'
    },
    maxWidth: {
        container: '1400px'
    }
},
  },
};
