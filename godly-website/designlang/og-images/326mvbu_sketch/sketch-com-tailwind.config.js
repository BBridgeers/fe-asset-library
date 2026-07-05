/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(240, 100%, 97%)',
            '100': 'hsl(240, 100%, 94%)',
            '200': 'hsl(240, 100%, 86%)',
            '300': 'hsl(240, 100%, 76%)',
            '400': 'hsl(240, 100%, 64%)',
            '500': 'hsl(240, 100%, 50%)',
            '600': 'hsl(240, 100%, 40%)',
            '700': 'hsl(240, 100%, 32%)',
            '800': 'hsl(240, 100%, 24%)',
            '900': 'hsl(240, 100%, 16%)',
            '950': 'hsl(240, 100%, 10%)',
            DEFAULT: '#0000ee'
        },
        secondary: {
            '50': 'hsl(17, 100%, 97%)',
            '100': 'hsl(17, 100%, 94%)',
            '200': 'hsl(17, 100%, 86%)',
            '300': 'hsl(17, 100%, 76%)',
            '400': 'hsl(17, 100%, 64%)',
            '500': 'hsl(17, 100%, 50%)',
            '600': 'hsl(17, 100%, 40%)',
            '700': 'hsl(17, 100%, 32%)',
            '800': 'hsl(17, 100%, 24%)',
            '900': 'hsl(17, 100%, 16%)',
            '950': 'hsl(17, 100%, 10%)',
            DEFAULT: '#ff7843'
        },
        accent: {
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
            DEFAULT: '#ff0000'
        },
        'neutral-50': '#000000',
        'neutral-100': '#212123',
        'neutral-200': '#ffffff',
        'neutral-300': '#5c5c5c',
        'neutral-400': '#151515',
        'neutral-500': '#f5f5f5',
        'neutral-600': '#adadad',
        background: '#f5f5f5',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'InterVariable',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ],
        heading: [
            'Reckless',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '12px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '12px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '14px'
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
                lineHeight: '20px'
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
                lineHeight: '24px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '28px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '24px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '32px'
            }
        ],
        '44': [
            '44px',
            {
                lineHeight: '48px',
                letterSpacing: '-1px'
            }
        ],
        '76': [
            '76px',
            {
                lineHeight: '76px',
                letterSpacing: '-1.5px'
            }
        ]
    },
    spacing: {
        '26': '52px',
        '38': '76px',
        '44': '88px',
        '48': '96px',
        '55': '110px',
        '64': '128px',
        '106': '212px',
        '122': '244px',
        '176': '352px',
        '188': '376px',
        '212': '424px',
        '1px': '1px'
    },
    borderRadius: {
        sm: '3px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        full: '9999px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.1) 0px 2px 4px 0px',
        xs: 'rgba(0, 0, 0, 0.1) 0px 1px 2px 0px',
        md: 'rgba(0, 0, 0, 0.08) 0px 4px 8px 0px',
        xl: 'rgb(200, 171, 173) 0px 40px 200px 0px'
    },
    screens: {
        xs: '360px',
        '390px': '390px',
        sm: '694px',
        md: '768px',
        lg: '1024px',
        xl: '1220px',
        '1440px': '1440px',
        '2xl': '1600px',
        '1920px': '1920px'
    },
    transitionDuration: {
        '0': '0s',
        '125': '0.125s',
        '200': '0.2s',
        '250': '0.25s',
        '400': '0.4s',
        '600': '0.6s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.165, 0.84, 0.44, 1)',
        linear: 'linear',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1200px'
    }
},
  },
};
