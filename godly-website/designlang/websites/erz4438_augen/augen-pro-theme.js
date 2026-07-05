// React Theme — extracted from https://augen.pro/?ref=godly
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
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
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '14': string;
    '16': string;
    '18': string;
    '25': string;
    '35': string;
    '124.444': string;
    '13.3333': string;
 *   };
 *   space: {
    '1': string;
    '20': string;
    '25': string;
    '34': string;
    '42': string;
    '57': string;
    '60': string;
    '65': string;
    '72': string;
    '76': string;
    '82': string;
    '94': string;
    '98': string;
    '104': string;
    '107': string;
    '116': string;
 *   };
 *   radii: {
    xs: string;
    md: string;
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
    "primary": "#0071e3",
    "background": "#efefef",
    "foreground": "#000000",
    "neutral50": "#0f1012",
    "neutral100": "#f2f2f4",
    "neutral200": "#000000",
    "neutral300": "#5e5e5e",
    "neutral400": "#ffffff",
    "neutral500": "#787878",
    "neutral600": "#1d1e20"
  },
  "fonts": {
    "body": "'PP Neue Montreal', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "25": "25px",
    "35": "35px",
    "124.444": "124.444px",
    "13.3333": "13.3333px"
  },
  "space": {
    "1": "1px",
    "20": "20px",
    "25": "25px",
    "34": "34px",
    "42": "42px",
    "57": "57px",
    "60": "60px",
    "65": "65px",
    "72": "72px",
    "76": "76px",
    "82": "82px",
    "94": "94px",
    "98": "98px",
    "104": "104px",
    "107": "107px",
    "116": "116px"
  },
  "radii": {
    "xs": "2px",
    "md": "10px",
    "full": "94px"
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
      "main": "#0071e3",
      "light": "hsl(210, 100%, 60%)",
      "dark": "hsl(210, 100%, 30%)"
    },
    "background": {
      "default": "#efefef",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#0f1012"
    }
  },
  "typography": {
    "h1": {
      "fontSize": "35px",
      "fontWeight": "350",
      "lineHeight": "42px"
    },
    "h2": {
      "fontSize": "25px",
      "fontWeight": "350",
      "lineHeight": "30px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "350",
      "lineHeight": "19.2px"
    },
    "body2": {
      "fontSize": "14px",
      "fontWeight": "350",
      "lineHeight": "16.8px"
    }
  },
  "shape": {
    "borderRadius": 10
  },
  "shadows": []
};

export default theme;
