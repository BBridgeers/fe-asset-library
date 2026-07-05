/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(126, 100%, 97%)',
            '100': 'hsl(126, 100%, 94%)',
            '200': 'hsl(126, 100%, 86%)',
            '300': 'hsl(126, 100%, 76%)',
            '400': 'hsl(126, 100%, 64%)',
            '500': 'hsl(126, 100%, 50%)',
            '600': 'hsl(126, 100%, 40%)',
            '700': 'hsl(126, 100%, 32%)',
            '800': 'hsl(126, 100%, 24%)',
            '900': 'hsl(126, 100%, 16%)',
            '950': 'hsl(126, 100%, 10%)',
            DEFAULT: '#82ff8f'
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
            DEFAULT: '#ff7a7a'
        },
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#bfbfbf',
        'neutral-300': '#999999',
        'neutral-400': '#8c8c8c',
        'neutral-500': '#444444',
        'neutral-600': '#f0f0f0',
        'neutral-700': '#121212',
        'neutral-800': '#575757',
        'neutral-900': '#1c1c1c',
        background: '#000000',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Inter',
            'sans-serif'
        ],
        body: [
            'Inter Medium',
            'sans-serif'
        ],
        heading: [
            'Inter-Black',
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
        '11': [
            '11px',
            {
                lineHeight: '6.82px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: 'normal'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '22.4px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '17': [
            '17px',
            {
                lineHeight: '20.4px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '28.8px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '32px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '33.6px',
                letterSpacing: '-0.5px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '67.2px'
            }
        ],
        '72': [
            '72px',
            {
                lineHeight: '86.4px'
            }
        ],
        '15.1': [
            '15.1px',
            {
                lineHeight: '22.65px'
            }
        ]
    },
    spacing: {
        '7': '28px',
        '10': '40px',
        '14': '56px',
        '15': '60px',
        '18': '72px',
        '20': '80px',
        '23': '92px',
        '25': '100px',
        '30': '120px',
        '35': '140px',
        '50': '200px',
        '1px': '1px',
        '23px': '23px'
    },
    borderRadius: {
        xs: '1px',
        sm: '4px',
        md: '10px',
        lg: '14px',
        xl: '20px',
        full: '99px'
    },
    boxShadow: {
        sm: 'rgb(1, 68, 6) 0px -1px 3.5px 0px inset, rgb(13, 252, 33) 0px -1px 0.75px 0px inset, rgb(154, 255, 172) 0px 1px 1.5px 0px inset, rgb(38, 255, 0) 0px 0px 9px 0px'
    },
    screens: {
        md: '810px'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '920px'
    }
},
  },
};
