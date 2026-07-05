// React Theme — extracted from https://mobbin.com/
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
    '24': string;
    '32': string;
    '56': string;
    '80': string;
 *   };
 *   space: {
    '4': string;
    '48': string;
    '64': string;
    '72': string;
    '80': string;
    '96': string;
    '120': string;
    '160': string;
    '180': string;
    '200': string;
 *   };
 *   radii: {
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    xs: string;
    xl: string;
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
    "primary": "#0000ee",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#141414",
    "neutral200": "#ffffff",
    "neutral300": "#717171",
    "neutral400": "#adadad",
    "neutral500": "#404040",
    "neutral600": "#ededed"
  },
  "fonts": {
    "body": "'M Saans 456', sans-serif"
  },
  "fontSizes": {
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "32": "32px",
    "56": "56px",
    "80": "80px"
  },
  "space": {
    "4": "4px",
    "48": "48px",
    "64": "64px",
    "72": "72px",
    "80": "80px",
    "96": "96px",
    "120": "120px",
    "160": "160px",
    "180": "180px",
    "200": "200px"
  },
  "radii": {
    "lg": "16px",
    "xl": "24px",
    "full": "999px"
  },
  "shadows": {
    "sm": "rgb(255, 255, 255) 0px 0px 0px 2px",
    "xs": "rgba(0, 0, 0, 0.04) 0px 1px 2px 0px",
    "xl": "rgba(0, 0, 0, 0.04) 0px 8px 40px 0px"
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
    "primary": {
      "main": "#0000ee",
      "light": "hsl(240, 100%, 62%)",
      "dark": "hsl(240, 100%, 32%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#404040"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0000ee"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "652",
      "lineHeight": "36px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "652",
      "lineHeight": "30px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "300",
      "lineHeight": "26px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 16
  },
  "shadows": [
    "rgb(255, 255, 255) 0px 0px 0px 2px",
    "rgba(0, 0, 0, 0.04) 0px 1px 2px 0px",
    "rgba(0, 0, 0, 0.04) 0px 8px 40px 0px"
  ]
};

export default theme;
