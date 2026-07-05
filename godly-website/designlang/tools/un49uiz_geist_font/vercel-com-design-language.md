# Design Language: Geist Font

> Extracted from `https://vercel.com/font` on July 4, 2026
> 4630 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0070f3` | rgb(0, 112, 243) | hsl(212, 100%, 48%) | 2 |
| Secondary | `#cb2a2f` | rgb(203, 42, 47) | hsl(358, 66%, 48%) | 9 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#171717` | hsl(0, 0%, 9%) | 7497 |
| `#ebebeb` | hsl(0, 0%, 92%) | 1401 |
| `#4d4d4d` | hsl(0, 0%, 30%) | 187 |
| `#666666` | hsl(0, 0%, 40%) | 79 |
| `#8f8f8f` | hsl(0, 0%, 56%) | 67 |
| `#ffffff` | hsl(0, 0%, 100%) | 45 |
| `#a8a8a8` | hsl(0, 0%, 66%) | 14 |
| `#000000` | hsl(0, 0%, 0%) | 9 |
| `#7d7d7d` | hsl(0, 0%, 49%) | 7 |
| `#383838` | hsl(0, 0%, 22%) | 1 |

### Background Colors

Used on large-area elements: `#fafafa`, `#ffffff`

### Text Colors

Text color palette: `#171717`, `#ffffff`, `#4d4d4d`, `#8f8f8f`, `#000000`, `#7d7d7d`, `#cb2a2f`, `#666666`, `#0070f3`

### Gradients

```css
background-image: repeating-linear-gradient(90deg, rgb(168, 168, 168), rgb(168, 168, 168) 4px, rgba(0, 0, 0, 0) 4px, rgba(0, 0, 0, 0) 10px);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#171717` | text, border, background | 7497 |
| `#ebebeb` | border, background | 1401 |
| `#4d4d4d` | text, border | 187 |
| `#666666` | text | 79 |
| `#8f8f8f` | text, background | 67 |
| `#ffffff` | background, text | 45 |
| `#a8a8a8` | border | 14 |
| `#000000` | border, text | 9 |
| `#cb2a2f` | text | 9 |
| `#7d7d7d` | text | 7 |
| `#0070f3` | background, text | 2 |
| `#383838` | background | 1 |

## Typography

### Font Families

- **Geist** — used for all (4423 elements)
- **Geist Mono** — used for body (107 elements)
- **GeistSans** — used for all (92 elements)
- **GeistPixelSquare** — used for body (2 elements)
- **Times New Roman** — used for body (2 elements)
- **GeistPixelCircle** — used for body (1 elements)
- **GeistPixelTriangle** — used for body (1 elements)
- **GeistPixelGrid** — used for body (1 elements)
- **GeistPixelLine** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 160px | 10rem | 400 | 160px | -4.8px | textarea |
| 40px | 2.5rem | 400 | 40px | -1.6px | span, svg, path, strong |
| 32px | 2rem | 400 | 48px | normal | div, h3 |
| 22.4px | 1.4rem | 400 | 33.6px | normal | div, span |
| 20px | 1.25rem | 400 | 32px | normal | label, svg, g, path |
| 18px | 1.125rem | 400 | 28px | -0.36px | p, strong, a, b |
| 16px | 1rem | 400 | 24px | normal | html, head, style, meta |
| 15.4286px | 0.9643rem | 500 | 22.0408px | normal | code |
| 14px | 0.875rem | 400 | 21px | normal | select, option, button, span |
| 13px | 0.8125rem | 400 | 20px | normal | pre, div, span, svg |
| 12px | 0.75rem | 500 | 18px | normal | div, span, label, p |
| 8px | 0.5rem | 600 | 8px | normal | span |

### Heading Scale

```css
h3 { font-size: 32px; font-weight: 400; line-height: 48px; }
h3 { font-size: 20px; font-weight: 400; line-height: 32px; }
h1 { font-size: 16px; font-weight: 400; line-height: 24px; }
h2 { font-size: 14px; font-weight: 400; line-height: 21px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 21px; }
```

### Font Weights in Use

