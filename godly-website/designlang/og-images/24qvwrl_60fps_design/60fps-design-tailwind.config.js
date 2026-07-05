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
            '50': 'hsl(217, 100%, 97%)',
            '100': 'hsl(217, 100%, 94%)',
            '200': 'hsl(217, 100%, 86%)',
            '300': 'hsl(217, 100%, 76%)',
            '400': 'hsl(217, 100%, 64%)',
            '500': 'hsl(217, 100%, 50%)',
            '600': 'hsl(217, 100%, 40%)',
            '700': 'hsl(217, 100%, 32%)',
            '800': 'hsl(217, 100%, 24%)',
            '900': 'hsl(217, 100%, 16%)',
            '950': 'hsl(217, 100%, 10%)',
            DEFAULT: '#0061fe'
        },
        'neutral-50': '#eeeeee',
        'neutral-100': '#000000',
        'neutral-200': '#5c5c5c',
        'neutral-300': '#ffffff',
        'neutral-400': '#adadad',
        'neutral-500': '#9d968e',
        'neutral-600': '#eaeaea',
        background: '#f5f5f5',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Arial',
            'sans-serif'
        ],
        font2: [
            'Inter',
            'sans-serif'
        ]
    },
    fontSize: {
        '4': [
            '4px',
            {
                lineHeight: '5.6px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: '14px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: 'normal'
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
                lineHeight: '19.6px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '28px'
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
        '15': '30px',
        '40': '80px',
        '73': '146px',
        '100': '200px',
        '164': '328px',
        '3px': '3px'
    },
    borderRadius: {
        sm: '4px',
        md: '10px',
        xl: '20px',
        full: '9999px'
    },
    boxShadow: {
        xs: 'rgba(0, 0, 0, 0) 1px 1px 1px 0px',
        sm: 'rgba(0, 0, 0, 0.2) 0px 0px 4px 0px'
    },
    screens: {
        '2xl': '1563px'
    },
    transitionDuration: {
        '0': '0s',
        '150': '0.15s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '500': '0.5s',
        '9000': '9s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        linear: 'linear',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1088px'
    }
},
  },
};
