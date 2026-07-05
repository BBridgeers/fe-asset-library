// React Theme — extracted from https://www.shopify.com/editions/spring2026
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
    neutral700: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '11': string;
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '24': string;
    '40': string;
    '103.6': string;
    '88.3696': string;
    '58.2772': string;
 *   };
 *   space: {
    '1': string;
    '20': string;
    '28': string;
    '32': string;
    '40': string;
    '48': string;
    '56': string;
    '64': string;
    '96': string;
    '100': string;
    '140': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    xl: string;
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
    "background": "#090909",
    "foreground": "#ffffff",
    "neutral50": "#ffffff",
    "neutral100": "#090909",
    "neutral200": "#000000",
    "neutral300": "#8c8c8c",
    "neutral400": "#ececec",
    "neutral500": "#2a2a2a",
    "neutral600": "#c9c9c9",
    "neutral700": "#6a7282"
  },
  "fonts": {
    "body": "'Inter-Variable', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "24": "24px",
    "40": "40px",
    "103.6": "103.6px",
    "88.3696": "88.3696px",
    "58.2772": "58.2772px"
  },
  "space": {
    "1": "1px",
    "20": "20px",
    "28": "28px",
    "32": "32px",
    "40": "40px",
    "48": "48px",
    "56": "56px",
    "64": "64px",
    "96": "96px",
    "100": "100px",
    "140": "140px"
  },
  "radii": {
    "sm": "3px",
    "md": "6px",
    "xl": "18px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.1) 0px 0px 0px 1px"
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
      "default": "#090909",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#ffffff",
      "secondary": "#090909"
    }
  },
  "typography": {
    "fontFamily": "'Inter-Variable', sans-serif",
    "h1": {
      "fontSize": "40px",
      "fontWeight": "400",
      "lineHeight": "36.8px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "26.4px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
    "rgba(0, 0, 0, 0.1) 0px 0px 0px 1px"
  ]
};

export default theme;
