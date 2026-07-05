/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#36363e',
        'neutral-100': '#cccccf',
        background: '#cccccf',
        foreground: '#36363e'
    },
    fontFamily: {
        body: [
            'iaWriter',
            'sans-serif'
        ]
    },
    fontSize: {
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ]
    },
    spacing: {
        '0': '3px'
    },
    borderRadius: {
        xs: '2px'
    }
},
  },
};
