/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(236, 100%, 97%)',
            '100': 'hsl(236, 100%, 94%)',
            '200': 'hsl(236, 100%, 86%)',
            '300': 'hsl(236, 100%, 76%)',
            '400': 'hsl(236, 100%, 64%)',
            '500': 'hsl(236, 100%, 50%)',
            '600': 'hsl(236, 100%, 40%)',
            '700': 'hsl(236, 100%, 32%)',
            '800': 'hsl(236, 100%, 24%)',
            '900': 'hsl(236, 100%, 16%)',
            '950': 'hsl(236, 100%, 10%)',
            DEFAULT: '#00075f'
        },
        'neutral-50': '#000000',
        'neutral-100': '#333333',
        'neutral-200': '#ffffff',
        'neutral-300': '#696969',
        'neutral-400': '#dedede',
        'neutral-500': '#ededed',
        'neutral-600': '#999999',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'areal',
            'sans-serif'
        ],
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '14.4': [
            '14.4px',
            {
                lineHeight: '0px'
            }
        ],
        '12.5': [
            '12.5px',
            {
                lineHeight: '0px'
            }
        ]
    },
    spacing: {
        '1': '5px',
        '7': '35px',
        '13': '65px',
        '20': '100px',
        '26': '130px'
    },
    borderRadius: {
        sm: '3px',
        full: '50px'
    },
    transitionDuration: {
        '125': '0.125s',
        '250': '0.25s'
    },
    transitionTimingFunction: {
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '675px'
    }
},
  },
};
