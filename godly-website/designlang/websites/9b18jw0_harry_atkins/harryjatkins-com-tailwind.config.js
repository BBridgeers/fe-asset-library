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
            '50': 'hsl(358, 100%, 97%)',
            '100': 'hsl(358, 100%, 94%)',
            '200': 'hsl(358, 100%, 86%)',
            '300': 'hsl(358, 100%, 76%)',
            '400': 'hsl(358, 100%, 64%)',
            '500': 'hsl(358, 100%, 50%)',
            '600': 'hsl(358, 100%, 40%)',
            '700': 'hsl(358, 100%, 32%)',
            '800': 'hsl(358, 100%, 24%)',
            '900': 'hsl(358, 100%, 16%)',
            '950': 'hsl(358, 100%, 10%)',
            DEFAULT: '#ffe0e1'
        },
        accent: {
            '50': 'hsl(1, 94%, 97%)',
            '100': 'hsl(1, 94%, 94%)',
            '200': 'hsl(1, 94%, 86%)',
            '300': 'hsl(1, 94%, 76%)',
            '400': 'hsl(1, 94%, 64%)',
            '500': 'hsl(1, 94%, 50%)',
            '600': 'hsl(1, 94%, 40%)',
            '700': 'hsl(1, 94%, 32%)',
            '800': 'hsl(1, 94%, 24%)',
            '900': 'hsl(1, 94%, 16%)',
            '950': 'hsl(1, 94%, 10%)',
            DEFAULT: '#f82e2a'
        },
        'neutral-50': '#292929',
        'neutral-100': '#999999',
        'neutral-200': '#c4c4c4',
        'neutral-300': '#000000',
        'neutral-400': '#f7f7f7',
        'neutral-500': '#ebebeb',
        'neutral-600': '#808080',
        'neutral-700': '#afb2c0',
        'neutral-800': '#1b1c28',
        'neutral-900': '#171717',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Times New Roman',
            'sans-serif'
        ]
    },
    fontSize: {
        '8': [
            '8px',
            {
                lineHeight: '12px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '12px',
                letterSpacing: '-0.28px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '15.96px',
                letterSpacing: '-0.28px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ]
    },
    spacing: {
        '2': '8px',
        '8': '32px',
        '30': '120px',
        '21px': '21px',
        '221px': '221px'
    },
    borderRadius: {
        md: '6px',
        full: '100px'
    },
    transitionDuration: {
        '60': '0.06s',
        '120': '0.12s',
        '180': '0.18s',
        '200': '0.2s',
        '240': '0.24s',
        '300': '0.3s',
        '360': '0.36s',
        '400': '0.4s',
        '420': '0.42s',
        '480': '0.48s',
        '800': '0.8s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.83, 0, 0.17, 1)'
    }
},
  },
};
