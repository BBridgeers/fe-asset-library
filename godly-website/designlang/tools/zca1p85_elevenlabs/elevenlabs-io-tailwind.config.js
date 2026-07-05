/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(30, 17%, 97%)',
            '100': 'hsl(30, 17%, 94%)',
            '200': 'hsl(30, 17%, 86%)',
            '300': 'hsl(30, 17%, 76%)',
            '400': 'hsl(30, 17%, 64%)',
            '500': 'hsl(30, 17%, 50%)',
            '600': 'hsl(30, 17%, 40%)',
            '700': 'hsl(30, 17%, 32%)',
            '800': 'hsl(30, 17%, 24%)',
            '900': 'hsl(30, 17%, 16%)',
            '950': 'hsl(30, 17%, 10%)',
            DEFAULT: '#f5f3f1'
        },
        secondary: {
            '50': 'hsl(16, 100%, 97%)',
            '100': 'hsl(16, 100%, 94%)',
            '200': 'hsl(16, 100%, 86%)',
            '300': 'hsl(16, 100%, 76%)',
            '400': 'hsl(16, 100%, 64%)',
            '500': 'hsl(16, 100%, 50%)',
            '600': 'hsl(16, 100%, 40%)',
            '700': 'hsl(16, 100%, 32%)',
            '800': 'hsl(16, 100%, 24%)',
            '900': 'hsl(16, 100%, 16%)',
            '950': 'hsl(16, 100%, 10%)',
            DEFAULT: '#ff4704'
        },
        accent: {
            '50': 'hsl(224, 100%, 97%)',
            '100': 'hsl(224, 100%, 94%)',
            '200': 'hsl(224, 100%, 86%)',
            '300': 'hsl(224, 100%, 76%)',
            '400': 'hsl(224, 100%, 64%)',
            '500': 'hsl(224, 100%, 50%)',
            '600': 'hsl(224, 100%, 40%)',
            '700': 'hsl(224, 100%, 32%)',
            '800': 'hsl(224, 100%, 24%)',
            '900': 'hsl(224, 100%, 16%)',
            '950': 'hsl(224, 100%, 10%)',
            DEFAULT: '#0447ff'
        },
        'neutral-50': '#e5e5e5',
        'neutral-100': '#000000',
        'neutral-200': '#ffffff',
        'neutral-300': '#777169',
        'neutral-400': '#44403b',
        'neutral-500': '#a59f97',
        'neutral-600': '#59544f',
        background: '#fdfcfc',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Inter',
            'sans-serif'
        ],
        body: [
            'Geist Mono',
            'sans-serif'
        ],
        font2: [
            'Waldenburg',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '16px'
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
                lineHeight: '18px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '20px'
            }
        ],
        '15': [
            '15px',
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
                lineHeight: '28.8px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '27px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '36px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '42px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '52px',
                letterSpacing: '-0.96px'
            }
        ]
    },
    spacing: {
        '18': '36px',
        '20': '40px',
        '26': '52px',
        '28': '56px',
        '32': '64px',
        '36': '72px',
        '48': '96px',
        '52': '104px',
        '60': '120px',
        '66': '132px',
        '77': '154px',
        '80': '160px',
        '112': '224px',
        '119': '238px',
        '126': '252px',
        '146': '292px',
        '200': '400px',
        '1px': '1px',
        '47px': '47px',
        '125px': '125px',
        '191px': '191px',
        '355px': '355px',
        '463px': '463px',
        '499px': '499px'
    },
    borderRadius: {
        xs: '2px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        full: '9999px'
    },
    boxShadow: {
        sm: 'rgb(255, 255, 255) 0px 0px 0px 0px inset, rgba(0, 0, 0, 0.1) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px',
        xs: 'rgba(0, 0, 0, 0.4) 0px 0px 1.143px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px',
        lg: 'rgba(78, 50, 23, 0.04) 0px 6px 16px 0px'
    },
    screens: {
        '0px': '0px',
        xs: '365px',
        '400px': '400px',
        sm: '640px',
        md: '768px',
        '848px': '848px',
        lg: '1024px',
        xl: '1280px',
        '1440px': '1440px',
        '2xl': '1536px',
        '1920px': '1920px'
    },
    transitionDuration: {
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '360': '0.36s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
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
