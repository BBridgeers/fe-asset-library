// React Theme — extracted from https://www.shopify.com/editions/winter2026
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
    neutral700: string;
    neutral800: string;
    neutral900: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '13': string;
    '14': string;
    '16': string;
    '17': string;
    '18': string;
    '20': string;
    '24': string;
    '32': string;
    '176.14': string;
    '59.6141': string;
    '40.9825': string;
    '27.2456': string;
 *   };
 *   space: {
    '0': string;
    '30': string;
    '39': string;
    '50': string;
    '60': string;
    '80': string;
    '88': string;
    '100': string;
    '112': string;
    '120': string;
    '130': string;
    '152': string;
    '160': string;
    '200': string;
    '216': string;
    '230': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
    lg: string;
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
    "primary": "#f7f7ee",
    "secondary": "#292919",
    "accent": "#8051ff",
    "background": "#000000",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#dcdcd0",
    "neutral200": "#909083",
    "neutral300": "#ffffff",
    "neutral400": "#5c5c4e",
    "neutral500": "#303030",
    "neutral600": "#434343",
    "neutral700": "#c9c9c9",
    "neutral800": "#6a7282",
    "neutral900": "#9a9a92"
  },
  "fonts": {
    "body": "'PP Neue Montreal', sans-serif"
  },
  "fontSizes": {
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "17": "17px",
    "18": "18px",
    "20": "20px",
    "24": "24px",
    "32": "32px",
    "176.14": "176.14px",
    "59.6141": "59.6141px",
    "40.9825": "40.9825px",
    "27.2456": "27.2456px"
  },
  "space": {
    "0": "0px",
    "30": "30px",
    "39": "39px",
    "50": "50px",
    "60": "60px",
    "80": "80px",
    "88": "88px",
    "100": "100px",
    "112": "112px",
    "120": "120px",
    "130": "130px",
    "152": "152px",
    "160": "160px",
    "200": "200px",
    "216": "216px",
    "230": "230px"
  },
  "radii": {
    "xs": "2px",
    "md": "6px",
    "lg": "12px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.13) 3px 6px 12px 0px"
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
      "main": "#f7f7ee",
      "light": "hsl(60, 36%, 95%)",
      "dark": "hsl(60, 36%, 80%)"
    },
    "secondary": {
      "main": "#292919",
      "light": "hsl(60, 24%, 28%)",
      "dark": "hsl(60, 24%, 10%)"
    },
    "background": {
      "default": "#000000",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'Inter-Variable', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "700",
      "lineHeight": "30.4px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "700",
      "lineHeight": "22.8px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.13) 3px 6px 12px 0px"
  ]
};

export default theme;
