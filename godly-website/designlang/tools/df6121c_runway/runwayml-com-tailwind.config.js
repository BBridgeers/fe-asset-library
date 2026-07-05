/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(212, 100%, 97%)',
            '100': 'hsl(212, 100%, 94%)',
            '200': 'hsl(212, 100%, 86%)',
            '300': 'hsl(212, 100%, 76%)',
            '400': 'hsl(212, 100%, 64%)',
            '500': 'hsl(212, 100%, 50%)',
            '600': 'hsl(212, 100%, 40%)',
            '700': 'hsl(212, 100%, 32%)',
            '800': 'hsl(212, 100%, 24%)',
            '900': 'hsl(212, 100%, 16%)',
            '950': 'hsl(212, 100%, 10%)',
            DEFAULT: '#9ecbff'
        },
        secondary: {
            '50': 'hsl(354, 92%, 97%)',
            '100': 'hsl(354, 92%, 94%)',
            '200': 'hsl(354, 92%, 86%)',
            '300': 'hsl(354, 92%, 76%)',
            '400': 'hsl(354, 92%, 64%)',
            '500': 'hsl(354, 92%, 50%)',
            '600': 'hsl(354, 92%, 40%)',
            '700': 'hsl(354, 92%, 32%)',
            '800': 'hsl(354, 92%, 24%)',
            '900': 'hsl(354, 92%, 16%)',
            '950': 'hsl(354, 92%, 10%)',
            DEFAULT: '#f97583'
        },
        accent: {
            '50': 'hsl(214, 26%, 97%)',
            '100': 'hsl(214, 26%, 94%)',
            '200': 'hsl(214, 26%, 86%)',
            '300': 'hsl(214, 26%, 76%)',
            '400': 'hsl(214, 26%, 64%)',
            '500': 'hsl(214, 26%, 50%)',
            '600': 'hsl(214, 26%, 40%)',
            '700': 'hsl(214, 26%, 32%)',
            '800': 'hsl(214, 26%, 24%)',
            '900': 'hsl(214, 26%, 16%)',
            '950': 'hsl(214, 26%, 10%)',
            DEFAULT: '#eef1f5'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#e5e7eb',
        'neutral-200': '#404040',
        'neutral-300': '#000000',
        'neutral-400': '#0c0c0c',
        'neutral-500': '#1a1a1a',
        'neutral-600': '#dcdcdc',
        'neutral-700': '#999999',
        'neutral-800': '#666e7a',
        'neutral-900': '#303030',
        background: '#ffffff',
        foreground: '#404040'
    },
    fontFamily: {
        sans: [
            'abcNormal',
            'sans-serif'
        ],
        heading: [
            'Roboto',
            'sans-serif'
        ],
        body: [
            'Arial',
            'sans-serif'
        ],
        font3: [
            'helvetica neue',
            'sans-serif'
        ]
    },
    fontSize: {
        '12': [
            '12px',
            {
                lineHeight: '17px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '15.6px'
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
                lineHeight: '0px'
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
                lineHeight: '25px',
                letterSpacing: '-0.5px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '30px',
                letterSpacing: '-0.24px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '45px',
                letterSpacing: '-0.9px'
            }
        ],
        '44': [
            '44px',
            {
                lineHeight: '46.2px',
                letterSpacing: '-1.1px'
            }
        ],
        '64': [
            '64px',
            {
                lineHeight: '67.2px',
                letterSpacing: '-1.6px'
            }
        ],
        '84': [
            '84px',
            {
                lineHeight: '84px',
                letterSpacing: '-3.36px'
            }
        ],
        '124': [
            '124px',
            {
                lineHeight: '117.8px',
                letterSpacing: '-3.72px'
            }
        ],
        '16.38': [
            '16.38px',
            {
                lineHeight: '22.932px'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ],
        '11.2': [
            '11.2px',
            {
                lineHeight: '40px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '16': '32px',
        '20': '40px',
        '22': '44px',
        '28': '56px',
        '32': '64px',
        '36': '72px',
        '48': '96px',
        '50': '100px',
        '54': '108px',
        '56': '112px',
        '64': '128px',
        '88': '176px',
        '100': '200px',
        '104': '208px',
        '112': '224px',
        '118': '236px',
        '149px': '149px'
    },
    borderRadius: {
        sm: '3px',
        md: '10px',
        xl: '20px',
        full: '9999px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.2) 0px 0px 4px 0px',
        xs: 'rgba(0, 0, 0, 0) 1px 1px 1px 0px'
    },
    screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        '1200px': '1200px',
        xl: '1280px',
        '2xl': '1600px'
    },
    transitionDuration: {
        '0': '0s',
        '100': '0.1s',
        '150': '0.15s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s',
        '1000': '1s',
        '9000': '9s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0, 0, 0.2, 1)',
        default: 'ease',
        linear: 'linear'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1800px'
    }
},
  },
};
