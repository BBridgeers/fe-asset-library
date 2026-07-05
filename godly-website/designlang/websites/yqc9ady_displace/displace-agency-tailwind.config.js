/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(3, 100%, 97%)',
            '100': 'hsl(3, 100%, 94%)',
            '200': 'hsl(3, 100%, 86%)',
            '300': 'hsl(3, 100%, 76%)',
            '400': 'hsl(3, 100%, 64%)',
            '500': 'hsl(3, 100%, 50%)',
            '600': 'hsl(3, 100%, 40%)',
            '700': 'hsl(3, 100%, 32%)',
            '800': 'hsl(3, 100%, 24%)',
            '900': 'hsl(3, 100%, 16%)',
            '950': 'hsl(3, 100%, 10%)',
            DEFAULT: '#ff5f57'
        },
        secondary: {
            '50': 'hsl(41, 99%, 97%)',
            '100': 'hsl(41, 99%, 94%)',
            '200': 'hsl(41, 99%, 86%)',
            '300': 'hsl(41, 99%, 76%)',
            '400': 'hsl(41, 99%, 64%)',
            '500': 'hsl(41, 99%, 50%)',
            '600': 'hsl(41, 99%, 40%)',
            '700': 'hsl(41, 99%, 32%)',
            '800': 'hsl(41, 99%, 24%)',
            '900': 'hsl(41, 99%, 16%)',
            '950': 'hsl(41, 99%, 10%)',
            DEFAULT: '#febc2e'
        },
        accent: {
            '50': 'hsl(129, 67%, 97%)',
            '100': 'hsl(129, 67%, 94%)',
            '200': 'hsl(129, 67%, 86%)',
            '300': 'hsl(129, 67%, 76%)',
            '400': 'hsl(129, 67%, 64%)',
            '500': 'hsl(129, 67%, 50%)',
            '600': 'hsl(129, 67%, 40%)',
            '700': 'hsl(129, 67%, 32%)',
            '800': 'hsl(129, 67%, 24%)',
            '900': 'hsl(129, 67%, 16%)',
            '950': 'hsl(129, 67%, 10%)',
            DEFAULT: '#28cd41'
        },
        'neutral-50': '#f5f5f7',
        'neutral-100': '#ffffff',
        'neutral-200': '#000000',
        'neutral-300': '#28282c',
        'neutral-400': '#18181c',
        'neutral-500': '#0d0d0f',
        background: '#000000',
        foreground: '#000000'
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
                lineHeight: '15px',
                letterSpacing: '0.8px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '16.5px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '18px'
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
                lineHeight: '19.25px'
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
                lineHeight: '24px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '28px',
                letterSpacing: '-0.5px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '30px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '30px'
            }
        ],
        '34': [
            '34px',
            {
                lineHeight: '42.5px'
            }
        ],
        '12.5': [
            '12.5px',
            {
                lineHeight: '15.625px'
            }
        ],
        '11.5': [
            '11.5px',
            {
                lineHeight: '17.25px'
            }
        ],
        '8.5': [
            '8.5px',
            {
                lineHeight: '12.75px',
                letterSpacing: '0.2125px'
            }
        ]
    },
    spacing: {
        '10': '20px',
        '12': '24px',
        '14': '28px',
        '23': '46px',
        '1px': '1px',
        '355px': '355px'
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '23px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px',
        xl: 'rgba(0, 0, 0, 0.45) 0px 22px 70px 4px, rgba(0, 0, 0, 0.3) 0px 0px 1px 0px'
    },
    transitionDuration: {
        '150': '0.15s',
        '200': '0.2s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '24px'
    },
    maxWidth: {
        container: '768px'
    }
},
  },
};
