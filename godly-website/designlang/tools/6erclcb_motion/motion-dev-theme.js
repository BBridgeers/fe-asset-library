// React Theme — extracted from https://motion.dev
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
    neutral400: string;
    neutral500: string;
    neutral600: string;
    neutral700: string;
    neutral800: string;
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '18': string;
    '20': string;
    '22': string;
    '24': string;
    '40': string;
    '48': string;
    '52': string;
    '230.4': string;
 *   };
 *   space: {
    '1': string;
    '32': string;
    '36': string;
    '40': string;
    '50': string;
    '56': string;
    '64': string;
    '80': string;
    '95': string;
    '110': string;
    '120': string;
    '150': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    full: string;
 *   };
 *   shadows: {
    xl: string;
 *   };
 *   states: {
 *     hover: { opacity: number };
 *     focus: { opacity: number };
 *     active: { opacity: number };
 *     disabled: { opacity: number };
 *   };
 * }
 */

export const theme = {
  "colors": {
    "primary": "#0e1312",
    "secondary": "#ffdb2a",
    "accent": "#ff5f57",
    "background": "#0e1312",
    "foreground": "#000000",
    "neutral50": "#ededec",
    "neutral100": "#1a1a1c",
    "neutral200": "#958d82",
    "neutral300": "#ffffff",
    "neutral400": "#000000",
    "neutral500": "#7c8e86",
    "neutral600": "#6e6a64",
    "neutral700": "#1c1a18",
    "neutral800": "#e0e0de"
  },
  "fonts": {
    "body": "'TASA Orbiter', sans-serif",
    "mono": "'Geist Mono', monospace"
  },
  "fontSizes": {
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "22": "22px",
    "24": "24px",
    "40": "40px",
    "48": "48px",
    "52": "52px",
    "230.4": "230.4px"
  },
  "space": {
    "1": "1px",
    "32": "32px",
    "36": "36px",
    "40": "40px",
    "50": "50px",
    "56": "56px",
    "64": "64px",
    "80": "80px",
    "95": "95px",
    "110": "110px",
    "120": "120px",
    "150": "150px"
  },
  "radii": {
    "sm": "3px",
    "md": "10px",
    "full": "999px"
  },
  "shadows": {
    "xl": "rgba(0, 0, 0, 0.5) 0px 24px 48px -18px, rgba(0, 0, 0, 0.28) 0px 10px 20px -8px"
  },
  "states": {
    "hover": {
      "opacity": 0.08
    },
    "focus": {
      "opacity": 0.12
    },
    "active": {
      "opacity": 0.16
    },
    "disabled": {
      "opacity": 0.38
    }
  }
};

// MUI v5 theme
export const muiTheme = {
  "palette": {
    "primary": {
      "main": "#0e1312",
      "light": "hsl(168, 15%, 21%)",
      "dark": "hsl(168, 15%, 10%)"
    },
    "secondary": {
      "main": "#ffdb2a",
      "light": "hsl(50, 100%, 73%)",
      "dark": "hsl(50, 100%, 43%)"
    },
    "background": {
      "default": "#0e1312",
      "paper": "#ffdb2a"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ededec"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "40px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "700",
      "lineHeight": "26.4px"
    },
    "h3": {
      "fontSize": "22px",
      "fontWeight": "400",
      "lineHeight": "27.5px"
    }
  },
  "shape": {
    "borderRadius": 10
  },
  "shadows": [
    "rgba(0, 0, 0, 0.5) 0px 24px 48px -18px, rgba(0, 0, 0, 0.28) 0px 10px 20px -8px"
  ]
};

export default theme;
