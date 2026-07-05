// React Theme — extracted from https://jitter.video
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '15': string;
    '16': string;
    '17': string;
    '18': string;
    '20': string;
    '21': string;
    '30': string;
    '48': string;
    '80': string;
 *   };
 *   space: {
    '5': string;
    '30': string;
    '40': string;
    '60': string;
    '70': string;
    '80': string;
    '98': string;
    '120': string;
    '160': string;
    '180': string;
    '190': string;
    '200': string;
    '210': string;
    '265': string;
 *   };
 *   radii: {
    xl: string;
    full: string;
 *   };
 *   shadows: {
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
    "primary": "#f5ff63",
    "secondary": "#da0000",
    "accent": "#17082c",
    "background": "#17082c",
    "foreground": "#000000",
    "neutral50": "#19171c",
    "neutral100": "#ffffff",
    "neutral200": "#000000",
    "neutral300": "#f2f1f3",
    "neutral400": "#97979b"
  },
  "fonts": {
    "body": "'Helvetica Neue', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "15": "15px",
    "16": "16px",
    "17": "17px",
    "18": "18px",
    "20": "20px",
    "21": "21px",
    "30": "30px",
    "48": "48px",
    "80": "80px"
  },
  "space": {
    "5": "5px",
    "30": "30px",
    "40": "40px",
    "60": "60px",
    "70": "70px",
    "80": "80px",
    "98": "98px",
    "120": "120px",
    "160": "160px",
    "180": "180px",
    "190": "190px",
    "200": "200px",
    "210": "210px",
    "265": "265px"
  },
  "radii": {
    "xl": "20px",
    "full": "60px"
  },
  "shadows": {
    "xl": "rgba(25, 23, 28, 0) 0px 69px 19px 0px, rgba(25, 23, 28, 0.01) 0px 44px 18px 0px, rgba(25, 23, 28, 0.05) 0px 25px 15px 0px, rgba(25, 23, 28, 0.09) 0px 11px 11px 0px, rgba(25, 23, 28, 0.1) 0px 3px 6px 0px"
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
      "main": "#f5ff63",
      "light": "hsl(64, 100%, 84%)",
      "dark": "hsl(64, 100%, 54%)"
    },
    "secondary": {
      "main": "#da0000",
      "light": "hsl(0, 100%, 58%)",
      "dark": "hsl(0, 100%, 28%)"
    },
    "background": {
      "default": "#17082c",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#19171c"
    }
  },
  "typography": {
    "fontFamily": "'Helvetica Neue', sans-serif",
    "h1": {
      "fontSize": "48px",
      "fontWeight": "800",
      "lineHeight": "48px"
    },
    "h2": {
      "fontSize": "30px",
      "fontWeight": "800",
      "lineHeight": "30px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "600",
      "lineHeight": "30px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "600",
      "lineHeight": "18px"
    }
  },
  "shape": {
    "borderRadius": 20
  },
  "shadows": [
    "rgba(25, 23, 28, 0) 0px 69px 19px 0px, rgba(25, 23, 28, 0.01) 0px 44px 18px 0px, rgba(25, 23, 28, 0.05) 0px 25px 15px 0px, rgba(25, 23, 28, 0.09) 0px 11px 11px 0px, rgba(25, 23, 28, 0.1) 0px 3px 6px 0px"
  ]
};

export default theme;
