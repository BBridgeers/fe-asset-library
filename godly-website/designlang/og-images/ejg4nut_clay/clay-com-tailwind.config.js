/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(45, 15%, 97%)',
            '100': 'hsl(45, 15%, 94%)',
            '200': 'hsl(45, 15%, 86%)',
            '300': 'hsl(45, 15%, 76%)',
            '400': 'hsl(45, 15%, 64%)',
            '500': 'hsl(45, 15%, 50%)',
            '600': 'hsl(45, 15%, 40%)',
            '700': 'hsl(45, 15%, 32%)',
            '800': 'hsl(45, 15%, 24%)',
            '900': 'hsl(45, 15%, 16%)',
            '950': 'hsl(45, 15%, 10%)',
            DEFAULT: '#f4f3f0'
        },
        secondary: {
            '50': 'hsl(60, 100%, 97%)',
            '100': 'hsl(60, 100%, 94%)',
            '200': 'hsl(60, 100%, 86%)',
            '300': 'hsl(60, 100%, 76%)',
            '400': 'hsl(60, 100%, 64%)',
            '500': 'hsl(60, 100%, 50%)',
            '600': 'hsl(60, 100%, 40%)',
            '700': 'hsl(60, 100%, 32%)',
            '800': 'hsl(60, 100%, 24%)',
            '900': 'hsl(60, 100%, 16%)',
            '950': 'hsl(60, 100%, 10%)',
            DEFAULT: '#808000'
        },
        accent: {
            '50': 'hsl(208, 100%, 97%)',
            '100': 'hsl(208, 100%, 94%)',
            '200': 'hsl(208, 100%, 86%)',
            '300': 'hsl(208, 100%, 76%)',
            '400': 'hsl(208, 100%, 64%)',
            '500': 'hsl(208, 100%, 50%)',
            '600': 'hsl(208, 100%, 40%)',
            '700': 'hsl(208, 100%, 32%)',
            '800': 'hsl(208, 100%, 24%)',
            '900': 'hsl(208, 100%, 16%)',
            '950': 'hsl(208, 100%, 10%)',
            DEFAULT: '#f0f8ff'
        },
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#7b7974',
        'neutral-300': '#1b1a18',
        'neutral-400': '#55534e',
        'neutral-500': '#d1cdc7',
        'neutral-600': '#fff0fa',
        'neutral-700': '#374151',
        'neutral-800': '#bfc4cd',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Roobertvf',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '12px',
                letterSpacing: '0.8px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '14.4px',
                letterSpacing: '1.08px'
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
                lineHeight: 'normal'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '27px',
                letterSpacing: '-0.18px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '25px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '31.2px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '48px',
                letterSpacing: '-1.92px'
            }
        ],
        '60': [
            '60px',
            {
                lineHeight: '60px',
                letterSpacing: '-2.4px'
            }
        ],
        '72': [
            '72px',
            {
                lineHeight: '72px',
                letterSpacing: '-2.16px'
            }
        ],
        '88': [
            '88px',
            {
                lineHeight: '88px',
                letterSpacing: '-3.52px'
            }
        ],
        '23.2': [
            '23.2px',
            {
                lineHeight: '29px'
            }
        ],
        '13.92': [
            '13.92px',
            {
                lineHeight: '20.88px',
                letterSpacing: '-0.1392px'
            }
        ],
        '12.8': [
            '12.8px',
            {
                lineHeight: '19.2px'
            }
        ],
        '9.6': [
            '9.6px',
            {
                lineHeight: '9.6px'
            }
        ]
    },
    spacing: {
        '16': '32px',
        '20': '40px',
        '24': '48px',
        '32': '64px',
        '40': '80px',
        '48': '96px',
        '60': '120px',
        '104': '208px',
        '122': '244px',
        '132': '264px',
        '144': '288px',
        '158': '316px',
        '164': '328px',
        '196': '392px',
        '199': '398px',
        '223': '446px',
        '237': '474px',
        '249': '498px',
        '1px': '1px',
        '161px': '161px',
        '173px': '173px',
        '307px': '307px'
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '23px',
        full: '1600px'
    },
    boxShadow: {
        sm: 'rgba(255, 255, 255, 0.03) 0px 0px 0px 1px inset',
        md: 'rgba(0, 0, 0, 0.15) 0px 4px 8px 0px',
        xl: 'rgb(255, 255, 255) 0px 24px 64px 24px'
    },
    screens: {
        md: '768px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s',
        '550': '0.55s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.625, 0.05, 0, 1)',
        default: 'ease',
        linear: 'linear'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1184px'
    }
},
  },
};
