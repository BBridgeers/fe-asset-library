// React Theme — extracted from https://www.untillabs.com/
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
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '12': string;
    '14': string;
    '16': string;
    '20': string;
    '24': string;
    '32': string;
    '56': string;
    '66.88': string;
    '54.08': string;
    '37.44': string;
    '13.76': string;
 *   };
 *   space: {
    '4': string;
    '80': string;
    '96': string;
    '122': string;
    '226': string;
    '371': string;
 *   };
 *   radii: {
    md: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    xs: string;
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
    "primary": "#6c853b",
    "secondary": "#ede5d6",
    "background": "#f7f3ec",
    "foreground": "#000000",
    "neutral50": "#121212",
    "neutral100": "#f7f3ec",
    "neutral200": "#000000",
    "neutral300": "#ffffff",
    "neutral400": "#bebebe"
  },
  "fonts": {
    "body": "'neueHaasDisplay', sans-serif",
    "mono": "'Geist Mono', monospace"
  },
  "fontSizes": {
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "32": "32px",
    "56": "56px",
    "66.88": "66.88px",
    "54.08": "54.08px",
    "37.44": "37.44px",
    "13.76": "13.76px"
  },
  "space": {
    "4": "4px",
    "80": "80px",
    "96": "96px",
    "122": "122px",
    "226": "226px",
    "371": "371px"
  },
  "radii": {
    "md": "6px",
    "xl": "24px",
    "full": "64px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(255, 255, 255, 0.1) 0px -1px 2px 0px inset, rgba(255, 255, 255, 0.1) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.1) 0px 0px 2px 0px, rgba(0, 0, 0, 0.05) 0px 3px 17px 0px",
    "xs": "rgba(255, 255, 255, 0.1) 0px 0.887px 1.773px 0px inset, rgba(255, 255, 255, 0.1) 0px -0.887px 1.773px 0px inset",
    "xl": "rgba(0, 0, 0, 0.043) 0px 7.5px 30px 0px, rgba(255, 255, 255, 0.3) 0px 1px 1px 0px inset"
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
      "main": "#6c853b",
      "light": "hsl(80, 39%, 53%)",
      "dark": "hsl(80, 39%, 23%)"
    },
    "secondary": {
      "main": "#ede5d6",
      "light": "hsl(39, 39%, 95%)",
      "dark": "hsl(39, 39%, 73%)"
    },
    "background": {
      "default": "#f7f3ec",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#121212"
    }
  },
  "typography": {
    "fontFamily": "'Geist Mono', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "500",
      "lineHeight": "32px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "500",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(255, 255, 255, 0.1) 0px -1px 2px 0px inset, rgba(255, 255, 255, 0.1) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.1) 0px 0px 2px 0px, rgba(0, 0, 0, 0.05) 0px 3px 17px 0px",
    "rgba(255, 255, 255, 0.1) 0px 0.887px 1.773px 0px inset, rgba(255, 255, 255, 0.1) 0px -0.887px 1.773px 0px inset",
    "rgba(0, 0, 0, 0.043) 0px 7.5px 30px 0px, rgba(255, 255, 255, 0.3) 0px 1px 1px 0px inset"
  ]
};

export default theme;
