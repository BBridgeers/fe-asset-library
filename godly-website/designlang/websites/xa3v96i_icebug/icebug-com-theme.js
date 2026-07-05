// React Theme — extracted from https://www.icebug.com/en-GB?ref=minimal.gallery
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
    neutral700: string;
 *   };
 *   fonts: {
    mono: string;
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '13': string;
    '15': string;
    '28': string;
    '64': string;
    '88': string;
    '13.5': string;
    '12.15': string;
    '10.5': string;
    '9.45': string;
 *   };
 *   space: {
    '1': string;
    '10': string;
    '14': string;
    '19': string;
    '24': string;
    '30': string;
    '36': string;
    '40': string;
    '43': string;
    '46': string;
    '56': string;
    '59': string;
    '71': string;
    '99': string;
    '180': string;
 *   };
 *   radii: {
    sm: string;
    full: string;
 *   };
 *   shadows: {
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
    "background": "#ffffff",
    "foreground": "#262626",
    "neutral50": "#262626",
    "neutral100": "#ffffff",
    "neutral200": "#ececec",
    "neutral300": "#808080",
    "neutral400": "#444444",
    "neutral500": "#000000",
    "neutral600": "#cecece",
    "neutral700": "#f6f6f6"
  },
  "fonts": {
    "mono": "'suisseIntlMono', monospace",
    "body": "'suisseIntlSemiBold', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "13": "13px",
    "15": "15px",
    "28": "28px",
    "64": "64px",
    "88": "88px",
    "13.5": "13.5px",
    "12.15": "12.15px",
    "10.5": "10.5px",
    "9.45": "9.45px"
  },
  "space": {
    "1": "1px",
    "10": "10px",
    "14": "14px",
    "19": "19px",
    "24": "24px",
    "30": "30px",
    "36": "36px",
    "40": "40px",
    "43": "43px",
    "46": "46px",
    "56": "56px",
    "59": "59px",
    "71": "71px",
    "99": "99px",
    "180": "180px"
  },
  "radii": {
    "sm": "5px",
    "full": "999px"
  },
  "shadows": {
    "lg": "rgba(0, 0, 0, 0.12) 0px 5px 20px 0px"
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
      "default": "#ffffff",
      "paper": "#000000"
    },
    "text": {
      "primary": "#262626",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "64px",
      "fontWeight": "400",
      "lineHeight": "67.2px"
    },
    "h2": {
      "fontSize": "28px",
      "fontWeight": "500",
      "lineHeight": "33.6px"
    },
    "body2": {
      "fontSize": "13px",
      "fontWeight": "400",
      "lineHeight": "19.5px"
    }
  },
  "shape": {
    "borderRadius": 5
  },
  "shadows": [
    "rgba(0, 0, 0, 0.12) 0px 5px 20px 0px"
  ]
};

export default theme;
