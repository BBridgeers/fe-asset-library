// React Theme — extracted from https://newgenre.studio/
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '12': string;
    '14': string;
    '21': string;
    '28': string;
    '56': string;
    '64': string;
    '17.5': string;
    '12.25': string;
    '10.5': string;
 *   };
 *   space: {
    '1': string;
    '16': string;
    '24': string;
    '32': string;
    '48': string;
    '52': string;
    '56': string;
    '64': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    lg: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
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
    "primary": "#99a1af",
    "secondary": "#0000ee",
    "accent": "#1e1310",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#f9fafb",
    "neutral200": "#767676",
    "neutral300": "#44546b"
  },
  "fonts": {
    "body": "'Saans Regular', sans-serif"
  },
  "fontSizes": {
    "12": "12px",
    "14": "14px",
    "21": "21px",
    "28": "28px",
    "56": "56px",
    "64": "64px",
    "17.5": "17.5px",
    "12.25": "12.25px",
    "10.5": "10.5px"
  },
  "space": {
    "1": "1px",
    "16": "16px",
    "24": "24px",
    "32": "32px",
    "48": "48px",
    "52": "52px",
    "56": "56px",
    "64": "64px"
  },
  "radii": {
    "sm": "4px",
    "md": "8px",
    "lg": "16px",
    "full": "90px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.05) 0px 0px 0px 1px inset"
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
      "main": "#99a1af",
      "light": "hsl(218, 12%, 79%)",
      "dark": "hsl(218, 12%, 49%)"
    },
    "secondary": {
      "main": "#0000ee",
      "light": "hsl(240, 100%, 62%)",
      "dark": "hsl(240, 100%, 32%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#99a1af"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0000ee"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "56px",
      "fontWeight": "400",
      "lineHeight": "58.8px"
    },
    "h2": {
      "fontSize": "28px",
      "fontWeight": "400",
      "lineHeight": "30.8px"
    },
    "h3": {
      "fontSize": "21px",
      "fontWeight": "400",
      "lineHeight": "24.15px"
    },
    "body1": {
      "fontSize": "17.5px",
      "fontWeight": "400",
      "lineHeight": "20.125px"
    },
    "body2": {
      "fontSize": "14px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0.05) 0px 0px 0px 1px inset"
  ]
};

export default theme;
