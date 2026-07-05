/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(49, 100%, 97%)',
            '100': 'hsl(49, 100%, 94%)',
            '200': 'hsl(49, 100%, 86%)',
            '300': 'hsl(49, 100%, 76%)',
            '400': 'hsl(49, 100%, 64%)',
            '500': 'hsl(49, 100%, 50%)',
            '600': 'hsl(49, 100%, 40%)',
            '700': 'hsl(49, 100%, 32%)',
            '800': 'hsl(49, 100%, 24%)',
            '900': 'hsl(49, 100%, 16%)',
            '950': 'hsl(49, 100%, 10%)',
            DEFAULT: '#fff1b5'
        },
        secondary: {
            '50': 'hsl(183, 100%, 97%)',
            '100': 'hsl(183, 100%, 94%)',
            '200': 'hsl(183, 100%, 86%)',
            '300': 'hsl(183, 100%, 76%)',
            '400': 'hsl(183, 100%, 64%)',
            '500': 'hsl(183, 100%, 50%)',
            '600': 'hsl(183, 100%, 40%)',
            '700': 'hsl(183, 100%, 32%)',
            '800': 'hsl(183, 100%, 24%)',
            '900': 'hsl(183, 100%, 16%)',
            '950': 'hsl(183, 100%, 10%)',
            DEFAULT: '#bafbff'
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
            DEFAULT: '#ffcfcf'
        },
        'neutral-50': '#10100e',
        'neutral-100': '#c0c0ab',
        'neutral-200': '#000000',
        'neutral-300': '#30302b',
        'neutral-400': '#ffffe3',
        'neutral-500': '#606055',
        'neutral-600': '#ffffff',
        background: '#ffffe3',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            '_Clash_Display_Variable',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '11.5px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '14px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '14px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '19px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '29px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '72px'
            }
        ],
        '120': [
            '120px',
            {
                lineHeight: '144px'
            }
        ]
    },
    spacing: {
        '8': '40px',
        '12': '60px',
        '15': '75px',
        '20': '100px',
        '1px': '1px'
    },
    borderRadius: {
        full: '9999px'
    },
    screens: {
        lg: '1022px',
        '2079px': '2079px',
        '2159px': '2159px',
        '2200px': '2200px'
    },
    transitionDuration: {
        '150': '0.15s',
        '300': '0.3s'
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
