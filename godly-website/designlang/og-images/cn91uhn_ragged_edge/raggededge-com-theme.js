// React Theme — extracted from https://raggededge.com/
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '14': string;
    '16': string;
    '18': string;
    '20': string;
    '30': string;
    '40': string;
    '56': string;
    '78': string;
    '82': string;
 *   };
 *   space: {
    '2': string;
    '32': string;
    '41': string;
    '48': string;
    '80': string;
    '96': string;
    '112': string;
    '120': string;
    '126': string;
    '157': string;
    '180': string;
    '200': string;
    '229': string;
    '240': string;
    '320': string;
    '400': string;
 *   };
 *   radii: {
    sm: string;
    full: string;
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
    "primary": "#dcf2eb",
    "secondary": "#181f1f",
    "accent": "#1f3233",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#ffffff",
    "neutral100": "#000000",
    "neutral200": "#374151",
    "neutral300": "#d1d5db"
  },
  "fonts": {
    "body": "'ABCDiatype-Regular', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "30": "30px",
    "40": "40px",
    "56": "56px",
    "78": "78px",
    "82": "82px"
  },
  "space": {
    "2": "2px",
    "32": "32px",
    "41": "41px",
    "48": "48px",
    "80": "80px",
    "96": "96px",
    "112": "112px",
    "120": "120px",
    "126": "126px",
    "157": "157px",
    "180": "180px",
    "200": "200px",
    "229": "229px",
    "240": "240px",
    "320": "320px",
    "400": "400px"
  },
  "radii": {
    "sm": "4px",
    "full": "9999px"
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
      "main": "#dcf2eb",
      "light": "hsl(161, 46%, 95%)",
      "dark": "hsl(161, 46%, 76%)"
    },
    "secondary": {
      "main": "#181f1f",
      "light": "hsl(180, 13%, 26%)",
      "dark": "hsl(180, 13%, 10%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#181f1f"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#181f1f"
    }
  },
  "typography": {
    "fontFamily": "'Grit-Regular', sans-serif",
    "h1": {
      "fontSize": "40px",
      "fontWeight": "400",
      "lineHeight": "48px"
    },
    "h2": {
      "fontSize": "30px",
      "fontWeight": "400",
      "lineHeight": "30px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 4
  },
  "shadows": []
};

export default theme;
