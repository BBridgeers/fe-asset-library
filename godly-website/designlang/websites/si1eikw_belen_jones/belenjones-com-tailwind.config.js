/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(21, 100%, 97%)',
            '100': 'hsl(21, 100%, 94%)',
            '200': 'hsl(21, 100%, 86%)',
            '300': 'hsl(21, 100%, 76%)',
            '400': 'hsl(21, 100%, 64%)',
            '500': 'hsl(21, 100%, 50%)',
            '600': 'hsl(21, 100%, 40%)',
            '700': 'hsl(21, 100%, 32%)',
            '800': 'hsl(21, 100%, 24%)',
            '900': 'hsl(21, 100%, 16%)',
            '950': 'hsl(21, 100%, 10%)',
            DEFAULT: '#ffc09d'
        },
        secondary: {
            '50': 'hsl(57, 100%, 97%)',
            '100': 'hsl(57, 100%, 94%)',
            '200': 'hsl(57, 100%, 86%)',
            '300': 'hsl(57, 100%, 76%)',
            '400': 'hsl(57, 100%, 64%)',
            '500': 'hsl(57, 100%, 50%)',
            '600': 'hsl(57, 100%, 40%)',
            '700': 'hsl(57, 100%, 32%)',
            '800': 'hsl(57, 100%, 24%)',
            '900': 'hsl(57, 100%, 16%)',
            '950': 'hsl(57, 100%, 10%)',
            DEFAULT: '#fff200'
        },
        accent: {
            '50': 'hsl(342, 51%, 97%)',
            '100': 'hsl(342, 51%, 94%)',
            '200': 'hsl(342, 51%, 86%)',
            '300': 'hsl(342, 51%, 76%)',
            '400': 'hsl(342, 51%, 64%)',
            '500': 'hsl(342, 51%, 50%)',
            '600': 'hsl(342, 51%, 40%)',
            '700': 'hsl(342, 51%, 32%)',
            '800': 'hsl(342, 51%, 24%)',
            '900': 'hsl(342, 51%, 16%)',
            '950': 'hsl(342, 51%, 10%)',
            DEFAULT: '#e8b9c7'
        },
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#a6aca1',
        'neutral-300': '#e5e1e1',
        'neutral-400': '#747272',
        'neutral-500': '#f5f4f2',
        background: '#f5f4f2',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Monument Extended Ultrabold',
            'sans-serif'
        ],
        font3: [
            'Monument Extended Regular',
            'sans-serif'
        ]
    },
    fontSize: {
        '8': [
            '8px',
            {
                lineHeight: '14.4px',
                letterSpacing: '0.4px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '42': [
            '42px',
            {
                lineHeight: '46.2px',
                letterSpacing: '0.84px'
            }
        ],
        '96': [
            '96px',
            {
                lineHeight: '81.6px'
            }
        ],
        '11.2': [
            '11.2px',
            {
                lineHeight: '14.4px',
                letterSpacing: '0.56px'
            }
        ],
        '10.4': [
            '10.4px',
            {
                lineHeight: 'normal',
                letterSpacing: '0.52px'
            }
        ],
        '8.8': [
            '8.8px',
            {
                lineHeight: 'normal',
                letterSpacing: '1.056px'
            }
        ]
    },
    spacing: {
        '3': '6px',
        '11': '22px',
        '16': '32px',
        '20': '40px',
        '30': '60px'
    },
    borderRadius: {
        xl: '20px',
        full: '999px'
    },
    boxShadow: {
        md: 'rgba(0, 0, 0, 0.18) 0px 4px 12px 0px',
        xl: 'rgba(0, 0, 0, 0.12) 0px 8px 48px 0px'
    },
    transitionDuration: {
        '120': '0.12s',
        '200': '0.2s',
        '220': '0.22s',
        '300': '0.3s',
        '600': '0.6s'
    }
},
  },
};
