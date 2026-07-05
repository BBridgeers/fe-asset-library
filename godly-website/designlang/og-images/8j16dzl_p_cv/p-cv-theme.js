// React Theme — extracted from https://p.cv/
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
    body: string;
 *   };
 *   fontSizes: {
    '16': string;
 *   };
 *   space: {
    '3': string;
 *   };
 *   radii: {
    xs: string;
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
    "background": "#cccccf",
    "foreground": "#36363e",
    "neutral50": "#36363e",
    "neutral100": "#cccccf"
  },
  "fonts": {
    "body": "'iaWriter', sans-serif"
  },
  "fontSizes": {
    "16": "16px"
  },
  "space": {
    "3": "3px"
  },
  "radii": {
    "xs": "2px"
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
      "default": "#cccccf",
      "paper": "#cccccf"
    },
    "text": {
      "primary": "#36363e"
    }
  },
  "typography": {
    "fontFamily": "'iaWriter', sans-serif",
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 2
  },
  "shadows": []
};

export default theme;
