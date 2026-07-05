/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(216, 100%, 97%)',
            '100': 'hsl(216, 100%, 94%)',
            '200': 'hsl(216, 100%, 86%)',
            '300': 'hsl(216, 100%, 76%)',
            '400': 'hsl(216, 100%, 64%)',
            '500': 'hsl(216, 100%, 50%)',
            '600': 'hsl(216, 100%, 40%)',
            '700': 'hsl(216, 100%, 32%)',
            '800': 'hsl(216, 100%, 24%)',
            '900': 'hsl(216, 100%, 16%)',
            '950': 'hsl(216, 100%, 10%)',
            DEFAULT: '#0669ff'
        },
        secondary: {
            '50': 'hsl(216, 100%, 97%)',
            '100': 'hsl(216, 100%, 94%)',
            '200': 'hsl(216, 100%, 86%)',
            '300': 'hsl(216, 100%, 76%)',
            '400': 'hsl(216, 100%, 64%)',
            '500': 'hsl(216, 100%, 50%)',
            '600': 'hsl(216, 100%, 40%)',
            '700': 'hsl(216, 100%, 32%)',
            '800': 'hsl(216, 100%, 24%)',
            '900': 'hsl(216, 100%, 16%)',
            '950': 'hsl(216, 100%, 10%)',
            DEFAULT: '#004ec5'
        },
        accent: {
            '50': 'hsl(215, 100%, 97%)',
            '100': 'hsl(215, 100%, 94%)',
            '200': 'hsl(215, 100%, 86%)',
            '300': 'hsl(215, 100%, 76%)',
            '400': 'hsl(215, 100%, 64%)',
            '500': 'hsl(215, 100%, 50%)',
            '600': 'hsl(215, 100%, 40%)',
            '700': 'hsl(215, 100%, 32%)',
            '800': 'hsl(215, 100%, 24%)',
            '900': 'hsl(215, 100%, 16%)',
            '950': 'hsl(215, 100%, 10%)',
            DEFAULT: '#e2eeff'
        },
        'neutral-50': '#000000',
        'neutral-100': '#333333',
        'neutral-200': '#f6f6f6',
        'neutral-300': '#ffffff',
        'neutral-400': '#666666',
        'neutral-500': '#dedede',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Inter',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '13.5px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '16.2px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '18.9px'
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
                lineHeight: '28.8px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '32px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '48px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '45px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '50px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '60px'
            }
        ]
    },
    spacing: {
        '19': '38px',
        '25': '50px',
        '30': '60px',
        '40': '80px',
        '45': '90px',
        '47': '94px',
        '50': '100px',
        '61': '122px',
        '69': '138px',
        '75': '150px',
        '90': '180px',
        '100': '200px',
        '1px': '1px',
        '15px': '15px',
        '43px': '43px',
        '65px': '65px',
        '75px': '75px'
    },
    borderRadius: {
        md: '8px',
        lg: '16px',
        xl: '20px',
        full: '50px'
    },
    boxShadow: {
        sm: 'rgb(226, 238, 255) 0px 0px 0px 4px',
        xl: 'rgba(0, 0, 0, 0.25) 0px 24px 50px 0px'
    },
    screens: {
        md: '801px',
        '851px': '851px',
        lg: '971px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s'
    },
    container: {
        center: true,
        padding: '102.391px'
    },
    maxWidth: {
        container: '1224px'
    }
},
  },
};
