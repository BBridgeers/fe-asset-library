// React Theme — extracted from https://harryjatkins.com/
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
    '8': string;
    '12': string;
    '14': string;
    '16': string;
 *   };
 *   space: {
    '8': string;
    '21': string;
    '32': string;
    '120': string;
    '221': string;
 *   };
 *   radii: {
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
    "primary": "#0000ee",
    "secondary": "#ffe0e1",
    "accent": "#f82e2a",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#292929",
    "neutral100": "#999999",
    "neutral200": "#c4c4c4",
    "neutral300": "#000000",
    "neutral400": "#f7f7f7",
    "neutral500": "#ebebeb",
    "neutral600": "#808080",
    "neutral700": "#afb2c0",
    "neutral800": "#1b1c28",
    "neutral900": "#171717"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "8": "8px",
    "12": "12px",
    "14": "14px",
    "16": "16px"
  },
  "space": {
    "8": "8px",
    "21": "21px",
    "32": "32px",
    "120": "120px",
    "221": "221px"
  },
  "radii": {
    "md": "6px",
    "full": "100px"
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
      "main": "#0000ee",
      "light": "hsl(240, 100%, 62%)",
      "dark": "hsl(240, 100%, 32%)"
    },
    "secondary": {
      "main": "#ffe0e1",
      "light": "hsl(358, 100%, 95%)",
      "dark": "hsl(358, 100%, 79%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#f7f7f7"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#292929"
    }
  },
  "typography": {
    "fontFamily": "'SoehneBuch', sans-serif",
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "8px",
      "fontWeight": "400",
      "lineHeight": "12px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": []
};

export default theme;
