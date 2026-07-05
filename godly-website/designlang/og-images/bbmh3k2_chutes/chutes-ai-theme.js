// React Theme — extracted from https://chutes.ai/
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
    '16': string;
    '18': string;
    '20': string;
    '24': string;
    '30': string;
    '36': string;
    '48': string;
    '60': string;
 *   };
 *   space: {
    '2': string;
    '30': string;
    '36': string;
    '40': string;
    '48': string;
    '52': string;
    '64': string;
    '96': string;
    '120': string;
    '160': string;
    '168': string;
    '272': string;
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
    lg: string;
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
    "primary": "#63d297",
    "secondary": "#fa5d19",
    "accent": "#142030",
    "background": "#121212",
    "foreground": "#000000",
    "neutral50": "#f3f4f6",
    "neutral100": "#9ca3af",
    "neutral200": "#000000",
    "neutral300": "#e5e7eb",
    "neutral400": "#ffffff",
    "neutral500": "#555d6d",
    "neutral600": "#374151",
    "neutral700": "#121212",
    "neutral800": "#d1d5db",
    "neutral900": "#4b5563"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif",
    "mono": "'JetBrains Mono', monospace"
  },
  "fontSizes": {
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "24": "24px",
    "30": "30px",
    "36": "36px",
    "48": "48px",
    "60": "60px"
  },
  "space": {
    "2": "2px",
    "30": "30px",
    "36": "36px",
    "40": "40px",
    "48": "48px",
    "52": "52px",
    "64": "64px",
    "96": "96px",
    "120": "120px",
    "160": "160px",
    "168": "168px",
    "272": "272px"
  },
  "radii": {
    "xs": "2px",
    "md": "9px",
    "lg": "15px",
    "xl": "24px",
    "full": "50px"
  },
  "shadows": {
    "sm": "rgba(27, 61, 146, 0.08) 0px 2px 6px 0px",
    "lg": "rgba(27, 61, 146, 0.12) 0px 7px 21px 0px",
    "xl": "rgba(236, 72, 153, 0.3) 0px 0px 40px 0px"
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
      "main": "#63d297",
      "light": "hsl(148, 55%, 76%)",
      "dark": "hsl(148, 55%, 46%)"
    },
    "secondary": {
      "main": "#fa5d19",
      "light": "hsl(18, 96%, 69%)",
      "dark": "hsl(18, 96%, 39%)"
    },
    "background": {
      "default": "#121212",
      "paper": "#000000"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#f3f4f6"
    }
  },
  "typography": {
    "fontFamily": "'JetBrains Mono', sans-serif",
    "h1": {
      "fontSize": "36px",
      "fontWeight": "600",
      "lineHeight": "40px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "28px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.782966 -0.123928 0.0503315 / 0.05) 0px 25px 50px -12px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.3) 0px 0px 0px 2px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.07) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(76.5905 -43.4885 19.263 / 0.5) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.95) 0px 28px 60px -20px"
  ]
};

export default theme;
