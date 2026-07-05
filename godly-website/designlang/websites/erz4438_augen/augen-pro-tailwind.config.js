/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(210, 100%, 97%)',
            '100': 'hsl(210, 100%, 94%)',
            '200': 'hsl(210, 100%, 86%)',
            '300': 'hsl(210, 100%, 76%)',
            '400': 'hsl(210, 100%, 64%)',
            '500': 'hsl(210, 100%, 50%)',
            '600': 'hsl(210, 100%, 40%)',
            '700': 'hsl(210, 100%, 32%)',
            '800': 'hsl(210, 100%, 24%)',
            '900': 'hsl(210, 100%, 16%)',
            '950': 'hsl(210, 100%, 10%)',
            DEFAULT: '#0071e3'
        },
        'neutral-50': '#0f1012',
        'neutral-100': '#f2f2f4',
        'neutral-200': '#000000',
        'neutral-300': '#5e5e5e',
        'neutral-400': '#ffffff',
        'neutral-500': '#787878',
        'neutral-600': '#1d1e20',
        background: '#efefef',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'PP Neue Montreal',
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
        '12': [
            '12px',
            {
                lineHeight: '14.4px',
                letterSpacing: '-0.24px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '16.8px',
                letterSpacing: '-0.28px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '19.2px',
                letterSpacing: '-0.32px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '21.6px',
                letterSpacing: '-0.36px'
            }
        ],
        '25': [
            '25px',
            {
                lineHeight: '30px',
                letterSpacing: '-0.5px'
            }
        ],
        '35': [
            '35px',
            {
                lineHeight: '42px',
                letterSpacing: '-0.7px'
            }
        ],
        '124.444': [
            '124.444px',
            {
                lineHeight: '149.333px',
                letterSpacing: '0.995556px'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ]
    },
    spacing: {
        '10': '20px',
        '17': '34px',
        '21': '42px',
        '30': '60px',
        '36': '72px',
        '38': '76px',
        '41': '82px',
        '47': '94px',
        '49': '98px',
        '52': '104px',
        '58': '116px',
        '62': '124px',
        '64': '128px',
        '98': '196px',
        '1px': '1px',
        '25px': '25px',
        '57px': '57px',
        '65px': '65px',
        '107px': '107px',
        '133px': '133px',
        '151px': '151px',
        '429px': '429px'
    },
    borderRadius: {
        xs: '2px',
        md: '10px',
        full: '94px'
    },
    screens: {
        '834px': '834px',
        lg: '1024px',
        '1440px': '1440px'
    },
    transitionDuration: {
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '600': '0.6s'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '711.111px'
    }
},
  },
};
