/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(161, 46%, 97%)',
            '100': 'hsl(161, 46%, 94%)',
            '200': 'hsl(161, 46%, 86%)',
            '300': 'hsl(161, 46%, 76%)',
            '400': 'hsl(161, 46%, 64%)',
            '500': 'hsl(161, 46%, 50%)',
            '600': 'hsl(161, 46%, 40%)',
            '700': 'hsl(161, 46%, 32%)',
            '800': 'hsl(161, 46%, 24%)',
            '900': 'hsl(161, 46%, 16%)',
            '950': 'hsl(161, 46%, 10%)',
            DEFAULT: '#dcf2eb'
        },
        secondary: {
            '50': 'hsl(180, 13%, 97%)',
            '100': 'hsl(180, 13%, 94%)',
            '200': 'hsl(180, 13%, 86%)',
            '300': 'hsl(180, 13%, 76%)',
            '400': 'hsl(180, 13%, 64%)',
            '500': 'hsl(180, 13%, 50%)',
            '600': 'hsl(180, 13%, 40%)',
            '700': 'hsl(180, 13%, 32%)',
            '800': 'hsl(180, 13%, 24%)',
            '900': 'hsl(180, 13%, 16%)',
            '950': 'hsl(180, 13%, 10%)',
            DEFAULT: '#181f1f'
        },
        accent: {
            '50': 'hsl(183, 24%, 97%)',
            '100': 'hsl(183, 24%, 94%)',
            '200': 'hsl(183, 24%, 86%)',
            '300': 'hsl(183, 24%, 76%)',
            '400': 'hsl(183, 24%, 64%)',
            '500': 'hsl(183, 24%, 50%)',
            '600': 'hsl(183, 24%, 40%)',
            '700': 'hsl(183, 24%, 32%)',
            '800': 'hsl(183, 24%, 24%)',
            '900': 'hsl(183, 24%, 16%)',
            '950': 'hsl(183, 24%, 10%)',
            DEFAULT: '#1f3233'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#000000',
        'neutral-200': '#374151',
        'neutral-300': '#d1d5db',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'ABCDiatype-Regular',
            'sans-serif'
        ],
        heading: [
            'ABCDiatypeExpanded-Bold',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '12px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '24px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '17.5px'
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
                lineHeight: '21.6px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '24px'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: '30px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '48px',
                letterSpacing: '-0.4px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '67.2px'
            }
        ],
        '78': [
            '78px',
            {
                lineHeight: '89.7px',
                letterSpacing: '-0.78px'
            }
        ],
        '82': [
            '82px',
            {
                lineHeight: '90.2px',
                letterSpacing: '-1.64px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '16': '32px',
        '24': '48px',
        '40': '80px',
        '48': '96px',
        '56': '112px',
        '60': '120px',
        '63': '126px',
        '90': '180px',
        '100': '200px',
        '120': '240px',
        '160': '320px',
        '200': '400px',
        '41px': '41px',
        '157px': '157px',
        '229px': '229px'
    },
    borderRadius: {
        sm: '4px',
        full: '9999px'
    },
    screens: {
        sm: '480px',
        md: '769px',
        '900px': '900px',
        '1200px': '1200px',
        xl: '1280px',
        '1400px': '1400px',
        '1800px': '1800px',
        '2300px': '2300px'
    },
    transitionDuration: {
        '50': '0.05s',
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
        container: '1216px'
    }
},
  },
};
