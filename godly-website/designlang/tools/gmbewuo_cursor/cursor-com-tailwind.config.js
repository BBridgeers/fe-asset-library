/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(60, 16%, 97%)',
            '100': 'hsl(60, 16%, 94%)',
            '200': 'hsl(60, 16%, 86%)',
            '300': 'hsl(60, 16%, 76%)',
            '400': 'hsl(60, 16%, 64%)',
            '500': 'hsl(60, 16%, 50%)',
            '600': 'hsl(60, 16%, 40%)',
            '700': 'hsl(60, 16%, 32%)',
            '800': 'hsl(60, 16%, 24%)',
            '900': 'hsl(60, 16%, 16%)',
            '950': 'hsl(60, 16%, 10%)',
            DEFAULT: '#f7f7f4'
        },
        secondary: {
            '50': 'hsl(53, 12%, 97%)',
            '100': 'hsl(53, 12%, 94%)',
            '200': 'hsl(53, 12%, 86%)',
            '300': 'hsl(53, 12%, 76%)',
            '400': 'hsl(53, 12%, 64%)',
            '500': 'hsl(53, 12%, 50%)',
            '600': 'hsl(53, 12%, 40%)',
            '700': 'hsl(53, 12%, 32%)',
            '800': 'hsl(53, 12%, 24%)',
            '900': 'hsl(53, 12%, 16%)',
            '950': 'hsl(53, 12%, 10%)',
            DEFAULT: '#26251e'
        },
        accent: {
            '50': 'hsl(50, 11%, 97%)',
            '100': 'hsl(50, 11%, 94%)',
            '200': 'hsl(50, 11%, 86%)',
            '300': 'hsl(50, 11%, 76%)',
            '400': 'hsl(50, 11%, 64%)',
            '500': 'hsl(50, 11%, 50%)',
            '600': 'hsl(50, 11%, 40%)',
            '700': 'hsl(50, 11%, 32%)',
            '800': 'hsl(50, 11%, 24%)',
            '900': 'hsl(50, 11%, 16%)',
            '950': 'hsl(50, 11%, 10%)',
            DEFAULT: '#e6e5e0'
        },
        'neutral-50': '#050503',
        'neutral-100': '#141414',
        'neutral-200': '#ffffff',
        'neutral-300': '#d9d5cf',
        'neutral-400': '#4a443b',
        'neutral-500': '#b6b9be',
        'neutral-600': '#3c3935',
        background: '#f7f7f4',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'CursorGothic',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ],
        font3: [
            'Lato',
            'sans-serif'
        ]
    },
    fontSize: {
        '6': [
            '6px',
            {
                lineHeight: '6px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: '11px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '14px',
                letterSpacing: '0.0484px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '16px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '17.3333px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '14px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '28.6px',
                letterSpacing: '-0.11px'
            }
        ],
        '26': [
            '26px',
            {
                lineHeight: '32.5px',
                letterSpacing: '-0.325px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '43.2px',
                letterSpacing: '-0.72px'
            }
        ],
        '72': [
            '72px',
            {
                lineHeight: '79.2px',
                letterSpacing: '-2.16px'
            }
        ],
        '19.2': [
            '19.2px',
            {
                lineHeight: '28.8px'
            }
        ],
        '17.28': [
            '17.28px',
            {
                lineHeight: '23.328px'
            }
        ]
    },
    spacing: {
        '0': '0px',
        '10': '20px',
        '11': '22px',
        '12': '24px',
        '14': '28px',
        '15': '30px',
        '16': '32px',
        '17': '34px',
        '24': '48px',
        '26': '52px',
        '28': '56px',
        '45': '90px',
        '56': '112px',
        '67': '134px',
        '110': '220px',
        '45px': '45px',
        '67px': '67px',
        '101px': '101px'
    },
    borderRadius: {
        xs: '2px',
        md: '8px',
        lg: '12px'
    },
    boxShadow: {
        sm: 'rgb(235, 234, 229) 0px 0px 0px 2px',
        xl: 'rgba(0, 0, 0, 0.14) 0px 28px 70px 0px, rgba(0, 0, 0, 0.1) 0px 14px 32px 0px, oklab(0.263084 -0.00230259 0.0124794 / 0.1) 0px 0px 0px 1px'
    },
    screens: {
        '900px': '900px'
    },
    transitionDuration: {
        '0': '0s',
        '140': '0.14s',
        '150': '0.15s',
        '200': '0.2s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0, 0, 0.2, 1)',
        linear: 'linear'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1300px'
    }
},
  },
};
