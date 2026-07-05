// React Theme — extracted from https://readymag.com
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
    '0': string;
    '12': string;
    '14': string;
    '15': string;
    '16': string;
    '18': string;
    '24': string;
    '30': string;
    '40': string;
    '80': string;
 *   };
 *   space: {
    '3': string;
    '23': string;
    '27': string;
    '30': string;
    '35': string;
    '45': string;
    '58': string;
    '86': string;
    '128': string;
 *   };
 *   radii: {
    md: string;
    lg: string;
    xl: string;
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
    "primary": "#ff5000",
    "secondary": "#8800ff",
    "accent": "#b2cc00",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#ffffff",
    "neutral100": "#282828",
    "neutral200": "#000000",
    "neutral300": "#d6d6d6",
    "neutral400": "#141414",
    "neutral500": "#808080",
    "neutral600": "#444444",
    "neutral700": "#f4f4f4",
    "neutral800": "#e7e7e7",
    "neutral900": "#c7c7c7"
  },
  "fonts": {
    "body": "'Graphik', sans-serif"
  },
  "fontSizes": {
    "0": "0px",
    "12": "12px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "18": "18px",
    "24": "24px",
    "30": "30px",
    "40": "40px",
    "80": "80px"
  },
  "space": {
    "3": "3px",
    "23": "23px",
    "27": "27px",
    "30": "30px",
    "35": "35px",
    "45": "45px",
    "58": "58px",
    "86": "86px",
    "128": "128px"
  },
  "radii": {
    "md": "10px",
    "lg": "16px",
    "xl": "20px",
    "full": "200px"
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
      "main": "#ff5000",
      "light": "hsl(19, 100%, 65%)",
      "dark": "hsl(19, 100%, 35%)"
    },
    "secondary": {
      "main": "#8800ff",
      "light": "hsl(272, 100%, 65%)",
      "dark": "hsl(272, 100%, 35%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#e7e7e7"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#282828"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "40px",
      "fontWeight": "400",
      "lineHeight": "40px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "30px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": []
};

export default theme;
