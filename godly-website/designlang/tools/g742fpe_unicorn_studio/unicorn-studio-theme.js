// React Theme — extracted from https://unicorn.studio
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
    '24': string;
    '26': string;
    '30': string;
    '32': string;
    '48': string;
    '64': string;
    '205.798': string;
    '61.44': string;
    '46.08': string;
 *   };
 *   space: {
    '2': string;
    '30': string;
    '56': string;
    '80': string;
    '96': string;
    '102': string;
    '131': string;
    '185': string;
    '225': string;
    '236': string;
    '254': string;
    '415': string;
    '425': string;
    '445': string;
 *   };
 *   radii: {
    xs: string;
    sm: string;
    md: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    xs: string;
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
    "primary": "#ff69b4",
    "secondary": "#ffd700",
    "accent": "#008000",
    "background": "#08080a",
    "foreground": "#000000",
    "neutral50": "#aeaac0",
    "neutral100": "#62626f",
    "neutral200": "#8b8e9c",
    "neutral300": "#000000",
    "neutral400": "#dad7de",
    "neutral500": "#08080a",
    "neutral600": "#ffffff",
    "neutral700": "#17171c",
    "neutral800": "#25252d"
  },
  "fonts": {
    "body": "'Sprat', sans-serif"
  },
  "fontSizes": {
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "24": "24px",
    "26": "26px",
    "30": "30px",
    "32": "32px",
    "48": "48px",
    "64": "64px",
    "205.798": "205.798px",
    "61.44": "61.44px",
    "46.08": "46.08px"
  },
  "space": {
    "2": "2px",
    "30": "30px",
    "56": "56px",
    "80": "80px",
    "96": "96px",
    "102": "102px",
    "131": "131px",
    "185": "185px",
    "225": "225px",
    "236": "236px",
    "254": "254px",
    "415": "415px",
    "425": "425px",
    "445": "445px"
  },
  "radii": {
    "xs": "2px",
    "sm": "5px",
    "md": "8px",
    "full": "50px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.4) 0px 2px 4px -1.5px",
    "xs": "rgb(49, 49, 58) 0px 1px 0px 0px inset"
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
      "main": "#ff69b4",
      "light": "hsl(330, 100%, 86%)",
      "dark": "hsl(330, 100%, 56%)"
    },
    "secondary": {
      "main": "#ffd700",
      "light": "hsl(51, 100%, 65%)",
      "dark": "hsl(51, 100%, 35%)"
    },
    "background": {
      "default": "#08080a",
      "paper": "#0b0b11"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#dad7de"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "500",
      "lineHeight": "32px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(255, 255, 255, 0.25) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.15) 0px 2px 6px 0px",
    "rgb(49, 49, 58) 0px 1px 0px 0px inset",
    "rgba(0, 0, 0, 0.25) 0px 1px 4px 0px",
    "rgba(0, 0, 0, 0.4) 0px 2px 4px -1.5px"
  ]
};

export default theme;
