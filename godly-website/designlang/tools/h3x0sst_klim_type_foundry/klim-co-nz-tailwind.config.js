/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(16, 97%, 97%)',
            '100': 'hsl(16, 97%, 94%)',
            '200': 'hsl(16, 97%, 86%)',
            '300': 'hsl(16, 97%, 76%)',
            '400': 'hsl(16, 97%, 64%)',
            '500': 'hsl(16, 97%, 50%)',
            '600': 'hsl(16, 97%, 40%)',
            '700': 'hsl(16, 97%, 32%)',
            '800': 'hsl(16, 97%, 24%)',
            '900': 'hsl(16, 97%, 16%)',
            '950': 'hsl(16, 97%, 10%)',
            DEFAULT: '#d33c03'
        },
        secondary: {
            '50': 'hsl(202, 89%, 97%)',
            '100': 'hsl(202, 89%, 94%)',
            '200': 'hsl(202, 89%, 86%)',
            '300': 'hsl(202, 89%, 76%)',
            '400': 'hsl(202, 89%, 64%)',
            '500': 'hsl(202, 89%, 50%)',
            '600': 'hsl(202, 89%, 40%)',
            '700': 'hsl(202, 89%, 32%)',
            '800': 'hsl(202, 89%, 24%)',
            '900': 'hsl(202, 89%, 16%)',
            '950': 'hsl(202, 89%, 10%)',
            DEFAULT: '#24a7f2'
        },
        accent: {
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
            DEFAULT: '#0000ff'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#8d8d8d',
        'neutral-200': '#555555',
        'neutral-300': '#7f7f7f',
        'neutral-400': '#000000',
        'neutral-500': '#1c1c1c',
        'neutral-600': '#646464',
        'neutral-700': '#353535',
        'neutral-800': '#cecece',
        background: '#000000',
        foreground: '#ffffff'
    },
    fontFamily: {
        sans: [
            'SOEHNE',
            'sans-serif'
        ],
        body: [
            'SOEHNE_IKON',
            'sans-serif'
        ]
    },
    fontSize: {
        '1': [
            '1px',
            {
                lineHeight: '1.5px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '21px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '25': [
            '25px',
            {
                lineHeight: '24.5px'
            }
        ]
    },
    spacing: {
        '1': '2px',
        '10': '20px',
        '15': '30px',
        '61': '122px',
        '200': '400px',
        '61px': '61px'
    },
    borderRadius: {
        xs: '2px'
    },
    screens: {
        sm: '431px'
    },
    transitionDuration: {
        '300': '0.3s'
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
