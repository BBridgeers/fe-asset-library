// React Theme — extracted from https://www.magmamusicagency.com/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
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
    '16': string;
    '20': string;
    '56': string;
 *   };
 *   space: {
    '12': string;
    '150': string;
 *   };
 *   radii: {
    lg: string;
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
    "background": "#000000",
    "foreground": "#ffffff",
    "neutral50": "#ffffff",
    "neutral100": "#a6a6a6",
    "neutral200": "#505050",
    "neutral300": "#000000"
  },
  "fonts": {
    "body": "'area-normal', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "16": "16px",
    "20": "20px",
    "56": "56px"
  },
  "space": {
    "12": "12px",
    "150": "150px"
  },
  "radii": {
    "lg": "14px"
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
    "background": {
      "default": "#000000",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#ffffff",
      "secondary": "#a6a6a6"
    }
  },
  "typography": {
    "fontFamily": "'franklin-gothic-urw-cond', sans-serif",
    "h1": {
      "fontSize": "56px",
      "fontWeight": "400",
      "lineHeight": "56px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "25px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body2": {
      "fontSize": "10px",
      "fontWeight": "400",
      "lineHeight": "10px"
    }
  },
  "shape": {
    "borderRadius": 14
  },
  "shadows": []
};

export default theme;
