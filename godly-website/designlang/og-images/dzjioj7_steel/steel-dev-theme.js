// React Theme — extracted from https://steel.dev/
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
    mono: string;
    body: string;
 *   };
 *   fontSizes: {
    '12': string;
    '14': string;
    '16': string;
    '18': string;
    '22': string;
    '24': string;
    '32': string;
    '40': string;
    '56': string;
 *   };
 *   space: {
    '3': string;
    '16': string;
    '24': string;
    '32': string;
    '48': string;
    '64': string;
    '128': string;
 *   };
 *   radii: {
    xs: string;
    sm: string;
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
    "primary": "#f5d90a",
    "secondary": "#0091ff",
    "accent": "#fbe32d",
    "background": "#0f0f0f",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#eeeeec",
    "neutral200": "#b5b3ad",
    "neutral300": "#a0a0a0",
    "neutral400": "#505050",
    "neutral500": "#0f0f0f",
    "neutral600": "#282828",
    "neutral700": "#7c7b74",
    "neutral800": "#191918",
    "neutral900": "#3a3a3a"
  },
  "fonts": {
    "mono": "'Kode Mono', monospace",
    "body": "'Arial', sans-serif"
  },
  "fontSizes": {
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "22": "22px",
    "24": "24px",
    "32": "32px",
    "40": "40px",
    "56": "56px"
  },
  "space": {
    "3": "3px",
    "16": "16px",
    "24": "24px",
    "32": "32px",
    "48": "48px",
    "64": "64px",
    "128": "128px"
  },
  "radii": {
    "xs": "1px",
    "sm": "4px",
    "lg": "16px",
    "full": "10000px"
  },
  "shadows": {
    "sm": "rgba(76, 196, 138, 0.12) 0px 0px 0px 0px, rgb(76, 196, 138) 0px 0px 0px 0px"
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
      "main": "#f5d90a",
      "light": "hsl(53, 92%, 65%)",
      "dark": "hsl(53, 92%, 35%)"
    },
    "secondary": {
      "main": "#0091ff",
      "light": "hsl(206, 100%, 65%)",
      "dark": "hsl(206, 100%, 35%)"
    },
    "background": {
      "default": "#0f0f0f",
      "paper": "#111110"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0000ee"
    }
  },
  "typography": {
    "fontFamily": "'Geist Mono', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "500",
      "lineHeight": "40px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "500",
      "lineHeight": "24px"
    },
    "h3": {
      "fontSize": "22px",
      "fontWeight": "500",
      "lineHeight": "22px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "400",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 1
  },
  "shadows": [
    "rgba(76, 196, 138, 0.12) 0px 0px 0px 0px, rgb(76, 196, 138) 0px 0px 0px 0px"
  ]
};

export default theme;
