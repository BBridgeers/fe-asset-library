// React Theme — extracted from https://cash.app/tags/wand
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '13': string;
    '15': string;
    '16': string;
    '20': string;
    '28': string;
    '60': string;
    '13.3333': string;
 *   };
 *   space: {
    '4': string;
    '30': string;
    '36': string;
    '40': string;
    '48': string;
    '53': string;
    '58': string;
    '70': string;
    '80': string;
    '133': string;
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
    "primary": "#00e013",
    "background": "#00e013",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#efefef"
  },
  "fonts": {
    "body": "'Arial', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "13": "13px",
    "15": "15px",
    "16": "16px",
    "20": "20px",
    "28": "28px",
    "60": "60px",
    "13.3333": "13.3333px"
  },
  "space": {
    "4": "4px",
    "30": "30px",
    "36": "36px",
    "40": "40px",
    "48": "48px",
    "53": "53px",
    "58": "58px",
    "70": "70px",
    "80": "80px",
    "133": "133px"
  },
  "radii": {
    "lg": "12px",
    "full": "50px"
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
    "primary": {
      "main": "#00e013",
      "light": "hsl(125, 100%, 59%)",
      "dark": "hsl(125, 100%, 29%)"
    },
    "background": {
      "default": "#00e013",
      "paper": "#00e013"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'Cash Sans', sans-serif",
    "h1": {
      "fontSize": "60px",
      "fontWeight": "400",
      "lineHeight": "60px"
    },
    "h2": {
      "fontSize": "28px",
      "fontWeight": "400",
      "lineHeight": "33.6px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "20px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "13.3333px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 12
  },
  "shadows": []
};

export default theme;
