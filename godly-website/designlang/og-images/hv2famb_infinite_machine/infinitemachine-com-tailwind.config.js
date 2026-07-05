/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(2, 61%, 97%)',
            '100': 'hsl(2, 61%, 94%)',
            '200': 'hsl(2, 61%, 86%)',
            '300': 'hsl(2, 61%, 76%)',
            '400': 'hsl(2, 61%, 64%)',
            '500': 'hsl(2, 61%, 50%)',
            '600': 'hsl(2, 61%, 40%)',
            '700': 'hsl(2, 61%, 32%)',
            '800': 'hsl(2, 61%, 24%)',
            '900': 'hsl(2, 61%, 16%)',
            '950': 'hsl(2, 61%, 10%)',
            DEFAULT: '#cc3732'
        },
        secondary: {
            '50': 'hsl(133, 100%, 97%)',
            '100': 'hsl(133, 100%, 94%)',
            '200': 'hsl(133, 100%, 86%)',
            '300': 'hsl(133, 100%, 76%)',
            '400': 'hsl(133, 100%, 64%)',
            '500': 'hsl(133, 100%, 50%)',
            '600': 'hsl(133, 100%, 40%)',
            '700': 'hsl(133, 100%, 32%)',
            '800': 'hsl(133, 100%, 24%)',
            '900': 'hsl(133, 100%, 16%)',
            '950': 'hsl(133, 100%, 10%)',
            DEFAULT: '#00ff38'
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
            DEFAULT: '#ffdede'
        },
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#0d0d0d',
        'neutral-300': '#9ca3b0',
        'neutral-400': '#e5e7eb',
        'neutral-500': '#3c3e44',
        'neutral-600': '#6b7280',
        'neutral-700': '#6a6a6a',
        'neutral-800': '#1a1a1a',
        'neutral-900': '#959699',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Helvetica Now Display',
            'sans-serif'
        ],
        heading: [
            'Cal Sans',
            'sans-serif'
        ]
    },
    fontSize: {
        '13': [
            '13px',
            {
                lineHeight: '19.5px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '22.5px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: 'normal',
                letterSpacing: '1.08px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '33px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '36px'
            }
        ],
        '26': [
            '26px',
            {
                lineHeight: '26px'
            }
        ],
        '58': [
            '58px',
            {
                lineHeight: '58px',
                letterSpacing: '-0.58px'
            }
        ],
        '29.7194': [
            '29.7194px',
            {
                lineHeight: '29.7194px'
            }
        ],
        '24.147': [
            '24.147px',
            {
                lineHeight: '36.2205px'
            }
        ],
        '22.2895': [
            '22.2895px',
            {
                lineHeight: '25.8559px'
            }
        ],
        '18.5746': [
            '18.5746px',
            {
                lineHeight: '22.2895px'
            }
        ],
        '16.7171': [
            '16.7171px',
            {
                lineHeight: '20.0606px'
            }
        ],
        '14.8597': [
            '14.8597px',
            {
                lineHeight: '22.2895px'
            }
        ],
        '13.0022': [
            '13.0022px',
            {
                lineHeight: '18.2031px'
            }
        ],
        '12.0735': [
            '12.0735px',
            {
                lineHeight: '16.0577px'
            }
        ]
    },
    spacing: {
        '10': '40px',
        '11': '44px',
        '13': '52px',
        '14': '56px',
        '18': '72px',
        '20': '80px',
        '25': '100px',
        '1px': '1px',
        '37px': '37px',
        '59px': '59px',
        '89px': '89px',
        '115px': '115px'
    },
    borderRadius: {
        xs: '1px',
        md: '6px',
        xl: '19px',
        full: '999px'
    },
    boxShadow: {
        sm: 'rgba(229, 229, 229, 0) 0px 0px 0px 0px',
        xs: 'rgba(229, 229, 229, 0) 0px 1px 0px 0px',
        md: 'rgba(0, 0, 0, 0.08) 0px 2px 12px 0px'
    },
    screens: {
        md: '768px'
    },
    transitionDuration: {
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '450': '0.45s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)',
        linear: 'linear'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '390.067px'
    }
},
  },
};
