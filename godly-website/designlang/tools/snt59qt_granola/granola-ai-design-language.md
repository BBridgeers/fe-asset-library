# Design Language: Granola — The AI Notepad for back-to-back meetings

> Extracted from `https://www.granola.ai` on July 4, 2026
> 1756 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#5b6f00` | rgb(91, 111, 0) | hsl(71, 100%, 22%) | 3 |
| Secondary | `#b2c248` | rgb(178, 194, 72) | hsl(68, 50%, 52%) | 9 |
| Accent | `#ff736a` | rgb(255, 115, 106) | hsl(4, 100%, 71%) | 2 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#e3e3e3` | hsl(0, 0%, 89%) | 1593 |
| `#292929` | hsl(0, 0%, 16%) | 557 |
| `#0e0f0c` | hsl(80, 11%, 5%) | 523 |
| `#000000` | hsl(0, 0%, 0%) | 257 |
| `#ffffff` | hsl(0, 0%, 100%) | 220 |
| `#72726e` | hsl(60, 2%, 44%) | 150 |
| `#4e4d4b` | hsl(40, 2%, 30%) | 74 |
| `#d5d5d2` | hsl(60, 3%, 83%) | 30 |
| `#acada8` | hsl(72, 3%, 67%) | 22 |
| `#9e9e99` | hsl(60, 3%, 61%) | 10 |

### Background Colors

Used on large-area elements: `#ffffff`, `#b2c248`, `#f7f7f2`, `#292929`, `#000000`

### Text Colors

Text color palette: `#000000`, `#292929`, `#72726e`, `#ffffff`, `#0e0f0c`, `#fcfcf8`, `#acada8`, `#9e9e99`, `#4e4d4b`

### Gradients

```css
background-image: repeating-linear-gradient(rgb(222, 222, 222) 0px, rgb(222, 222, 222) 8px, rgba(0, 0, 0, 0) 8px, rgba(0, 0, 0, 0) 22px);
```

```css
background-image: repeating-linear-gradient(rgb(222, 222, 222) 0px, rgb(222, 222, 222) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 80px);
```

```css
background-image: linear-gradient(90deg, rgb(114, 114, 110) 0px, rgb(114, 114, 110) 33.33%, rgb(254, 190, 41) 40%, rgb(255, 145, 224) 45%, rgb(206, 190, 248) 50%, rgb(210, 228, 248) 55%, rgb(209, 224, 67) 60%, rgba(0, 0, 0, 0) 66.67%, rgba(0, 0, 0, 0));
```

```css
background-image: linear-gradient(90deg, rgb(41, 41, 41) 0px, rgb(41, 41, 41) 33.33%, rgb(254, 190, 41) 40%, rgb(255, 145, 224) 45%, rgb(206, 190, 248) 50%, rgb(210, 228, 248) 55%, rgb(209, 224, 67) 60%, rgba(0, 0, 0, 0) 66.67%, rgba(0, 0, 0, 0));
```

```css
background-image: linear-gradient(147deg, rgb(255, 255, 255) 30%, rgb(250, 247, 245) 72%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#e3e3e3` | border, background | 1593 |
| `#292929` | text, background, border | 557 |
| `#0e0f0c` | text | 523 |
| `#000000` | text, border, background | 257 |
| `#ffffff` | background, text, border | 220 |
| `#72726e` | text | 150 |
| `#4e4d4b` | background, text | 74 |
| `#47432a` | border | 40 |
| `#d5d5d2` | border, background | 30 |
| `#f7f7f2` | background | 29 |
| `#acada8` | text | 22 |
| `#788c15` | background | 14 |
| `#9e9e99` | text, background | 10 |
| `#b2c248` | background | 9 |
| `#1cc691` | background | 4 |
| `#5b6f00` | background | 3 |
| `#f5060a` | background | 3 |
| `#ff736a` | background | 2 |
| `#febc2e` | background | 2 |
| `#19c332` | background | 2 |
| `#625a22` | background | 2 |
| `#d1e043` | background | 1 |

## Typography

### Font Families

