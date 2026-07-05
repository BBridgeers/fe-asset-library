// React Theme — extracted from https://cursor.com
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
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '10': string;
    '11': string;
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '22': string;
    '26': string;
    '36': string;
    '72': string;
    '19.2': string;
    '17.28': string;
 *   };
 *   space: {
    '0': string;
    '20': string;
    '22': string;
    '24': string;
    '28': string;
    '30': string;
    '32': string;
    '34': string;
    '45': string;
    '48': string;
    '52': string;
    '56': string;
    '67': string;
    '90': string;
    '101': string;
    '112': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
    lg: string;
 *   };
 *   shadows: {
    sm: string;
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
    "primary": "#f7f7f4",
    "secondary": "#26251e",
    "accent": "#e6e5e0",
    "background": "#f7f7f4",
    "foreground": "#000000",
    "neutral50": "#050503",
    "neutral100": "#141414",
    "neutral200": "#ffffff",
    "neutral300": "#d9d5cf",
    "neutral400": "#4a443b",
    "neutral500": "#b6b9be",
    "neutral600": "#3c3935"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif",
    "mono": "'berkeleyMono', monospace"
  },
  "fontSizes": {
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "22": "22px",
    "26": "26px",
    "36": "36px",
    "72": "72px",
    "19.2": "19.2px",
    "17.28": "17.28px"
  },
  "space": {
    "0": "0px",
    "20": "20px",
    "22": "22px",
    "24": "24px",
    "28": "28px",
    "30": "30px",
    "32": "32px",
    "34": "34px",
    "45": "45px",
    "48": "48px",
    "52": "52px",
    "56": "56px",
    "67": "67px",
    "90": "90px",
    "101": "101px",
    "112": "112px"
  },
  "radii": {
    "xs": "2px",
    "md": "8px",
    "lg": "12px"
  },
  "shadows": {
    "sm": "rgb(235, 234, 229) 0px 0px 0px 2px",
    "xl": "rgba(0, 0, 0, 0.14) 0px 28px 70px 0px, rgba(0, 0, 0, 0.1) 0px 14px 32px 0px, oklab(0.263084 -0.00230259 0.0124794 / 0.1) 0px 0px 0px 1px"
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
      "main": "#f7f7f4",
      "light": "hsl(60, 16%, 95%)",
      "dark": "hsl(60, 16%, 81%)"
    },
    "secondary": {
      "main": "#26251e",
      "light": "hsl(53, 12%, 28%)",
      "dark": "hsl(53, 12%, 10%)"
    },
    "background": {
      "default": "#f7f7f4",
      "paper": "#f2f1ed"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#26251e"
    }
  },
  "typography": {
    "fontFamily": "'berkeleyMono', sans-serif",
    "h1": {
      "fontSize": "36px",
      "fontWeight": "400",
      "lineHeight": "43.2px"
    },
    "h2": {
      "fontSize": "26px",
      "fontWeight": "400",
      "lineHeight": "32.5px"
    },
    "h3": {
      "fontSize": "22px",
      "fontWeight": "400",
      "lineHeight": "28.6px"
    },
    "body1": {
      "fontSize": "17.28px",
      "fontWeight": "400",
      "lineHeight": "23.328px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.02) 0px 0px 16px 0px, rgba(0, 0, 0, 0.008) 0px 0px 8px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(38, 37, 30) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px",
    "oklab(0.263084 -0.00230259 0.0124794 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.28) 0px 18px 36px -18px",
    "rgb(235, 234, 229) 0px 0px 0px 2px"
  ]
};

export default theme;
