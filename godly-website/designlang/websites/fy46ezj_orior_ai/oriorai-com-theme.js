// React Theme — extracted from https://www.oriorai.com/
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
    '14': string;
    '16': string;
    '18': string;
    '20': string;
    '48': string;
    '58.88': string;
 *   };
 *   space: {
    '6': string;
    '96': string;
    '112': string;
    '144': string;
    '160': string;
    '192': string;
 *   };
 *   radii: {
    lg: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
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
    "background": "#f7f6f3",
    "foreground": "#ffffff",
    "neutral50": "#ffffff",
    "neutral100": "#f5f5f2",
    "neutral200": "#000000"
  },
  "fonts": {
    "body": "'Geist', sans-serif"
  },
  "fontSizes": {
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "48": "48px",
    "58.88": "58.88px"
  },
  "space": {
    "6": "6px",
    "96": "96px",
    "112": "112px",
    "144": "144px",
    "160": "160px",
    "192": "192px"
  },
  "radii": {
    "lg": "14px",
    "full": "32px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.08) 0px 20px 25px -5px, oklab(0 0 0 / 0.08) 0px 8px 10px -6px"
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
    "background": {
      "default": "#f7f6f3",
      "paper": "#000000"
    },
    "text": {
      "primary": "#ffffff",
      "secondary": "#f5f5f2"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "48px",
      "fontWeight": "600",
      "lineHeight": "50.4px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "500",
      "lineHeight": "28px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body2": {
      "fontSize": "14px",
      "fontWeight": "500",
      "lineHeight": "20px"
    }
  },
  "shape": {
    "borderRadius": 14
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.06) 0px 10px 15px -3px, oklab(0 0 0 / 0.06) 0px 4px 6px -4px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.08) 0px 20px 25px -5px, oklab(0 0 0 / 0.08) 0px 8px 10px -6px"
  ]
};

export default theme;
