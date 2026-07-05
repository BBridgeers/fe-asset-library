// React Theme — extracted from https://pacomepertant.com/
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
    '1': string;
    '14': string;
    '16': string;
    '18': string;
    '24': string;
    '80': string;
    '81.2': string;
 *   };
 *   space: {
    '4': string;
    '14': string;
    '20': string;
    '45': string;
    '490': string;
 *   };
 *   radii: {
    xl: string;
    full: string;
 *   };
 *   shadows: {
    md: string;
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
    "background": "#0a0a0a",
    "foreground": "#fafafa",
    "neutral50": "#fafafa",
    "neutral100": "#0a0a0a"
  },
  "fonts": {
    "body": "'Indivisible', sans-serif"
  },
  "fontSizes": {
    "1": "1px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "24": "24px",
    "80": "80px",
    "81.2": "81.2px"
  },
  "space": {
    "4": "4px",
    "14": "14px",
    "20": "20px",
    "45": "45px",
    "490": "490px"
  },
  "radii": {
    "xl": "24px",
    "full": "100px"
  },
  "shadows": {
    "md": "rgba(0, 0, 0, 0.2) 0px 4px 8px 0px"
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
      "default": "#0a0a0a",
      "paper": "#0a0a0a"
    },
    "text": {
      "primary": "#fafafa",
      "secondary": "#0a0a0a"
    }
  },
  "typography": {
    "fontFamily": "'Indivisible Variable', sans-serif",
    "h1": {
      "fontSize": "80px",
      "fontWeight": "500",
      "lineHeight": "80px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "500",
      "lineHeight": "24px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "500",
      "lineHeight": "16px"
    },
    "body2": {
      "fontSize": "14px",
      "fontWeight": "400",
      "lineHeight": "14px"
    }
  },
  "shape": {
    "borderRadius": 20
  },
  "shadows": [
    "rgba(0, 0, 0, 0.2) 0px 4px 8px 0px"
  ]
};

export default theme;
