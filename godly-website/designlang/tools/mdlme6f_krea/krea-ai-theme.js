// React Theme — extracted from https://www.krea.ai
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
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '18': string;
    '24': string;
    '30': string;
    '60': string;
 *   };
 *   space: {
    '1': string;
    '24': string;
    '56': string;
    '64': string;
    '84': string;
    '96': string;
    '127': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
    lg: string;
    xl: string;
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
    "primary": "#fff6d5",
    "secondary": "#ceffff",
    "accent": "#a1ffff",
    "background": "#101010",
    "foreground": "#ffffff",
    "neutral50": "#ffffff",
    "neutral100": "#000000",
    "neutral200": "#f4f4f4",
    "neutral300": "#5a5a5a",
    "neutral400": "#a3a3a3",
    "neutral500": "#101010",
    "neutral600": "#737373",
    "neutral700": "#d4d4d5",
    "neutral800": "#404040",
    "neutral900": "#cbc5c1"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "24": "24px",
    "30": "30px",
    "60": "60px"
  },
  "space": {
    "1": "1px",
    "24": "24px",
    "56": "56px",
    "64": "64px",
    "84": "84px",
    "96": "96px",
    "127": "127px"
  },
  "radii": {
    "xs": "2px",
    "md": "6px",
    "lg": "14px",
    "xl": "24px",
    "full": "32px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0.579 0.2497 257.07) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px"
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
      "main": "#fff6d5",
      "light": "hsl(47, 100%, 95%)",
      "dark": "hsl(47, 100%, 77%)"
    },
    "secondary": {
      "main": "#ceffff",
      "light": "hsl(180, 100%, 95%)",
      "dark": "hsl(180, 100%, 75%)"
    },
    "background": {
      "default": "#101010",
      "paper": "#000000"
    },
    "text": {
      "primary": "#ffffff",
      "secondary": "#f4f4f4"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "60px",
      "fontWeight": "450",
      "lineHeight": "60px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "450",
      "lineHeight": "32px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body2": {
      "fontSize": "14px",
      "fontWeight": "500",
      "lineHeight": "20px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0.579 0.2497 257.07) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px"
  ]
};

export default theme;
