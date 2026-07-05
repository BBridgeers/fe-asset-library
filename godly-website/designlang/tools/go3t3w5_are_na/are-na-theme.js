// React Theme — extracted from https://www.are.na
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
    neutral600: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '16': string;
    '14.4': string;
    '12.5': string;
 *   };
 *   space: {
    '5': string;
    '35': string;
    '65': string;
    '100': string;
    '130': string;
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
    "primary": "#00075f",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#333333",
    "neutral200": "#ffffff",
    "neutral300": "#696969",
    "neutral400": "#dedede",
    "neutral500": "#ededed",
    "neutral600": "#999999"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "16": "16px",
    "14.4": "14.4px",
    "12.5": "12.5px"
  },
  "space": {
    "5": "5px",
    "35": "35px",
    "65": "65px",
    "100": "100px",
    "130": "130px"
  },
  "radii": {
    "sm": "3px",
    "full": "50px"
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
      "main": "#00075f",
      "light": "hsl(236, 100%, 34%)",
      "dark": "hsl(236, 100%, 10%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#00075f"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#696969"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "12.5px",
      "fontWeight": "700",
      "lineHeight": "0px"
    }
  },
  "shape": {
    "borderRadius": 3
  },
  "shadows": []
};

export default theme;
