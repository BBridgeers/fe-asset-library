// React Theme — extracted from https://www.norgram.co/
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
    neutral700: string;
    neutral800: string;
    neutral900: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '14': string;
    '16': string;
    '36': string;
    '77.4589': string;
 *   };
 *   space: {
    '1': string;
    '25': string;
    '30': string;
    '50': string;
    '60': string;
    '68': string;
    '80': string;
    '90': string;
    '100': string;
    '118': string;
    '230': string;
 *   };
 *   radii: {
    xs: string;
    sm: string;
    md: string;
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
    "primary": "#ff4000",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#777777",
    "neutral200": "#efefef",
    "neutral300": "#1a1a1a",
    "neutral400": "#cecece",
    "neutral500": "#f3f3f3",
    "neutral600": "#232323",
    "neutral700": "#ffffff",
    "neutral800": "#555555",
    "neutral900": "#5e5e5e"
  },
  "fonts": {
    "body": "'Helvetica Now Display - Medium', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "36": "36px",
    "77.4589": "77.4589px"
  },
  "space": {
    "1": "1px",
    "25": "25px",
    "30": "30px",
    "50": "50px",
    "60": "60px",
    "68": "68px",
    "80": "80px",
    "90": "90px",
    "100": "100px",
    "118": "118px",
    "230": "230px"
  },
  "radii": {
    "xs": "2px",
    "sm": "5px",
    "md": "10px",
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
      "main": "#ff4000",
      "light": "hsl(15, 100%, 65%)",
      "dark": "hsl(15, 100%, 35%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#141414"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#777777"
    }
  },
  "typography": {
    "fontFamily": "'Helvetica Now Display - Regular', sans-serif",
    "h1": {
      "fontSize": "36px",
      "fontWeight": "400",
      "lineHeight": "39.6px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "10px",
      "fontWeight": "400",
      "lineHeight": "11px"
    }
  },
  "shape": {
    "borderRadius": 10
  },
  "shadows": []
};

export default theme;
