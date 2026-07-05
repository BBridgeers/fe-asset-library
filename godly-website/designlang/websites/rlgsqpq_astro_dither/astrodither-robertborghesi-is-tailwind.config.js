/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#f7f8f9',
        'neutral-100': '#080808',
        background: '#080808',
        foreground: '#f7f8f9'
    },
    fontFamily: {
        sans: [
            'Azeret Mono',
            'sans-serif'
        ]
    },
    fontSize: {
        '11.9467': [
            '11.9467px',
            {
                lineHeight: '17.92px'
            }
        ],
        '10.24': [
            '10.24px',
            {
                lineHeight: '15.36px'
            }
        ],
        '8.53333': [
            '8.53333px',
            {
                lineHeight: '12.8px'
            }
        ]
    },
    spacing: {
        '0': '4px',
        '1': '26px'
    },
    screens: {
        sm: '650px',
        '2001px': '2001px'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '409.6px'
    }
},
  },
};
