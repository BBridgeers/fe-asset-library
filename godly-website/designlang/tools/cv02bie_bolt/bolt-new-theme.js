// React Theme — extracted from https://bolt.new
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
 *   };
 *   fontSizes: {
    '12': string;
    '14': string;
    '16': string;
    '18': string;
    '20': string;
    '22': string;
    '24': string;
    '30': string;
    '36': string;
    '48': string;
    '96': string;
 *   };
 *   space: {
    '1': string;
    '30': string;
    '48': string;
    '64': string;
    '76': string;
    '96': string;
    '113': string;
    '156': string;
    '192': string;
    '232': string;
    '256': string;
    '280': string;
    '296': string;
    '315': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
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
    "primary": "#2ba6ff",
    "secondary": "#8b5cf6",
    "accent": "#1488fc",
    "background": "#171719",
    "foreground": "#ffffff",
    "neutral50": "#ffffff",
    "neutral100": "#e5e7eb",
    "neutral200": "#111114",
    "neutral300": "#f3f0f5",
    "neutral400": "#2c2c30",
    "neutral500": "#d4d4dd",
    "neutral600": "#000000"
  },
  "fonts": {
    "body": "'Inter Display', sans-serif"
  },
  "fontSizes": {
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "22": "22px",
    "24": "24px",
    "30": "30px",
    "36": "36px",
    "48": "48px",
    "96": "96px"
  },
  "space": {
    "1": "1px",
    "30": "30px",
    "48": "48px",
    "64": "64px",
    "76": "76px",
    "96": "96px",
    "113": "113px",
    "156": "156px",
    "192": "192px",
    "232": "232px",
    "256": "256px",
    "280": "280px",
    "296": "296px",
    "315": "315px"
  },
  "radii": {
    "sm": "4px",
    "md": "7px",
    "lg": "16px",
    "xl": "24px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "rgb(255, 255, 255) 0px 0px 0px 0px, rgb(23, 23, 23) 0px 0px 0px 6px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "xl": "rgba(17, 114, 226, 0.6) 0px -15px 24.8px 0px"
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
      "main": "#2ba6ff",
      "light": "hsl(205, 100%, 73%)",
      "dark": "hsl(205, 100%, 43%)"
    },
    "secondary": {
      "main": "#8b5cf6",
      "light": "hsl(258, 90%, 81%)",
      "dark": "hsl(258, 90%, 51%)"
    },
    "background": {
      "default": "#171719",
      "paper": "#111114"
    },
    "text": {
      "primary": "#ffffff",
      "secondary": "#fffefe"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "36px",
      "fontWeight": "700",
      "lineHeight": "40px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "600",
      "lineHeight": "32px"
    },
    "h3": {
      "fontSize": "22px",
      "fontWeight": "400",
      "lineHeight": "33px"
    }
  },
  "shape": {
    "borderRadius": 7
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px",
    "rgb(255, 255, 255) 0px 0px 0px 0px, rgb(23, 23, 23) 0px 0px 0px 6px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(17, 114, 226, 0.6) 0px -15px 24.8px 0px"
  ]
};

export default theme;
