/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(205, 100%, 97%)',
            '100': 'hsl(205, 100%, 94%)',
            '200': 'hsl(205, 100%, 86%)',
            '300': 'hsl(205, 100%, 76%)',
            '400': 'hsl(205, 100%, 64%)',
            '500': 'hsl(205, 100%, 50%)',
            '600': 'hsl(205, 100%, 40%)',
            '700': 'hsl(205, 100%, 32%)',
            '800': 'hsl(205, 100%, 24%)',
            '900': 'hsl(205, 100%, 16%)',
            '950': 'hsl(205, 100%, 10%)',
            DEFAULT: '#2ba6ff'
        },
        secondary: {
            '50': 'hsl(258, 90%, 97%)',
            '100': 'hsl(258, 90%, 94%)',
            '200': 'hsl(258, 90%, 86%)',
            '300': 'hsl(258, 90%, 76%)',
            '400': 'hsl(258, 90%, 64%)',
            '500': 'hsl(258, 90%, 50%)',
            '600': 'hsl(258, 90%, 40%)',
            '700': 'hsl(258, 90%, 32%)',
            '800': 'hsl(258, 90%, 24%)',
            '900': 'hsl(258, 90%, 16%)',
            '950': 'hsl(258, 90%, 10%)',
            DEFAULT: '#8b5cf6'
        },
        accent: {
            '50': 'hsl(210, 97%, 97%)',
            '100': 'hsl(210, 97%, 94%)',
            '200': 'hsl(210, 97%, 86%)',
            '300': 'hsl(210, 97%, 76%)',
            '400': 'hsl(210, 97%, 64%)',
            '500': 'hsl(210, 97%, 50%)',
            '600': 'hsl(210, 97%, 40%)',
            '700': 'hsl(210, 97%, 32%)',
            '800': 'hsl(210, 97%, 24%)',
            '900': 'hsl(210, 97%, 16%)',
            '950': 'hsl(210, 97%, 10%)',
            DEFAULT: '#1488fc'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#e5e7eb',
        'neutral-200': '#111114',
        'neutral-300': '#f3f0f5',
        'neutral-400': '#2c2c30',
        'neutral-500': '#d4d4dd',
        'neutral-600': '#000000',
        background: '#171719',
        foreground: '#ffffff'
    },
    fontFamily: {
        sans: [
            'Inter',
            'sans-serif'
        ],
        heading: [
            'Inter Display',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: '16px'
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
                lineHeight: '27px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '28px'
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
                lineHeight: '32px'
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
        '96': [
            '96px',
            {
                lineHeight: '96px'
            }
        ]
    },
    spacing: {
        '15': '30px',
        '24': '48px',
        '32': '64px',
        '38': '76px',
        '48': '96px',
        '78': '156px',
        '96': '192px',
        '116': '232px',
        '128': '256px',
        '140': '280px',
        '148': '296px',
        '1px': '1px',
        '113px': '113px',
        '315px': '315px'
    },
    borderRadius: {
        sm: '4px',
        md: '7px',
        lg: '16px',
        xl: '24px',
        full: '9999px'
    },
    boxShadow: {
        sm: 'rgb(255, 255, 255) 0px 0px 0px 0px, rgb(23, 23, 23) 0px 0px 0px 6px, rgba(0, 0, 0, 0) 0px 0px 0px 0px',
        xl: 'rgba(17, 114, 226, 0.6) 0px -15px 24.8px 0px'
    },
    screens: {
        md: '768px',
        lg: '1024px',
        '1130px': '1130px',
        xl: '1280px',
        '2xl': '1536px'
    },
    transitionDuration: {
        '150': '0.15s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0, 0, 0.2, 1)',
        linear: 'linear'
    },
    container: {
        center: true,
        padding: '16px'
    },
    maxWidth: {
        container: '650px'
    }
},
  },
};
