/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(253, 100%, 97%)',
            '100': 'hsl(253, 100%, 94%)',
            '200': 'hsl(253, 100%, 86%)',
            '300': 'hsl(253, 100%, 76%)',
            '400': 'hsl(253, 100%, 64%)',
            '500': 'hsl(253, 100%, 50%)',
            '600': 'hsl(253, 100%, 40%)',
            '700': 'hsl(253, 100%, 32%)',
            '800': 'hsl(253, 100%, 24%)',
            '900': 'hsl(253, 100%, 16%)',
            '950': 'hsl(253, 100%, 10%)',
            DEFAULT: '#6437ff'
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
            DEFAULT: '#ffff00'
        },
        accent: {
            '50': 'hsl(222, 54%, 97%)',
            '100': 'hsl(222, 54%, 94%)',
            '200': 'hsl(222, 54%, 86%)',
            '300': 'hsl(222, 54%, 76%)',
            '400': 'hsl(222, 54%, 64%)',
            '500': 'hsl(222, 54%, 50%)',
            '600': 'hsl(222, 54%, 40%)',
            '700': 'hsl(222, 54%, 32%)',
            '800': 'hsl(222, 54%, 24%)',
            '900': 'hsl(222, 54%, 16%)',
            '950': 'hsl(222, 54%, 10%)',
            DEFAULT: '#3860be'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#000000',
        'neutral-200': '#696969',
        'neutral-300': '#555555',
        'neutral-400': '#aaaaaa',
        'neutral-500': '#c8c8c8',
        'neutral-600': '#d8d8d8',
        'neutral-700': '#111111',
        'neutral-800': '#808080',
        'neutral-900': '#2d2d2d',
        background: '#6437ff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Canva Sans-65f8d9fc23ecf321',
            'sans-serif'
        ],
        heading: [
            'Canva Sans',
            'sans-serif'
        ],
        font2: [
            'Arial',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: 'normal'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '22px'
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
                lineHeight: '24px'
            }
        ],
        '21': [
            '21px',
            {
                lineHeight: '31.5px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '26.4px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '40px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '70.4px'
            }
        ],
        '19.2': [
            '19.2px',
            {
                lineHeight: '24.96px'
            }
        ],
        '14.4': [
            '14.4px',
            {
                lineHeight: '38px',
                letterSpacing: '0.144px'
            }
        ],
        '13.6': [
            '13.6px',
            {
                lineHeight: 'normal'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ],
        '13.008': [
            '13.008px',
            {
                lineHeight: '19.512px'
            }
        ],
        '12.992': [
            '12.992px',
            {
                lineHeight: '19.488px'
            }
        ],
        '12.8': [
            '12.8px',
            {
                lineHeight: 'normal'
            }
        ]
    },
    spacing: {
        '10': '20px',
        '15': '30px',
        '20': '40px',
        '31': '62px',
        '40': '80px',
        '50': '100px',
        '1px': '1px',
        '23px': '23px'
    },
    borderRadius: {
        xs: '1px',
        lg: '14px',
        xl: '24px',
        full: '100px'
    },
    boxShadow: {
        md: 'rgba(0, 0, 0, 0.2) 0px 4px 8px 0px',
        lg: 'rgba(0, 0, 0, 0.2) 0px 0px 18px 0px',
        xl: 'rgba(0, 0, 0, 0.2) 0px -3px 102px 28px'
    },
    screens: {
        '400px': '400px',
        sm: '426px',
        md: '769px',
        '890px': '890px',
        '897px': '897px',
        '900px': '900px',
        lg: '1024px',
        xl: '1280px'
    },
    transitionDuration: {
        '90': '0.09s',
        '100': '0.1s',
        '180': '0.18s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '600': '0.6s',
        '680': '0.68s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0.22, 1, 0.36, 1)'
    },
    container: {
        center: true,
        padding: '40px'
    },
    maxWidth: {
        container: '1280px'
    }
},
  },
};
