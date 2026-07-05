// React Theme — extracted from https://bakkenbaeck.com/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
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
    '12': string;
    '14': string;
    '16': string;
    '20': string;
    '32': string;
    '50': string;
 *   };
 *   space: {
    '4': string;
    '24': string;
    '48': string;
    '56': string;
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
    "primary": "#fff9d7",
    "secondary": "#c9daf0",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#fafafa",
    "neutral100": "#121212",
    "neutral200": "#000000",
    "neutral300": "#2d2d2d",
    "neutral400": "#d8d8d8",
    "neutral500": "#43385b",
    "neutral600": "#a6a6a6"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "20": "20px",
    "32": "32px",
    "50": "50px"
  },
  "space": {
    "4": "4px",
    "24": "24px",
    "48": "48px",
    "56": "56px"
  },
  "radii": {
    "sm": "4px"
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
      "main": "#fff9d7",
      "light": "hsl(51, 100%, 95%)",
      "dark": "hsl(51, 100%, 77%)"
    },
    "secondary": {
      "main": "#c9daf0",
      "light": "hsl(214, 57%, 95%)",
      "dark": "hsl(214, 57%, 71%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#43385b"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#121212"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "400",
      "lineHeight": "38.4px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "500",
      "lineHeight": "24px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body2": {
      "fontSize": "12px",
      "fontWeight": "500",
      "lineHeight": "12px"
    }
  },
  "shape": {
    "borderRadius": 4
  },
  "shadows": []
};

export default theme;
