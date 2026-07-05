// React Theme — extracted from https://runner.now/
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
    '11': string;
    '12': string;
    '13': string;
    '14': string;
    '15': string;
    '16': string;
    '18': string;
    '20': string;
    '24': string;
    '30': string;
    '34': string;
    '48': string;
 *   };
 *   space: {
    '1': string;
    '20': string;
    '24': string;
    '30': string;
    '40': string;
    '48': string;
    '56': string;
    '60': string;
    '64': string;
    '80': string;
    '96': string;
    '148': string;
    '160': string;
    '179': string;
    '183': string;
    '192': string;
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
    "primary": "#7495ab",
    "secondary": "#bf7743",
    "accent": "#a86448",
    "background": "#fdfdfd",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#1d1b1b",
    "neutral200": "#e7e7e7",
    "neutral300": "#888888",
    "neutral400": "#464242",
    "neutral500": "#ffffff",
    "neutral600": "#a1a1a1",
    "neutral700": "#282828",
    "neutral800": "#100e0e",
    "neutral900": "#6e6e6e"
  },
  "fonts": {
    "body": "'Rage Italic', sans-serif",
    "mono": "'Geist Mono', monospace"
  },
  "fontSizes": {
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "24": "24px",
    "30": "30px",
    "34": "34px",
    "48": "48px"
  },
  "space": {
    "1": "1px",
    "20": "20px",
    "24": "24px",
    "30": "30px",
    "40": "40px",
    "48": "48px",
    "56": "56px",
    "60": "60px",
    "64": "64px",
    "80": "80px",
    "96": "96px",
    "148": "148px",
    "160": "160px",
    "179": "179px",
    "183": "183px",
    "192": "192px"
  },
  "radii": {
    "xs": "2px",
    "md": "10px",
    "lg": "16px",
    "full": "30px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 1px 3px 0px"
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
      "main": "#7495ab",
      "light": "hsl(204, 25%, 71%)",
      "dark": "hsl(204, 25%, 41%)"
    },
    "secondary": {
      "main": "#bf7743",
      "light": "hsl(25, 49%, 66%)",
      "dark": "hsl(25, 49%, 36%)"
    },
    "background": {
      "default": "#fdfdfd",
      "paper": "#fbfbf9"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#1d1b1b"
    }
  },
  "typography": {
    "fontFamily": "'Rage Italic', sans-serif",
    "h1": {
      "fontSize": "34px",
      "fontWeight": "400",
      "lineHeight": "37.4px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "32px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "400",
      "lineHeight": "21.6px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(37, 33, 22, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 1px -0.5px, rgba(0, 0, 0, 0.06) 0px 3px 3px -1.5px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(37, 33, 22, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 1px -0.5px, rgba(0, 0, 0, 0.06) 0px 3px 3px -1.5px, rgba(0, 0, 0, 0.06) 0px 6px 6px -3px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 1px 3px 0px"
  ]
};

export default theme;
