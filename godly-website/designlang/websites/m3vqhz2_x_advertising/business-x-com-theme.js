// React Theme — extracted from https://business.x.com/en/advertising
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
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
 *   };
 *   fonts: {
    body: string;
    heading: string;
 *   };
 *   fontSizes: {
    '10': string;
    '11': string;
    '12': string;
    '13': string;
    '16': string;
    '20': string;
    '32': string;
    '48': string;
    '10.2852': string;
    '7.5755': string;
 *   };
 *   space: {
    '1': string;
    '32': string;
    '40': string;
    '48': string;
    '56': string;
    '64': string;
    '80': string;
    '96': string;
    '120': string;
    '191': string;
    '200': string;
    '280': string;
 *   };
 *   radii: {
    lg: string;
    full: string;
 *   };
 *   shadows: {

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
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#999999",
    "neutral300": "#f2f2f2",
    "neutral400": "#d9d9d9",
    "neutral500": "#808080",
    "neutral600": "#262626",
    "neutral700": "#141414"
  },
  "fonts": {
    "body": "'xVF', sans-serif",
    "heading": "'xVFDisplay', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "16": "16px",
    "20": "20px",
    "32": "32px",
    "48": "48px",
    "10.2852": "10.2852px",
    "7.5755": "7.5755px"
  },
  "space": {
    "1": "1px",
    "32": "32px",
    "40": "40px",
    "48": "48px",
    "56": "56px",
    "64": "64px",
    "80": "80px",
    "96": "96px",
    "120": "120px",
    "191": "191px",
    "200": "200px",
    "280": "280px"
  },
  "radii": {
    "lg": "14px",
    "full": "9999px"
  },
  "shadows": {},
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
    "background": {
      "default": "#ffffff",
      "paper": "#f2f2f2"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "32px",
      "fontWeight": "500",
      "lineHeight": "36px",
      "fontFamily": "'xVFDisplay', sans-serif"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "500",
      "lineHeight": "28px",
      "fontFamily": "'xVFDisplay', sans-serif"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body2": {
      "fontSize": "12px",
      "fontWeight": "500",
      "lineHeight": "18px"
    }
  },
  "shape": {
    "borderRadius": 14
  },
  "shadows": []
};

export default theme;
