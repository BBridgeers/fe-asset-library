// React Theme — extracted from https://elevenlabs.io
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
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '13': string;
    '14': string;
    '15': string;
    '16': string;
    '18': string;
    '20': string;
    '32': string;
    '36': string;
    '48': string;
 *   };
 *   space: {
    '1': string;
    '36': string;
    '40': string;
    '47': string;
    '52': string;
    '56': string;
    '64': string;
    '72': string;
    '96': string;
    '104': string;
    '120': string;
    '125': string;
    '132': string;
    '154': string;
    '160': string;
    '191': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    xs: string;
    lg: string;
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
    "primary": "#f5f3f1",
    "secondary": "#ff4704",
    "accent": "#0447ff",
    "background": "#fdfcfc",
    "foreground": "#000000",
    "neutral50": "#e5e5e5",
    "neutral100": "#000000",
    "neutral200": "#ffffff",
    "neutral300": "#777169",
    "neutral400": "#44403b",
    "neutral500": "#a59f97",
    "neutral600": "#59544f"
  },
  "fonts": {
    "body": "'Waldenburg', sans-serif",
    "mono": "'Geist Mono', monospace"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "32": "32px",
    "36": "36px",
    "48": "48px"
  },
  "space": {
    "1": "1px",
    "36": "36px",
    "40": "40px",
    "47": "47px",
    "52": "52px",
    "56": "56px",
    "64": "64px",
    "72": "72px",
    "96": "96px",
    "104": "104px",
    "120": "120px",
    "125": "125px",
    "132": "132px",
    "154": "154px",
    "160": "160px",
    "191": "191px"
  },
  "radii": {
    "xs": "2px",
    "md": "8px",
    "lg": "16px",
    "xl": "24px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "rgb(255, 255, 255) 0px 0px 0px 0px inset, rgba(0, 0, 0, 0.1) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "xs": "rgba(0, 0, 0, 0.4) 0px 0px 1.143px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px",
    "lg": "rgba(78, 50, 23, 0.04) 0px 6px 16px 0px"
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
      "main": "#f5f3f1",
      "light": "hsl(30, 17%, 95%)",
      "dark": "hsl(30, 17%, 80%)"
    },
    "secondary": {
      "main": "#ff4704",
      "light": "hsl(16, 100%, 66%)",
      "dark": "hsl(16, 100%, 36%)"
    },
    "background": {
      "default": "#fdfcfc",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'Geist Mono', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "300",
      "lineHeight": "36px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "27px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.4) 0px 0px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px",
    "rgb(255, 255, 255) 0px 0px 0px 0px inset, rgba(0, 0, 0, 0.075) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgb(255, 255, 255) 0px 0px 0px 0px inset, rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.04) 0px 1px 2px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px",
    "rgb(255, 255, 255) 0px 0px 0px 0px inset, rgb(0, 0, 0) 0px 0px 0px 1.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px"
  ]
};

export default theme;
