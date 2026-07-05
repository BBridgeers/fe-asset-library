// React Theme — extracted from https://www.infinitemachine.com/olto/eclectic-vehicle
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
    '15': string;
    '18': string;
    '22': string;
    '24': string;
    '26': string;
    '58': string;
    '29.7194': string;
    '24.147': string;
    '22.2895': string;
    '18.5746': string;
    '16.7171': string;
    '14.8597': string;
 *   };
 *   space: {
    '1': string;
    '37': string;
    '40': string;
    '44': string;
    '52': string;
    '56': string;
    '59': string;
    '72': string;
    '80': string;
    '89': string;
    '100': string;
    '115': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    xs: string;
    md: string;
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
    "primary": "#cc3732",
    "secondary": "#00ff38",
    "accent": "#ffdede",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#0d0d0d",
    "neutral300": "#9ca3b0",
    "neutral400": "#e5e7eb",
    "neutral500": "#3c3e44",
    "neutral600": "#6b7280",
    "neutral700": "#6a6a6a",
    "neutral800": "#1a1a1a",
    "neutral900": "#959699"
  },
  "fonts": {
    "body": "'Cal Sans', sans-serif"
  },
  "fontSizes": {
    "15": "15px",
    "18": "18px",
    "22": "22px",
    "24": "24px",
    "26": "26px",
    "58": "58px",
    "29.7194": "29.7194px",
    "24.147": "24.147px",
    "22.2895": "22.2895px",
    "18.5746": "18.5746px",
    "16.7171": "16.7171px",
    "14.8597": "14.8597px"
  },
  "space": {
    "1": "1px",
    "37": "37px",
    "40": "40px",
    "44": "44px",
    "52": "52px",
    "56": "56px",
    "59": "59px",
    "72": "72px",
    "80": "80px",
    "89": "89px",
    "100": "100px",
    "115": "115px"
  },
  "radii": {
    "xs": "1px",
    "md": "6px",
    "xl": "19px",
    "full": "999px"
  },
  "shadows": {
    "sm": "rgba(229, 229, 229, 0) 0px 0px 0px 0px",
    "xs": "rgba(229, 229, 229, 0) 0px 1px 0px 0px",
    "md": "rgba(0, 0, 0, 0.08) 0px 2px 12px 0px"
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
      "main": "#cc3732",
      "light": "hsl(2, 61%, 65%)",
      "dark": "hsl(2, 61%, 35%)"
    },
    "secondary": {
      "main": "#00ff38",
      "light": "hsl(133, 100%, 65%)",
      "dark": "hsl(133, 100%, 35%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#f8f8f8"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0a0a0a"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "58px",
      "fontWeight": "500",
      "lineHeight": "58px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "36px"
    },
    "h3": {
      "fontSize": "22.2895px",
      "fontWeight": "400",
      "lineHeight": "25.8559px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(229, 229, 229, 0) 0px 0px 0px 0px",
    "rgba(229, 229, 229, 0) 0px 1px 0px 0px",
    "rgba(0, 0, 0, 0.08) 0px 2px 12px 0px"
  ]
};

export default theme;
