// React Theme — extracted from https://vercel.com/font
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
    neutral700: string;
    neutral800: string;
    neutral900: string;
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '8': string;
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '18': string;
    '20': string;
    '32': string;
    '40': string;
    '160': string;
    '22.4': string;
    '15.4286': string;
 *   };
 *   space: {
    '1': string;
    '32': string;
    '48': string;
    '64': string;
    '72': string;
    '120': string;
    '141': string;
    '160': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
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
    "primary": "#0070f3",
    "secondary": "#cb2a2f",
    "background": "#fafafa",
    "foreground": "#171717",
    "neutral50": "#171717",
    "neutral100": "#ebebeb",
    "neutral200": "#4d4d4d",
    "neutral300": "#666666",
    "neutral400": "#8f8f8f",
    "neutral500": "#ffffff",
    "neutral600": "#a8a8a8",
    "neutral700": "#000000",
    "neutral800": "#7d7d7d",
    "neutral900": "#383838"
  },
  "fonts": {
    "body": "'GeistPixelLine', sans-serif",
    "mono": "'Geist Mono', monospace"
  },
  "fontSizes": {
    "8": "8px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "32": "32px",
    "40": "40px",
    "160": "160px",
    "22.4": "22.4px",
    "15.4286": "15.4286px"
  },
  "space": {
    "1": "1px",
    "32": "32px",
    "48": "48px",
    "64": "64px",
    "72": "72px",
    "120": "120px",
    "141": "141px",
    "160": "160px"
  },
  "radii": {
    "xs": "2px",
    "md": "6px",
    "full": "128px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.04) 0px 2px 2px 0px, rgba(0, 0, 0, 0.04) 0px 8px 8px -8px",
    "xs": "rgba(0, 0, 0, 0.04) 0px 1px 2px 0px"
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
      "main": "#0070f3",
      "light": "hsl(212, 100%, 63%)",
      "dark": "hsl(212, 100%, 33%)"
    },
    "secondary": {
      "main": "#cb2a2f",
      "light": "hsl(358, 66%, 63%)",
      "dark": "hsl(358, 66%, 33%)"
    },
    "background": {
      "default": "#fafafa",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#171717",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'Geist Mono', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "400",
      "lineHeight": "48px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "32px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "400",
      "lineHeight": "28px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    "rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(235, 235, 235) 0px 0px 0px 1px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.04) 0px 2px 2px 0px, rgb(250, 250, 250) 0px 0px 0px 1px"
  ]
};

export default theme;
