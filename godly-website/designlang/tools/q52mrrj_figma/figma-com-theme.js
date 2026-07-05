// React Theme — extracted from https://www.figma.com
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
    mono: string;
 *   };
 *   fontSizes: {
    '0': string;
    '12': string;
    '14': string;
    '16': string;
    '18': string;
    '24': string;
    '30': string;
    '44': string;
    '56': string;
    '88': string;
 *   };
 *   space: {
    '1': string;
    '12': string;
    '16': string;
    '20': string;
    '28': string;
    '40': string;
    '46': string;
    '64': string;
    '70': string;
    '80': string;
    '120': string;
    '160': string;
    '203': string;
    '371': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    xs: string;
    lg: string;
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
    "neutral100": "#ffffff",
    "neutral200": "#e2e2e2"
  },
  "fonts": {
    "body": "'figmaSans', sans-serif",
    "mono": "'figmaMono', monospace"
  },
  "fontSizes": {
    "0": "0px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "24": "24px",
    "30": "30px",
    "44": "44px",
    "56": "56px",
    "88": "88px"
  },
  "space": {
    "1": "1px",
    "12": "12px",
    "16": "16px",
    "20": "20px",
    "28": "28px",
    "40": "40px",
    "46": "46px",
    "64": "64px",
    "70": "70px",
    "80": "80px",
    "120": "120px",
    "160": "160px",
    "203": "203px",
    "371": "371px"
  },
  "radii": {
    "xs": "2px",
    "md": "8px",
    "lg": "16px",
    "xl": "24px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "oklch(0 0 none / 0.16) 0px 0px 0px 1px inset",
    "xs": "oklch(0 0 none / 0.16) 0px 1px 0px 0px",
    "lg": "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px"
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
      "default": "#ffffff",
      "paper": "#e2e2e2"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "44px",
      "fontWeight": "400",
      "lineHeight": "48.4px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "31.2px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "330",
      "lineHeight": "25.2px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "oklch(0 0 none / 0.16) 0px 0px 0px 1px inset",
    "oklch(0 0 none / 0.16) 0px 1px 0px 0px",
    "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px"
  ]
};

export default theme;
