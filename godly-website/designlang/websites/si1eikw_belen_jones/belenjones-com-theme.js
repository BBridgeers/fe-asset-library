// React Theme — extracted from https://www.belenjones.com/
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
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '8': string;
    '16': string;
    '42': string;
    '96': string;
    '11.2': string;
    '10.4': string;
    '8.8': string;
 *   };
 *   space: {
    '6': string;
    '22': string;
    '32': string;
    '40': string;
    '60': string;
 *   };
 *   radii: {
    xl: string;
    full: string;
 *   };
 *   shadows: {
    md: string;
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
    "primary": "#ffc09d",
    "secondary": "#fff200",
    "accent": "#e8b9c7",
    "background": "#f5f4f2",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#a6aca1",
    "neutral300": "#e5e1e1",
    "neutral400": "#747272",
    "neutral500": "#f5f4f2"
  },
  "fonts": {
    "body": "'Monument Extended Regular', sans-serif",
    "mono": "'Robotomono Regular', monospace"
  },
  "fontSizes": {
    "8": "8px",
    "16": "16px",
    "42": "42px",
    "96": "96px",
    "11.2": "11.2px",
    "10.4": "10.4px",
    "8.8": "8.8px"
  },
  "space": {
    "6": "6px",
    "22": "22px",
    "32": "32px",
    "40": "40px",
    "60": "60px"
  },
  "radii": {
    "xl": "20px",
    "full": "999px"
  },
  "shadows": {
    "md": "rgba(0, 0, 0, 0.18) 0px 4px 12px 0px",
    "xl": "rgba(0, 0, 0, 0.12) 0px 8px 48px 0px"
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
      "main": "#ffc09d",
      "light": "hsl(21, 100%, 95%)",
      "dark": "hsl(21, 100%, 66%)"
    },
    "secondary": {
      "main": "#fff200",
      "light": "hsl(57, 100%, 65%)",
      "dark": "hsl(57, 100%, 35%)"
    },
    "background": {
      "default": "#f5f4f2",
      "paper": "#dec4af"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "42px",
      "fontWeight": "700",
      "lineHeight": "46.2px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "8.8px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 20
  },
  "shadows": [
    "rgba(0, 0, 0, 0.18) 0px 4px 12px 0px",
    "rgba(0, 0, 0, 0.12) 0px 8px 48px 0px"
  ]
};

export default theme;
