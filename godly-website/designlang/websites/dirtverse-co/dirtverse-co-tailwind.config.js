/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(65, 100%, 97%)',
            '100': 'hsl(65, 100%, 94%)',
            '200': 'hsl(65, 100%, 86%)',
            '300': 'hsl(65, 100%, 76%)',
            '400': 'hsl(65, 100%, 64%)',
            '500': 'hsl(65, 100%, 50%)',
            '600': 'hsl(65, 100%, 40%)',
            '700': 'hsl(65, 100%, 32%)',
            '800': 'hsl(65, 100%, 24%)',
            '900': 'hsl(65, 100%, 16%)',
            '950': 'hsl(65, 100%, 10%)',
            DEFAULT: '#ebff00'
        },
        secondary: {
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
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#f2f2ef',
        'neutral-300': '#352e22',
        'neutral-400': '#808080',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        body: [
            'Inter tight Medium',
            'sans-serif'
        ],
        font2: [
            'font Regular',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '10px'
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
                lineHeight: '13px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '19.6px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '15px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '19.8px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '20px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '24px'
            }
        ],
        '29': [
            '29px',
            {
                lineHeight: '26.1px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '40px'
            }
        ],
        '55': [
            '55px',
            {
                lineHeight: '55px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '9': '18px',
        '12': '24px',
        '15': '30px',
        '20': '40px',
        '24': '48px',
        '50': '100px',
        '60': '120px',
        '15px': '15px'
    },
    borderRadius: {
        sm: '3px',
        md: '8px',
        full: '999px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0) 0px 0px 0px 1px inset'
    }
},
  },
};
