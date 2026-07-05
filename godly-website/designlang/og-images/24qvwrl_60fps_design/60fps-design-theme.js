// React Theme — extracted from https://60fps.design/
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
    neutral500: string;
    neutral600: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '4': string;
    '10': string;
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '20': string;
    '13.3333': string;
 *   };
 *   space: {
    '3': string;
    '30': string;
    '80': string;
    '146': string;
    '200': string;
    '328': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    xs: string;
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
    "primary": "#0000ee",
    "secondary": "#0061fe",
    "background": "#f5f5f5",
    "foreground": "#000000",
    "neutral50": "#eeeeee",
    "neutral100": "#000000",
    "neutral200": "#5c5c5c",
    "neutral300": "#ffffff",
    "neutral400": "#adadad",
    "neutral500": "#9d968e",
    "neutral600": "#eaeaea"
  },
  "fonts": {
    "body": "'Arial', sans-serif"
  },
  "fontSizes": {
    "4": "4px",
    "10": "10px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "20": "20px",
    "13.3333": "13.3333px"
  },
  "space": {
    "3": "3px",
    "30": "30px",
    "80": "80px",
    "146": "146px",
    "200": "200px",
    "328": "328px"
  },
  "radii": {
    "sm": "4px",
    "md": "10px",
    "xl": "20px",
    "full": "9999px"
  },
  "shadows": {
    "xs": "rgba(0, 0, 0, 0) 1px 1px 1px 0px",
    "sm": "rgba(0, 0, 0, 0.2) 0px 0px 4px 0px"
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
      "main": "#0061fe",
      "light": "hsl(217, 100%, 65%)",
      "dark": "hsl(217, 100%, 35%)"
    },
    "background": {
      "default": "#f5f5f5",
      "paper": "#fafafa"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0000ee"
    }
  },
  "typography": {
    "fontFamily": "'helvetica neue', sans-serif",
    "h3": {
      "fontSize": "20px",
      "fontWeight": "500",
      "lineHeight": "28px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "12px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 10
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 1px 1px 1px 0px",
    "rgba(0, 0, 0, 0.2) 0px 0px 4px 0px"
  ]
};

export default theme;
