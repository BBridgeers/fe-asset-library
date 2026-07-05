// React Theme — extracted from https://astrodither.robertborghesi.is/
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
 *   };
 *   fonts: {
    mono: string;
 *   };
 *   fontSizes: {
    '11.9467': string;
    '10.24': string;
    '8.53333': string;
 *   };
 *   space: {
    '4': string;
    '26': string;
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
    "background": "#080808",
    "foreground": "#f7f8f9",
    "neutral50": "#f7f8f9",
    "neutral100": "#080808"
  },
  "fonts": {
    "mono": "'Azeret Mono', monospace"
  },
  "fontSizes": {
    "11.9467": "11.9467px",
    "10.24": "10.24px",
    "8.53333": "8.53333px"
  },
  "space": {
    "4": "4px",
    "26": "26px"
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
      "default": "#080808",
      "paper": "#080808"
    },
    "text": {
      "primary": "#f7f8f9"
    }
  },
  "typography": {
    "body2": {
      "fontSize": "8.53333px",
      "fontWeight": "400",
      "lineHeight": "12.8px"
    }
  },
  "shape": {},
  "shadows": []
};

export default theme;