`400` (4510x), `500` (107x), `600` (13x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-32 | 32px | 2rem |
| spacing-48 | 48px | 3rem |
| spacing-64 | 64px | 4rem |
| spacing-72 | 72px | 4.5rem |
| spacing-120 | 120px | 7.5rem |
| spacing-141 | 141px | 8.8125rem |
| spacing-160 | 160px | 10rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 12 |
| md | 6px | 22 |
| full | 128px | 5 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.08) 0px 0px 0px 1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(235, 235, 235) 0px 0px 0px 1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.04) 0px 2px 2px 0px, rgb(250, 250, 250) 0px 0px 0px 1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px, rgb(250, 250, 250) 0px 0px 0px 1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.02) 0px 1px 1px 0px, rgba(0, 0, 0, 0.04) 0px 4px 8px 0px, rgb(250, 250, 250) 0px 0px 0px 1px, rgb(255, 255, 255) 0px 0px 0px 1px;
```

**xs** — blur: 2px
```css
box-shadow: rgba(0, 0, 0, 0.04) 0px 1px 2px 0px;
```

**sm** — blur: 2px
```css
box-shadow: rgba(0, 0, 0, 0.04) 0px 2px 2px 0px, rgba(0, 0, 0, 0.04) 0px 8px 8px -8px;
```

## CSS Custom Properties

### Colors

```css
--ds-shadow-border-large: 0 0 0 1px #00000014, 0px 2px 2px #0000000a, 0px 8px 16px -4px #0000000a, 0 0 0 1px hsla(0, 0%, 98%, 1);
--ds-focus-ring-outline: 2px solid hsla(212, 100%, 48%, 1);
--geist-console-text-color-default: #000;
--tw-inset-ring-shadow: 0 0 #0000;
--accents-6: #444;
--geist-secondary-lighter: #eaeaea;
--header-border-bottom: 0 1px 0 0 #0000001a;
--ds-shadow-border: 0 0 0 1px #00000014, 0 0 0 1px hsla(0, 0%, 98%, 1);
--geist-secondary-dark: #333;
--geist-violet-background-secondary: #291c3a;
--ds-focus-ring: 0 0 0 2px hsla(0, 0%, 100%, 1), 0 0 0 4px hsla(212, 100%, 48%, 1);
--ds-overlay-backdrop-color: hsla(0, 0%, 98%, 1);
--ds-shadow-border-base: 0 0 0 1px #00000014;
--accents-3: #999;
--geist-selection-text-color: hsla(0, 0%, 95%, 1);
--accents-8: #111;
--accents-2: #eaeaea;
--color-gray-950: lab(1.90334% .278696 -5.48866);
--ds-shadow-border-inset: inset 0 0 0 1px #00000014;
--ds-shadow-border-small: 0 0 0 1px #00000014, 0px 2px 2px #0000000a, 0 0 0 1px hsla(0, 0%, 98%, 1);
--tw-border-style: solid;
--animate-fadeOutPopover: fadeOut cubic-bezier(.175, .885, .32, 1.1) .2s;
--ds-focus-color: hsla(212, 100%, 48%, 1);
--tw-ring-shadow: 0 0 #0000;
--accents-7: #333;
--ds-shadow-background-border: 0 0 0 1px hsla(0, 0%, 98%, 1);
--geist-foreground-rgb: 0, 0, 0;
--geist-console-text-color-blue: #0070f3;
--geist-console-text-color-purple: #7928ca;
--tw-ring-offset-color: #fff;
--geist-console-text-color-pink: #eb367f;
--accents-1: #fafafa;
--tw-ring-offset-width: 0px;
--accents-4: #888;
--color-indigo-600: lab(38.4009% 52.6132 -92.3857);
--geist-secondary: #666;
--tw-ring-offset-shadow: 0 0 #0000;
--geist-secondary-light: #999;
--ds-motion-popover-timing: cubic-bezier(.175, .885, .32, 1.1);
--ds-focus-border: 0 0 0 1px #00000057, 0px 0px 0px 4px #00000029;
--accents-5: #666;
--geist-foreground: #000;
--ds-motion-popover-duration: .2s;
--color-gray-200: hsla(0, 0%, 92%, 1);
--geist-link-color: hsla(212, 100%, 48%, 1);
--next-icon-border: #000;
--ds-shadow-border-medium: 0 0 0 1px #00000014, 0px 2px 2px #0000000a, 0px 8px 8px -8px #0000000a, 0 0 0 1px hsla(0, 0%, 98%, 1);
```

### Spacing

```css
--geist-space-64x: 256px;
--geist-space-gap: 24px;
--geist-space-small-negative: -32px;
--geist-space-gap-negative: -24px;
--geist-space-4x: 16px;
--geist-space-medium: 40px;
--geist-space-gap-quarter: 8px;
--geist-space-24x-negative: -96px;
--tw-space-x-reverse: 0;
--geist-space-48x: 192px;
--geist-space-16x: 64px;
--geist-gap-section: 32px;
--spacing: .25rem;
--geist-space-large-negative: -48px;
--geist-space-gap-half-negative: -12px;
--geist-gap-half: 12px;
--geist-space-24x: 96px;
--geist-space-2x-negative: -8px;
--geist-space-gap-half: 12px;
--geist-space-gap-quarter-negative: -8px;
--geist-space-large: 48px;
--geist-gap-half-negative: -12px;
--geist-space-32x-negative: -128px;
--tw-space-y-reverse: 0;
--geist-space-8x-negative: -32px;
--geist-gap-quarter: 8px;
--geist-space-3x: 12px;
--geist-space: 4px;
--geist-gap-negative: -24px;
--geist-space-32x: 128px;
--geist-gap-double-negative: -48px;
--geist-gap-quarter-negative: -8px;
--geist-space-small: 32px;
--geist-gap: 24px;
--geist-page-margin: 24px;
--geist-space-6x: 24px;
--geist-space-8x: 32px;
--geist-space-48x-negative: -192px;
--geist-space-4x-negative: -16px;
--geist-space-negative: -4px;
--geist-space-64x-negative: -256px;
--ds-page-width-with-margin: calc(1400px + calc(2 * 24px));
--geist-space-10x: 40px;
--geist-page-width-with-margin: calc(1200px + calc(2 * 24px));
--geist-gap-double: 48px;
--geist-space-16x-negative: -64px;
--geist-space-medium-negative: -40px;
--geist-space-2x: 8px;
```

### Typography

```css
--font-sans: "Geist", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif;
--font-mono: "Geist Mono", Menlo, Monaco, Lucida Console, Liberation Mono, DejaVu Sans Mono, Bitstream Vera Sans Mono, Courier New, monospace;
--ship-text: #ff5b4f;
--preview-text: #de1d8d;
--text-base--line-height: calc(1.5 / 1);
--geist-text-gradient: linear-gradient(180deg, #000c 0%, #000 100%);
--text-xs--line-height: calc(1 / .75);
--text-xl: 1.25rem;
--geist-form-line-height: 1.25rem;
--text-xl--line-height: calc(1.75 / 1.25);
--text-sm: .875rem;
--font-mono-fallback: "Roboto Mono", Menlo, Monaco, Lucida Console, Liberation Mono, DejaVu Sans Mono, Bitstream Vera Sans Mono, Courier New, monospace;
--geist-form-font: .875rem;
--geist-form-small-font: .875rem;
--font-geist-sans: "GeistSans", "GeistSans Fallback";
--geist-form-large-line-height: 1.5rem;
--geist-form-large-font: 1rem;
--text-lg: 1.125rem;
--leading-normal: 1.5;
--geist-form-small-line-height: .875rem;
--text-lg--line-height: calc(1.75 / 1.125);
--default-font-family: "GeistSans", "GeistSans Fallback";
--develop-text: #0a72ef;
--font-weight-semibold: 600;
--tracking-normal: 0em;
--text-sm--line-height: calc(1.25 / .875);
--text-xs: .75rem;
--font-weight-medium: 500;
--font-weight-normal: 400;
--font-sans-fallback: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif;
--text-base: 1rem;
--default-mono-font-family: "Geist Mono", Menlo, Monaco, Lucida Console, Liberation Mono, DejaVu Sans Mono, Bitstream Vera Sans Mono, Courier New, monospace;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--ds-shadow-2xl: 0px 1px 1px #00000005, 0px 8px 16px -4px #0000000a, 0px 24px 32px -8px #0000000f;
--tw-inset-shadow: 0 0 #0000;
--dropdown-box-shadow: 0 4px 4px 0 #00000005;
--tw-shadow-alpha: 100%;
--ds-shadow-large: 0px 2px 2px #0000000a, 0px 8px 16px -4px #0000000a;
--shadow-smallest: 0px 2px 4px #0000001a;
--shadow-sticky: 0 12px 10px -10px #0000001f;
--tw-drop-shadow-alpha: 100%;
--ds-shadow-tooltip: 0 0 0 1px #00000014, 0px 1px 1px #00000005, 0px 4px 8px #0000000a, 0 0 0 1px hsla(0, 0%, 98%, 1);
--ds-shadow-xs: 0px 1px 2px #0000000a;
--shadow-large: 0 30px 60px #0000001f;
--ds-shadow-2xs: 0px 1px 1px #0000000a;
--shadow-small: 0 5px 10px #0000001f;
--ds-shadow-fullscreen: 0 0 0 1px #00000014, 0px 1px 1px #00000005, 0px 8px 16px -4px #0000000a, 0px 24px 32px -8px #0000000f, 0 0 0 1px hsla(0, 0%, 98%, 1);
--ds-shadow-small: 0px 2px 2px #0000000a;
--shadow-medium: 0 8px 30px #0000001f;
--shadow-extra-small: 0px 4px 8px #0000001f;
--ds-shadow-menu: 0 0 0 1px #00000014, 0px 1px 1px #00000005, 0px 4px 8px -4px #0000000a, 0px 16px 24px -8px #0000000f, 0 0 0 1px hsla(0, 0%, 98%, 1);
--ds-shadow-xl: 0px 1px 1px #00000005, 0px 4px 8px -4px #0000000a, 0px 16px 24px -8px #0000000f;
--ds-shadow-modal: 0 0 0 1px #00000014, 0px 1px 1px #00000005, 0px 8px 16px -4px #0000000a, 0px 24px 32px -8px #0000000f, 0 0 0 1px hsla(0, 0%, 98%, 1);
--ds-shadow-medium: 0px 2px 2px #0000000a, 0px 8px 8px -8px #0000000a;
--tw-shadow: 0 0 #0000;
--shadow-hover: 0 30px 60px #0000001f;
```

### Radii

```css
--radius-md: .375rem;
--geist-radius: 6px;
--geist-marketing-radius: 8px;
--radius-3xl: 1.5rem;
```

### Other

```css
--container-md: 28rem;
--header-height: 64px;
--ds-teal-100: hsla(169, 70%, 96%, 1);
--develop-line-end: #019ae9;
--ds-green-1000-value: 128, 29%, 15%;
--animate-loading: loading 8s ease-in-out infinite;
--ds-blue-600: hsla(208, 100%, 66%, 1);
--tw-animation-delay: 0s;
--ds-amber-700: hsla(39, 100%, 57%, 1);
--geist-cyan-lighter: #aaffec;
--ds-pink-300-value: 340, 82%, 94%;
--ds-green-800-value: 132, 43%, 39%;
--ds-amber-500-value: 38, 100%, 71%;
--geist-success-light: #3291ff;
--tw-outline-style: solid;
--ease-in: cubic-bezier(.4, 0, 1, 1);
--geist-error: #e00;
--geist-warning-light: #f7b955;
--geist-cyan-dark: #29bc9b;
--ds-amber-900: hsla(30, 100%, 32%, 1);
--ds-green-200: hsla(120, 60%, 95%, 1);
--geist-success-dark: #0761d1;
--tw-enter-scale: 1;
--geist-form-small-height: 32px;
--ds-red-800-value: 358, 70%, 52%;
--header-import-flow-background: #fafafacc;
--ds-black: lab(0% 0 0);
--ds-pink-200-value: 340, 90%, 96%;
--ds-blue-200: hsla(210, 100%, 96%, 1);
--geist-violet-lighter: #d8ccf1;
--ds-green-1000: hsla(128, 29%, 15%, 1);
--tw-gradient-from: rgba(0, 0, 0, 0);
--ds-red-1000: hsla(355, 49%, 15%, 1);
--tw-gradient-to: rgba(0, 0, 0, 0);
--ds-amber-800-value: 35, 100%, 52%;
--ds-gray-alpha-600: #00000057;
--animate-cmdkScaleIn: cmdkScaleIn .3s cubic-bezier(.175, .885, .32, 1.1);
--wv-orange: #ffa400;
--ds-pink-300: hsla(340, 82%, 94%, 1);
--develop-start-gradient: #007cf0;
--geist-violet-background-tertiary: #eae5f4;
--ds-pink-600: hsla(341, 75%, 73%, 1);
--ds-gray-800: hsla(0, 0%, 49%, 1);
--ds-gray-alpha-100: #0000000d;
--geist-violet-light: #8a63d2;
--ds-teal-1000: hsla(171, 80%, 13%, 1);
--ds-gray-300: hsla(0, 0%, 90%, 1);
--ds-teal-700-value: 173, 80%, 36%;
--ds-purple-600: hsla(273, 72%, 73%, 1);
--tw-exit-translate-y: 0;
--tw-gradient-via-position: 50%;
--ds-blue-1000: hsla(211, 100%, 15%, 1);
--ds-amber-1000: hsla(20, 79%, 17%, 1);
--ds-amber-200: hsla(44, 100%, 92%, 1);
--tw-gradient-to-position: 100%;
--ds-teal-300-value: 168, 70%, 90%;
--default-transition-duration: .15s;
--ds-amber-600: hsla(36, 90%, 62%, 1);
--ds-white: lab(100% 0 0);
--ds-pink-700-value: 336, 80%, 58%;
--container-xs: 20rem;
--ds-background-200: hsla(0, 0%, 98%, 1);
--ds-gray-1000: hsla(0, 0%, 9%, 1);
--ds-purple-200-value: 277, 87%, 97%;
--ds-red-500-value: 0, 82%, 85%;
--ds-teal-400-value: 170, 70%, 85%;
--ds-green-600-value: 125, 60%, 64%;
--dropdown-triangle-stroke: #fff;
--ds-blue-400: hsla(209, 100%, 90%, 1);
--banner-height: 0px;
--ds-red-200-value: 0, 100%, 96%;
--ds-teal-700: hsla(173, 80%, 36%, 1);
--geist-highlight-magenta: #eb367f;
--ds-red-200: hsla(0, 100%, 96%, 1);
--ds-green-800: hsla(132, 43%, 39%, 1);
--ds-purple-1000: hsla(276, 100%, 15%, 1);
--vh100-offset: calc(64px + 0px);
--ds-green-100-value: 120, 60%, 96%;
--ds-blue-900-value: 211, 100%, 42%;
--ds-gray-500: hsla(0, 0%, 79%, 1);
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-animation-iteration-count: 1;
--scroller-start: #fff;
--tw-exit-opacity: 1;
--ds-teal-500-value: 170, 70%, 72%;
--ds-purple-800: hsla(272, 47%, 45%, 1);
--ds-motion-overlay-timing: cubic-bezier(.175, .885, .32, 1.1);
--ds-pink-800-value: 336, 74%, 51%;
--tw-translate-z: 0;
--ds-purple-300: hsla(274, 78%, 95%, 1);
--tw-gradient-via: rgba(0, 0, 0, 0);
--ds-amber-500: hsla(38, 100%, 71%, 1);
--ds-pink-400: hsla(341, 76%, 91%, 1);
--tw-scale-y: 1;
--animate-cmdkFadeIn: cmdkFadeIn .3s cubic-bezier(.175, .885, .32, 1.1);
--scroller-end: #fff0;
--ds-red-700-value: 358, 75%, 59%;
--geist-violet-dark: #4c2889;
--breakpoint-lg: 961px;
--geist-background-rgb: 255, 255, 255;
--tw-exit-translate-x: 0;
--ds-blue-1000-value: 211, 100%, 15%;
--tw-translate-y: 0;
--ds-pink-500-value: 340, 75%, 84%;
--ease-out: cubic-bezier(0, 0, .2, 1);
--ds-blue-200-value: 210, 100%, 96%;
--header-zindex: 75;
--ship-start-gradient: #ff4d4d;
--ds-gray-100: hsla(0, 0%, 95%, 1);
--ds-page-width: 1400px;
--tw-content: "";
--ds-teal-100-value: 169, 70%, 96%;
--ds-gray-500-value: 0, 0%, 79%;
--ds-purple-500-value: 274, 70%, 82%;
--ds-blue-100: hsla(212, 100%, 97%, 1);
--ds-teal-300: hsla(168, 70%, 90%, 1);
--tw-translate-x: 0;
--ds-gray-700: hsla(0, 0%, 56%, 1);
--ds-teal-800-value: 173, 83%, 30%;
--ds-teal-200-value: 167, 70%, 94%;
--tw-enter-rotate: 0;
--ds-amber-700-value: 39, 100%, 57%;
--ds-gray-100-value: 0, 0%, 95%;
--ds-purple-400-value: 276, 71%, 92%;
--ds-contrast-fg: #fff;
--ds-gray-alpha-1000: #000000e8;
--geist-error-lighter: #f7d4d6;
--tw-enter-blur: 0;
--animate-cmdkScaleOut: cmdkScaleOut .3s cubic-bezier(.175, .885, .32, 1.1);
--ds-amber-1000-value: 20, 79%, 17%;
--ds-red-300: hsla(0, 100%, 95%, 1);
--ds-red-700: hsla(358, 75%, 59%, 1);
--ds-purple-900: hsla(274, 71%, 43%, 1);
--ds-background-100: hsla(0, 0%, 100%, 1);
--geist-highlight-purple: #f81ce5;
--ds-gray-alpha-300: #0000001a;
--ds-red-400-value: 0, 90%, 92%;
--animate-fadeInTooltip: fadeInTooltip .1s ease-in .4s forwards;
--ds-red-400: hsla(0, 90%, 92%, 1);
--geist-marketing-gray: #fafbfc;
--ds-teal-500: hsla(170, 70%, 72%, 1);
--geist-code: #000;
--ds-red-600: hsla(359, 90%, 71%, 1);
--ds-blue-300-value: 210, 100%, 94%;
--ds-teal-900-value: 174, 91%, 25%;
--ds-motion-timing-swift: cubic-bezier(.175, .885, .32, 1.1);
--ds-gray-1000-value: 0, 0%, 9%;
--ds-teal-1000-value: 171, 80%, 13%;
--ds-pink-400-value: 341, 76%, 91%;
--ds-blue-800-value: 212, 100%, 41%;
--ds-pink-1000-value: 333, 74%, 15%;
--geist-warning-lighter: #ffefcf;
--ds-purple-400: hsla(276, 71%, 92%, 1);
--ds-blue-800: hsla(212, 100%, 41%, 1);
--ds-amber-900-value: 30, 100%, 32%;
--geist-form-large-height: 48px;
--tw-animation-direction: normal;
--ds-blue-400-value: 209, 100%, 90%;
--ds-pink-900-value: 336, 65%, 45%;
--geist-warning: #f5a623;
--geist-error-dark: #c50000;
--ds-motion-overlay-duration: .3s;
--animate-feedbackFadeIn: feedbackFadeIn .1s cubic-bezier(.16, 1, .3, 1);
--geist-page-width: 1200px;
--ds-purple-800-value: 272, 47%, 45%;
--wv-red: #ff4e42;
--ds-gray-alpha-900: #000000b3;
--ds-purple-100: hsla(276, 100%, 97%, 1);
--ds-gray-200-value: 0, 0%, 92%;
--ds-gray-900: hsla(0, 0%, 30%, 1);
--geist-violet: #7928ca;
--ship-line-end: #f9cb28;
--geist-console-header: #efe7ed;
--ds-red-500: hsla(0, 82%, 85%, 1);
--geist-success-lighter: #d3e5ff;
--tw-divide-x-reverse: 0;
--ds-red-100-value: 0, 100%, 97%;
--ds-blue-600-value: 208, 100%, 66%;
--geist-error-light: #ff1a1a;
--ds-purple-100-value: 276, 100%, 97%;
--preview-end-gradient: #ff0080;
--tw-exit-rotate: 0;
--tw-scale-z: 1;
--develop-end-gradient: #00dfd8;
--ds-purple-600-value: 273, 72%, 73%;
--ds-red-800: hsla(358, 70%, 52%, 1);
--ds-purple-300-value: 274, 78%, 95%;
--ds-blue-700: hsla(212, 100%, 48%, 1);
--ds-amber-600-value: 36, 90%, 62%;
--container-sm: 24rem;
--ds-purple-700-value: 272, 51%, 54%;
--animate-feedbackAppear: feedbackAppear .5s .1s ease forwards;
--ds-gray-alpha-800: #00000082;
--ds-amber-300: hsla(43, 96%, 90%, 1);
--ds-green-100: hsla(120, 60%, 96%, 1);
--animate-loading-skeleton: loading-skeleton 1.5s ease-in-out infinite reverse;
--ds-gray-900-value: 0, 0%, 30%;
--header-sub-menu-height: 46px;
--ds-green-500: hsla(124, 60%, 75%, 1);
--ds-background-200-value: 0, 0%, 98%;
--geist-highlight-yellow: #fff500;
--ds-gray-200: hsla(0, 0%, 92%, 1);
--ds-green-400-value: 122, 60%, 86%;
--ds-pink-100: hsla(330, 100%, 96%, 1);
--ds-blue-700-value: 212, 100%, 48%;
--ds-overlay-backdrop-opacity: .8;
--ds-blue-500-value: 209, 100%, 80%;
--ds-green-700: hsla(131, 41%, 46%, 1);
--geist-success: #0070f3;
--ds-teal-600: hsla(170, 70%, 57%, 1);
--ds-amber-100-value: 39, 100%, 95%;
--ds-pink-200: hsla(340, 90%, 96%, 1);
--tw-gradient-from-position: 0%;
--ds-gray-alpha-200: #00000014;
--ds-pink-700: hsla(336, 80%, 58%, 1);
--ds-blue-300: hsla(210, 100%, 94%, 1);
--ds-green-500-value: 124, 60%, 75%;
--ds-gray-400: hsla(0, 0%, 92%, 1);
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
--animate-cmdkFadeOut: cmdkFadeOut .3s cubic-bezier(.175, .885, .32, 1.1);
--ds-gray-700-value: 0, 0%, 56%;
--wv-green: #0cce6b;
--ds-gray-alpha-700: #00000070;
--ds-gray-300-value: 0, 0%, 90%;
--ds-gray-600-value: 0, 0%, 66%;
--ds-pink-1000: hsla(333, 74%, 15%, 1);
--ds-red-300-value: 0, 100%, 95%;
--ds-gray-alpha-400: #00000014;
--geist-console-purple: #7928ca;
--preview-start-gradient: #7928ca;
--ds-purple-900-value: 274, 71%, 43%;
--ds-gray-400-value: 0, 0%, 92%;
--ds-teal-900: hsla(174, 91%, 25%, 1);
--tw-animation-fill-mode: none;
--tw-exit-blur: 0;
--animate-feedbackFadeOut: feedbackFadeOut .2s cubic-bezier(.16, 1, .3, 1) forwards;
--ds-amber-100: hsla(39, 100%, 95%, 1);
--ds-pink-500: hsla(340, 75%, 84%, 1);
--footer-height: 79px;
--ds-red-900: hsla(358, 66%, 48%, 1);
--ds-red-900-value: 358, 66%, 48%;
--geist-highlight-pink: #ff0080;
--ds-pink-100-value: 330, 100%, 96%;
--geist-cyan-light: #79ffe1;
--geist-background: #fff;
--ds-green-600: hsla(125, 60%, 64%, 1);
--ds-red-600-value: 359, 90%, 71%;
--ds-background-100-value: 0, 0%, 100%;
--ds-red-1000-value: 355, 49%, 15%;
--geist-selection: hsla(0, 0%, 9%, 1);
--geist-cyan: #50e3c2;
--ds-green-900: hsla(133, 50%, 32%, 1);
--ds-teal-400: hsla(170, 70%, 85%, 1);
--ds-pink-900: hsla(336, 65%, 45%, 1);
--ds-purple-700: hsla(272, 51%, 54%, 1);
--tw-enter-translate-x: 0;
--geist-warning-dark: #ab570a;
--container-4xl: 56rem;
--ds-purple-1000-value: 276, 100%, 15%;
--ds-amber-800: hsla(35, 100%, 52%, 1);
--ds-gray-800-value: 0, 0%, 49%;
--ds-blue-100-value: 212, 100%, 97%;
--tw-divide-y-reverse: 0;
--ds-green-700-value: 131, 41%, 46%;
--preview-line-end: #9a1fb8;
--ds-amber-400-value: 42, 100%, 78%;
--ds-teal-200: hsla(167, 70%, 94%, 1);
--ds-gray-alpha-500: #00000036;
--ds-green-300: hsla(120, 60%, 91%, 1);
--animate-fadeInTooltipFaster: fadeInTooltip .1s ease-in .1s forwards;
--tw-exit-scale: 1;
--ds-green-300-value: 120, 60%, 91%;
--ds-blue-900: hsla(211, 100%, 42%, 1);
--ds-purple-200: hsla(277, 87%, 97%, 1);
--ds-gray-600: hsla(0, 0%, 66%, 1);
--tw-scale-x: 1;
--tw-enter-translate-y: 0;
--ds-amber-200-value: 44, 100%, 92%;
--ds-purple-500: hsla(274, 70%, 82%, 1);
--ds-green-400: hsla(122, 60%, 86%, 1);
--ds-pink-800: hsla(336, 74%, 51%, 1);
--ds-blue-500: hsla(209, 100%, 80%, 1);
--ds-green-900-value: 133, 50%, 32%;
--ds-amber-300-value: 43, 96%, 90%;
--animate-blink: blink 1.4s infinite both;
--ds-teal-600-value: 170, 70%, 57%;
--ds-amber-400: hsla(42, 100%, 78%, 1);
--ds-green-200-value: 120, 60%, 95%;
--ship-end-gradient: #f9cb28;
--tw-enter-opacity: 1;
--ds-motion-overlay-scale: .96;
--ds-red-100: hsla(0, 100%, 97%, 1);
--geist-violet-background: #fff;
--ds-pink-600-value: 341, 75%, 73%;
--ds-teal-800: hsla(173, 83%, 30%, 1);
--geist-form-height: 40px;
--blur-sm: 8px;
--animate-cmdkLoading: cmdkLoading 1.1s cubic-bezier(.455, .03, .515, .955) infinite;
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| xs | 300px | max-width |
| 400px | 400px | max-width |
| 401px | 401px | min-width |
| sm | 470px | min-width |
| sm | 600px | max-width |
| sm | 601px | min-width |
| sm | 640px | max-width |
| sm | 670px | max-width |
| md | 768px | max-width |
| md | 769px | min-width |
| md | 830px | max-width |
| lg | 960px | max-width |
| lg | 961px | min-width |
| lg | 1080px | max-width |
| 1130px | 1130px | max-width |
| 1200px | 1200px | max-width |
| xl | 1280px | max-width |
| xl | 1340px | max-width |
| 2xl | 1500px | max-width |
| 2xl | 1501px | min-width |
| 2xl | 1560px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.2s`, `0.15s`, `0.1s`, `0.5s`

### Common Transitions

```css
transition: all;
transition: transform 0.3s, opacity 0.3s;
transition: color 0.2s, background 0.2s;
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: border-bottom-color 0.2s, color 0.2s;
transition: color 0.1s, background 0.1s;
transition: opacity 0.5s;
transition: box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 1, 1), background-color 0.15s cubic-bezier(0.4, 0, 1, 1), border-color 0.15s cubic-bezier(0.4, 0, 1, 1), outline-color 0.15s cubic-bezier(0.4, 0, 1, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 1, 1), fill 0.15s cubic-bezier(0.4, 0, 1, 1), stroke 0.15s cubic-bezier(0.4, 0, 1, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 1, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 1, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 1, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**playground-module__0igO8W__rotate**
```css
@keyframes playground-module__0igO8W__rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(-360deg); }
}
```

**glyph-module__bcZODG__fadeIn**
```css
@keyframes glyph-module__bcZODG__fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**stroke-detail-module__IOyybW__float**
```css
@keyframes stroke-detail-module__IOyybW__float {
  0% { transform: translate(0px); }
  50% { transform: translate(var(--x), var(--y)); }
  100% { transform: translate(0px); }
}
```

**hero-module__G2XgCG__fadeIn**
```css
@keyframes hero-module__G2XgCG__fadeIn {
  0% { opacity: 0; transform: scaleY(0); }
  100% { opacity: 1; transform: scaleY(1); }
}
```

**hero-module__G2XgCG__fadeInDelayed**
```css
@keyframes hero-module__G2XgCG__fadeInDelayed {
  0% { visibility: visible; opacity: 0; transform: scaleY(0); }
  100% { visibility: visible; opacity: 1; transform: scaleY(1); }
}
```

**with-redirect-module__disV0a__fadeIn**
```css
@keyframes with-redirect-module__disV0a__fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**videos-module__X7uD1W__scroll**
```css
@keyframes videos-module__X7uD1W__scroll {
  0% { transform: translate(0px, 0px); }
  100% { transform: translate(-100%); }
}
```

**search-module__HXqoSW__fadeIn**
```css
@keyframes search-module__HXqoSW__fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**soft-fade-in**
```css
@keyframes soft-fade-in {
  0% { opacity: 0.3; }
  100% { opacity: 1; }
}
```

**show**
```css
@keyframes show {
  0% { transform: translate3d(0, var(--translate-y-start), 0); opacity: 0; }
  100% { transform: translate3d(0, var(--translate-y-end), 0); opacity: 1; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (8 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(23, 23, 23);
  font-size: 14px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 6px;
}
```

### Cards (4 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 6px;
  box-shadow: rgba(0, 0, 0, 0.08) 0px 0px 0px 1px;
  padding-top: 4px;
  padding-right: 4px;
}
```

### Inputs (18 instances)

```css
.input {
  background-color: rgb(230, 230, 230);
  color: rgb(23, 23, 23);
  border-color: rgb(23, 23, 23);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (92 instances)

```css
.link {
  color: rgb(102, 102, 102);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (5 instances)

```css
.navigatio {
  background-color: rgb(56, 56, 56);
  color: rgb(23, 23, 23);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
}
```

### Footer (1 instances)

```css
.foote {
  color: rgb(23, 23, 23);
  padding-top: 40px;
  padding-bottom: 40px;
  font-size: 14px;
}
```

### Modals (2 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 100%;
}
```

### Tables (1 instances)

```css
.table {
  border-color: rgb(235, 235, 235);
  cell-style: [object Object];
}
```

### Badges (20 instances)

```css
.badge {
  color: rgb(23, 23, 23);
  font-size: 14px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Tooltips (1 instances)

```css
.tooltip {
  background-color: rgb(255, 255, 255);
  color: rgb(23, 23, 23);
  font-size: 16px;
  border-radius: 6px;
  padding-top: 0px;
  padding-right: 0px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.02) 0px 1px 1px 0px, rgba(0, 0, 0, 0.04) 0px 4px 8px 0px, rgb(250, 250, 250) 0px 0px 0px 1px, rgb(255, 255, 255) 0px 0px 0px 1px;
}
```

### Switches (18 instances)

```css
.switche {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  border-color: rgb(235, 235, 235);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(56, 56, 56);
  color: rgb(255, 255, 255);
  padding: 0px 12px 0px 12px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(235, 235, 235);
  font-size: 16px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(235, 235, 235);
  font-size: 16px;
  font-weight: 500;
```

### Button — 4 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(23, 23, 23);
  padding: 0px 0px 0px 0px;
  border-radius: 6px;
  border: 0px solid rgb(235, 235, 235);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(23, 23, 23);
  padding: 0px 0px 0px 0px;
  border-radius: 6px;
  border: 0px solid rgb(235, 235, 235);
  font-size: 14px;
  font-weight: 500;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(23, 23, 23);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(23, 23, 23);
  font-size: 160px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(77, 77, 77);
  padding: 2px 2px 2px 2px;
  border-radius: 0px;
  border: 0px solid rgb(235, 235, 235);
  font-size: 14px;
  font-weight: 400;
```

## Layout System

**13 grid containers** and **469 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1280px | 0px |
| min(1608px, 100%) | 0px |
| 1440px | 0px |
| 100% | 0px |
| 1448px | 24px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 5x |
| 3-column | 4x |
| 12-column | 2x |
| 18-column | 1x |
| 2-column | 1x |

### Grid Templates

```css
grid-template-columns: 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px 67.5px;
grid-template-columns: 410.656px 410.672px 410.656px;
gap: 24px;
grid-template-columns: 405px 405px 405px;
grid-template-columns: 405px 405px 405px;
grid-template-columns: 405px 405px 405px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 22x |
| row/nowrap | 432x |
| row/wrap | 15x |

**Gap values:** `12px`, `16px`, `24px`, `48px`, `4px`, `6px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 8 | Yes | 9215px |
| tablet (768px) | 16px | Yes | 16 | No | 7927px |
| desktop (1280px) | 16px | Yes | 18 | No | 8641px |
| wide (1920px) | 16px | Yes | 18 | No | 9667px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Hamburger menu: `shown` → `hidden`
- Max grid columns: `8` → `16`
- Page height: `9215px` → `7927px`

**768px → 1280px** (tablet → desktop):
- Max grid columns: `16` → `18`
- Page height: `7927px` → `8641px`

**1280px → 1920px** (desktop → wide):
- Page height: `8641px` → `9667px`

## Interaction States

### Button States

**""**
```css
/* Hover */
background-color: rgb(255, 255, 255) → rgb(244, 244, 244);
```
```css
/* Focus */
background-color: rgb(255, 255, 255) → rgb(242, 242, 242);
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(235, 235, 235) 0px 0px 0px 1px → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(255, 255, 255) 0px 0px 0px 2px, rgb(0, 114, 245) 0px 0px 0px 4px;
outline: rgb(23, 23, 23) none 3px → rgb(16, 16, 16) none 1px;
```

**""**
```css
/* Hover */
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(235, 235, 235, 0.835) 0px 0px 0px 0.837142px;
```
```css
/* Focus */
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(235, 235, 235) 0px 0px 0px 1px;
outline: rgb(23, 23, 23) none 3px → rgb(16, 16, 16) none 1px;
```

**""**
```css
/* Hover */
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(235, 235, 235, 0.84) 0px 0px 0px 0.837426px;
```
```css
/* Focus */
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(235, 235, 235) 0px 0px 0px 1px;
outline: rgb(23, 23, 23) none 3px → rgb(16, 16, 16) none 1px;
```

### Link Hover

```css
background-color: rgb(23, 23, 23) → rgb(51, 51, 51);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 15 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#171717` | 17.93:1 | AAA |
| `#171717` | `#f2f2f2` | 16.01:1 | AAA |
| `#171717` | `#fafafa` | 17.18:1 | AAA |

## Design System Score

**Overall: 84/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 90/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 9 font families — consider limiting to 2 (heading + body)
- 335 !important rules — prefer specificity over overrides
- 4064 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| repeating-linear | 90deg | 4 | bold |

```css
background: repeating-linear-gradient(90deg, rgb(168, 168, 168), rgb(168, 168, 168) 4px, rgba(0, 0, 0, 0) 4px, rgba(0, 0, 0, 0) 10px);
```

## Z-Index Map

**9 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 100000,999999999 | div.w.-.f.u.l.l. .h.-.f.u.l.l. .i.n.s.e.t.-.0. .f.i.x.e.d. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .z.-.[.1.0.0.0.0.0.], div.a.b.s.o.l.u.t.e. .b.g.-.b.a.c.k.g.r.o.u.n.d.-.1.0.0. .b.g.-.c.l.i.p.-.p.a.d.d.i.n.g. .r.o.u.n.d.e.d.-.[.6.p.x.]. .o.v.e.r.f.l.o.w.-.v.i.s.i.b.l.e. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .z.-.[.1.0.0.0.0.0.0.]. .s.h.a.d.o.w.-.[.v.a.r.(.-.-.d.s.-.s.h.a.d.o.w.-.t.o.o.l.t.i.p.).,.0._.0._.0._.1.p.x._.v.a.r.(.-.-.d.s.-.b.a.c.k.g.r.o.u.n.d.-.1.0.0.).]. .w.-.f.i.t. .[.-.-.c.o.n.t.e.x.t.-.c.a.r.d.-.t.i.p.-.s.t.r.o.k.e.:.#.D.B.D.B.D.B.]. .d.a.r.k.-.t.h.e.m.e.:.[.-.-.c.o.n.t.e.x.t.-.c.a.r.d.-.t.i.p.-.s.t.r.o.k.e.:.#.2.5.2.5.2.5.]. .!.t.r.a.n.s.i.t.i.o.n.-.n.o.n.e, div.w.-.[.1.4.p.x.]. .h.-.[.7.p.x.]. .a.b.s.o.l.u.t.e. .g.r.i.d. .p.l.a.c.e.-.c.o.n.t.e.n.t.-.c.e.n.t.e.r. .z.-.[.9.9.9.9.9.9.9.9.9.]. .o.r.i.g.i.n.-.c.e.n.t.e.r. .t.o.p.-.f.u.l.l. .-.t.r.a.n.s.l.a.t.e.-.x.-.1./.2. .r.o.t.a.t.e.-.0. .!.t.r.a.n.s.i.t.i.o.n.-.n.o.n.e |
| dropdown | 100,200 | div.v.i.d.e.o.s.-.m.o.d.u.l.e._._.X.7.u.D.1.W._._.m.a.r.q.u.e.e, img.s.p.e.c.i.m.e.n.-.p.o.s.t.e.r.s.-.m.o.d.u.l.e._._.-.i.w.3.8.G._._.o.v.e.r.l.a.y, img.s.p.e.c.i.m.e.n.-.p.o.s.t.e.r.s.-.m.o.d.u.l.e._._.-.i.w.3.8.G._._.o.v.e.r.l.a.y |
| base | -1000,2 | textarea, div.l.i.n.e.-.g.u.i.d.e.-.m.o.d.u.l.e._._.7.B.F.p.H.q._._.g.u.i.d.e. .h.e.r.o.-.m.o.d.u.l.e._._.G.2.X.g.C.G._._.g.u.i.d.e. .h.e.r.o.-.m.o.d.u.l.e._._.G.2.X.g.C.G._._.c.a.p, div.l.i.n.e.-.g.u.i.d.e.-.m.o.d.u.l.e._._.7.B.F.p.H.q._._.g.u.i.d.e. .h.e.r.o.-.m.o.d.u.l.e._._.G.2.X.g.C.G._._.g.u.i.d.e. .h.e.r.o.-.m.o.d.u.l.e._._.G.2.X.g.C.G._._.x |

**Issues:**
- [object Object]

## SVG Icons

**23 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 2 |
| sm | 16 |
| md | 1 |
| lg | 4 |

**Icon colors:** `currentColor`, `rgb(0, 0, 0)`, `white`, `var(--ds-background-100)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| GeistPixelSquare | self-hosted | 500 | normal |
| GeistPixelGrid | self-hosted | 500 | normal |
| GeistPixelCircle | self-hosted | 500 | normal |
| GeistPixelTriangle | self-hosted | 500 | normal |
| GeistPixelLine | self-hosted | 500 | normal |
| Geist Mono | self-hosted | 100 900 | normal |
| GeistSans | self-hosted | 100 900 | normal |
| Roboto Mono | cdn | 400, 500, 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| gallery | 6 | objectFit: fill, borderRadius: 0px, shape: square |
| thumbnail | 2 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (7x), 1:1 (1x), 1.15:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **custom** (114 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-in** (1 uses) — `cubic-bezier(0.4, 0, 1, 1)`
- **ease-out** (1 uses) — `cubic-bezier(0.3, 0.57, 0.07, 0.95)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `glyph-module__bcZODG__fadeIn` | fade | opacity | 1 |
| `stroke-detail-module__IOyybW__float` | slide | transform | 6 |
| `hero-module__G2XgCG__fadeIn` | reveal | opacity, transform | 4 |
| `hero-module__G2XgCG__fadeInDelayed` | reveal | visibility, opacity, transform | 1 |
| `videos-module__X7uD1W__scroll` | slide | transform | 2 |
| `spinner-opacity` | fade | opacity | 24 |
| `spinner-opacity` | fade | opacity | 24 |

## Component Anatomy

### button — 8 instances

**Slots:** label, icon
**Variants:** outline
**Sizes:** medium · sm

| variant | count | sample label |
|---|---|---|
| outline | 7 | Get It |
| default | 1 | Get It |

## Brand Voice

**Tone:** friendly · **Pronoun:** third-person · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **get** (2)
- **download** (1)
- **cookie** (1)

### Button Copy Patterns

- "get it" (2×)
- "download" (1×)
- "cookie preferences" (1×)

### Sample Headings

> Geist.
> Description
> Interactive glyph inspector
> Interactive font playground
> How to install
> Geist.
> Description
> Interactive glyph inspector
> Interactive font playground
> How to install

## Page Intent

**Type:** `docs` (confidence 0.31)
**Description:** Geist is a typeface made for developers and designers, embodying Vercel's design principles of simplicity, minimalism, and speed, drawing inspiration from the renowned Swiss design movement.

Alternates: blog-post (0.35), landing (0.3)

## Section Roles

Reading order (top→bottom): nav → content → hero → feature-grid → content → feature-grid → content → content → content → feature-grid → feature-grid → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | content | Geist. | 0.3 |
| 2 | hero | Geist. | 0.85 |
| 3 | feature-grid | Description | 0.8 |
| 4 | content | — | 0.3 |
| 5 | feature-grid | Interactive glyph inspector | 0.8 |
| 6 | content | — | 0.3 |
| 7 | content | — | 0.3 |
| 8 | content | — | 0.3 |
| 9 | feature-grid | Interactive font playground | 0.8 |
| 10 | feature-grid | How to install | 0.8 |
| 11 | footer | — | 0.95 |
| 12 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.149 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 128px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `gradient-mesh` (confidence 1)
**Counts:** total 9, svg 7, icon 1, screenshot-like 0, photo-like 0
**Dominant aspect:** portrait
**Radius profile on images:** square

## Component Screenshots

6 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--outline--medium | 0 | 93 × 48 | `screenshots/button-outline-medium-0.png` |
| button--outline--medium | 1 | 32 × 32 | `screenshots/button-outline-medium-1.png` |
| button--outline--medium | 2 | 32 × 32 | `screenshots/button-outline-medium-2.png` |
| button--default | 0 | 39 × 17 | `screenshots/button-default-0.png` |
| input--default | 0 | 1118 × 329 | `screenshots/input-default-0.png` |
| button--outline--sm | 0 | 127 × 24 | `screenshots/button-outline-sm-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Geist` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
