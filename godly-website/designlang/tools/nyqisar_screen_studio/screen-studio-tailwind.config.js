/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(249, 91%, 97%)',
            '100': 'hsl(249, 91%, 94%)',
            '200': 'hsl(249, 91%, 86%)',
            '300': 'hsl(249, 91%, 76%)',
            '400': 'hsl(249, 91%, 64%)',
            '500': 'hsl(249, 91%, 50%)',
            '600': 'hsl(249, 91%, 40%)',
            '700': 'hsl(249, 91%, 32%)',
            '800': 'hsl(249, 91%, 24%)',
            '900': 'hsl(249, 91%, 16%)',
            '950': 'hsl(249, 91%, 10%)',
            DEFAULT: '#4d2ff5'
        },
        secondary: {
            '50': 'hsl(249, 91%, 97%)',
            '100': 'hsl(249, 91%, 94%)',
            '200': 'hsl(249, 91%, 86%)',
            '300': 'hsl(249, 91%, 76%)',
            '400': 'hsl(249, 91%, 64%)',
            '500': 'hsl(249, 91%, 50%)',
            '600': 'hsl(249, 91%, 40%)',
            '700': 'hsl(249, 91%, 32%)',
            '800': 'hsl(249, 91%, 24%)',
            '900': 'hsl(249, 91%, 16%)',
            '950': 'hsl(249, 91%, 10%)',
            DEFAULT: '#a091fa'
        },
        accent: {
            '50': 'hsl(249, 91%, 97%)',
            '100': 'hsl(249, 91%, 94%)',
            '200': 'hsl(249, 91%, 86%)',
            '300': 'hsl(249, 91%, 76%)',
            '400': 'hsl(249, 91%, 64%)',
            '500': 'hsl(249, 91%, 50%)',
            '600': 'hsl(249, 91%, 40%)',
            '700': 'hsl(249, 91%, 32%)',
            '800': 'hsl(249, 91%, 24%)',
            '900': 'hsl(249, 91%, 16%)',
            '950': 'hsl(249, 91%, 10%)',
            DEFAULT: '#8c78f9'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#13151b',
        'neutral-200': '#000000',
        'neutral-300': '#1b1e26',
        'neutral-400': '#444444',
        'neutral-500': '#a0a0a0',
        'neutral-600': '#2d3240',
        'neutral-700': '#3d4457',
        'neutral-800': '#0c0c0c',
        background: '#000000',
        foreground: '#ffffff'
    },
    fontFamily: {
        body: [
            'Material Symbols Rounded',
            'sans-serif'
        ]
    },
    fontSize: {
        '13': [
            '13px',
            {
                lineHeight: '17.29px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '18.62px',
                letterSpacing: '-0.260909px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '22.5px'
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
                lineHeight: '22.5px',
                letterSpacing: '-0.335454px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '31.92px'
            }
        ],
        '26': [
            '26px',
            {
                lineHeight: '24px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '24px'
            }
        ],
        '38': [
            '38px',
            {
                lineHeight: '24px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '60px'
            }
        ],
        '50': [
            '50px',
            {
                lineHeight: '50px'
            }
        ],
        '62': [
            '62px',
            {
                lineHeight: '77.5px'
            }
        ],
        '70': [
            '70px',
            {
                lineHeight: '24px'
            }
        ],
        '26.4': [
            '26.4px',
            {
                lineHeight: '26.4px'
            }
        ],
        '21.12': [
            '21.12px',
            {
                lineHeight: '24px'
            }
        ]
    },
    spacing: {
        '10': '20px',
        '16': '32px',
        '19': '38px',
        '24': '48px',
        '30': '60px',
        '32': '64px',
        '40': '80px',
        '48': '96px',
        '60': '120px',
        '64': '128px',
        '200': '400px',
        '1px': '1px',
        '23px': '23px',
        '45px': '45px',
        '181px': '181px'
    },
    borderRadius: {
        md: '9px',
        lg: '12px',
        full: '9999px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.267) 0px 2px 2px 0px',
        lg: 'rgba(0, 0, 0, 0.4) 0px 0px 20px 10px',
        xl: 'rgb(0, 0, 0) 0px 0px 200px 200px inset'
    },
    transitionDuration: {
        '75': '0.075s',
        '100': '0.1s',
        '125': '0.125s',
        '150': '0.15s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '400': '0.4s',
        '450': '0.45s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.4, 0.93, 0.42, 0.98)'
    },
    container: {
        center: true,
        padding: '20px'
    },
    maxWidth: {
        container: '940px'
    }
},
  },
};
