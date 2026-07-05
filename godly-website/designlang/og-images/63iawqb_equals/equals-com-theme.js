// React Theme — extracted from https://equals.com/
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '8': string;
    '11': string;
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '18': string;
    '24': string;
    '48': string;
    '110': string;
    '13.3333': string;
 *   };
 *   space: {
    '1': string;
    '28': string;
    '40': string;
    '48': string;
    '56': string;
    '60': string;
    '64': string;
    '80': string;
    '108': string;
    '128': string;
    '150': string;
    '160': string;
    '180': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
    lg: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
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
    "primary": "#b074ce",
    "secondary": "#0000ee",
    "accent": "#ff3716",
    "background": "#faf9f5",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#262626",
    "neutral200": "#ffffff",
    "neutral300": "#616161",
    "neutral400": "#d7d5d0",
    "neutral500": "#ededed"
  },
  "fonts": {
    "body": "'Arial', sans-serif"
  },
  "fontSizes": {
    "8": "8px",
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "24": "24px",
    "48": "48px",
    "110": "110px",
    "13.3333": "13.3333px"
  },
  "space": {
    "1": "1px",
    "28": "28px",
    "40": "40px",
    "48": "48px",
    "56": "56px",
    "60": "60px",
    "64": "64px",
    "80": "80px",
    "108": "108px",
    "128": "128px",
    "150": "150px",
    "160": "160px",
    "180": "180px"
  },
  "radii": {
    "xs": "2px",
    "md": "6px",
    "lg": "16px",
    "full": "60px"
  },
  "shadows": {
    "sm": "rgba(38, 38, 38, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0px 2px 8px -4px",
    "md": "rgba(0, 0, 0, 0.2) 0px 2px 8px -4px"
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
      "main": "#b074ce",
      "light": "hsl(280, 48%, 78%)",
      "dark": "hsl(280, 48%, 48%)"
    },
    "secondary": {
      "main": "#0000ee",
      "light": "hsl(240, 100%, 62%)",
      "dark": "hsl(240, 100%, 32%)"
    },
    "background": {
      "default": "#faf9f5",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0000ee"
    }
  },
  "typography": {
    "fontFamily": "'Unica77', sans-serif",
    "h1": {
      "fontSize": "48px",
      "fontWeight": "400",
      "lineHeight": "50px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "32px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "14px",
      "fontWeight": "400",
      "lineHeight": "20px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.05) 0px 2px 8px -2px, rgba(0, 0, 0, 0.15) 0px 8px 24px -4px",
    "rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.05) 0px 2px 8px -2px, rgba(0, 0, 0, 0.14) 0px 2px 10px -4px",
    "rgba(0, 0, 0, 0.18) 0px 0px 0px 0.5px",
    "rgba(38, 38, 38, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0px 2px 8px -4px",
    "rgba(0, 0, 0, 0.2) 0px 2px 8px -4px"
  ]
};

export default theme;
