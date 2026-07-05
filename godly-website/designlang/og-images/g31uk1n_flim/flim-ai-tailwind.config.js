/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(45, 99%, 97%)',
            '100': 'hsl(45, 99%, 94%)',
            '200': 'hsl(45, 99%, 86%)',
            '300': 'hsl(45, 99%, 76%)',
            '400': 'hsl(45, 99%, 64%)',
            '500': 'hsl(45, 99%, 50%)',
            '600': 'hsl(45, 99%, 40%)',
            '700': 'hsl(45, 99%, 32%)',
            '800': 'hsl(45, 99%, 24%)',
            '900': 'hsl(45, 99%, 16%)',
            '950': 'hsl(45, 99%, 10%)',
            DEFAULT: '#fecc33'
        },
        secondary: {
            '50': 'hsl(13, 100%, 97%)',
            '100': 'hsl(13, 100%, 94%)',
            '200': 'hsl(13, 100%, 86%)',
            '300': 'hsl(13, 100%, 76%)',
            '400': 'hsl(13, 100%, 64%)',
            '500': 'hsl(13, 100%, 50%)',
            '600': 'hsl(13, 100%, 40%)',
            '700': 'hsl(13, 100%, 32%)',
            '800': 'hsl(13, 100%, 24%)',
            '900': 'hsl(13, 100%, 16%)',
            '950': 'hsl(13, 100%, 10%)',
            DEFAULT: '#fe3600'
        },
        accent: {
            '50': 'hsl(31, 100%, 97%)',
            '100': 'hsl(31, 100%, 94%)',
            '200': 'hsl(31, 100%, 86%)',
            '300': 'hsl(31, 100%, 76%)',
            '400': 'hsl(31, 100%, 64%)',
            '500': 'hsl(31, 100%, 50%)',
            '600': 'hsl(31, 100%, 40%)',
            '700': 'hsl(31, 100%, 32%)',
            '800': 'hsl(31, 100%, 24%)',
            '900': 'hsl(31, 100%, 16%)',
            '950': 'hsl(31, 100%, 10%)',
            DEFAULT: '#ff8400'
        },
        'neutral-50': '#141414',
        'neutral-100': '#ffffff',
        'neutral-200': '#000000',
        'neutral-300': '#212121',
        'neutral-400': '#f5f5f5',
        'neutral-500': '#e9e9e9',
        'neutral-600': '#4e4b66',
        'neutral-700': '#d9d9d9',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Arial',
            'sans-serif'
        ],
        heading: [
            'Swizzy',
            'sans-serif'
        ],
        mono: [
            'PP Neue Montreal Mono',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '9': [
            '9px',
            {
                lineHeight: '9px',
                letterSpacing: '0.54px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '20px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '20px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '24px'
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
                lineHeight: '24px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '36px'
            }
        ],
        '38': [
            '38px',
            {
                lineHeight: '44px'
            }
        ],
        '113.569': [
            '113.569px',
            {
                lineHeight: '97.669px',
                letterSpacing: '-2.27137px'
            }
        ],
        '43.6': [
            '43.6px',
            {
                lineHeight: '47.96px',
                letterSpacing: '-0.872px'
            }
        ],
        '25.6': [
            '25.6px',
            {
                lineHeight: '25.6px',
                letterSpacing: '-0.512px'
            }
        ],
        '19.6': [
            '19.6px',
            {
                lineHeight: '21.56px',
                letterSpacing: '-0.392px'
            }
        ]
    },
    spacing: {
        '15': '30px',
        '20': '40px',
        '24': '48px',
        '29': '58px',
        '32': '64px',
        '34': '68px',
        '36': '72px',
        '45': '90px',
        '49': '98px',
        '56': '112px',
        '60': '120px',
        '80': '160px',
        '85': '170px',
        '90': '180px',
        '105': '210px',
        '110': '220px',
        '123': '246px',
        '160': '320px',
        '165': '330px',
        '1px': '1px',
        '77px': '77px'
    },
    borderRadius: {
        xs: '2px',
        md: '6px',
        lg: '16px',
        xl: '23px',
        full: '160px'
    },
    boxShadow: {
        md: 'rgba(172, 171, 171, 0.3) 0px -1px 10px 0px',
        xl: 'rgba(0, 0, 0, 0.3) 0px 32px 68px 0px'
    },
    screens: {
        lg: '992px',
        '1440px': '1440px',
        '1920px': '1920px'
    },
    transitionDuration: {
        '200': '0.2s',
        '300': '0.3s',
        '330': '0.33s',
        '400': '0.4s',
        '500': '0.5s',
        '1000': '1s'
    },
    transitionTimingFunction: {
        default: 'ease',
        linear: 'linear'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '100%'
    }
},
  },
};
