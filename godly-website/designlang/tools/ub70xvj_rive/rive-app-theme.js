// React Theme — extracted from https://rive.app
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
    neutral700: string;
    neutral800: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '11': string;
    '12': string;
    '13': string;
    '14': string;
    '16': string;
    '20': string;
    '24': string;
    '40': string;
 *   };
 *   space: {
    '1': string;
    '8': string;
    '24': string;
    '27': string;
    '30': string;
    '38': string;
    '50': string;
    '60': string;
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
    "primary": "#0000ee",
    "secondary": "#ffa41c",
    "background": "#000000",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#f1f1f1",
    "neutral300": "#999999",
    "neutral400": "#aaaaaa",
    "neutral500": "#121212",
    "neutral600": "#262626",
    "neutral700": "#1d1d1d",
    "neutral800": "#767676"
  },
  "fonts": {
    "body": "'Inter Regular', sans-serif"
  },
  "fontSizes": {
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "40": "40px"
  },
  "space": {
    "1": "1px",
    "8": "8px",
    "24": "24px",
    "27": "27px",
    "30": "30px",
    "38": "38px",
    "50": "50px",
    "60": "60px"
  },
  "radii": {
    "sm": "4px",
    "md": "8px",
    "xl": "20px"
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
      "main": "#0000ee",
      "light": "hsl(240, 100%, 62%)",
      "dark": "hsl(240, 100%, 32%)"
    },
    "secondary": {
      "main": "#ffa41c",
      "light": "hsl(36, 100%, 70%)",
      "dark": "hsl(36, 100%, 40%)"
    },
    "background": {
      "default": "#000000",
      "paper": "#262626"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0000ee"
    }
  },
  "typography": {
    "fontFamily": "'Inter', sans-serif",
    "h1": {
      "fontSize": "40px",
      "fontWeight": "500",
      "lineHeight": "48px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "500",
      "lineHeight": "33.6px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "500",
      "lineHeight": "24px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "13px",
      "fontWeight": "500",
      "lineHeight": "22.1px"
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
