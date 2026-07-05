// React Theme — extracted from https://runwayml.com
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
    '14': string;
    '15': string;
    '16': string;
    '20': string;
    '24': string;
    '36': string;
    '44': string;
    '64': string;
    '84': string;
    '124': string;
    '16.38': string;
    '13.3333': string;
 *   };
 *   space: {
    '2': string;
    '32': string;
    '40': string;
    '44': string;
    '56': string;
    '64': string;
    '72': string;
    '96': string;
    '100': string;
    '108': string;
    '112': string;
    '128': string;
    '149': string;
    '176': string;
    '200': string;
    '208': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    xs: string;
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
    "primary": "#9ecbff",
    "secondary": "#f97583",
    "accent": "#eef1f5",
    "background": "#ffffff",
    "foreground": "#404040",
    "neutral50": "#ffffff",
    "neutral100": "#e5e7eb",
    "neutral200": "#404040",
    "neutral300": "#000000",
    "neutral400": "#0c0c0c",
    "neutral500": "#1a1a1a",
    "neutral600": "#dcdcdc",
    "neutral700": "#999999",
    "neutral800": "#666e7a",
    "neutral900": "#303030"
  },
  "fonts": {
    "body": "'Arial', sans-serif"
  },
  "fontSizes": {
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "36": "36px",
    "44": "44px",
    "64": "64px",
    "84": "84px",
    "124": "124px",
    "16.38": "16.38px",
    "13.3333": "13.3333px"
  },
  "space": {
    "2": "2px",
    "32": "32px",
    "40": "40px",
    "44": "44px",
    "56": "56px",
    "64": "64px",
    "72": "72px",
    "96": "96px",
    "100": "100px",
    "108": "108px",
    "112": "112px",
    "128": "128px",
    "149": "149px",
    "176": "176px",
    "200": "200px",
    "208": "208px"
  },
  "radii": {
    "sm": "3px",
    "md": "10px",
    "xl": "20px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.2) 0px 0px 4px 0px",
    "xs": "rgba(0, 0, 0, 0) 1px 1px 1px 0px"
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
      "main": "#9ecbff",
      "light": "hsl(212, 100%, 95%)",
      "dark": "hsl(212, 100%, 66%)"
    },
    "secondary": {
      "main": "#f97583",
      "light": "hsl(354, 92%, 87%)",
      "dark": "hsl(354, 92%, 57%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#0c0c0c"
    },
    "text": {
      "primary": "#404040",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "36px",
      "fontWeight": "400",
      "lineHeight": "45px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "30px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px",
    "rgba(0, 0, 0, 0) 1px 1px 1px 0px",
    "rgba(0, 0, 0, 0.2) 0px 0px 4px 0px"
  ]
};

export default theme;
