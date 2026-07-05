// React Theme — extracted from https://screen.studio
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
    '16': string;
    '18': string;
    '24': string;
    '26': string;
    '36': string;
    '38': string;
    '48': string;
    '50': string;
    '62': string;
    '70': string;
    '26.4': string;
    '21.12': string;
 *   };
 *   space: {
    '1': string;
    '20': string;
    '23': string;
    '32': string;
    '38': string;
    '45': string;
    '48': string;
    '60': string;
    '64': string;
    '80': string;
    '96': string;
    '120': string;
    '128': string;
    '181': string;
    '400': string;
 *   };
 *   radii: {
    md: string;
    lg: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    lg: string;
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
    "primary": "#4d2ff5",
    "secondary": "#a091fa",
    "accent": "#8c78f9",
    "background": "#000000",
    "foreground": "#ffffff",
    "neutral50": "#ffffff",
    "neutral100": "#13151b",
    "neutral200": "#000000",
    "neutral300": "#1b1e26",
    "neutral400": "#444444",
    "neutral500": "#a0a0a0",
    "neutral600": "#2d3240",
    "neutral700": "#3d4457",
    "neutral800": "#0c0c0c"
  },
  "fonts": {
    "body": "'Material Symbols Rounded', sans-serif"
  },
  "fontSizes": {
    "16": "16px",
    "18": "18px",
    "24": "24px",
    "26": "26px",
    "36": "36px",
    "38": "38px",
    "48": "48px",
    "50": "50px",
    "62": "62px",
    "70": "70px",
    "26.4": "26.4px",
    "21.12": "21.12px"
  },
  "space": {
    "1": "1px",
    "20": "20px",
    "23": "23px",
    "32": "32px",
    "38": "38px",
    "45": "45px",
    "48": "48px",
    "60": "60px",
    "64": "64px",
    "80": "80px",
    "96": "96px",
    "120": "120px",
    "128": "128px",
    "181": "181px",
    "400": "400px"
  },
  "radii": {
    "md": "9px",
    "lg": "12px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.267) 0px 2px 2px 0px",
    "lg": "rgba(0, 0, 0, 0.4) 0px 0px 20px 10px",
    "xl": "rgb(0, 0, 0) 0px 0px 200px 200px inset"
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
      "main": "#4d2ff5",
      "light": "hsl(249, 91%, 72%)",
      "dark": "hsl(249, 91%, 42%)"
    },
    "secondary": {
      "main": "#a091fa",
      "light": "hsl(249, 91%, 92%)",
      "dark": "hsl(249, 91%, 62%)"
    },
    "background": {
      "default": "#000000",
      "paper": "#0e0f11"
    },
    "text": {
      "primary": "#ffffff",
      "secondary": "#000000"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "36px",
      "fontWeight": "449",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0.267) 0px 2px 2px 0px",
    "rgba(0, 0, 0, 0.4) 0px 0px 20px 10px",
    "rgba(160, 145, 250, 0) 0px 0px 40px 10px",
    "rgba(160, 145, 250, 0.1) 0px 0px 40px 10px",
    "rgb(0, 0, 0) 0px 0px 200px 200px inset"
  ]
};

export default theme;
