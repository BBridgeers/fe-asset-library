// React Theme — extracted from https://base-ui.com
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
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
    heading: string;
 *   };
 *   fontSizes: {
    '10': string;
    '13': string;
    '15': string;
    '16': string;
    '18': string;
    '42': string;
 *   };
 *   space: {
    '4': string;
    '32': string;
    '48': string;
    '72': string;
 *   };
 *   radii: {
    sm: string;
    lg: string;
 *   };
 *   shadows: {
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
    "background": "#fcfcfc",
    "foreground": "#000000",
    "neutral50": "#2e2e2e",
    "neutral100": "#000000",
    "neutral200": "#767676",
    "neutral300": "#8c8c8c",
    "neutral400": "#f3f3f3",
    "neutral500": "#f9f9f9",
    "neutral600": "#e0e0e0"
  },
  "fonts": {
    "body": "'die grotesk a', sans-serif",
    "mono": "'Paper Mono', monospace",
    "heading": "'die grotesk b', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "13": "13px",
    "15": "15px",
    "16": "16px",
    "18": "18px",
    "42": "42px"
  },
  "space": {
    "4": "4px",
    "32": "32px",
    "48": "48px",
    "72": "72px"
  },
  "radii": {
    "sm": "4px",
    "lg": "16px"
  },
  "shadows": {
    "xs": "rgba(0, 0, 0, 0.12) 0px 0.5px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 3px -1px, rgba(0, 0, 0, 0.04) 0px 2px 4px -1px, rgba(0, 0, 0, 0.04) 0px 4px 8px -2px, rgba(0, 0, 0, 0.04) 0px 12px 14px -4px, rgba(0, 0, 0, 0.04) 0px 24px 64px -8px, rgba(0, 0, 0, 0.04) 0px 40px 48px -32px"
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
    "background": {
      "default": "#fcfcfc",
      "paper": "#000000"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#2e2e2e"
    }
  },
  "typography": {
    "fontFamily": "'Paper Mono', sans-serif",
    "h1": {
      "fontSize": "42px",
      "fontWeight": "400",
      "lineHeight": "44px",
      "fontFamily": "'die grotesk b', sans-serif"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body2": {
      "fontSize": "10px",
      "fontWeight": "400",
      "lineHeight": "10px"
    }
  },
  "shape": {
    "borderRadius": 4
  },
  "shadows": [
    "rgba(0, 0, 0, 0.12) 0px 0.5px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 3px -1px, rgba(0, 0, 0, 0.04) 0px 2px 4px -1px, rgba(0, 0, 0, 0.04) 0px 4px 8px -2px, rgba(0, 0, 0, 0.04) 0px 12px 14px -4px, rgba(0, 0, 0, 0.04) 0px 24px 64px -8px, rgba(0, 0, 0, 0.04) 0px 40px 48px -32px"
  ]
};

export default theme;
