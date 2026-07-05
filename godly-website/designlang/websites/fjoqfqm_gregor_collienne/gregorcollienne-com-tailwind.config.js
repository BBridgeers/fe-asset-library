/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#0c0c0c',
        'neutral-100': '#000000',
        'neutral-200': '#f5f3f0',
        background: '#f5f3f0',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Arial',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: 'normal'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '32px',
                letterSpacing: '0.64px'
            }
        ],
        '70.4': [
            '70.4px',
            {
                lineHeight: '70.4px',
                letterSpacing: '1.408px'
            }
        ],
        '43.52': [
            '43.52px',
            {
                lineHeight: 'normal',
                letterSpacing: '0.8704px'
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
        '0': '8px',
        '1': '64px'
    },
    screens: {
        md: '769px'
    },
    transitionDuration: {
        '0': '0s',
        '10': '0.01s',
        '15': '0.015s',
        '20': '0.02s',
        '30': '0.03s',
        '40': '0.04s',
        '45': '0.045s',
        '50': '0.05s',
        '60': '0.06s',
        '70': '0.07s',
        '75': '0.075s',
        '80': '0.08s',
        '90': '0.09s',
        '100': '0.1s',
        '105': '0.105s',
        '110': '0.11s',
        '120': '0.12s',
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '490': '0.49s',
        '500': '0.5s',
        '600': '0.6s',
        '700': '0.7s',
        '790': '0.79s',
        '800': '0.8s',
        '810': '0.81s',
        '820': '0.82s',
        '830': '0.83s',
        '890': '0.89s',
        '900': '0.9s',
        '950': '0.95s',
        '1000': '1s',
        '1020': '1.02s',
        '1030': '1.03s',
        '1100': '1.1s',
        '1250': '1.25s',
        '1280': '1.28s',
        '1360': '1.36s',
        '1400': '1.4s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.5, 0, 0.5, 1)'
    }
},
  },
};
