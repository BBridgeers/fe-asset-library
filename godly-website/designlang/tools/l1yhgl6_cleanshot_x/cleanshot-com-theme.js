// React Theme — extracted from https://cleanshot.com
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
    '32': string;
    '36': string;
    '40': string;
    '48': string;
 *   };
 *   space: {
    '1': string;
    '15': string;
    '38': string;
    '43': string;
    '50': string;
    '60': string;
    '65': string;
    '75': string;
    '80': string;
    '90': string;
    '94': string;
    '100': string;
    '122': string;
    '138': string;
    '150': string;
    '180': string;
 *   };
 *   radii: {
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
    "primary": "#0669ff",
    "secondary": "#004ec5",
    "accent": "#e2eeff",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#333333",
    "neutral200": "#f6f6f6",
    "neutral300": "#ffffff",
    "neutral400": "#666666",
    "neutral500": "#dedede"
  },
  "fonts": {
    "body": "'Inter', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "32": "32px",
    "36": "36px",
    "40": "40px",
    "48": "48px"
  },
  "space": {
    "1": "1px",
    "15": "15px",
    "38": "38px",
    "43": "43px",
    "50": "50px",
    "60": "60px",
    "65": "65px",
    "75": "75px",
    "80": "80px",
    "90": "90px",
    "94": "94px",
    "100": "100px",
    "122": "122px",
    "138": "138px",
    "150": "150px",
    "180": "180px"
  },
  "radii": {
    "md": "8px",
    "lg": "16px",
    "xl": "20px",
    "full": "50px"
  },
  "shadows": {
    "sm": "rgb(226, 238, 255) 0px 0px 0px 4px",
    "xl": "rgba(0, 0, 0, 0.25) 0px 24px 50px 0px"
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
      "main": "#0669ff",
      "light": "hsl(216, 100%, 66%)",
      "dark": "hsl(216, 100%, 36%)"
    },
    "secondary": {
      "main": "#004ec5",
      "light": "hsl(216, 100%, 54%)",
      "dark": "hsl(216, 100%, 24%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#000000"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0000ee"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "32px",
      "fontWeight": "400",
      "lineHeight": "48px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "700",
      "lineHeight": "32px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "400",
      "lineHeight": "28.8px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgb(226, 238, 255) 0px 0px 0px 4px",
    "rgba(14, 12, 27, 0.05) 0px 14px 20px -8px",
    "rgba(0, 0, 0, 0.08) 0px 16px 24px 0px",
    "rgba(0, 0, 0, 0.25) 0px 24px 50px 0px"
  ]
};

export default theme;
