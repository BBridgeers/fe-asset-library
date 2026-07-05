// React Theme — extracted from https://flim.ai/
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
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '9': string;
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '18': string;
    '32': string;
    '38': string;
    '113.569': string;
    '43.6': string;
    '25.6': string;
    '19.6': string;
 *   };
 *   space: {
    '1': string;
    '30': string;
    '40': string;
    '48': string;
    '58': string;
    '64': string;
    '68': string;
    '72': string;
    '77': string;
    '90': string;
    '98': string;
    '112': string;
    '120': string;
    '160': string;
    '170': string;
    '180': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    md: string;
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
    "primary": "#fecc33",
    "secondary": "#fe3600",
    "accent": "#ff8400",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#141414",
    "neutral100": "#ffffff",
    "neutral200": "#000000",
    "neutral300": "#212121",
    "neutral400": "#f5f5f5",
    "neutral500": "#e9e9e9",
    "neutral600": "#4e4b66",
    "neutral700": "#d9d9d9"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif",
    "mono": "'PP Neue Montreal Mono', monospace"
  },
  "fontSizes": {
    "9": "9px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "32": "32px",
    "38": "38px",
    "113.569": "113.569px",
    "43.6": "43.6px",
    "25.6": "25.6px",
    "19.6": "19.6px"
  },
  "space": {
    "1": "1px",
    "30": "30px",
    "40": "40px",
    "48": "48px",
    "58": "58px",
    "64": "64px",
    "68": "68px",
    "72": "72px",
    "77": "77px",
    "90": "90px",
    "98": "98px",
    "112": "112px",
    "120": "120px",
    "160": "160px",
    "170": "170px",
    "180": "180px"
  },
  "radii": {
    "xs": "2px",
    "md": "6px",
    "lg": "16px",
    "xl": "23px",
    "full": "160px"
  },
  "shadows": {
    "md": "rgba(172, 171, 171, 0.3) 0px -1px 10px 0px",
    "xl": "rgba(0, 0, 0, 0.3) 0px 32px 68px 0px"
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
      "main": "#fecc33",
      "light": "hsl(45, 99%, 75%)",
      "dark": "hsl(45, 99%, 45%)"
    },
    "secondary": {
      "main": "#fe3600",
      "light": "hsl(13, 100%, 65%)",
      "dark": "hsl(13, 100%, 35%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#f5f5f5"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#141414"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "700",
      "lineHeight": "36px"
    },
    "h2": {
      "fontSize": "25.6px",
      "fontWeight": "500",
      "lineHeight": "25.6px"
    },
    "body1": {
      "fontSize": "19.6px",
      "fontWeight": "500",
      "lineHeight": "21.56px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(172, 171, 171, 0.3) 0px -1px 10px 0px",
    "rgba(0, 0, 0, 0.3) 0px 32px 68px 0px"
  ]
};

export default theme;
