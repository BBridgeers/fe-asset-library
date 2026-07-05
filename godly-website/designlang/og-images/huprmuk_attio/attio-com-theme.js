// React Theme — extracted from https://attio.com/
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
    '10': string;
    '11': string;
    '12': string;
    '13': string;
    '14': string;
    '15': string;
    '16': string;
    '20': string;
    '32': string;
    '56': string;
    '64': string;
    '11.3': string;
 *   };
 *   space: {
    '1': string;
    '19': string;
    '24': string;
    '28': string;
    '32': string;
    '36': string;
    '48': string;
    '60': string;
    '64': string;
    '72': string;
    '77': string;
    '80': string;
    '96': string;
    '100': string;
    '109': string;
    '120': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    lg: string;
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
    "primary": "#b8d0ff",
    "secondary": "#fff3cc",
    "accent": "#feeee1",
    "background": "#ffffff",
    "foreground": "#030303",
    "neutral50": "#eeeff1",
    "neutral100": "#232529",
    "neutral200": "#ffffff",
    "neutral300": "#75777c",
    "neutral400": "#242629",
    "neutral500": "#030303",
    "neutral600": "#5c5e63",
    "neutral700": "#e5eeff",
    "neutral800": "#9fa1a7",
    "neutral900": "#d1d3d6"
  },
  "fonts": {
    "body": "'interDisplay', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "20": "20px",
    "32": "32px",
    "56": "56px",
    "64": "64px",
    "11.3": "11.3px"
  },
  "space": {
    "1": "1px",
    "19": "19px",
    "24": "24px",
    "28": "28px",
    "32": "32px",
    "36": "36px",
    "48": "48px",
    "60": "60px",
    "64": "64px",
    "72": "72px",
    "77": "77px",
    "80": "80px",
    "96": "96px",
    "100": "100px",
    "109": "109px",
    "120": "120px"
  },
  "radii": {
    "sm": "4px",
    "md": "10px",
    "lg": "16px"
  },
  "shadows": {
    "sm": "rgba(164, 173, 186, 0.08) 0px 0px 0px 4px, rgba(28, 40, 64, 0.08) 0px 6px 20px -2px, rgba(28, 40, 64, 0.06) 0px 2px 6px 0px",
    "xs": "oklch(0 0 0 / 0.01) 0px 1px 2px 0px, oklch(0 0 0 / 0.02) 0px 2px 4px -1px, oklch(0 0 0 / 0.03) 0px 4px 8px -2px",
    "xl": "rgba(28, 40, 64, 0.08) 0px 10.85px 21.7px -4.34px, rgba(28, 40, 64, 0.08) 0px 6.51px 6.51px -6.51px, rgba(28, 40, 64, 0.12) 0px 4.34px 4.34px -4.34px"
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
      "main": "#b8d0ff",
      "light": "hsl(220, 100%, 95%)",
      "dark": "hsl(220, 100%, 71%)"
    },
    "secondary": {
      "main": "#fff3cc",
      "light": "hsl(46, 100%, 95%)",
      "dark": "hsl(46, 100%, 75%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#fbfbfb"
    },
    "text": {
      "primary": "#030303",
      "secondary": "#1c1d1f"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "32px",
      "fontWeight": "600",
      "lineHeight": "38px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "500",
      "lineHeight": "26px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "500",
      "lineHeight": "22px"
    },
    "body2": {
      "fontSize": "15px",
      "fontWeight": "500",
      "lineHeight": "22px"
    }
  },
  "shape": {
    "borderRadius": 7
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(28, 29, 31, 0.1) 0px 0px 0px 1px, rgba(28, 29, 31, 0.05) 0px 1px 2px 0px, rgba(28, 29, 31, 0.02) 0px 2px 4px -1px, rgba(28, 29, 31, 0.03) 0px 4px 8px -2px, rgba(28, 29, 31, 0.04) 0px 8px 16px -4px, rgba(28, 29, 31, 0.05) 0px 16px 32px -8px, rgba(28, 29, 31, 0.06) 0px 32px 64px -8px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(28, 40, 64, 0.06) 0px 2px 6px 0px, rgba(28, 40, 64, 0.08) 0px 6px 20px -2px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(28, 40, 64, 0.18) 0px 0px 2px 0px, rgba(0, 0, 0, 0.04) 0px 1px 3px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(224, 224, 224) 0px 0px 1px 0px, rgba(24, 39, 75, 0.02) 0px 1px 2px -1px, rgba(24, 39, 75, 0.06) 0px 2px 2px -1px",
    "rgba(164, 173, 186, 0.08) 0px 0px 0px 4px, rgba(28, 40, 64, 0.08) 0px 6px 20px -2px, rgba(28, 40, 64, 0.06) 0px 2px 6px 0px"
  ]
};

export default theme;
