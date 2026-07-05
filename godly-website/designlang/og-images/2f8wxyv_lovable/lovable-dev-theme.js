// React Theme — extracted from https://lovable.dev/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '12': string;
    '14': string;
    '15': string;
    '16': string;
    '18': string;
    '20': string;
    '36': string;
    '48': string;
    '60': string;
 *   };
 *   space: {
    '1': string;
    '80': string;
    '128': string;
    '144': string;
    '160': string;
    '176': string;
    '192': string;
    '352': string;
    '364': string;
 *   };
 *   radii: {
    md: string;
    lg: string;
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
    "primary": "#f7f4ed",
    "background": "#fafafa",
    "foreground": "#000000",
    "neutral50": "#eceae4",
    "neutral100": "#030303",
    "neutral200": "#1c1c1c",
    "neutral300": "#636363"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "12": "12px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "36": "36px",
    "48": "48px",
    "60": "60px"
  },
  "space": {
    "1": "1px",
    "80": "80px",
    "128": "128px",
    "144": "144px",
    "160": "160px",
    "176": "176px",
    "192": "192px",
    "352": "352px",
    "364": "364px"
  },
  "radii": {
    "md": "10px",
    "lg": "16px",
    "xl": "24px",
    "full": "28px"
  },
  "shadows": {
    "sm": "oklch(0 0 0 / 0.04) 0px 2px 2px -1px, oklch(0 0 0 / 0.02) 0px 4px 4px -2px",
    "xs": "oklch(1 0 0) 0px 2px 0px -1px inset, oklch(1 0 0 / 0.8) 0px -2px 0px -1px inset"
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
      "main": "#f7f4ed",
      "light": "hsl(42, 38%, 95%)",
      "dark": "hsl(42, 38%, 80%)"
    },
    "background": {
      "default": "#fafafa",
      "paper": "#fcfbf8"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#030303"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "36px",
      "fontWeight": "600",
      "lineHeight": "39.6px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "25px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgb(0, 0, 0) 0px 0px 0px 1px inset",
    "oklch(0 0 0 / 0.25) 0px 0px 0px 1px inset",
    "rgb(255, 255, 255) 0px 0px 0px 1px, lab(98.2716 0 0) 0px 0px 0px 1px, rgba(119, 119, 113, 0.16) 0px 0px 0px 2px, rgba(0, 0, 0, 0.04) 0px 2px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 1px -0.5px, rgba(0, 0, 0, 0.04) 0px 4px 3px -1.5px, rgba(0, 0, 0, 0.04) 0px 7px 6px -3px, rgba(0, 0, 0, 0.04) 0px 13px 12px -6px, rgba(0, 0, 0, 0.04) 0px 25px 24px -12px",
    "oklch(0 0 0 / 0.16) 0px 0px 0px 1px inset",
    "rgb(255, 255, 255) 0px 0px 0px 1px, lab(98.2716 0 0) 0px 0px 0px 1px, rgba(119, 119, 113, 0.16) 0px 0px 0px 2px, rgba(0, 0, 0, 0.04) 0px 2px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 1px -0.5px, rgba(0, 0, 0, 0.04) 0px 4px 3px -1.5px, rgba(0, 0, 0, 0.04) 0px 7px 6px -3px"
  ]
};

export default theme;
