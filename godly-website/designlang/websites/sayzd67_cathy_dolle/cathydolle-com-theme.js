// React Theme — extracted from https://www.cathydolle.com/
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '11': string;
    '16': string;
 *   };
 *   space: {
    '7': string;
    '212': string;
    '318': string;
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
    "background": "#000000",
    "foreground": "#000000",
    "neutral50": "#e5e7eb",
    "neutral100": "#000000",
    "neutral200": "#171717",
    "neutral300": "#ffffff"
  },
  "fonts": {
    "body": "'neuemontreal', sans-serif"
  },
  "fontSizes": {
    "11": "11px",
    "16": "16px"
  },
  "space": {
    "7": "7px",
    "212": "212px",
    "318": "318px"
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
      "default": "#000000",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#171717"
    }
  },
  "typography": {
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body2": {
      "fontSize": "11px",
      "fontWeight": "500",
      "lineHeight": "16.5px"
    }
  },
  "shape": {},
  "shadows": []
};

export default theme;
