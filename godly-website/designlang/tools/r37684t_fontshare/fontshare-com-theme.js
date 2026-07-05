// React Theme — extracted from https://www.fontshare.com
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
    '10': string;
    '12': string;
    '14': string;
    '16': string;
    '24': string;
    '64': string;
    '120': string;
 *   };
 *   space: {
    '1': string;
    '40': string;
    '60': string;
    '75': string;
    '100': string;
 *   };
 *   radii: {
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
    "primary": "#fff1b5",
    "secondary": "#bafbff",
    "accent": "#ffcfcf",
    "background": "#ffffe3",
    "foreground": "#000000",
    "neutral50": "#10100e",
    "neutral100": "#c0c0ab",
    "neutral200": "#000000",
    "neutral300": "#30302b",
    "neutral400": "#ffffe3",
    "neutral500": "#606055",
    "neutral600": "#ffffff"
  },
  "fonts": {
    "body": "'_Clash_Display_Variable', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "24": "24px",
    "64": "64px",
    "120": "120px"
  },
  "space": {
    "1": "1px",
    "40": "40px",
    "60": "60px",
    "75": "75px",
    "100": "100px"
  },
  "radii": {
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
      "main": "#fff1b5",
      "light": "hsl(49, 100%, 95%)",
      "dark": "hsl(49, 100%, 70%)"
    },
    "secondary": {
      "main": "#bafbff",
      "light": "hsl(183, 100%, 95%)",
      "dark": "hsl(183, 100%, 71%)"
    },
    "background": {
      "default": "#ffffe3",
      "paper": "#f8f8dd"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#10100e"
    }
  },
  "typography": {
    "fontFamily": "'Passenger-Sans', sans-serif",
    "h1": {
      "fontSize": "64px",
      "fontWeight": "600",
      "lineHeight": "72px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "500",
      "lineHeight": "29px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "19px"
    },
    "body2": {
      "fontSize": "12px",
      "fontWeight": "500",
      "lineHeight": "14px"
    }
  },
  "shape": {
    "borderRadius": 9999
  },
  "shadows": []
};

export default theme;