- **__melange_3929d6** — used for body (1648 elements)
- **__quadrant_2f05b1** — used for all (59 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 153.6px | 9.6rem | 400 | 153.6px | -2.304px | h2 |
| 96px | 6rem | 400 | 93.12px | -1.92px | h2, br |
| 88px | 5.5rem | 400 | 86.24px | -0.88px | h2 |
| 76.8px | 4.8rem | 400 | 71.424px | -1.536px | h1 |
| 60px | 3.75rem | 400 | 60px | -0.9px | h2 |
| 48px | 3rem | 400 | 48px | normal | h1, h2 |
| 39.43px | 2.4644rem | 400 | 45.336px | -0.3943px | p, span |
| 36px | 2.25rem | 400 | 39.6px | normal | blockquote, span |
| 32px | 2rem | 400 | 33.6px | -0.32px | h3 |
| 30px | 1.875rem | 400 | 36px | -0.45px | h2 |
| 24px | 1.5rem | 400 | 25.2px | -0.24px | h3, div, span, p |
| 22px | 1.375rem | 400 | 29.7px | normal | p |
| 20px | 1.25rem | 400 | 28px | normal | div, p, button, span |
| 18px | 1.125rem | 400 | 25.2px | normal | h2 |
| 17px | 1.0625rem | 400 | 27.625px | 0.17px | div, svg, path, p |

### Heading Scale

```css
h2 { font-size: 153.6px; font-weight: 400; line-height: 153.6px; }
h2 { font-size: 96px; font-weight: 400; line-height: 93.12px; }
h2 { font-size: 88px; font-weight: 400; line-height: 86.24px; }
h1 { font-size: 76.8px; font-weight: 400; line-height: 71.424px; }
h2 { font-size: 60px; font-weight: 400; line-height: 60px; }
h1 { font-size: 48px; font-weight: 400; line-height: 48px; }
h3 { font-size: 32px; font-weight: 400; line-height: 33.6px; }
h2 { font-size: 30px; font-weight: 400; line-height: 36px; }
h3 { font-size: 24px; font-weight: 400; line-height: 25.2px; }
h2 { font-size: 18px; font-weight: 400; line-height: 25.2px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (1560x), `430` (107x), `600` (38x), `500` (33x), `300` (9x), `700` (7x), `100` (2x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-28 | 28px | 1.75rem |
| spacing-32 | 32px | 2rem |
| spacing-36 | 36px | 2.25rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-52 | 52px | 3.25rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |
| spacing-96 | 96px | 6rem |
| spacing-112 | 112px | 7rem |
| spacing-120 | 120px | 7.5rem |
| spacing-124 | 124px | 7.75rem |
| spacing-128 | 128px | 8rem |
| spacing-160 | 160px | 10rem |
| spacing-172 | 172px | 10.75rem |
| spacing-224 | 224px | 14rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 1px | 1 |
| sm | 4px | 22 |
| md | 8px | 10 |
| lg | 12px | 2 |
| lg | 16px | 15 |
| xl | 24px | 6 |
| full | 28px | 6 |
| full | 32px | 6 |
| full | 64px | 3 |
| full | 9999px | 1 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.03) 0px 0px 36px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(71, 67, 42, 0.05) 0px 0px 0px 6px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(71, 67, 42, 0.05) 0px 0px 0px 8px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 8px 12px -4px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(41, 41, 41) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(54, 54, 53, 0.25) 0px 4px 50px 0px;
```

**xs** — blur: 2px
```css
box-shadow: rgba(0, 0, 0, 0.04) 0px 1px 2px 0px, rgba(0, 0, 0, 0.06) 0px 6px 20px 0px;
```

**xl** — blur: 48px
```css
box-shadow: rgba(0, 0, 0, 0.15) 0px 8px 48px 0px;
```

## CSS Custom Properties

### Colors

```css
--oats-border-focus: #b2c24899;
--oats-border-hairline: #47432a33;
--oats-fill-accent: #5b6f00;
--oats-fill-accent-highlight: #788c1526;
--oats-fill-accent-highlight-strong: #5b6f0033;
--oats-fill-accent-hover: #4c5616;
--oats-fill-primary: #292929;
--oats-fill-primary-hover: #4e4d4b;
--oats-ink-accent: #788c15;
--oats-ink-accent-strong: #5b6f00;
--oats-ink-primary: #292929;
--oats-ink-primary-inverse: #fcfcf8;
--oats-ink-primary-inverse-static: #fcfcf8;
--oats-ink-primary-static: #292929;
--oats-ink-secondary: #72726e;
--oats-ink-secondary-inverse: #9e9e99;
--oats-ink-secondary-inverse-static: #9e9e99;
--oats-ink-secondary-static: #72726e;
--oats-ink-secondary-strong: #4e4d4b;
--oats-ink-secondary-strong-inverse-static: #acada8;
--oats-ink-secondary-strong-static: #4e4d4b;
--oats-surface-accent-blue: #eaf4fe;
--oats-surface-accent-green: #f2f6e1;
--oats-surface-accent-purple: #f3f0fa;
--oats-surface-tint-accent: #e5eacd;
--sh-string: #007f7a;
--foreground: 0 0% 0%;
--card: 0 0% 100%;
--card-foreground: 0 0% 0%;
--popover: 0 0% 100%;
--popover-foreground: 0 0% 0%;
--primary: 0 0% 5%;
--primary-foreground: 0 0% 100%;
--secondary: 0 0% 27%;
--secondary-foreground: 0 0% 100%;
--muted: 0 0% 96%;
--muted-foreground: 0 0% 45%;
--accent: 109 82% 72%;
--accent-foreground: 120 82% 25%;
--destructive: 0 84% 60%;
--destructive-foreground: 0 0% 100%;
--border: 0 0% 89%;
--ring: 109 82% 72%;
--color-oats-red-100: #f8cec5;
--color-oats-purple-200: #cebef8;
--color-oats-off-white-a15: #ffffff26;
--color-blue-700: oklch(48.8% .243 264.376);
--color-oats-yellow-200: #febe29;
--tw-inset-ring-shadow: 0 0 #0000;
--color-fill-neutral: #acada8;
--color-oats-blue-100: #d2e4f8;
--color-oats-green-100: #e5eacd;
--color-gray-300: oklch(87.2% .01 258.338);
--color-oats-neutral-800: #292929;
--color-oats-red-50: #ffe7e2;
--color-oats-neutral-900: #212121;
--color-gray-500: oklch(55.1% .027 264.364);
--color-oats-neutral-750: #363635;
--color-white: #fff;
--color-fill-accent-hover: #4c5616;
--color-gray-400: oklch(70.7% .022 261.325);
--color-accent: #94f27f;
--color-oats-neutral-400: #acada8;
--color-oats-off-black-a12: #56512e1f;
--color-gray-100: oklch(96.7% .003 264.542);
--color-oats-yellow-400: #8b4e23;
--border-color-primary: ;
--color-oats-neutral-50: #fcfcf8;
--color-oats-off-white-a6: #ffffff0f;
--color-accent-text: #0d7916;
--ring-width-0_5: .5px;
--color-surface-accent-purple: #f3f0fa;
--color-ink-tertiary-static: #acada8;
--color-tertiary: #6a6c6a;
--color-accent-strong: #79d65e;
--color-surface-tint-neutral: #625a220f;
--color-oats-pink-300: #ff91e0;
--color-oats-gold-400: #40351a;
--color-oats-off-black-a6: #625a220f;
--color-fill-primary: #292929;
--color-oats-pink-100: #ffdef6;
--color-oats-pink-400: #a42962;
--color-orange-500: oklch(70.5% .213 47.604);
--color-ink-danger: #bd4a30;
--color-fill-highlight-strong: #56512e1f;
--color-oats-blue-300: #4691e2;
--color-secondary: #454745;
--color-fill-danger: #e95d3d;
--color-oats-purple-100: #e8e4f3;
--color-fill-soft-hover: #56512e1f;
--color-oats-off-white-a20: #fff3;
--color-oats-green-500: #5b6f00;
--color-oats-green-200: #d1e043;
--color-surface: #f7f7f2;
--color-gray-600: oklch(44.6% .03 256.802);
--color-yellow-200: oklch(94.5% .129 101.54);
--color-blue-600: oklch(54.6% .245 262.881);
--color-oats-yellow-100: #ffeaa6;
--tw-border-style: solid;
--color-surface-raised: #fff;
--color-red-600: oklch(57.7% .245 27.325);
--color-black: #000;
--color-foreground: hsl(0 0% 0%);
--color-neutral-400: oklch(70.8% 0 0);
--color-accent-wash: #93f27d33;
--color-content-primary: #292929;
--color-oats-green-300: #b2c248;
--color-fill-highlight: #625a220f;
--color-oats-gold-50: #f8f1ca;
--color-oats-neutral-600: #72726e;
--color-oats-green-600: #434625;
--color-oats-yellow-300: #ed9212;
--color-oats-green-50: #f2f6e1;
--color-oats-blue-50: #eaf4fe;
--color-fill-accent: #5b6f00;
--tw-ring-shadow: 0 0 #0000;
--color-ink-primary: #292929;
--color-oats-neutral-500: #818179;
--color-highlight: ;
--color-surface-accent-blue: #eaf4fe;
--color-fill-danger-hover: #bd4a30;
--color-fill-accent-highlight: #788c1526;
--color-surface-tooltip: #363635;
--color-ink-accent: #788c15;
--color-oats-red-400: #bd4a30;
--color-fill-primary-hover: #4e4d4b;
--color-ink-secondary-static: #72726e;
--color-hairline: #47432a33;
--color-oats-neutral-450: #9e9e99;
--color-oats-black: #000;
--color-oats-green-400: #788c15;
--tw-ring-offset-color: #fff;
--color-red-400: oklch(70.4% .191 22.216);
--color-fill-soft: #625a220f;
--color-oats-neutral-700: #4e4d4b;
--color-fill-soft-opaque: #eaebe5;
--color-oats-blue-200: #b8d5ff;
--color-oats-red-300: #e95d3d;
--color-oats-purple-400: #564391;
--color-red-800: oklch(44.4% .177 26.899);
--color-red-500: oklch(63.7% .237 25.331);
--color-content-tertiary: #9e9e99;
--color-background: hsl(0 0% 100%);
--tw-ring-offset-width: 0px;
--color-surface-overlay: #818179;
--color-ink-accent-strong: #5b6f00;
--color-oats-pink-200: #ffbcef;
--color-fill-soft-opaque-hover: #d5d5d2;
--color-oats-neutral-950: #1e1e1e;
--color-sky-700: oklch(50% .134 242.749);
--color-oats-neutral-200: #eaebe5;
--color-surface-tint-accent: #e5eacd;
--color-strong: ;
--color-content-secondary: #72726e;
--tw-ring-offset-shadow: 0 0 #0000;
--color-gray-800: oklch(27.8% .033 256.848);
--color-ink-primary-inverse-static: #fcfcf8;
--color-surface-elevated: #fff;
--color-oats-blue-400: #3e49b8;
--color-oats-off-black-a20: #47432a33;
--border-color-hairline: #47432a33;
--color-ink-secondary-strong-inverse-static: #acada8;
--color-stroke: #d5d5d2;
--color-background-100: #232326;
--color-oats-gold-100: #ede1a1;
--color-oats-neutral-100: #f7f7f2;
--color-fill-highlight-strong-inverse: #ffffff26;
--color-fill-accent-highlight-strong: #5b6f0033;
--color-surface-sunken: #f2f2ec;
--color-blue-500: oklch(62.3% .214 259.815);
--color-gray-900: oklch(21% .034 264.665);
--color-ink-secondary-strong: #4e4d4b;
--color-oats-neutral-300: #d5d5d2;
--color-gray-700: oklch(37.3% .034 259.733);
--color-oats-neutral-150: #f2f2ec;
--color-red-50: oklch(97.1% .013 17.38);
--border-width-0_5: .5px;
--color-primary: #0e0f0c;
--color-ink-primary-inverse: #fcfcf8;
--color-gray-200: oklch(92.8% .006 264.531);
--color-oats-red-200: #f29e8b;
--color-oats-white: #fff;
--color-ink-secondary: #72726e;
--color-fill-disabled: #d5d5d2;
--color-ink-tertiary: #acada8;
--color-yellow-500: oklch(79.5% .184 86.047);
--color-purple-300: oklch(82.7% .119 306.383);
```

### Spacing

```css
--tw-space-x-reverse: 0;
--text-sm--letter-spacing: .01em;
--spacing: .25rem;
--tw-space-y-reverse: 0;
--text-base--letter-spacing: .01em;
--text-xs--letter-spacing: .02em;
```

### Typography

```css
--text-base--line-height: 18px;
--tracking-wider: .05em;
--font-mono: "Jetbrains Mono",ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
--font-weight-bold: 700;
--text-2xs: 11px;
--text-xs--line-height: 16px;
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--leading-snug: 1.375;
--text-2xl--line-height: calc(2 / 1.5);
--text-xl--line-height: calc(1.75 / 1.25);
--text-sm: 13px;
--leading-tight: 1.25;
--font-weight-book: 430;
--text-editor: 16px;
--text-4xl--line-height: calc(2.5 / 2.25);
--tracking-tight: -.025em;
--text-2xl: 1.5rem;
--text-7xl: 4.5rem;
--text-lg: 16px;
--text-5xl--line-height: 1;
--font-quadrant: "__quadrant_2f05b1","__quadrant_Fallback_2f05b1";
--leading-normal: 1.5;
--text-lg--line-height: 20px;
--font-sans: "KMR Melange Grotesk",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
--text-6xl: 3.75rem;
--default-font-family: "KMR Melange Grotesk",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
--font-weight-light: 300;
--text-7xl--line-height: 1;
--font-melange: "__melange_3929d6","__melange_Fallback_3929d6";
--tracking-wide: .025em;
--font-weight-semibold: 600;
--font-basic: system-ui,sans-serif;
--text-4xl: 2.25rem;
--text-3xl--line-height: calc(2.25 / 1.875);
--text-5xl: 3rem;
--text-3xl: 1.875rem;
--text-xs: 12px;
--text-sm--line-height: 16px;
--font-weight-medium: 500;
--font-weight-normal: 400;
--font-display: "Quadrant Notepad",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
--text-6xl--line-height: 1;
--text-base: 14px;
--default-mono-font-family: "Jetbrains Mono",ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--drop-shadow-xl: 0 9px 7px #0000001a;
--tw-drop-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
--shadow-bottom-bar: 0px 4px 6px -2px #0000000d;
```

### Radii

```css
--radius: .5rem;
--radius-sm: calc(.5rem - 4px);
--radius-2xl: 1rem;
--radius-md: calc(.5rem - 2px);
--radius-lg: .5rem;
--radius-3xl: 1.5rem;
--radius-xs: .125rem;
--radius-xl: .75rem;
```

### Other

```css
--oats-fill-danger: #e95d3d;
--oats-fill-danger-hover: #bd4a30;
--oats-fill-disabled: #d5d5d2;
--oats-fill-highlight: #625a220f;
--oats-fill-highlight-inverse: #ffffff0f;
--oats-fill-highlight-strong: #56512e1f;
--oats-fill-highlight-strong-inverse: #ffffff26;
--oats-fill-input: #fff;
--oats-fill-input-disabled: #f7f7f2;
--oats-fill-neutral: #acada8;
--oats-fill-soft: #625a220f;
--oats-fill-soft-hover: #56512e1f;
--oats-fill-soft-opaque: #eaebe5;
--oats-fill-soft-opaque-hover: #d5d5d2;
--oats-ink-danger: #bd4a30;
--oats-ink-tertiary: #acada8;
--oats-ink-tertiary-static: #acada8;
--oats-surface: #f7f7f2;
--oats-surface-elevated: #fff;
--oats-surface-overlay: #818179;
--oats-surface-raised: #fff;
--oats-surface-sunken: #f2f2ec;
--oats-surface-tooltip: #363635;
--oats-system-dancing-bars: #74bd00;
--oats-surface-tint-neutral: #625a220f;
--sh-class: #2d5e9d;
--sh-identifier: #354150;
--sh-sign: #8996a3;
--sh-keyword: #e02518;
--sh-comment: #a19595;
--sh-jsxliterals: #6266d1;
--sh-property: #e25a1c;
--sh-entity: #e25a1c;
--background: 0 0% 100%;
--input: 0 0% 89%;
--container-md: 28rem;
--aspect-video: 16/9;
--blur-lg: 16px;
--tw-animation-delay: 0s;
--animate-marquee: marquee 90s linear infinite;
--animate-logoStrokeDelay3: logoStrokeDelay3 1.5s forwards cubic-bezier(.16,1,.3,1);
--tw-outline-style: solid;
--ease-in: cubic-bezier(.4,0,1,1);
--tw-enter-scale: 1;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--blur-2xl: 40px;
--tw-exit-translate-y: 0;
--tw-gradient-via-position: 50%;
--animate-logoStrokeDelay2: logoStrokeDelay2 1.5s forwards cubic-bezier(.16,1,.3,1);
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--scale-101: 1.01;
--animate-pulse: pulse 2s cubic-bezier(.4,0,.6,1) infinite;
--container-xs: 20rem;
--default-transition-timing-function: cubic-bezier(.4,0,.2,1);
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--animate-marquee-vertical: marquee-vertical 20s linear infinite;
--ease-in-out-expo: cubic-bezier(.87,0,.13,1);
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--container-6xl: 72rem;
--tw-exit-translate-x: 0;
--container-3xl: 48rem;
--blur-xs: 4px;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0,0,.2,1);
--tw-content: "";
--animate-marquee-reverse: marquee-reverse 90s linear infinite;
--tw-translate-x: 0;
--tw-enter-rotate: 0;
--tw-enter-blur: 0;
--container-xl: 36rem;
--animate-caret-blink: caret-blink 1.1s step-end infinite;
--animate-logoStrokeDelay1: logoStrokeDelay1 1.5s forwards cubic-bezier(.16,1,.3,1);
--animate-marquee-seamless: marquee-seamless 30s linear infinite;
--animate-logoStroke: logoStroke 1.5s forwards cubic-bezier(.16,1,.3,1);
--animate-fade-in-up: fade-in-up .6s ease-out forwards;
--tw-animation-direction: normal;
--blur-xl: 24px;
--animate-accordion-down: accordion-down .2s ease-out;
--tw-exit-rotate: 0;
--tw-scale-z: 1;
--container-sm: 24rem;
--tw-scroll-snap-strictness: proximity;
--container-lg: 32rem;
--animate-logoStrokeDelay5: logoStrokeDelay5 1.5s forwards cubic-bezier(.16,1,.3,1);
--ease-out-expo: cubic-bezier(.16,1,.3,1);
--tw-gradient-from-position: 0px;
--ease-in-out: cubic-bezier(.4,0,.2,1);
--animate-accordion-up: accordion-up .2s ease-out;
--tw-animation-fill-mode: none;
--container-5xl: 1014px;
--tw-exit-blur: 0;
--blur-md: 12px;
--animate-spin: spin 1s linear infinite;
--animate-contentShow: contentShow .15s cubic-bezier(.16,1,.3,1);
--container-4xl: 56rem;
--tw-enter-translate-x: 0;
--animate-logoStrokeDelay4: logoStrokeDelay4 1.5s forwards cubic-bezier(.16,1,.3,1);
--tw-divide-y-reverse: 0;
--container-2xl: 42rem;
--tw-exit-scale: 1;
--tw-enter-translate-y: 0;
--tw-scale-x: 1;
--tw-enter-opacity: 1;
--container-7xl: 80rem;
--blur-sm: 8px;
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
| xs | 320px | min-width |
| sm | 480px | max-width |
| sm | 639px | max-width |
| sm | 640px | min-width |
| md | 767px | max-width |
| md | 768px | min-width |
| lg | 991px | max-width |
| lg | 992px | min-width |
| lg | 999px | max-width |
| lg | 1000px | min-width |
| lg | 1024px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.2s`, `0.15s`, `0.5s`, `0.7s`, `0.35s`, `0.4s`

### Common Transitions

```css
transition: all;
transition: background-color 0.3s ease-out, border-color 0.3s ease-out, box-shadow 0.3s ease-out;
transition: color 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), fill 0.2s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), translate 0.15s cubic-bezier(0.4, 0, 0.2, 1), scale 0.15s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.15s cubic-bezier(0.4, 0, 0.2, 1), filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), -webkit-backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), display 0.15s cubic-bezier(0.4, 0, 0.2, 1), content-visibility 0.15s cubic-bezier(0.4, 0, 0.2, 1), overlay 0.15s cubic-bezier(0.4, 0, 0.2, 1), pointer-events 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.3s cubic-bezier(0, 0, 0.2, 1), background-color 0.3s cubic-bezier(0, 0, 0.2, 1), border-color 0.3s cubic-bezier(0, 0, 0.2, 1), outline-color 0.3s cubic-bezier(0, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0, 0, 0.2, 1), fill 0.3s cubic-bezier(0, 0, 0.2, 1), stroke 0.3s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-from 0.3s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-via 0.3s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-to 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.5s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), fill 0.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.5s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.5s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.5s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**BikeShed_generating-fill__67gjw**
```css
@keyframes BikeShed_generating-fill__67gjw {
  0%, 100% { fill: blue; }
  16% { fill: purple; }
  33% { fill: rgb(255, 51, 51); }
  50% { fill: orange; }
  67% { fill: gold; }
  83% { fill: green; }
}
```

**BikeShed_generating-stroke__v4vjc**
```css
@keyframes BikeShed_generating-stroke__v4vjc {
  0%, 100% { stroke: blue; }
  16% { stroke: purple; }
  33% { stroke: rgb(255, 51, 51); }
  50% { stroke: orange; }
  67% { stroke: gold; }
  83% { stroke: green; }
}
```

**Spinner_rotation__s_OEm**
```css
@keyframes Spinner_rotation__s_OEm {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
```

**skeleton_loading__V0wqL**
```css
@keyframes skeleton_loading__V0wqL {
  0% { background-position: 200% 0px; }
  100% { background-position: -200% 0px; }
}
```

**slideUpAndFade**
```css
@keyframes slideUpAndFade {
  0% { opacity: 0; transform: translateY(2px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**slideDownAndFade**
```css
@keyframes slideDownAndFade {
  0% { opacity: 0; transform: translateY(-3px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**slideUpAndFadeClosed**
```css
@keyframes slideUpAndFadeClosed {
  0% { opacity: 1; transform: translateY(0px); }
  100% { opacity: 0; transform: translateY(-2px); }
}
```

**overlayShow**
```css
@keyframes overlayShow {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**overlayHide**
```css
@keyframes overlayHide {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
```

**contentShow**
```css
@keyframes contentShow {
  0% { opacity: 0; transform: translate(-50%, -48%) scale(0.96); }
  100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (18 instances)

```css
.button {
  background-color: rgb(41, 41, 41);
  color: rgb(41, 41, 41);
  font-size: 16px;
  font-weight: 400;
  padding-top: 9px;
  padding-right: 24px;
  border-radius: 3.35544e+07px;
}
```

### Cards (36 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 3.35544e+07px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (7 instances)

```css
.input {
  background-color: rgb(28, 198, 145);
  color: rgb(0, 0, 0);
  border-color: rgb(0, 0, 0);
  border-radius: 32px;
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (39 instances)

```css
.link {
  color: rgb(41, 41, 41);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (2 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(41, 41, 41);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: fixed;
  box-shadow: rgba(0, 0, 0, 0.04) 0px 1px 2px 0px, rgba(0, 0, 0, 0.06) 0px 6px 20px 0px;
}
```

### Footer (2 instances)

```css
.foote {
  background-color: rgb(178, 194, 72);
  color: rgb(41, 41, 41);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (8 instances)

```css
.modal {
  background-color: rgb(41, 41, 41);
  border-radius: 3.35544e+07px;
  padding-top: 9px;
  padding-right: 24px;
  max-width: min(1200px, 100%);
}
```

### ProgressBars (1 instances)

```css
.progressBar {
  color: rgb(14, 15, 12);
  border-radius: 0px;
  font-size: 16px;
}
```

### Switches (6 instances)

```css
.switche {
  background-color: rgba(0, 0, 0, 0.02);
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 41);
  padding: 10px 48px 10px 16px;
  border-radius: 8px;
  border: 0px solid rgb(227, 227, 227);
  font-size: 14px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgb(91, 111, 0);
  color: rgb(252, 252, 248);
  padding: 9px 24px 9px 24px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(227, 227, 227);
  font-size: 16px;
  font-weight: 430;
```

### Button — 3 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(158, 158, 153);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(227, 227, 227);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 41);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(227, 227, 227);
  font-size: 14px;
  font-weight: 400;
```

### Button — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(41, 41, 41);
  color: rgb(252, 252, 248);
  padding: 9px 24px 9px 24px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(227, 227, 227);
  font-size: 16px;
  font-weight: 430;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 41);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(227, 227, 227);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 41);
  padding: 9px 24px 9px 24px;
  border-radius: 3.35544e+07px;
  border: 1px solid rgb(41, 41, 41);
  font-size: 16px;
  font-weight: 430;
```

### Button — 4 instances, 4 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 41);
  padding: 2px 0px 2px 0px;
  border-radius: 0px;
  border: 0px solid rgb(227, 227, 227);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(215, 215, 215);
  color: rgb(0, 0, 0);
  padding: 8px 32px 8px 32px;
  border-radius: 64px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 700;
```

**Variant 3** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 8px 32px 8px 32px;
  border-radius: 64px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 700;
```

**Variant 4** (1 instance)

```css
  background: rgb(91, 111, 0);
  color: rgb(255, 255, 255);
  padding: 4px 20px 4px 24px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(227, 227, 227);
  font-size: 16px;
  font-weight: 500;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 41);
  padding: 8px 24px 8px 24px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(227, 227, 227);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**49 grid containers** and **388 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 1280px | 40px |
| 500px | 0px |
| 384px | 0px |
| 936px | 40px |
| 930px | 0px |
| 1054px | 0px |
| 768px | 48px |
| min(1200px, 100%) | 0px |
| 640px | 24px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 19x |
| 2-column | 17x |
| 3-column | 6x |
| 6-column | 1x |

### Grid Templates

```css
grid-template-columns: 600px 600px;
grid-template-columns: 1280px;
grid-template-columns: 640px 640px;
grid-template-columns: 600px 600px;
grid-template-columns: 720px 480px;
gap: 32px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 303x |
| column/nowrap | 78x |
| row/wrap | 7x |

**Gap values:** `10px`, `112px`, `124px`, `12px`, `16px`, `16px 20px`, `1px`, `20px`, `24px`, `32px`, `32px 24px`, `3px`, `40px`, `4px`, `52px`, `6.45%`, `6.5px`, `6px`, `8px`, `96px`, `normal 80px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 3 | Yes | 11958px |
| tablet (768px) | 16px | Yes | 6 | No | 12938px |
| desktop (1280px) | 16px | Yes | 6 | No | 13827px |
| wide (1920px) | 16px | Yes | 6 | No | 14894px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `48px` → `72px`
- Hamburger menu: `shown` → `hidden`
- Max grid columns: `3` → `6`
- Page height: `11958px` → `12938px`

**768px → 1280px** (tablet → desktop):
- H1 size: `72px` → `76.8px`
- Page height: `12938px` → `13827px`

**1280px → 1920px** (desktop → wide):
- H1 size: `76.8px` → `110px`
- Page height: `13827px` → `14894px`

## Interaction States

### Button States

**"Download for free"**
```css
/* Hover */
background-color: rgb(91, 111, 0) → rgb(76, 86, 22);
```
```css
/* Focus */
background-color: rgb(91, 111, 0) → rgb(76, 86, 22);
outline: rgb(252, 252, 248) none 3px → color(srgb 0.698039 0.760784 0.282353 / 0.6) solid 2px;
```

**"Before the meeting"**
```css
/* Focus */
outline: rgb(41, 41, 41) none 3px → rgb(38, 38, 38) auto 1px;
```

**"In the meeting"**
```css
/* Focus */
outline: rgb(158, 158, 153) none 3px → rgb(139, 139, 135) auto 1px;
```

### Link Hover

```css
background-color: rgba(0, 0, 0, 0) → rgba(247, 247, 242, 0.776);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 16 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#000000` | `#ffffff` | 21:1 | AAA |
| `#fcfcf8` | `#292929` | 14.15:1 | AAA |
| `#ffffff` | `#000000` | 21:1 | AAA |
| `#fcfcf8` | `#5b6f00` | 5.49:1 | AA |
| `#000000` | `#d7d7d7` | 14.59:1 | AAA |
| `#ffffff` | `#5b6f00` | 5.65:1 | AA |

## Design System Score

**Overall: 87/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 70/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 78/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 21 distinct font sizes — consider a tighter type scale
- 125 !important rules — prefer specificity over overrides
- 2403 duplicate CSS declarations

## Gradients

**5 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| repeating-linear | — | 4 | bold |
| repeating-linear | — | 4 | bold |
| linear | 90deg | 9 | complex |
| linear | 90deg | 9 | complex |
| linear | 147deg | 2 | brand |

```css
background: repeating-linear-gradient(rgb(222, 222, 222) 0px, rgb(222, 222, 222) 8px, rgba(0, 0, 0, 0) 8px, rgba(0, 0, 0, 0) 22px);
background: repeating-linear-gradient(rgb(222, 222, 222) 0px, rgb(222, 222, 222) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 80px);
background: linear-gradient(90deg, rgb(114, 114, 110) 0px, rgb(114, 114, 110) 33.33%, rgb(254, 190, 41) 40%, rgb(255, 145, 224) 45%, rgb(206, 190, 248) 50%, rgb(210, 228, 248) 55%, rgb(209, 224, 67) 60%, rgba(0, 0, 0, 0) 66.67%, rgba(0, 0, 0, 0));
background: linear-gradient(90deg, rgb(41, 41, 41) 0px, rgb(41, 41, 41) 33.33%, rgb(254, 190, 41) 40%, rgb(255, 145, 224) 45%, rgb(206, 190, 248) 50%, rgb(210, 228, 248) 55%, rgb(209, 224, 67) 60%, rgba(0, 0, 0, 0) 66.67%, rgba(0, 0, 0, 0));
background: linear-gradient(147deg, rgb(255, 255, 255) 30%, rgb(250, 247, 245) 72%);
```

## Z-Index Map

**11 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 99999998,99999998 | div.i.u.b.e.n.d.a.-.c.s.-.d.e.f.a.u.l.t.-.f.l.o.a.t.i.n.g. .i.u.b.e.n.d.a.-.c.s.-.c.e.n.t.e.r. .i.u.b.e.n.d.a.-.c.s.-.s.l.i.d.e.i.n. .i.u.b.e.n.d.a.-.c.s.-.v.i.s.i.b.l.e. .i.u.b.e.n.d.a.-.c.s.-.s.c.r.o.l.l.a.b.l.e |
| dropdown | 100,100 | div.f.i.x.e.d. .z.-.1.0.0. .m.a.x.-.h.-.[.8.5.v.h.]. .o.v.e.r.f.l.o.w.-.y.-.a.u.t.o. .f.o.c.u.s.:.o.u.t.l.i.n.e.-.h.i.d.d.e.n. .b.o.t.t.o.m.-.0. .l.e.f.t.-.0. .w.-.f.u.l.l. .r.o.u.n.d.e.d.-.t.-.2.x.l. .b.g.-.w.h.i.t.e. .b.o.r.d.e.r. .b.o.r.d.e.r.-.s.t.r.o.k.e. .p.-.4. .s.m.:.i.n.s.e.t.-.0. .s.m.:.f.l.e.x. .s.m.:.i.t.e.m.s.-.c.e.n.t.e.r. .s.m.:.j.u.s.t.i.f.y.-.c.e.n.t.e.r. .s.m.:.o.v.e.r.f.l.o.w.-.h.i.d.d.e.n. .s.m.:.b.o.r.d.e.r.-.0. .s.m.:.b.g.-.t.r.a.n.s.p.a.r.e.n.t. .s.m.:.p.-.6. .s.m.:.m.a.x.-.h.-.n.o.n.e |
| sticky | 10,70 | div.r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x. .h.-.f.u.l.l. .w.-.f.u.l.l. .f.l.e.x.-.c.o.l. .o.v.e.r.f.l.o.w.-.h.i.d.d.e.n. .s.e.l.e.c.t.-.n.o.n.e. .r.o.u.n.d.e.d.-.x.l. .b.o.r.d.e.r. .b.o.r.d.e.r.-.p.x. .m.d.:.b.o.r.d.e.r.-.h.a.i.r.l.i.n.e. .b.g.-.s.u.r.f.a.c.e. .s.h.a.d.o.w.-.x.l, span.r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x.-.1. .p.y.-.1. .t.e.x.t.-.c.e.n.t.e.r. .t.e.x.t.-.[.1.0.p.x.]. .f.o.n.t.-.m.e.d.i.u.m. .t.e.x.t.-.i.n.k.-.p.r.i.m.a.r.y, span.r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x.-.1. .p.y.-.1. .t.e.x.t.-.c.e.n.t.e.r. .t.e.x.t.-.[.1.0.p.x.]. .f.o.n.t.-.m.e.d.i.u.m. .t.e.x.t.-.i.n.k.-.p.r.i.m.a.r.y |
| base | -10,2 | div.l.g.:.h.i.d.d.e.n. .-.z.-.1.0, div.f.o.o.t.e.r.-.r.e.v.e.a.l.-.p.a.n.e.l, div.s.t.i.c.k.y.-.d.e.m.o.-.p.r.e.v.i.e.w. .a.s.p.e.c.t.-.4./.6. .w.-.f.u.l.l. .l.g.:.w.-.[.3.0.v.w.]. .m.a.x.-.h.-.[.7.5.v.h.]. .l.g.:.t.o.p.-.[.m.a.x.(.0.p.x.,.c.a.l.c.(.4.8.p.x.+.m.i.n.(.2.7.v.w.,.3.4.5...6.p.x.,.4.5.v.h.).-.4.4.v.h.).).]. .o.r.i.g.i.n.-.c.e.n.t.e.r. .m.a.x.-.w.-.9.6. .r.e.l.a.t.i.v.e. .z.-.0. .i.s.o.l.a.t.e. .g.r.i.d.-.p.i.l.e |

**Issues:**
- [object Object]

## SVG Icons

**28 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 7 |
| sm | 7 |
| md | 12 |
| lg | 1 |
| xl | 1 |

**Icon colors:** `rgb(0, 0, 0)`, `currentColor`, `#FCFCF8`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| __melange_3929d6 | self-hosted | 300, 400, 500, 600 | normal, italic |
| __quadrant_2f05b1 | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 91 | objectFit: fill, borderRadius: 6px, shape: rounded |
| hero | 15 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 5 | objectFit: cover, borderRadius: 4px, shape: rounded |
| gallery | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (73x), 4.92:1 (6x), 3:4 (5x), 15.94:1 (4x), 21:9 (4x), 16:9 (2x), 9:16 (2x), 4:3 (2x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **ease-in-out** (1 uses) — `ease`
- **custom** (86 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`, `cubic-bezier(0.87, 0, 0.13, 1)`
- **ease-out** (1 uses) — `cubic-bezier(0, 0, 0.2, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `bg-slide` | custom | background-position | 32 |
| `dancing-bar-top-1` | slide-y | transform | 7 |
| `dancing-bar-bottom-1` | slide-y | transform | 7 |
| `dancing-bar-top-2` | slide-y | transform | 7 |
| `dancing-bar-bottom-2` | slide-y | transform | 7 |
| `dancing-bar-top-3` | slide-y | transform | 7 |
| `dancing-bar-bottom-3` | slide-y | transform | 7 |
| `spin` | rotate | transform | 7 |
| `pulse` | fade | opacity | 2 |
| `enter` | slide | opacity, transform, filter | 1 |

## Component Anatomy

### button — 15 instances

**Slots:** label, icon
**Variants:** primary · outline · tertiary
**Sizes:** md · sm · lg · medium

| variant | count | sample label |
|---|---|---|
| outline | 7 | Download for free |
| primary | 3 | Granola for mobile

Meeting notes on the |
| tertiary | 3 | Before the meeting |
| default | 2 | Manage my preferences |

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **download** (5)
- **granola** (1)
- **before** (1)
- **in** (1)
- **after** (1)
- **view** (1)
- **mobile** (1)
- **manage** (1)

### Button Copy Patterns

- "download for free" (4×)
- "granola for mobile

meeting notes on the go and for your phone calls" (1×)
- "before the meeting" (1×)
- "in the meeting" (1×)
- "after the meeting" (1×)
- "download for mobile" (1×)
- "view pricing" (1×)
- "mobile" (1×)
- "manage my preferences" (1×)
- "save and continue" (1×)

### Sample Headings

> The AI notepad for back-to-back meetings
> Effortless notes, enhanced instantly.
> Effortless notes, enhanced instantly.
> For the doers
> Granola helps you before, during and after your meetings.
> The AI notepad for back-to-back meetings
> Effortless notes, enhanced instantly.
> Effortless notes, enhanced instantly.
> For the doers
> Granola helps you before, during and after your meetings.

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** Granola helps you keep momentum on what matters. You stay present, Granola turns your conversations into a rich, searchable memory.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): pricing → hero → content → content → logo-wall → content → feature-grid → content → testimonial → feature-grid → pricing → hero → content → nav → nav → footer → comparison

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | nav | — | 0.9 |
| 2 | pricing | The AI notepad for back-to-back meetings | 0.4 |
| 3 | hero | The AI notepad for back-to-back meetings | 0.85 |
| 4 | content | Effortless notes, enhanced instantly. | 0.3 |
| 5 | content | — | 0.3 |
| 6 | content | Effortless notes, enhanced instantly. | 0.3 |
| 7 | logo-wall | For the doers | 0.85 |
| 8 | content | Granola helps you before, during and after your meetings. | 0.3 |
| 9 | feature-grid | Start your meeting prepared | 0.8 |
| 10 | content | Perfect
meeting
memory | 0.3 |
| 11 | testimonial | Helping busy people through busy days | 0.8 |
| 12 | feature-grid | Works everywhere you do, how you do | 0.8 |
| 13 | pricing | Use your meeting notes anywhere | 0.4 |
| 14 | hero | Unlimited meeting notes for free | 0.85 |
| 15 | footer | — | 0.95 |
| 16 | comparison | — | 0.7 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.396 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 5 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.034)
**Counts:** total 112, svg 74, icon 3, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `shadcn/ui` (confidence 0.65)

Evidence:
- shadcn css tokens

Also considered: tailwindcss (0.3)

## Component Screenshots

11 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--primary--md | 0 | 291 × 70 | `screenshots/button-primary-md-0.png` |
| button--outline--sm | 0 | 206 × 56 | `screenshots/button-outline-sm-0.png` |
| button--outline--sm | 1 | 206 × 56 | `screenshots/button-outline-sm-1.png` |
| button--outline--sm | 2 | 206 × 56 | `screenshots/button-outline-sm-2.png` |
| button--primary | 0 | 174 × 25 | `screenshots/button-primary-0.png` |
| button--primary | 1 | 224 × 36 | `screenshots/button-primary-1.png` |
| button--tertiary | 0 | 174 × 25 | `screenshots/button-tertiary-0.png` |
| button--tertiary | 1 | 174 × 25 | `screenshots/button-tertiary-1.png` |
| button--outline--lg | 0 | 230 × 56 | `screenshots/button-outline-lg-0.png` |
| button--tertiary--md | 0 | 46 × 24 | `screenshots/button-tertiary-md-0.png` |
| button--default | 0 | 224 × 36 | `screenshots/button-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `__melange_3929d6` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
