// React Theme — extracted from https://ui.shadcn.com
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
    neutral400: string;
    neutral500: string;
    neutral600: string;
    neutral700: string;
    neutral800: string;
    neutral900: string;
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '12': string;
    '14': string;
    '16': string;
    '18': string;
    '24': string;
    '30': string;
    '36': string;
    '48': string;
    '12.8': string;
    '11.2': string;
 *   };
 *   space: {
    '1': string;
    '4': string;
    '8': string;
    '10': string;
    '12': string;
    '14': string;
    '16': string;
    '20': string;
    '24': string;
    '44': string;
    '48': string;
    '80': string;
    '85': string;
    '91': string;
    '204': string;
    '211': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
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
    "primary": "#ffc5c5",
    "secondary": "#ff7e2b",
    "accent": "#ffedd2",
    "background": "#e9e9e9",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#2c2c2c",
    "neutral200": "#e9e9e9",
    "neutral300": "#c8c8c8",
    "neutral400": "#0d0d0d",
    "neutral500": "#161616",
    "neutral600": "#100101",
    "neutral700": "#a8a8a8",
    "neutral800": "#020517",
    "neutral900": "#f7f7f7"
  },
  "fonts": {
    "body": "'Geist', sans-serif",
    "mono": "'Geist Mono', monospace"
  },
  "fontSizes": {
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "24": "24px",
    "30": "30px",
    "36": "36px",
    "48": "48px",
    "12.8": "12.8px",
    "11.2": "11.2px"
  },
  "space": {
    "1": "1px",
    "4": "4px",
    "8": "8px",
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "44": "44px",
    "48": "48px",
    "80": "80px",
    "85": "85px",
    "91": "91px",
    "204": "204px",
    "211": "211px"
  },
  "radii": {
    "sm": "4px",
    "md": "8px",
    "lg": "14px",
    "xl": "22px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.921998 -0.00000908971 0.0000215769 / 0.8) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px"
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
      "main": "#ffc5c5",
      "light": "hsl(0, 100%, 95%)",
      "dark": "hsl(0, 100%, 74%)"
    },
    "secondary": {
      "main": "#ff7e2b",
      "light": "hsl(23, 100%, 73%)",
      "dark": "hsl(23, 100%, 43%)"
    },
    "background": {
      "default": "#e9e9e9",
      "paper": "#e9e9e9"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#010101"
    }
  },
  "typography": {
    "fontFamily": "'Geist Mono', sans-serif",
    "h1": {
      "fontSize": "36px",
      "fontWeight": "500",
      "lineHeight": "40px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "600",
      "lineHeight": "32px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.921998 -0.00000908971 0.0000215769 / 0.8) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px"
  ]
};

export default theme;
