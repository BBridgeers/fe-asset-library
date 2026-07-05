// React Theme — extracted from https://klim.co.nz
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
    '1': string;
    '14': string;
    '16': string;
    '25': string;
 *   };
 *   space: {
    '2': string;
    '20': string;
    '30': string;
    '61': string;
    '122': string;
    '400': string;
 *   };
 *   radii: {
    xs: string;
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
    "primary": "#d33c03",
    "secondary": "#24a7f2",
    "accent": "#0000ff",
    "background": "#000000",
    "foreground": "#ffffff",
    "neutral50": "#ffffff",
    "neutral100": "#8d8d8d",
    "neutral200": "#555555",
    "neutral300": "#7f7f7f",
    "neutral400": "#000000",
    "neutral500": "#1c1c1c",
    "neutral600": "#646464",
    "neutral700": "#353535",
    "neutral800": "#cecece"
  },
  "fonts": {
    "body": "'SOEHNE_IKON', sans-serif"
  },
  "fontSizes": {
    "1": "1px",
    "14": "14px",
    "16": "16px",
    "25": "25px"
  },
  "space": {
    "2": "2px",
    "20": "20px",
    "30": "30px",
    "61": "61px",
    "122": "122px",
    "400": "400px"
  },
  "radii": {
    "xs": "2px"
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
      "main": "#d33c03",
      "light": "hsl(16, 97%, 57%)",
      "dark": "hsl(16, 97%, 27%)"
    },
    "secondary": {
      "main": "#24a7f2",
      "light": "hsl(202, 89%, 70%)",
      "dark": "hsl(202, 89%, 40%)"
    },
    "background": {
      "default": "#000000",
      "paper": "#d33c03"
    },
    "text": {
      "primary": "#ffffff",
      "secondary": "#000000"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h2": {
      "fontSize": "25px",
      "fontWeight": "700",
      "lineHeight": "24.5px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "1px",
      "fontWeight": "400",
      "lineHeight": "1.5px"
    }
  },
  "shape": {
    "borderRadius": 2
  },
  "shadows": []
};

export default theme;
