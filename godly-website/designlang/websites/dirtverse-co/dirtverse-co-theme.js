// React Theme — extracted from https://dirtverse.co/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
    neutral400: string;
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '13': string;
    '14': string;
    '15': string;
    '16': string;
    '18': string;
    '20': string;
    '22': string;
    '29': string;
    '40': string;
    '55': string;
 *   };
 *   space: {
    '2': string;
    '15': string;
    '18': string;
    '24': string;
    '30': string;
    '40': string;
    '48': string;
    '100': string;
    '120': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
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
    "primary": "#ebff00",
    "secondary": "#0000ee",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#f2f2ef",
    "neutral300": "#352e22",
    "neutral400": "#808080"
  },
  "fonts": {
    "body": "'Inter tight Medium', sans-serif",
    "mono": "'Chivo Mono', monospace"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "22": "22px",
    "29": "29px",
    "40": "40px",
    "55": "55px"
  },
  "space": {
    "2": "2px",
    "15": "15px",
    "18": "18px",
    "24": "24px",
    "30": "30px",
    "40": "40px",
    "48": "48px",
    "100": "100px",
    "120": "120px"
  },
  "radii": {
    "sm": "3px",
    "md": "8px",
    "full": "999px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 1px inset"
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
      "main": "#ebff00",
      "light": "hsl(65, 100%, 65%)",
      "dark": "hsl(65, 100%, 35%)"
    },
    "secondary": {
      "main": "#0000ee",
      "light": "hsl(240, 100%, 62%)",
      "dark": "hsl(240, 100%, 32%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#f7f7f7"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0000ee"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "40px",
      "fontWeight": "400",
      "lineHeight": "40px"
    },
    "h2": {
      "fontSize": "29px",
      "fontWeight": "400",
      "lineHeight": "26.1px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "20px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "400",
      "lineHeight": "19.8px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 1px inset"
  ]
};

export default theme;
