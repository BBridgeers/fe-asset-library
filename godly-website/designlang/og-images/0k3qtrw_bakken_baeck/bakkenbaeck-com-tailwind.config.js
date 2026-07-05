/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(51, 100%, 97%)',
            '100': 'hsl(51, 100%, 94%)',
            '200': 'hsl(51, 100%, 86%)',
            '300': 'hsl(51, 100%, 76%)',
            '400': 'hsl(51, 100%, 64%)',
            '500': 'hsl(51, 100%, 50%)',
            '600': 'hsl(51, 100%, 40%)',
            '700': 'hsl(51, 100%, 32%)',
            '800': 'hsl(51, 100%, 24%)',
            '900': 'hsl(51, 100%, 16%)',
            '950': 'hsl(51, 100%, 10%)',
            DEFAULT: '#fff9d7'
        },
        secondary: {
            '50': 'hsl(214, 57%, 97%)',
            '100': 'hsl(214, 57%, 94%)',
            '200': 'hsl(214, 57%, 86%)',
            '300': 'hsl(214, 57%, 76%)',
            '400': 'hsl(214, 57%, 64%)',
            '500': 'hsl(214, 57%, 50%)',
            '600': 'hsl(214, 57%, 40%)',
            '700': 'hsl(214, 57%, 32%)',
            '800': 'hsl(214, 57%, 24%)',
            '900': 'hsl(214, 57%, 16%)',
            '950': 'hsl(214, 57%, 10%)',
            DEFAULT: '#c9daf0'
        },
        'neutral-50': '#fafafa',
        'neutral-100': '#121212',
        'neutral-200': '#000000',
        'neutral-300': '#2d2d2d',
        'neutral-400': '#d8d8d8',
        'neutral-500': '#43385b',
        'neutral-600': '#a6a6a6',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'bbSans',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: '12px',
                letterSpacing: '-0.06px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '14px',
                letterSpacing: '-0.07px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '24px',
                letterSpacing: '-0.1px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '38.4px',
                letterSpacing: '-0.64px'
            }
        ],
        '50': [
            '50px',
            {
                lineHeight: '55px',
                letterSpacing: '-1px'
            }
        ]
    },
    spacing: {
        '1': '4px',
        '6': '24px',
        '12': '48px',
        '14': '56px'
    },
    borderRadius: {
        sm: '4px'
    },
    transitionDuration: {
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s',
        '600': '0.6s',
        '800': '0.8s',
        '1000': '1s',
        '1200': '1.2s'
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
