// React Theme — extracted from https://www.becaneparis.com/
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
    neutral400: string;
    neutral500: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '1': string;
    '8': string;
    '12': string;
    '16': string;
    '30': string;
 *   };
 *   space: {
    '2': string;
    '86': string;
    '100': string;
    '443': string;
 *   };
 *   radii: {
    xs: string;
 *   };
 *   shadows: {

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
    "primary": "#ff0000",
    "background": "#f6f6f6",
    "foreground": "#000000",
    "neutral50": "#0a0a0a",
    "neutral100": "#000000",
    "neutral200": "#b2b2b2",
    "neutral300": "#ffffff",
    "neutral400": "#f6f6f6",
    "neutral500": "#e6e6e6"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "1": "1px",
    "8": "8px",
    "12": "12px",
    "16": "16px",
    "30": "30px"
  },
  "space": {
    "2": "2px",
    "86": "86px",
    "100": "100px",
    "443": "443px"
  },
  "radii": {
    "xs": "1px"
  },
  "shadows": {},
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
      "main": "#ff0000",
      "light": "hsl(0, 100%, 65%)",
      "dark": "hsl(0, 100%, 35%)"
    },
    "background": {
      "default": "#f6f6f6",
      "paper": "#ff0000"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0a0a0a"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h2": {
      "fontSize": "30px",
      "fontWeight": "700",
      "lineHeight": "30px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "1px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 1
  },
  "shadows": []
};

export default theme;
