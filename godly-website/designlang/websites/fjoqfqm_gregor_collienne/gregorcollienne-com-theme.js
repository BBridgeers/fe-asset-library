// React Theme — extracted from https://gregorcollienne.com/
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '32': string;
    '70.4': string;
    '43.52': string;
    '12.8': string;
 *   };
 *   space: {
    '8': string;
    '64': string;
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
    "background": "#f5f3f0",
    "foreground": "#000000",
    "neutral50": "#0c0c0c",
    "neutral100": "#000000",
    "neutral200": "#f5f3f0"
  },
  "fonts": {
    "body": "'Arial', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "32": "32px",
    "70.4": "70.4px",
    "43.52": "43.52px",
    "12.8": "12.8px"
  },
  "space": {
    "8": "8px",
    "64": "64px"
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
      "default": "#f5f3f0",
      "paper": "#f5f3f0"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0c0c0c"
    }
  },
  "typography": {
    "fontFamily": "'Neue Rational', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "800",
      "lineHeight": "32px"
    },
    "body2": {
      "fontSize": "10px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {},
  "shadows": []
};

export default theme;
