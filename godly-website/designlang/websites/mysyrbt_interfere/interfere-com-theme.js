// React Theme — extracted from https://interfere.com/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '8': string;
    '10': string;
    '11': string;
    '12': string;
    '13': string;
    '15': string;
    '16': string;
    '24': string;
    '28': string;
    '56': string;
    '59': string;
 *   };
 *   space: {
    '1': string;
    '64': string;
    '80': string;
    '96': string;
    '120': string;
    '144': string;
    '160': string;
    '251': string;
    '263': string;
    '315': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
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
    "primary": "#0086f0",
    "secondary": "#00713f",
    "accent": "#008f4a",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#e8e8e8",
    "neutral300": "#d4d4d4"
  },
  "fonts": {
    "body": "'Redaction35', sans-serif",
    "mono": "'DepartureMono', monospace"
  },
  "fontSizes": {
    "8": "8px",
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "15": "15px",
    "16": "16px",
    "24": "24px",
    "28": "28px",
    "56": "56px",
    "59": "59px"
  },
  "space": {
    "1": "1px",
    "64": "64px",
    "80": "80px",
    "96": "96px",
    "120": "120px",
    "144": "144px",
    "160": "160px",
    "251": "251px",
    "263": "263px",
    "315": "315px"
  },
  "radii": {
    "xs": "2px",
    "md": "10px",
    "lg": "16px",
    "full": "300px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.811864 0.0000370353 0.0000162631 / 0.294118) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.06) 0px 2px 3px -2px, rgba(0, 0, 0, 0.1) 0px 3px 12px -4px, rgba(0, 0, 0, 0.05) 0px 4px 16px -8px"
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
      "main": "#0086f0",
      "light": "hsl(207, 100%, 62%)",
      "dark": "hsl(207, 100%, 32%)"
    },
    "secondary": {
      "main": "#00713f",
      "light": "hsl(153, 100%, 37%)",
      "dark": "hsl(153, 100%, 10%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#d4d4d4"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'BerkeleyMono', sans-serif",
    "h1": {
      "fontSize": "56px",
      "fontWeight": "500",
      "lineHeight": "56px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "500",
      "lineHeight": "32px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body2": {
      "fontSize": "15px",
      "fontWeight": "400",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0.06) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.1) 0px 1px 1px -1px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px",
    "rgba(0, 0, 0, 0.07) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.07) 0px 149px 199px 0px, rgba(0, 0, 0, 0.05) 0px 62.249px 83.137px 0px, rgba(0, 0, 0, 0.04) 0px 33.281px 44.449px 0px, rgba(0, 0, 0, 0.04) 0px 18.657px 24.918px 0px, rgba(0, 0, 0, 0.03) 0px 9.909px 13.234px 0px, rgba(0, 0, 0, 0.02) 0px 4.123px 5.507px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.811864 0.0000370353 0.0000162631 / 0.294118) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.06) 0px 2px 3px -2px, rgba(0, 0, 0, 0.1) 0px 3px 12px -4px, rgba(0, 0, 0, 0.05) 0px 4px 16px -8px"
  ]
};

export default theme;
