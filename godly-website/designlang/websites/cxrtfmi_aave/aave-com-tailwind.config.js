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
            '50': 'hsl(245, 100%, 97%)',
            '100': 'hsl(245, 100%, 94%)',
            '200': 'hsl(245, 100%, 86%)',
            '300': 'hsl(245, 100%, 76%)',
            '400': 'hsl(245, 100%, 64%)',
            '500': 'hsl(245, 100%, 50%)',
            '600': 'hsl(245, 100%, 40%)',
            '700': 'hsl(245, 100%, 32%)',
            '800': 'hsl(245, 100%, 24%)',
            '900': 'hsl(245, 100%, 16%)',
            '950': 'hsl(245, 100%, 10%)',
            DEFAULT: '#978eff'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#636161',
        'neutral-200': '#f6f7f4',
        'neutral-300': '#211d1d',
        'neutral-400': '#000000',
        'neutral-500': '#0f0f10',
        'neutral-600': '#808080',
        background: '#262228',
        foreground: '#221d1d'
    },
    fontFamily: {
        sans: [
            'Aave Repro',
            'sans-serif'
        ],
        body: [
            'Inter',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '8px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '17.68px',
                letterSpacing: '-0.13px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '21px',
                letterSpacing: '-0.09px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '21px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '17': [
            '17px',
            {
                lineHeight: '17px',
                letterSpacing: '-0.17px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '24.48px',
                letterSpacing: '-0.18px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '27px',
                letterSpacing: '-0.5px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '32.4px',
                letterSpacing: '-0.72px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '35.2px',
                letterSpacing: '-1px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '48px',
                letterSpacing: '-1.2px'
            }
        ],
        '72': [
            '72px',
            {
                lineHeight: '79.2px',
                letterSpacing: '-3.6px'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ]
    },
    spacing: {
        '0': '0px',
        '16': '32px',
        '24': '48px',
        '28': '56px',
        '32': '64px',
        '36': '72px',
        '40': '80px',
        '58': '116px',
        '75': '150px',
        '79': '158px',
        '129': '258px',
        '146': '292px',
        '151': '302px',
        '159': '318px',
        '99px': '99px',
        '203px': '203px'
    },
    borderRadius: {
        md: '10px',
        lg: '16px',
        xl: '24px',
        full: '1584px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.06) 0px 0px 0px 1.5px',
        xs: 'rgba(0, 0, 0, 0.06) 0px 1px 0px 0px',
        lg: 'rgba(33, 29, 29, 0.05) 0px 8px 20px 0px, rgba(0, 0, 0, 0.08) 0px 0px 6px 0px'
    },
    screens: {
        '901px': '901px'
    },
    transitionDuration: {
        '0': '0s',
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s'
    },
    transitionTimingFunction: {
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '986px'
    }
},
  },
};
