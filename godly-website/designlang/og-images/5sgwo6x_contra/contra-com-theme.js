// React Theme — extracted from https://contra.com/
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
    '8': string;
    '10': string;
    '12': string;
    '14': string;
    '15': string;
    '16': string;
    '19': string;
    '23': string;
    '24': string;
    '48': string;
    '58': string;
    '22.4': string;
 *   };
 *   space: {
    '2': string;
    '20': string;
    '24': string;
    '32': string;
    '36': string;
    '40': string;
    '48': string;
    '52': string;
    '60': string;
    '72': string;
    '78': string;
    '89': string;
    '100': string;
    '113': string;
    '245': string;
    '264': string;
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
    md: string;
    lg: string;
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
    "primary": "#222834",
    "secondary": "#0451d8",
    "accent": "#6a57e3",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#14171f",
    "neutral100": "#ffffff",
    "neutral200": "#677084",
    "neutral300": "#373f51",
    "neutral400": "#000000",
    "neutral500": "#e5e7eb",
    "neutral600": "#d0d4dc",
    "neutral700": "#f2f4f7",
    "neutral800": "#9ba2b0",
    "neutral900": "#4a5264"
  },
  "fonts": {
    "body": "'Times New Roman', sans-serif"
  },
  "fontSizes": {
    "8": "8px",
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "19": "19px",
    "23": "23px",
    "24": "24px",
    "48": "48px",
    "58": "58px",
    "22.4": "22.4px"
  },
  "space": {
    "2": "2px",
    "20": "20px",
    "24": "24px",
    "32": "32px",
    "36": "36px",
    "40": "40px",
    "48": "48px",
    "52": "52px",
    "60": "60px",
    "72": "72px",
    "78": "78px",
    "89": "89px",
    "100": "100px",
    "113": "113px",
    "245": "245px",
    "264": "264px"
  },
  "radii": {
    "xs": "2px",
    "md": "8px",
    "lg": "16px",
    "xl": "24px",
    "full": "999px"
  },
  "shadows": {
    "sm": "rgb(19, 24, 25) 0px 1px 3px 0px inset",
    "xs": "rgba(0, 0, 0, 0.2) 0px 0px 0.594px 0px inset, rgba(0, 0, 0, 0.3) 0px 0px 1.314px 0px inset, rgba(0, 0, 0, 0.15) 0px 0px 2.16px 0px inset",
    "md": "rgba(34, 40, 52, 0.05) 0px 4px 10px 0px, rgba(34, 40, 52, 0.04) -2px 18px 18px 0px",
    "lg": "rgba(0, 0, 0, 0.05) 0px 10px 20px 0px",
    "xl": "rgba(228, 232, 247, 0.4) 0px 0px 80px 0px"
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
      "main": "#222834",
      "light": "hsl(220, 21%, 32%)",
      "dark": "hsl(220, 21%, 10%)"
    },
    "secondary": {
      "main": "#0451d8",
      "light": "hsl(218, 96%, 58%)",
      "dark": "hsl(218, 96%, 28%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#000000"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#14171f"
    }
  },
  "typography": {
    "fontFamily": "'Times New Roman', sans-serif",
    "h1": {
      "fontSize": "48px",
      "fontWeight": "500",
      "lineHeight": "52.8px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "27.6px"
    },
    "h3": {
      "fontSize": "22.4px",
      "fontWeight": "400",
      "lineHeight": "25.76px"
    },
    "body1": {
      "fontSize": "19px",
      "fontWeight": "400",
      "lineHeight": "28px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(74, 82, 100, 0.498) 0px 0px 0px 0px",
    "rgba(228, 232, 247, 0) 0px 0px 0px 0px",
    "rgba(0, 0, 0, 0.2) 0px 0px 0.594px 0px inset, rgba(0, 0, 0, 0.3) 0px 0px 1.314px 0px inset, rgba(0, 0, 0, 0.15) 0px 0px 2.16px 0px inset",
    "rgb(0, 240, 255) 0px 0px 3.006px 0px inset, rgba(0, 0, 0, 0.4) 0px 0px 0.72px 0px inset",
    "rgb(19, 24, 25) 0px 1px 3px 0px inset"
  ]
};

export default theme;
