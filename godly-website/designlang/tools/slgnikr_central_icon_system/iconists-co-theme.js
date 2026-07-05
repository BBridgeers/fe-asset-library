// React Theme — extracted from https://iconists.co/central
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
    heading: string;
 *   };
 *   fontSizes: {
    '10': string;
    '11': string;
    '12': string;
    '14': string;
    '16': string;
    '17': string;
    '18': string;
    '20': string;
    '24': string;
    '56': string;
    '72': string;
    '15.1': string;
 *   };
 *   space: {
    '1': string;
    '23': string;
    '28': string;
    '40': string;
    '56': string;
    '60': string;
    '72': string;
    '80': string;
    '92': string;
    '100': string;
    '120': string;
    '140': string;
    '200': string;
 *   };
 *   radii: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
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
    "primary": "#82ff8f",
    "secondary": "#0000ee",
    "accent": "#ff7a7a",
    "background": "#000000",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#bfbfbf",
    "neutral300": "#999999",
    "neutral400": "#8c8c8c",
    "neutral500": "#444444",
    "neutral600": "#f0f0f0",
    "neutral700": "#121212",
    "neutral800": "#575757",
    "neutral900": "#1c1c1c"
  },
  "fonts": {
    "body": "'Inter Medium', sans-serif",
    "heading": "'Inter-Black', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "17": "17px",
    "18": "18px",
    "20": "20px",
    "24": "24px",
    "56": "56px",
    "72": "72px",
    "15.1": "15.1px"
  },
  "space": {
    "1": "1px",
    "23": "23px",
    "28": "28px",
    "40": "40px",
    "56": "56px",
    "60": "60px",
    "72": "72px",
    "80": "80px",
    "92": "92px",
    "100": "100px",
    "120": "120px",
    "140": "140px",
    "200": "200px"
  },
  "radii": {
    "xs": "1px",
    "sm": "4px",
    "md": "10px",
    "lg": "14px",
    "xl": "20px",
    "full": "99px"
  },
  "shadows": {
    "sm": "rgb(1, 68, 6) 0px -1px 3.5px 0px inset, rgb(13, 252, 33) 0px -1px 0.75px 0px inset, rgb(154, 255, 172) 0px 1px 1.5px 0px inset, rgb(38, 255, 0) 0px 0px 9px 0px"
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
      "main": "#82ff8f",
      "light": "hsl(126, 100%, 90%)",
      "dark": "hsl(126, 100%, 60%)"
    },
    "secondary": {
      "main": "#0000ee",
      "light": "hsl(240, 100%, 62%)",
      "dark": "hsl(240, 100%, 32%)"
    },
    "background": {
      "default": "#000000",
      "paper": "#ffffff"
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
      "fontWeight": "900",
      "lineHeight": "67.2px",
      "fontFamily": "'Inter-Black', sans-serif"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "900",
      "lineHeight": "33.6px",
      "fontFamily": "'Inter-Black', sans-serif"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "32px",
      "fontFamily": "'Inter-Black', sans-serif"
    },
    "body1": {
      "fontSize": "17px",
      "fontWeight": "400",
      "lineHeight": "20.4px"
    }
  },
  "shape": {
    "borderRadius": 7
  },
  "shadows": [
    "rgba(0, 0, 0, 0.05) 0px 0px 0px 1px inset",
    "rgb(1, 68, 6) 0px -1px 3.5px 0px inset, rgb(13, 252, 33) 0px -1px 0.75px 0px inset, rgb(154, 255, 172) 0px 1px 1.5px 0px inset, rgb(38, 255, 0) 0px 0px 9px 0px"
  ]
};

export default theme;
