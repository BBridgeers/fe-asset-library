// React Theme — extracted from https://www.granola.ai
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
 *   };
 *   fontSizes: {
    '22': string;
    '24': string;
    '30': string;
    '32': string;
    '36': string;
    '48': string;
    '60': string;
    '88': string;
    '96': string;
    '153.6': string;
    '76.8': string;
    '39.43': string;
 *   };
 *   space: {
    '1': string;
    '28': string;
    '32': string;
    '36': string;
    '40': string;
    '48': string;
    '52': string;
    '56': string;
    '64': string;
    '96': string;
    '112': string;
    '120': string;
    '124': string;
    '128': string;
    '160': string;
    '172': string;
 *   };
 *   radii: {
    xs: string;
    sm: string;
    md: string;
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
    "primary": "#5b6f00",
    "secondary": "#b2c248",
    "accent": "#ff736a",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#e3e3e3",
    "neutral100": "#292929",
    "neutral200": "#0e0f0c",
    "neutral300": "#000000",
    "neutral400": "#ffffff",
    "neutral500": "#72726e",
    "neutral600": "#4e4d4b",
    "neutral700": "#d5d5d2",
    "neutral800": "#acada8",
    "neutral900": "#9e9e99"
  },
  "fonts": {
    "body": "'__quadrant_2f05b1', sans-serif"
  },
  "fontSizes": {
    "22": "22px",
    "24": "24px",
    "30": "30px",
    "32": "32px",
    "36": "36px",
    "48": "48px",
    "60": "60px",
    "88": "88px",
    "96": "96px",
    "153.6": "153.6px",
    "76.8": "76.8px",
    "39.43": "39.43px"
  },
  "space": {
    "1": "1px",
    "28": "28px",
    "32": "32px",
    "36": "36px",
    "40": "40px",
    "48": "48px",
    "52": "52px",
    "56": "56px",
    "64": "64px",
    "96": "96px",
    "112": "112px",
    "120": "120px",
    "124": "124px",
    "128": "128px",
    "160": "160px",
    "172": "172px"
  },
  "radii": {
    "xs": "1px",
    "sm": "4px",
    "md": "8px",
    "lg": "16px",
    "xl": "24px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(54, 54, 53, 0.25) 0px 4px 50px 0px",
    "xs": "rgba(0, 0, 0, 0.04) 0px 1px 2px 0px, rgba(0, 0, 0, 0.06) 0px 6px 20px 0px",
    "xl": "rgba(0, 0, 0, 0.15) 0px 8px 48px 0px"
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
      "main": "#5b6f00",
      "light": "hsl(71, 100%, 37%)",
      "dark": "hsl(71, 100%, 10%)"
    },
    "secondary": {
      "main": "#b2c248",
      "light": "hsl(68, 50%, 67%)",
      "dark": "hsl(68, 50%, 37%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#b2c248"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#292929"
    }
  },
  "typography": {
    "fontFamily": "'__melange_3929d6', sans-serif",
    "h1": {
      "fontSize": "48px",
      "fontWeight": "400",
      "lineHeight": "48px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.03) 0px 0px 36px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(71, 67, 42, 0.05) 0px 0px 0px 6px"
  ]
};

export default theme;
