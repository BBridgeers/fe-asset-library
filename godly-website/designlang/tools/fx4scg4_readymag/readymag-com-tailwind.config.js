/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(19, 100%, 97%)',
            '100': 'hsl(19, 100%, 94%)',
            '200': 'hsl(19, 100%, 86%)',
            '300': 'hsl(19, 100%, 76%)',
            '400': 'hsl(19, 100%, 64%)',
            '500': 'hsl(19, 100%, 50%)',
            '600': 'hsl(19, 100%, 40%)',
            '700': 'hsl(19, 100%, 32%)',
            '800': 'hsl(19, 100%, 24%)',
            '900': 'hsl(19, 100%, 16%)',
            '950': 'hsl(19, 100%, 10%)',
            DEFAULT: '#ff5000'
        },
        secondary: {
            '50': 'hsl(272, 100%, 97%)',
            '100': 'hsl(272, 100%, 94%)',
            '200': 'hsl(272, 100%, 86%)',
            '300': 'hsl(272, 100%, 76%)',
            '400': 'hsl(272, 100%, 64%)',
            '500': 'hsl(272, 100%, 50%)',
            '600': 'hsl(272, 100%, 40%)',
            '700': 'hsl(272, 100%, 32%)',
            '800': 'hsl(272, 100%, 24%)',
            '900': 'hsl(272, 100%, 16%)',
            '950': 'hsl(272, 100%, 10%)',
            DEFAULT: '#8800ff'
        },
        accent: {
            '50': 'hsl(68, 100%, 97%)',
            '100': 'hsl(68, 100%, 94%)',
            '200': 'hsl(68, 100%, 86%)',
            '300': 'hsl(68, 100%, 76%)',
            '400': 'hsl(68, 100%, 64%)',
            '500': 'hsl(68, 100%, 50%)',
            '600': 'hsl(68, 100%, 40%)',
            '700': 'hsl(68, 100%, 32%)',
            '800': 'hsl(68, 100%, 24%)',
            '900': 'hsl(68, 100%, 16%)',
            '950': 'hsl(68, 100%, 10%)',
            DEFAULT: '#b2cc00'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#282828',
        'neutral-200': '#000000',
        'neutral-300': '#d6d6d6',
        'neutral-400': '#141414',
        'neutral-500': '#808080',
        'neutral-600': '#444444',
        'neutral-700': '#f4f4f4',
        'neutral-800': '#e7e7e7',
        'neutral-900': '#c7c7c7',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Graphik',
            'sans-serif'
        ],
        heading: [
            'custom_37866',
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
        '12': [
            '12px',
            {
                lineHeight: '16px',
                letterSpacing: '-0.08px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '20px',
                letterSpacing: '-0.2px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '16px',
                letterSpacing: '-0.08px'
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
                lineHeight: '18px',
                letterSpacing: '-0.9px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '30px',
                letterSpacing: '-0.04px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '30px',
                letterSpacing: '-0.8px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '40px',
                letterSpacing: '-2px'
            }
        ],
        '80': [
            '80px',
            {
                lineHeight: '40px',
                letterSpacing: '-2px'
            }
        ]
    },
    spacing: {
        '0': '3px',
        '1': '23px',
        '2': '27px',
        '3': '30px',
        '4': '35px',
        '5': '45px',
        '6': '58px',
        '7': '86px',
        '8': '128px'
    },
    borderRadius: {
        md: '10px',
        lg: '16px',
        xl: '20px',
        full: '200px'
    },
    transitionDuration: {
        '100': '0.1s',
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        default: 'ease'
    },
    container: {
        center: true,
        padding: '20px'
    },
    maxWidth: {
        container: '1024px'
    }
},
  },
};
