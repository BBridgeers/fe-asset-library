// React Theme — extracted from https://cavalry.scenegroup.co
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
    '14': string;
    '16': string;
    '18': string;
    '21': string;
    '24': string;
    '32': string;
    '64': string;
    '19.2': string;
    '14.4': string;
    '13.6': string;
    '13.3333': string;
    '13.008': string;
 *   };
 *   space: {
    '1': string;
    '20': string;
    '23': string;
    '30': string;
    '40': string;
    '62': string;
    '80': string;
    '100': string;
 *   };
 *   radii: {
    xs: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    md: string;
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
    "primary": "#6437ff",
    "secondary": "#ffff00",
    "accent": "#3860be",
    "background": "#6437ff",
    "foreground": "#000000",
    "neutral50": "#ffffff",
    "neutral100": "#000000",
    "neutral200": "#696969",
    "neutral300": "#555555",
    "neutral400": "#aaaaaa",
    "neutral500": "#c8c8c8",
    "neutral600": "#d8d8d8",
    "neutral700": "#111111",
    "neutral800": "#808080",
    "neutral900": "#2d2d2d"
  },
  "fonts": {
    "body": "'Arial', sans-serif"
  },
  "fontSizes": {
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "21": "21px",
    "24": "24px",
    "32": "32px",
    "64": "64px",
    "19.2": "19.2px",
    "14.4": "14.4px",
    "13.6": "13.6px",
    "13.3333": "13.3333px",
    "13.008": "13.008px"
  },
  "space": {
    "1": "1px",
    "20": "20px",
    "23": "23px",
    "30": "30px",
    "40": "40px",
    "62": "62px",
    "80": "80px",
    "100": "100px"
  },
  "radii": {
    "xs": "1px",
    "lg": "14px",
    "xl": "24px",
    "full": "100px"
  },
  "shadows": {
    "md": "rgba(0, 0, 0, 0.2) 0px 4px 8px 0px",
    "lg": "rgba(0, 0, 0, 0.2) 0px 0px 18px 0px",
    "xl": "rgba(0, 0, 0, 0.2) 0px -3px 102px 28px"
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
      "main": "#6437ff",
      "light": "hsl(253, 100%, 76%)",
      "dark": "hsl(253, 100%, 46%)"
    },
    "secondary": {
      "main": "#ffff00",
      "light": "hsl(60, 100%, 65%)",
      "dark": "hsl(60, 100%, 35%)"
    },
    "background": {
      "default": "#6437ff",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "32px",
      "fontWeight": "400",
      "lineHeight": "40px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "26.4px"
    },
    "h3": {
      "fontSize": "21px",
      "fontWeight": "400",
      "lineHeight": "31.5px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "600",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 1
  },
  "shadows": [
    "rgb(199, 197, 199) -3px -3px 5px -2px",
    "rgb(153, 153, 153) 0px 2px 10px -3px",
    "rgb(199, 197, 199) 0px 0px 12px 2px",
    "rgba(0, 0, 0, 0.2) 0px 4px 8px 0px",
    "rgba(0, 0, 0, 0.2) 0px 0px 18px 0px"
  ]
};

export default theme;
