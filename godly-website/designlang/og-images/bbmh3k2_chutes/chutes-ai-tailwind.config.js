/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(148, 55%, 97%)',
            '100': 'hsl(148, 55%, 94%)',
            '200': 'hsl(148, 55%, 86%)',
            '300': 'hsl(148, 55%, 76%)',
            '400': 'hsl(148, 55%, 64%)',
            '500': 'hsl(148, 55%, 50%)',
            '600': 'hsl(148, 55%, 40%)',
            '700': 'hsl(148, 55%, 32%)',
            '800': 'hsl(148, 55%, 24%)',
            '900': 'hsl(148, 55%, 16%)',
            '950': 'hsl(148, 55%, 10%)',
            DEFAULT: '#63d297'
        },
        secondary: {
            '50': 'hsl(18, 96%, 97%)',
            '100': 'hsl(18, 96%, 94%)',
            '200': 'hsl(18, 96%, 86%)',
            '300': 'hsl(18, 96%, 76%)',
            '400': 'hsl(18, 96%, 64%)',
            '500': 'hsl(18, 96%, 50%)',
            '600': 'hsl(18, 96%, 40%)',
            '700': 'hsl(18, 96%, 32%)',
            '800': 'hsl(18, 96%, 24%)',
            '900': 'hsl(18, 96%, 16%)',
            '950': 'hsl(18, 96%, 10%)',
            DEFAULT: '#fa5d19'
        },
        accent: {
            '50': 'hsl(214, 41%, 97%)',
            '100': 'hsl(214, 41%, 94%)',
            '200': 'hsl(214, 41%, 86%)',
            '300': 'hsl(214, 41%, 76%)',
            '400': 'hsl(214, 41%, 64%)',
            '500': 'hsl(214, 41%, 50%)',
            '600': 'hsl(214, 41%, 40%)',
            '700': 'hsl(214, 41%, 32%)',
            '800': 'hsl(214, 41%, 24%)',
            '900': 'hsl(214, 41%, 16%)',
            '950': 'hsl(214, 41%, 10%)',
            DEFAULT: '#142030'
        },
        'neutral-50': '#f3f4f6',
        'neutral-100': '#9ca3af',
        'neutral-200': '#000000',
        'neutral-300': '#e5e7eb',
        'neutral-400': '#ffffff',
        'neutral-500': '#555d6d',
        'neutral-600': '#374151',
        'neutral-700': '#121212',
        'neutral-800': '#d1d5db',
        'neutral-900': '#4b5563',
        background: '#121212',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Tomato Grotesk',
            'sans-serif'
        ],
        heading: [
            'Lato',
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
                lineHeight: '10px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '17.6px'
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
                lineHeight: '21.125px'
            }
        ],
        '14': [
            '14px',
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
        '18': [
            '18px',
            {
                lineHeight: '28px',
                letterSpacing: '-0.45px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '28px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: 'normal',
                letterSpacing: '0.5px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '36px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '40px',
                letterSpacing: '-0.9px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '48px',
                letterSpacing: '-1.2px'
            }
        ],
        '60': [
            '60px',
            {
                lineHeight: '66px',
                letterSpacing: '-1.5px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '15': '30px',
        '18': '36px',
        '20': '40px',
        '24': '48px',
        '26': '52px',
        '32': '64px',
        '48': '96px',
        '60': '120px',
        '80': '160px',
        '84': '168px',
        '136': '272px'
    },
    borderRadius: {
        xs: '2px',
        md: '9px',
        lg: '15px',
        xl: '24px',
        full: '50px'
    },
    boxShadow: {
        sm: 'rgba(27, 61, 146, 0.08) 0px 2px 6px 0px',
        lg: 'rgba(27, 61, 146, 0.12) 0px 7px 21px 0px',
        xl: 'rgba(236, 72, 153, 0.3) 0px 0px 40px 0px'
    },
    screens: {
        sm: '421px',
        '1921px': '1921px'
    },
    transitionDuration: {
        '0': '0s',
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '500': '0.5s',
        '600': '0.6s',
        '700': '0.7s',
        '800': '0.8s',
        '1000': '1s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 1, 1)',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '32px'
    },
    maxWidth: {
        container: '1280px'
    }
},
  },
};
