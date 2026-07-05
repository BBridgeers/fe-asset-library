// React Theme — extracted from https://podium.global/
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
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '14': string;
    '16': string;
    '20': string;
    '24': string;
    '60': string;
    '57.408': string;
    '50.992': string;
    '18.8': string;
 *   };
 *   space: {
    '3': string;
    '30': string;
    '46': string;
    '81': string;
    '107': string;
    '115': string;
    '124': string;
    '315': string;
 *   };
 *   radii: {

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
    "background": "#000000",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#c4c4c4",
    "neutral300": "#d9d9d9"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "60": "60px",
    "57.408": "57.408px",
    "50.992": "50.992px",
    "18.8": "18.8px"
  },
  "space": {
    "3": "3px",
    "30": "30px",
    "46": "46px",
    "81": "81px",
    "107": "107px",
    "115": "115px",
    "124": "124px",
    "315": "315px"
  },
  "radii": {},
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
    "background": {
      "default": "#000000",
      "paper": "#fdf7f7"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#ffffff"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "50.992px",
      "fontWeight": "700",
      "lineHeight": "50.992px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "700",
      "lineHeight": "21.6px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "700",
      "lineHeight": "20px"
    },
    "body1": {
      "fontSize": "18.8px",
      "fontWeight": "700",
      "lineHeight": "18.8px"
    }
  },
  "shape": {},
  "shadows": []
};

export default theme;
