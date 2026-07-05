// React Theme — extracted from https://www.silosilosilo.com/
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '0': string;
    '10': string;
    '16': string;
    '24': string;
    '40': string;
    '48': string;
    '56': string;
    '64': string;
    '96': string;
    '7.68': string;
 *   };
 *   space: {
    '4': string;
    '80': string;
    '100': string;
    '192': string;
    '373': string;
    '392': string;
    '403': string;
    '420': string;
 *   };
 *   radii: {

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
    "neutral100": "#666666",
    "neutral200": "#ffffff",
    "neutral300": "#707070",
    "neutral400": "#362e3d",
    "neutral500": "#222222",
    "neutral600": "#5b5b5b"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "0": "0px",
    "10": "10px",
    "16": "16px",
    "24": "24px",
    "40": "40px",
    "48": "48px",
    "56": "56px",
    "64": "64px",
    "96": "96px",
    "7.68": "7.68px"
  },
  "space": {
    "4": "4px",
    "80": "80px",
    "100": "100px",
    "192": "192px",
    "373": "373px",
    "392": "392px",
    "403": "403px",
    "420": "420px"
  },
  "radii": {},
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
      "paper": "#616161"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'Kantumruy Pro Variable', sans-serif",
    "h1": {
      "fontSize": "40px",
      "fontWeight": "400",
      "lineHeight": "48px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "36px"
    }
  },
  "shape": {},
  "shadows": []
};

export default theme;
