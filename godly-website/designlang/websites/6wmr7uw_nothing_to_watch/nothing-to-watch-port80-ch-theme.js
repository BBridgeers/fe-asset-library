// React Theme — extracted from https://nothing-to-watch.port80.ch/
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
    neutral400: string;
    neutral500: string;
    neutral600: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '8': string;
    '16': string;
    '38.4': string;
    '14.4': string;
    '12.8': string;
    '11.2': string;
 *   };
 *   space: {
    '2': string;
    '13': string;
    '26': string;
    '38': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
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
    "background": "#0a0a0a",
    "foreground": "#000000",
    "neutral50": "#262626",
    "neutral100": "#fafafa",
    "neutral200": "#000000",
    "neutral300": "#c8c8c8",
    "neutral400": "#0a0a0a",
    "neutral500": "#171717",
    "neutral600": "#a8a8b0"
  },
  "fonts": {
    "body": "'DM Sans', sans-serif"
  },
  "fontSizes": {
    "8": "8px",
    "16": "16px",
    "38.4": "38.4px",
    "14.4": "14.4px",
    "12.8": "12.8px",
    "11.2": "11.2px"
  },
  "space": {
    "2": "2px",
    "13": "13px",
    "26": "26px",
    "38": "38px"
  },
  "radii": {
    "sm": "5px",
    "md": "10px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px"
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
    "background": {
      "default": "#0a0a0a",
      "paper": "#0a0a0a"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#fafafa"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "38.4px",
      "fontWeight": "900",
      "lineHeight": "38.4px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "600",
      "lineHeight": "22.4px"
    },
    "body2": {
      "fontSize": "8px",
      "fontWeight": "600",
      "lineHeight": "10.6667px"
    }
  },
  "shape": {
    "borderRadius": 10
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px"
  ]
};

export default theme;
