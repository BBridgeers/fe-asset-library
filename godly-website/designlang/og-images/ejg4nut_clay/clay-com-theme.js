// React Theme — extracted from https://www.clay.com/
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '14': string;
    '16': string;
    '18': string;
    '20': string;
    '24': string;
    '48': string;
    '60': string;
    '72': string;
    '88': string;
    '23.2': string;
    '13.92': string;
    '12.8': string;
 *   };
 *   space: {
    '1': string;
    '32': string;
    '40': string;
    '48': string;
    '64': string;
    '80': string;
    '96': string;
    '120': string;
    '161': string;
    '173': string;
    '208': string;
    '244': string;
    '264': string;
    '288': string;
    '307': string;
    '316': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    md: string;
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
    "primary": "#f4f3f0",
    "secondary": "#808000",
    "accent": "#f0f8ff",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#7b7974",
    "neutral300": "#1b1a18",
    "neutral400": "#55534e",
    "neutral500": "#d1cdc7",
    "neutral600": "#fff0fa",
    "neutral700": "#374151",
    "neutral800": "#bfc4cd"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "24": "24px",
    "48": "48px",
    "60": "60px",
    "72": "72px",
    "88": "88px",
    "23.2": "23.2px",
    "13.92": "13.92px",
    "12.8": "12.8px"
  },
  "space": {
    "1": "1px",
    "32": "32px",
    "40": "40px",
    "48": "48px",
    "64": "64px",
    "80": "80px",
    "96": "96px",
    "120": "120px",
    "161": "161px",
    "173": "173px",
    "208": "208px",
    "244": "244px",
    "264": "264px",
    "288": "288px",
    "307": "307px",
    "316": "316px"
  },
  "radii": {
    "sm": "4px",
    "md": "8px",
    "lg": "16px",
    "xl": "23px",
    "full": "1600px"
  },
  "shadows": {
    "sm": "rgba(255, 255, 255, 0.03) 0px 0px 0px 1px inset",
    "md": "rgba(0, 0, 0, 0.15) 0px 4px 8px 0px",
    "xl": "rgb(255, 255, 255) 0px 24px 64px 24px"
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
      "main": "#f4f3f0",
      "light": "hsl(45, 15%, 95%)",
      "dark": "hsl(45, 15%, 80%)"
    },
    "secondary": {
      "main": "#808000",
      "light": "hsl(60, 100%, 40%)",
      "dark": "hsl(60, 100%, 10%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#035d44"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#fefdfb"
    }
  },
  "typography": {
    "fontFamily": "'Phosphor', sans-serif",
    "h1": {
      "fontSize": "48px",
      "fontWeight": "500",
      "lineHeight": "48px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "31.2px"
    },
    "h3": {
      "fontSize": "23.2px",
      "fontWeight": "500",
      "lineHeight": "29px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 100px inset",
    "rgb(240, 248, 255) 0px 0px 0px 2px inset",
    "rgb(255, 243, 237) 0px 0px 0px 2px inset",
    "rgb(252, 254, 226) 0px 0px 0px 2px inset",
    "rgb(255, 240, 250) 0px 0px 0px 2px inset"
  ]
};

export default theme;
