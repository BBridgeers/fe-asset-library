// React Theme — extracted from https://www.grillitype.com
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '16': string;
    '20': string;
    '42.496': string;
 *   };
 *   space: {
    '1': string;
    '9': string;
    '40': string;
    '50': string;
    '109': string;
 *   };
 *   radii: {
    sm: string;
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
    "neutral100": "#8c8c8c",
    "neutral200": "#ffffff",
    "neutral300": "#a0a0a0",
    "neutral400": "#323232"
  },
  "fonts": {
    "body": "'GT-Sectra-Regular', sans-serif"
  },
  "fontSizes": {
    "16": "16px",
    "20": "20px",
    "42.496": "42.496px"
  },
  "space": {
    "1": "1px",
    "9": "9px",
    "40": "40px",
    "50": "50px",
    "109": "109px"
  },
  "radii": {
    "sm": "5px"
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
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#8c8c8c"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "42.496px",
      "fontWeight": "400",
      "lineHeight": "42.496px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "27px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 5
  },
  "shadows": []
};

export default theme;
