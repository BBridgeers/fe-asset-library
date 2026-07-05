// React Theme — extracted from https://ribbit.dk/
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '0': string;
    '10': string;
    '12': string;
    '14': string;
    '16': string;
    '18': string;
    '32': string;
    '36': string;
    '62': string;
    '120': string;
    '240': string;
    '249.6': string;
 *   };
 *   space: {
    '1': string;
    '24': string;
    '34': string;
    '40': string;
    '48': string;
    '72': string;
    '81': string;
    '85': string;
    '96': string;
    '100': string;
    '105': string;
    '117': string;
    '120': string;
    '129': string;
    '160': string;
    '228': string;
 *   };
 *   radii: {
    sm: string;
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
    "primary": "#a88bfa",
    "secondary": "#5b21b6",
    "accent": "#502b1a",
    "background": "#fafafa",
    "foreground": "#000000",
    "neutral50": "#2f2f2f",
    "neutral100": "#ffffff",
    "neutral200": "#000000",
    "neutral300": "#b9aaa3",
    "neutral400": "#a7958c"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "0": "0px",
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "32": "32px",
    "36": "36px",
    "62": "62px",
    "120": "120px",
    "240": "240px",
    "249.6": "249.6px"
  },
  "space": {
    "1": "1px",
    "24": "24px",
    "34": "34px",
    "40": "40px",
    "48": "48px",
    "72": "72px",
    "81": "81px",
    "85": "85px",
    "96": "96px",
    "100": "100px",
    "105": "105px",
    "117": "117px",
    "120": "120px",
    "129": "129px",
    "160": "160px",
    "228": "228px"
  },
  "radii": {
    "sm": "5px",
    "md": "8px",
    "lg": "12px",
    "xl": "24px",
    "full": "113px"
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
      "main": "#a88bfa",
      "light": "hsl(256, 92%, 91%)",
      "dark": "hsl(256, 92%, 61%)"
    },
    "secondary": {
      "main": "#5b21b6",
      "light": "hsl(263, 69%, 57%)",
      "dark": "hsl(263, 69%, 27%)"
    },
    "background": {
      "default": "#fafafa",
      "paper": "#2f2f2f"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#2f2f2f"
    }
  },
  "typography": {
    "fontFamily": "'FKGroteskNeue', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "400",
      "lineHeight": "32px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": []
};

export default theme;
