// React Theme — extracted from https://www.sketch.com/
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
    heading: string;
 *   };
 *   fontSizes: {
    '10': string;
    '11': string;
    '12': string;
    '14': string;
    '15': string;
    '16': string;
    '17': string;
    '20': string;
    '22': string;
    '24': string;
    '44': string;
    '76': string;
 *   };
 *   space: {
    '1': string;
    '52': string;
    '76': string;
    '88': string;
    '96': string;
    '110': string;
    '128': string;
    '212': string;
    '244': string;
    '352': string;
    '376': string;
    '424': string;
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
    xs: string;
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
    "primary": "#0000ee",
    "secondary": "#ff7843",
    "accent": "#ff0000",
    "background": "#f5f5f5",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#212123",
    "neutral200": "#ffffff",
    "neutral300": "#5c5c5c",
    "neutral400": "#151515",
    "neutral500": "#f5f5f5",
    "neutral600": "#adadad"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif",
    "heading": "'Reckless', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "17": "17px",
    "20": "20px",
    "22": "22px",
    "24": "24px",
    "44": "44px",
    "76": "76px"
  },
  "space": {
    "1": "1px",
    "52": "52px",
    "76": "76px",
    "88": "88px",
    "96": "96px",
    "110": "110px",
    "128": "128px",
    "212": "212px",
    "244": "244px",
    "352": "352px",
    "376": "376px",
    "424": "424px"
  },
  "radii": {
    "sm": "3px",
    "md": "8px",
    "lg": "16px",
    "xl": "24px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.1) 0px 2px 4px 0px",
    "xs": "rgba(0, 0, 0, 0.1) 0px 1px 2px 0px",
    "md": "rgba(0, 0, 0, 0.08) 0px 4px 8px 0px",
    "xl": "rgb(200, 171, 173) 0px 40px 200px 0px"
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
      "main": "#0000ee",
      "light": "hsl(240, 100%, 62%)",
      "dark": "hsl(240, 100%, 32%)"
    },
    "secondary": {
      "main": "#ff7843",
      "light": "hsl(17, 100%, 78%)",
      "dark": "hsl(17, 100%, 48%)"
    },
    "background": {
      "default": "#f5f5f5",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#212123"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "44px",
      "fontWeight": "500",
      "lineHeight": "48px",
      "fontFamily": "'Reckless', sans-serif"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "32px",
      "fontFamily": "'Reckless', sans-serif"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "500",
      "lineHeight": "28px",
      "fontFamily": "'Reckless', sans-serif"
    },
    "body1": {
      "fontSize": "17px",
      "fontWeight": "300",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgb(230, 230, 230) 0px 0px 0px 1px, rgba(0, 0, 0, 0.04) 0px 1px 2px 0px inset",
    "rgba(0, 0, 0, 0.1) 0px 0.5px 1px 0.5px inset",
    "rgba(0, 0, 0, 0.05) 0px 1px 1px 0px inset, rgba(255, 255, 255, 0.5) 0px 1px 4px 0px inset, rgba(0, 0, 0, 0.94) 0px -2px 4px 0px inset, rgba(0, 0, 0, 0.2) 0px 1px 4px 0px",
    "rgba(0, 0, 0, 0.1) 0px 1px 2px 0px",
    "rgba(0, 0, 0, 0.2) 0px 1px 3px 0px"
  ]
};

export default theme;
