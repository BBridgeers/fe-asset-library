// React Theme — extracted from https://aave.com/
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
    '13': string;
    '14': string;
    '15': string;
    '16': string;
    '17': string;
    '18': string;
    '20': string;
    '24': string;
    '32': string;
    '40': string;
    '72': string;
    '13.3333': string;
 *   };
 *   space: {
    '0': string;
    '32': string;
    '48': string;
    '56': string;
    '64': string;
    '72': string;
    '80': string;
    '99': string;
    '116': string;
    '150': string;
    '158': string;
    '203': string;
    '258': string;
    '292': string;
    '302': string;
    '318': string;
 *   };
 *   radii: {
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    xs: string;
    lg: string;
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
    "secondary": "#978eff",
    "background": "#262228",
    "foreground": "#221d1d",
    "neutral50": "#ffffff",
    "neutral100": "#636161",
    "neutral200": "#f6f7f4",
    "neutral300": "#211d1d",
    "neutral400": "#000000",
    "neutral500": "#0f0f10",
    "neutral600": "#808080"
  },
  "fonts": {
    "body": "'Inter', sans-serif"
  },
  "fontSizes": {
    "13": "13px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "17": "17px",
    "18": "18px",
    "20": "20px",
    "24": "24px",
    "32": "32px",
    "40": "40px",
    "72": "72px",
    "13.3333": "13.3333px"
  },
  "space": {
    "0": "0px",
    "32": "32px",
    "48": "48px",
    "56": "56px",
    "64": "64px",
    "72": "72px",
    "80": "80px",
    "99": "99px",
    "116": "116px",
    "150": "150px",
    "158": "158px",
    "203": "203px",
    "258": "258px",
    "292": "292px",
    "302": "302px",
    "318": "318px"
  },
  "radii": {
    "md": "10px",
    "lg": "16px",
    "xl": "24px",
    "full": "1584px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.06) 0px 0px 0px 1.5px",
    "xs": "rgba(0, 0, 0, 0.06) 0px 1px 0px 0px",
    "lg": "rgba(33, 29, 29, 0.05) 0px 8px 20px 0px, rgba(0, 0, 0, 0.08) 0px 0px 6px 0px"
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
      "main": "#978eff",
      "light": "hsl(245, 100%, 93%)",
      "dark": "hsl(245, 100%, 63%)"
    },
    "background": {
      "default": "#262228",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#221d1d",
      "secondary": "#686666"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "500",
      "lineHeight": "35.2px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "500",
      "lineHeight": "32.4px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "500",
      "lineHeight": "27px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "500",
      "lineHeight": "24.48px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0.06) 0px 0px 0px 1.5px",
    "rgba(0, 0, 0, 0.06) 0px 1px 0px 0px",
    "rgba(0, 0, 0, 0.05) 0px 6px 20px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px",
    "rgba(33, 29, 29, 0.05) 0px 8px 20px 0px, rgba(0, 0, 0, 0.08) 0px 0px 6px 0px"
  ]
};

export default theme;
