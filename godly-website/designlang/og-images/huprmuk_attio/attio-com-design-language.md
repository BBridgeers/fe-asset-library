# Design Language: Attio: Ask more from CRM

> Extracted from `https://attio.com/` on July 5, 2026
> 5000 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#b8d0ff` | rgb(184, 208, 255) | hsl(220, 100%, 86%) | 14 |
| Secondary | `#fff3cc` | rgb(255, 243, 204) | hsl(46, 100%, 90%) | 3 |
| Accent | `#feeee1` | rgb(254, 238, 225) | hsl(27, 94%, 94%) | 5 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#eeeff1` | hsl(220, 10%, 94%) | 192 |
| `#232529` | hsl(220, 8%, 15%) | 152 |
| `#ffffff` | hsl(0, 0%, 100%) | 82 |
| `#75777c` | hsl(223, 3%, 47%) | 28 |
| `#242629` | hsl(216, 6%, 15%) | 22 |
| `#030303` | hsl(0, 0%, 1%) | 16 |
| `#5c5e63` | hsl(223, 4%, 37%) | 14 |
| `#e5eeff` | hsl(219, 100%, 95%) | 13 |
| `#9fa1a7` | hsl(225, 4%, 64%) | 10 |
| `#d1d3d6` | hsl(216, 6%, 83%) | 9 |
| `#2e3238` | hsl(216, 10%, 20%) | 8 |
| `#f5eeff` | hsl(265, 100%, 97%) | 6 |

### Background Colors

Used on large-area elements: `#ffffff`, `#fbfbfb`, `#e4e7ec`, `#e6e7ea`

### Text Colors

Text color palette: `#030303`, `#1c1d1f`, `#8f99a8`, `#242629`, `#75777c`, `#000000`, `#5c5e63`, `#232529`, `#407ff2`, `#4711bb`

### Gradients

```css
background-image: linear-gradient(lab(99.9987 0.0337958 0.000309944), lab(99.9987 0.0337958 0.000309944));
```

```css
background-image: radial-gradient(at 50% -10%, lab(12.7212 0.103362 -2.22102) 0%, lab(12.7212 0.103362 -2.22102) 100%);
```

```css
background-image: linear-gradient(in oklab, rgb(250, 250, 251) 0%, rgb(255, 255, 255) 100%);
```

```css
background-image: linear-gradient(rgb(253, 253, 253) 0%, lab(99.9987 0.0337958 0.000309944) 100%);
```

```css
background-image: linear-gradient(113.96deg, rgba(220, 143, 165, 0.08) -25%, rgba(112, 161, 240, 0.08) 125%);
```

```css
background-image: linear-gradient(113.96deg, rgb(208, 103, 133) -45.59%, rgb(66, 131, 235) 100%);
```

```css
background-image: linear-gradient(131.88deg, rgb(220, 143, 165) 0%, rgb(112, 161, 240) 50%, rgb(220, 143, 165) 100%);
```

```css
background-image: repeating-linear-gradient(125deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0) 6px, lab(96.1596 -0.0828803 -1.13571) 6px, lab(96.1596 -0.0828803 -1.13571) 7px);
```

```css
background-image: linear-gradient(131.88deg, rgb(220, 143, 165) 7.36%, rgb(112, 161, 240) 81.74%);
```

```css
background-image: linear-gradient(rgb(112, 159, 245) 0%, rgb(163, 236, 233) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#eeeff1` | border, background, text | 192 |
| `#232529` | text, background | 152 |
| `#ffffff` | background | 82 |
| `#75777c` | text | 28 |
| `#242629` | text | 22 |
| `#030303` | text, border | 16 |
| `#5c5e63` | text | 14 |
| `#407ff2` | text | 14 |
| `#b8d0ff` | border | 14 |
| `#e5eeff` | background | 13 |
| `#ddf9e4` | background | 11 |
| `#c7f4d3` | border | 11 |
| `#d6e5ff` | border | 10 |
| `#9fa1a7` | text | 10 |
| `#d1d3d6` | background | 9 |
| `#075a39` | text | 9 |
| `#2e3238` | border | 8 |
| `#f5eeff` | background | 6 |
| `#e8ddfe` | border | 6 |
| `#183c81` | text | 6 |
| `#4711bb` | text | 5 |
| `#feeee1` | background | 5 |
| `#8f99a8` | text | 4 |
| `#c3edf9` | border | 3 |
| `#753501` | text | 3 |
| `#fee0c8` | border | 3 |
| `#fff3cc` | background | 3 |
| `#ffebad` | border | 3 |
| `#ffdcdb` | border | 3 |
| `#0a5a70` | text | 2 |

## Typography

### Font Families

- **inter** — used for all (4935 elements)
- **interDisplay** — used for all (65 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 64px | 4rem | 600 | 64px | -1.28px | h1 |
| 56px | 3.5rem | 600 | 60px | -0.84px | p, span, br |
| 32px | 2rem | 600 | 38px | -0.32px | div, h3, span, p |
| 20px | 1.25rem | 500 | 26px | -0.2px | p, h3 |
| 16px | 1rem | 500 | 22px | -0.16px | html, head, meta, link |
| 15px | 0.9375rem | 500 | 22px | -0.16px | button, span, svg, path |
| 14px | 0.875rem | 500 | 20px | -0.07px | span, p, a, button |
| 13px | 0.8125rem | 500 | 20px | -0.16px | span, div, svg, path |
| 12px | 0.75rem | 600 | 16px | 0.72px | p, span, svg, rect |
| 11.3px | 0.7063rem | 500 | 16px | -0.226px | p |
| 11px | 0.6875rem | 500 | 16px | -0.11px | span, number-flow-react, style |
| 10px | 0.625rem | 500 | 14px | -0.2px | div, span |

### Heading Scale

```css
h1 { font-size: 64px; font-weight: 600; line-height: 64px; }
h3 { font-size: 32px; font-weight: 600; line-height: 38px; }
h3 { font-size: 20px; font-weight: 500; line-height: 26px; }
h2 { font-size: 12px; font-weight: 600; line-height: 16px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 500; line-height: 20px; }
```

### Font Weights in Use

`500` (4931x), `600` (66x), `700` (3x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-19 | 19px | 1.1875rem |
| spacing-24 | 24px | 1.5rem |
| spacing-28 | 28px | 1.75rem |
| spacing-32 | 32px | 2rem |
| spacing-36 | 36px | 2.25rem |
| spacing-48 | 48px | 3rem |
| spacing-60 | 60px | 3.75rem |
| spacing-64 | 64px | 4rem |
| spacing-72 | 72px | 4.5rem |
| spacing-77 | 77px | 4.8125rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-100 | 100px | 6.25rem |
| spacing-109 | 109px | 6.8125rem |
| spacing-120 | 120px | 7.5rem |
| spacing-181 | 181px | 11.3125rem |
| spacing-343 | 343px | 21.4375rem |
| spacing-365 | 365px | 22.8125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 13 |
| md | 7px | 1 |
| md | 10px | 21 |
| lg | 13px | 2 |
| lg | 16px | 1 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(28, 29, 31, 0.1) 0px 0px 0px 1px, rgba(28, 29, 31, 0.05) 0px 1px 2px 0px, rgba(28, 29, 31, 0.02) 0px 2px 4px -1px, rgba(28, 29, 31, 0.03) 0px 4px 8px -2px, rgba(28, 29, 31, 0.04) 0px 8px 16px -4px, rgba(28, 29, 31, 0.05) 0px 16px 32px -8px, rgba(28, 29, 31, 0.06) 0px 32px 64px -8px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(28, 40, 64, 0.06) 0px 2px 6px 0px, rgba(28, 40, 64, 0.08) 0px 6px 20px -2px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(28, 40, 64, 0.18) 0px 0px 2px 0px, rgba(0, 0, 0, 0.04) 0px 1px 3px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(224, 224, 224) 0px 0px 1px 0px, rgba(24, 39, 75, 0.02) 0px 1px 2px -1px, rgba(24, 39, 75, 0.06) 0px 2px 2px -1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(164, 173, 186, 0.08) 0px 0px 0px 4px, rgba(28, 40, 64, 0.08) 0px 6px 20px -2px, rgba(28, 40, 64, 0.06) 0px 2px 6px 0px;
```

**xs** — blur: 2px
```css
box-shadow: oklch(0 0 0 / 0.01) 0px 1px 2px 0px, oklch(0 0 0 / 0.02) 0px 2px 4px -1px, oklch(0 0 0 / 0.03) 0px 4px 8px -2px;
```

**xl** — blur: 21.7px
```css
box-shadow: rgba(28, 40, 64, 0.08) 0px 10.85px 21.7px -4.34px, rgba(28, 40, 64, 0.08) 0px 6.51px 6.51px -6.51px, rgba(28, 40, 64, 0.12) 0px 4.34px 4.34px -4.34px;
```

## CSS Custom Properties

### Colors

```css
--button-outline-bg: var(--color-white-100);
--button-outline-border: var(--color-white-800);
--button-outline-bg-hover: var(--color-white-100);
--button-outline-border-hover: var(--color-black-700);
--button-outline-bg-focus: var(--color-white-100);
--button-outline-border-focus: var(--color-black-700);
--button-outline-bg-active: var(--color-white-300);
--button-outline-border-active: var(--color-black-500);
--button-outline-bg-disabled: var(--color-white-100);
--button-outline-border-disabled: var(--color-white-500);
--button-outline-text-disabled-foreground: var(--color-white-800);
--button-ghost-bg: transparent;
--button-ghost-bg-hover: var(--color-white-300);
--button-ghost-bg-focus: var(--color-white-300);
--button-ghost-bg-active: var(--color-white-400);
--button-ghost-bg-disabled: transparent;
--button-ghost-text-disabled-foreground: var(--color-white-900);
--color-page-background: var(--color-primary-background);
--color-banner-background: var(--color-black-0);
--color-overscroll-top: var(--color-page-background);
--color-overscroll-bottom: var(--color-black-50);
--color-black-500: lab(25.9077% -.872329 -6.43952);
--internal-color-muted-background: lab(94.3726% -.157326 -2.23036);
--color-white-800: lab(83.208% -.844151 -5.26234);
--tw-mask-bottom-to-color: transparent;
--tw-mask-bottom-from-color: black;
--internal-color-primary-background: lab(99.9987% .0337958 .000309944);
--tw-inset-ring-shadow: 0 0 #0000;
--color-blue-300: lab(74.4638% .491381 -39.1192);
--internal-color-secondary-background: lab(98.2947% .128329 -.513124);
--color-primary-foreground: lab(10.7201% -.0959039 -1.54182);
--color-green-500: lab(69.4503% -54.6161 23.889);
--color-blue-400: lab(64.9619% 2.48078 -48.6699);
--color-white-400: lab(94.3726% -.157326 -2.23036);
--color-changelog-tag-design: lab(67.9549% -26.525 -36.1223);
--color-black-700: lab(50.3787% -1.31875 -9.56043);
--tw-mask-left-from-color: black;
--color-black-800: lab(62.775% -1.33127 -9.18812);
--color-black-50: lab(5.02854% -.0691488 -1.2677);
--color-blue-800: lab(13.0867% .526637 -12.4652);
--color-black-400: lab(20.5697% -.638425 -4.44436);
--color-subtle-stroke: lab(91.5182% -.365466 -2.84777);
--color-black-200: lab(12.7212% .103362 -2.22102);
--color-white-200: lab(98.2947% .128329 -.513124);
--color-blue-100: lab(94.5144% -.645697 -8.23606);
--color-green-600: lab(64.8297% -51.5975 22.501);
--internal-color-focus-ring: color-mix(in oklab, lab(47.8503% 16.7831 -73.4422) 30%, transparent);
--tw-mask-right-from-color: black;
--reporting-hero-card-reports-gradient-angle: 0deg;
--color-accent-foreground: lab(50.3787% -1.31875 -9.56043);
--internal-color-secondary-foreground: lab(14.599% -.159428 -2.99254);
--color-surface: lab(94.3726% -.157326 -2.23036);
--tw-mask-top-to-color: transparent;
--color-blue-600: lab(39.8546% 12.4429 -60.277);
--tw-border-style: solid;
--color-changelog-tag-enhancement: lab(65.7076% 25.2105 -45.1559);
--color-red-600: lab(59.1651% 62.9685 37.6953);
--color-black-100: lab(10.7201% -.0959039 -1.54182);
--internal-color-default-stroke: lab(86.0989% -.77799 -4.0961);
--tw-mask-right-to-color: transparent;
--color-disabled-foreground: lab(86.0989% -.77799 -4.0961);
--button-primary-bg-from: rgb(0, 0, 0);
--internal-color-muted-strong-background: lab(86.0989% -.77799 -4.0961);
--color-black-900: lab(70.311% -1.30147 -7.86561);
--tw-ring-shadow: 0 0 #0000;
--color-yellow-600: lab(71.6198% 11.7839 74.107);
--tw-mask-linear-to-color: transparent;
--tw-mask-linear-from-color: black;
--color-secondary-background: lab(98.2947% .128329 -.513124);
--color-caption-foreground: lab(70.311% -1.30147 -7.86561);
--pricing-cards-grid-line-position-start: -33%;
--color-strong-stroke: lab(83.208% -.844151 -5.26234);
--pricing-cards-grid-line-position-end: -3%;
--internal-color-weak-stroke: lab(94.3726% -.157326 -2.23036);
--color-changelog-tag-feature: lab(66.5837% 1.83815 -49.0889);
--data-model-progress-color-1: rgb(210, 215, 222);
--tw-ring-offset-color: #fff;
--color-black-300: lab(14.599% -.159428 -2.99254);
--internal-color-strong-stroke: lab(83.208% -.844151 -5.26234);
--workflows-card-gradient-angle: 0deg;
--color-red-500: lab(61.966% 63.1275 36.9452);
--color-weak-stroke: lab(94.3726% -.157326 -2.23036);
--tw-ring-offset-width: 0px;
--color-white-900: lab(76.2541% -1.09726 -7.09252);
--color-black-600: lab(37.426% -1.09151 -9.33263);
--internal-color-subtle-stroke: lab(91.5182% -.365466 -2.84777);
--internal-color-accent-foreground: lab(50.3787% -1.31875 -9.56043);
--tw-mask-top-from-color: black;
--color-secondary-foreground: lab(14.599% -.159428 -2.99254);
--tw-ring-offset-shadow: 0 0 #0000;
--color-white-600: lab(89.685% -.706792 -2.95746);
--color-default-stroke: lab(86.0989% -.77799 -4.0961);
--internal-color-surface: lab(94.3726% -.157326 -2.23036);
--color-blue-450: lab(57.9113% 6.67286 -58.8402);
--color-black-0: lab(0% 0 0);
--data-model-progress-color-2: rgb(210, 215, 222);
--color-white-100: lab(99.9987% .0337958 .000309944);
--internal-color-primary-foreground: lab(10.7201% -.0959039 -1.54182);
--internal-color-link-foreground: lab(47.8503% 16.7831 -73.4422);
--data-model-progress-color-3: rgb(210, 215, 222);
--color-white-700: lab(86.0989% -.77799 -4.0961);
--color-blue-500: lab(47.8503% 16.7831 -73.4422);
--internal-color-accent-stroke: lab(64.9619% 2.48078 -48.6699);
--tw-mask-left-to-color: transparent;
--internal-color-link-strong-foreground: lab(39.8546% 12.4429 -60.277);
--color-blue-200: lab(87.1089% -1.43275 -19.5035);
--internal-color-disabled-foreground: lab(86.0989% -.77799 -4.0961);
--color-primary-background: lab(99.9987% .0337958 .000309944);
--button-primary-bg-to: rgb(0, 0, 0);
--color-white-500: lab(91.5182% -.365466 -2.84777);
--internal-color-tertiary-foreground: lab(37.426% -1.09151 -9.33263);
--color-yellow-500: lab(79.0964% 13.374 80.5465);
--internal-color-surface-subtle: lab(96.1596% -.0828803 -1.13571);
--color-white-300: lab(96.1596% -.0828803 -1.13571);
--internal-color-caption-foreground: lab(70.311% -1.30147 -7.86561);
```

### Spacing

```css
--text-2xl--letter-spacing: -.01em;
--tw-space-x-reverse: 0;
--text-sm--letter-spacing: -.005em;
--text-heading-xs--letter-spacing: -.01em;
--text-heading-md--letter-spacing: -.01em;
--text-lg--letter-spacing: -.01em;
--spacing: .25rem;
--tw-space-y-reverse: 0;
--text-heading-lg--letter-spacing: -.015em;
--text-xl--letter-spacing: -.01em;
--text-base--letter-spacing: -.01em;
--text-heading-xl--letter-spacing: -.02em;
--ease-emphasized-in-out: cubic-bezier(.2, 0, 0, 1);
--text-xs--letter-spacing: 0;
--text-heading-sm--letter-spacing: -.01em;
```

### Typography

```css
--button-outline-text: var(--color-black-400);
--button-outline-text-hover: var(--color-black-400);
--button-outline-text-focus: var(--color-black-400);
--button-outline-text-active: var(--color-black-300);
--button-ghost-text: var(--color-black-400);
--button-ghost-text-hover: var(--color-black-300);
--button-ghost-text-focus: var(--color-black-300);
--button-ghost-text-active: var(--color-black-200);
--context-menu-portal-z-index: 200;
--context-menu-positioner-z-index: 201;
--context-menu-popup-z-index: 202;
--text-heading-sm--font-weight: 600;
--text-heading-lg: 3.5rem;
--text-heading-sm--line-height: 2.375rem;
--text-base--line-height: 1.375rem;
--font-mono: "JetBrains Mono", "JetBrains Mono Fallback";
--tracking-wider: .05em;
--text-heading-sm: 2rem;
--text-sm--font-weight: 500;
--text-2xl--font-weight: 500;
--font-weight-bold: 700;
--text-heading-xs: 1.75rem;
--text-xs--line-height: 1.125rem;
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--text-heading-lg--font-weight: 600;
--text-heading-xs--line-height: 2.125rem;
--text-heading-md--font-weight: 600;
--text-2xl--line-height: 1.875rem;
--text-heading-xl: 4rem;
--text-heading-md: 2.5rem;
--text-xl--line-height: 1.625rem;
--text-sm: .875rem;
--text-heading-xl--font-weight: 600;
--leading-tight: 1.25;
--text-xl--font-weight: 500;
--text-heading-lg--line-height: 3.75rem;
--text-heading-md--line-height: 2.75rem;
--font-inter-display: "interDisplay", "interDisplay Fallback";
--tw-text-shadow-alpha: 100%;
--tracking-tight: -.025em;
--text-2xl: 1.5rem;
--text-xs--font-weight: 500;
--text-lg: 1.125rem;
--text-lg--line-height: 1.5rem;
--font-jetbrains-mono: "JetBrains Mono", "JetBrains Mono Fallback";
--text-heading-xl--line-height: 4rem;
--default-font-family: "inter", "inter Fallback";
--font-inter: "inter", "inter Fallback";
--text-base--font-weight: 500;
--font-tiempos-text: "tiemposText", "tiemposText Fallback";
--tracking-tighter: -.05em;
--text-lg--font-weight: 500;
--tracking-wide: .025em;
--text-heading-xs--font-weight: 600;
--font-weight-semibold: 600;
--tracking-normal: 0em;
--text-sm--line-height: 1.25rem;
--text-xs: .75rem;
--font-weight-medium: 500;
--font-weight-normal: 400;
--text-base: 1rem;
--default-mono-font-family: "JetBrains Mono", "JetBrains Mono Fallback";
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--shadow-attio-layer-2: 0px 2px 4px -1px oklch(0% 0 0/.02);
--tw-drop-shadow-alpha: 100%;
--shadow-attio-layer-5: 0px 16px 32px -8px oklch(0% 0 0/.05);
--shadow-attio-layer-3: 0px 4px 8px -2px oklch(0% 0 0/.03);
--shadow-attio-layer-7: 0px 64px 128px -32px oklch(0% 0 0/.07);
--shadow-attio-layer-1: 0px 1px 3px 0px oklch(0% 0 0/.01);
--shadow-attio-layer-6: 0px 32px 64px -16px oklch(0% 0 0/.06);
--tw-shadow: 0 0 #0000;
--shadow-attio-layer-4: 0px 8px 16px -4px oklch(0% 0 0/.04);
```

### Radii

```css
--radius-sm: .25rem;
--radius-2xl: 1rem;
--radius-md: .375rem;
--radius-lg: .5rem;
--radius-3xl: 1.25rem;
--radius-xs: .125rem;
--radius-xl: .75rem;
```

### Other

```css
--mobile-nav-drawer-overlay-z-index: 90;
--mobile-nav-drawer-content-z-index: 91;
--site-header-z-index: 92;
--navigation-menu-z-index: 93;
--dialog-overlay-z-index: 100;
--dialog-content-z-index: 101;
--style-overlay-z-index: 999;
--site-header-height: calc(var(--site-header-polaris-toolbar-height) + var(--site-header-nav-height) + var(--site-header-subheader-height) + var(--site-header-banner-height));
--site-header-nav-height: 52px;
--site-header-banner-hidden-height: 0px;
--site-header-banner-visible-height: 48px;
--site-header-banner-height: var(--site-header-banner-hidden-height);
--site-header-polaris-toolbar-hidden-height: 0px;
--site-header-polaris-toolbar-visible-height: 36px;
--site-header-polaris-toolbar-height: var(--site-header-polaris-toolbar-hidden-height);
--site-header-subheader-desktop-height: 0px;
--site-header-subheader-mobile-hidden-height: 0px;
--site-header-subheader-mobile-visible-height: 63px;
--site-header-subheader-mobile-height: var(--site-header-subheader-mobile-hidden-height);
--site-header-subheader-height: var(--site-header-subheader-desktop-height);
--container-md: 28rem;
--tw-mask-left-to-position: 100%;
--aspect-video: 16 / 9;
--blur-lg: 16px;
--animate-navigation-exit-to-left: navigation-exit-to-left .2s cubic-bezier(.65, 0, .35, 1);
--tw-mask-conic: linear-gradient(#fff, #fff);
--tw-outline-style: solid;
--ease-in: cubic-bezier(.3, 0, 1, 1);
--ai-hero-box-gradient-angle: 0deg;
--tw-mask-top-to-position: 100%;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-mask-linear-from-position: 0%;
--_number-flow-d-opacity: 0;
--tw-gradient-via-position: 50%;
--animate-slideUp: slideUp .3s cubic-bezier(.65, 0, .35, 1);
--tw-mask-right: linear-gradient(#fff, #fff);
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
--ease-in-out-cubic: cubic-bezier(.65, 0, .35, 1);
--container-xs: 20rem;
--animate-productivity-intro-height: productivity-intro-height .8s linear;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--aspect-golden: 1.618;
--ease-in-out-expo: cubic-bezier(1, 0, 0, 1);
--_number-flow-d: 0;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--tw-mask-radial: linear-gradient(#fff, #fff);
--container-6xl: 72rem;
--breakpoint-lg: 992px;
--container-3xl: 48rem;
--blur-xs: 4px;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0, 0, 0, 1);
--tw-content: "";
--tw-mask-top: linear-gradient(#fff, #fff);
--animate-navigation-enter-from-left: navigation-enter-from-left .2s cubic-bezier(.65, 0, .35, 1);
--tw-mask-linear-position: 0deg;
--animate-productivity-intro-width: productivity-intro-width .8s linear;
--tw-translate-x: 0;
--tw-mask-right-from-position: 0%;
--container-xl: 36rem;
--tw-mask-linear: linear-gradient(#fff, #fff);
--animate-slideDown: slideDown .3s cubic-bezier(.65, 0, .35, 1);
--ease-linear: cubic-bezier(0, 0, 1, 1);
--_number-flow-dx: 0px;
--tw-mask-left-from-position: 0%;
--blur-xl: 24px;
--tw-divide-x-reverse: 0;
--tw-mask-bottom-to-position: 100%;
--tw-scale-z: 1;
--animate-navigation-exit-to-right: navigation-exit-to-right .2s cubic-bezier(.65, 0, .35, 1);
--container-sm: 24rem;
--tw-scroll-snap-strictness: proximity;
--container-lg: 32rem;
--_number-flow-d-width: 0;
--tw-gradient-from-position: 0%;
--ease-in-out: cubic-bezier(.2, 0, 0, 1);
--tw-mask-linear-to-position: 100%;
--tw-mask-right-to-position: 100%;
--container-5xl: 64rem;
--ease-out-cubic: cubic-bezier(.33, 1, .68, 1);
--ease-in-out-quad: cubic-bezier(.45, .05, .55, .95);
--animate-collapsibleSlideUp: collapsibleSlideUp .3s cubic-bezier(.65, 0, .35, 1);
--blur-md: 12px;
--animate-spin: spin 1s linear infinite;
--container-4xl: 56rem;
--tw-mask-left: linear-gradient(#fff, #fff);
--tw-mask-bottom-from-position: 0%;
--tw-divide-y-reverse: 0;
--animate-search-shine: search-shine 1s ease-in-out infinite;
--container-2xl: 42rem;
--ease-in-cubic: cubic-bezier(.32, 0, .67, 0);
--tw-mask-top-from-position: 0%;
--animate-dialog-scale-in: dialog-scale-in .2s cubic-bezier(.45, .05, .55, .95);
--tw-scale-x: 1;
--animate-dialog-scale-out: dialog-scale-out .2s cubic-bezier(.45, .05, .55, .95);
--tw-mask-bottom: linear-gradient(#fff, #fff);
--container-7xl: 80rem;
--animate-navigation-enter-from-right: navigation-enter-from-right .2s cubic-bezier(.65, 0, .35, 1);
--animate-collapsibleSlideDown: collapsibleSlideDown .3s cubic-bezier(.65, 0, .35, 1);
```

### Dependencies

```css
--button-outline-bg: --color-white-100;
--button-outline-border: --color-white-800;
--button-outline-text: --color-black-400;
--button-outline-bg-hover: --color-white-100;
--button-outline-border-hover: --color-black-700;
--button-outline-text-hover: --color-black-400;
--button-outline-bg-focus: --color-white-100;
--button-outline-border-focus: --color-black-700;
--button-outline-text-focus: --color-black-400;
--button-outline-bg-active: --color-white-300;
--button-outline-border-active: --color-black-500;
--button-outline-text-active: --color-black-300;
--button-outline-bg-disabled: --color-white-100;
--button-outline-border-disabled: --color-white-500;
--button-outline-text-disabled-foreground: --color-white-800;
--button-ghost-text: --color-black-400;
--button-ghost-bg-hover: --color-white-300;
--button-ghost-text-hover: --color-black-300;
--button-ghost-bg-focus: --color-white-300;
--button-ghost-text-focus: --color-black-300;
--button-ghost-bg-active: --color-white-400;
--button-ghost-text-active: --color-black-200;
--button-ghost-text-disabled-foreground: --color-white-900;
--site-header-height: --site-header-polaris-toolbar-height,--site-header-nav-height,--site-header-subheader-height,--site-header-banner-height;
--site-header-banner-height: --site-header-banner-hidden-height;
--site-header-polaris-toolbar-height: --site-header-polaris-toolbar-hidden-height;
--site-header-subheader-mobile-height: --site-header-subheader-mobile-hidden-height;
--site-header-subheader-height: --site-header-subheader-desktop-height;
--color-page-background: --color-primary-background;
--color-banner-background: --color-black-0;
--color-overscroll-top: --color-page-background;
--color-overscroll-bottom: --color-black-50;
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
| sm | 600px | max-width |
| lg | 992px | min-width |
| 1199px | 1199px | max-width |
| 1200px | 1200px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.25s`, `0.4s`, `0.3s`, `0.15s`, `0.5s`, `0.375s`, `0.075s`, `0.7s`

### Common Transitions

```css
transition: all;
transition: color 0.25s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.25s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.25s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.25s cubic-bezier(0.4, 0, 0.2, 1), fill 0.25s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.25s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.25s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.25s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.25s cubic-bezier(0.4, 0, 0.2, 1);
transition: background-size 0.4s cubic-bezier(0.65, 0, 0.35, 1);
transition: translate 0.4s cubic-bezier(0.2, 0, 0, 1);
transition: color 0.3s cubic-bezier(0.2, 0, 0, 1), background-color 0.3s cubic-bezier(0.2, 0, 0, 1), border-color 0.3s cubic-bezier(0.2, 0, 0, 1), outline-color 0.3s cubic-bezier(0.2, 0, 0, 1), text-decoration-color 0.3s cubic-bezier(0.2, 0, 0, 1), fill 0.3s cubic-bezier(0.2, 0, 0, 1), stroke 0.3s cubic-bezier(0.2, 0, 0, 1), --tw-gradient-from 0.3s cubic-bezier(0.2, 0, 0, 1), --tw-gradient-via 0.3s cubic-bezier(0.2, 0, 0, 1), --tw-gradient-to 0.3s cubic-bezier(0.2, 0, 0, 1);
transition: transform 0.3s cubic-bezier(0.65, 0, 0.35, 1), translate 0.3s cubic-bezier(0.65, 0, 0.35, 1);
transition: translate 0.15s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.15s cubic-bezier(0.65, 0, 0.35, 1), width 0.15s cubic-bezier(0.65, 0, 0.35, 1), height 0.15s cubic-bezier(0.65, 0, 0.35, 1);
transition: opacity 0.15s cubic-bezier(0.65, 0, 0.35, 1);
transition: color 0.15s cubic-bezier(0, 0, 0, 1), background-color 0.15s cubic-bezier(0, 0, 0, 1), border-color 0.15s cubic-bezier(0, 0, 0, 1), outline-color 0.15s cubic-bezier(0, 0, 0, 1), text-decoration-color 0.15s cubic-bezier(0, 0, 0, 1), fill 0.15s cubic-bezier(0, 0, 0, 1), stroke 0.15s cubic-bezier(0, 0, 0, 1), --tw-gradient-from 0.15s cubic-bezier(0, 0, 0, 1), --tw-gradient-via 0.15s cubic-bezier(0, 0, 0, 1), --tw-gradient-to 0.15s cubic-bezier(0, 0, 0, 1);
transition: opacity 0.4s cubic-bezier(0.2, 0, 0, 1), translate 0.4s cubic-bezier(0.2, 0, 0, 1);
```

### Keyframe Animations

**ai-hero-box-gradient-spin**
```css
@keyframes ai-hero-box-gradient-spin {
  0% { --ai-hero-box-gradient-angle: 0deg; }
  100% { --ai-hero-box-gradient-angle: 360deg; }
}
```

**rotate-reporting**
```css
@keyframes rotate-reporting {
  0% { --reporting-hero-card-reports-gradient-angle: 0deg; }
  100% { --reporting-hero-card-reports-gradient-angle: 360deg; }
}
```

**pricing-cards-grid-line-appear**
```css
@keyframes pricing-cards-grid-line-appear {
  100% { --pricing-cards-grid-line-position-start: 100%; --pricing-cards-grid-line-position-end: 130%; }
}
```

**rotate**
```css
@keyframes rotate {
  0% { --workflows-card-gradient-angle: 0deg; }
  18% { --workflows-card-gradient-angle: 76deg; }
  27% { --workflows-card-gradient-angle: 104deg; }
  63% { --workflows-card-gradient-angle: 256deg; }
  72% { --workflows-card-gradient-angle: 284deg; }
  100% { --workflows-card-gradient-angle: 360deg; }
}
```

**connection**
```css
@keyframes connection {
  100% { opacity: 1; }
}
```

**running**
```css
@keyframes running {
  0% { opacity: 0; top: 0px; }
  15%, 85% { opacity: 1; top: -28px; }
  100% { opacity: 0; top: 0px; }
}
```

**completed**
```css
@keyframes completed {
  0%, 85% { opacity: 0; top: 0px; }
  100% { opacity: 1; top: -28px; }
}
```

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**pulse**
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```

**enter**
```css
@keyframes enter {
  0% { opacity: var(--tw-enter-opacity,1); transform: translate3d(var(--tw-enter-translate-x,0), var(--tw-enter-translate-y,0), var(--tw-enter-translate-z,0)) scale3d(var(--tw-enter-scale,1), var(--tw-enter-scale,1), var(--tw-enter-scale,1)) rotateX(var(--tw-enter-rotate-x,0)) rotateY(var(--tw-enter-rotate-y,0)) rotate(var(--tw-enter-rotate,0)); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (41 instances)

```css
.button {
  background-color: lab(99.9987 0.0337958 0.000309944);
  color: lab(20.5697 -0.638425 -4.44436);
  font-size: 16px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 8px;
  border-radius: 10px;
}
```

### Cards (13 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 12px;
  box-shadow: rgba(28, 40, 64, 0.08) 0px 10.85px 21.7px -4.34px, rgba(28, 40, 64, 0.08) 0px 6.51px 6.51px -6.51px, rgba(28, 40, 64, 0.12) 0px 4.34px 4.34px -4.34px;
  padding-top: 8px;
  padding-right: 8px;
}
```

### Inputs (1 instances)

```css
.input {
  background-color: lab(99.9987 0.0337958 0.000309944);
  color: lab(14.599 -0.159428 -2.99254);
  border-color: lab(86.0989 -0.77799 -4.0961);
  border-radius: 10px;
  font-size: 16px;
  padding-top: 10px;
  padding-right: 13px;
}
```

### Links (33 instances)

```css
.link {
  color: lab(20.5697 -0.638425 -4.44436);
  font-size: 16px;
  font-weight: 500;
}
```

### Navigation (9 instances)

```css
.navigatio {
  background-color: lab(99.9987 0.0337958 0.000309944);
  color: lab(10.7201 -0.0959039 -1.54182);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: oklch(0 0 0 / 0.01) 0px 1px 2px 0px, oklch(0 0 0 / 0.02) 0px 2px 4px -1px, oklch(0 0 0 / 0.03) 0px 4px 8px -2px;
}
```

### Modals (3 instances)

```css
.modal {
  background-color: oklab(0.999997 0.0000899732 0.000023365 / 0.95);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(28, 29, 31, 0.1) 0px 0px 0px 1px, rgba(28, 29, 31, 0.05) 0px 1px 2px 0px, rgba(28, 29, 31, 0.02) 0px 2px 4px -1px, rgba(28, 29, 31, 0.03) 0px 4px 8px -2px, rgba(28, 29, 31, 0.04) 0px 8px 16px -4px, rgba(28, 29, 31, 0.05) 0px 16px 32px -8px, rgba(28, 29, 31, 0.06) 0px 32px 64px -8px;
  padding-top: 0px;
  padding-right: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(20.5697 -0.638425 -4.44436);
  padding: 0px 8px 0px 12px;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 15px;
  font-weight: 500;
```

### Button — 10 instances, 1 variant

**Variant 1** (10 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(20.5697 -0.638425 -4.44436);
  padding: 0px 12px 0px 12px;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 15px;
  font-weight: 500;
```

### Button — 13 instances, 1 variant

**Variant 1** (13 instances)

```css
  background: lab(99.9987 0.0337958 0.000309944);
  color: lab(20.5697 -0.638425 -4.44436);
  padding: 0px 12px 0px 12px;
  border-radius: 10px;
  border: 1px solid lab(83.208 -0.844151 -5.26234);
  font-size: 14px;
  font-weight: 500;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(20.5697 -0.638425 -4.44436);
  padding: 0px 10px 0px 13px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 16px;
  font-weight: 500;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(10.7201 -0.0959039 -1.54182);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid lab(86.0989 -0.77799 -4.0961);
  font-size: 16px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: lab(99.9987 0.0337958 0.000309944);
  color: lab(10.7201 -0.0959039 -1.54182);
  padding: 11px 11px 11px 11px;
  border-radius: 12px;
  border: 1px solid lab(99.9987 0.0337958 0.000309944);
  font-size: 16px;
  font-weight: 500;
```

## Layout System

**34 grid containers** and **1419 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1280px | 0px |
| 1440px | 24px |
| 1392px | 0px |
| 1008px | 24px |
| 896px | 0px |
| 100% | 24px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 12x |
| 12-column | 7x |
| 1-column | 5x |
| 6-column | 3x |
| 2-column | 2x |
| 4-column | 1x |
| 20-column | 1x |
| 8-column | 1x |
| 10-column | 1x |

### Grid Templates

```css
grid-template-columns: 1280px;
grid-template-columns: 102.656px 102.656px 102.656px 102.656px 102.656px 102.656px 102.656px 102.656px 102.656px 102.656px 102.656px 102.656px;
grid-template-columns: 865.875px;
gap: 52px;
grid-template-columns: 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px;
gap: normal 24px;
grid-template-columns: 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px 80.6562px;
gap: normal 24px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 522x |
| row/nowrap | 895x |
| column-reverse/nowrap | 2x |

**Gap values:** `0px 1px`, `109px`, `10px`, `12px`, `14px normal`, `181px`, `18px 32px`, `1px`, `1px normal`, `37px`, `40px normal`, `4px`, `4px 12px`, `52px`, `5px`, `6px`, `6px normal`, `8px`, `normal 10px`, `normal 12px`, `normal 1px`, `normal 24px`, `normal 26px`, `normal 36px`, `normal 4px`, `normal 6px`, `normal 7px`, `normal 8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 20 | Yes | 12859px |
| tablet (768px) | 16px | Yes | 12 | Yes | 12524px |
| desktop (1280px) | 16px | Yes | 12 | No | 12690px |
| wide (1920px) | 16px | Yes | 12 | No | 13162px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `40px` → `56px`
- Max grid columns: `20` → `12`
- Page height: `12859px` → `12524px`

**768px → 1280px** (tablet → desktop):
- H1 size: `56px` → `64px`
- Hamburger menu: `shown` → `hidden`

**1280px → 1920px** (desktop → wide):
- Page height: `12690px` → `13162px`

## Interaction States

### Button States

**"Platform"**
```css
/* Hover */
color: lab(20.5697 -0.638425 -4.44436) → lab(14.599 -0.159428 -2.99254);
background-color: rgba(0, 0, 0, 0) → lab(96.1596 -0.0828803 -1.13571);
outline: lab(20.5697 -0.638425 -4.44436) none 3px → lab(14.599 -0.159428 -2.99254) none 3px;
```
```css
/* Focus */
color: lab(20.5697 -0.638425 -4.44436) → lab(14.599 -0.159428 -2.99254);
background-color: rgba(0, 0, 0, 0) → lab(96.1596 -0.0828803 -1.13571);
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.569989 -0.0314532 -0.207309 / 0.3) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: lab(20.5697 -0.638425 -4.44436) none 3px → rgb(16, 16, 16) none 1px;
```

**"Ask Attio"**
```css
/* Focus */
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.569989 -0.0314532 -0.207309 / 0.3) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: lab(14.599 -0.159428 -2.99254) none 3px → rgb(35, 37, 41) none 1px;
```

**"Data model"**
```css
/* Hover */
color: lab(50.3787 -1.31875 -9.56043) → oklab(0.265443 -0.000798684 -0.00803223);
outline: lab(50.3787 -1.31875 -9.56043) none 3px → oklab(0.265443 -0.000798684 -0.00803223) none 3px;
```
```css
/* Focus */
color: lab(50.3787 -1.31875 -9.56043) → lab(14.599 -0.159428 -2.99254);
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.569989 -0.0314532 -0.207309 / 0.3) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: lab(50.3787 -1.31875 -9.56043) none 3px → rgb(18, 18, 18) none 1px;
```

### Link Hover

```css
color: lab(20.5697 -0.638425 -4.44436) → lab(14.599 -0.159428 -2.99254);
background-color: rgba(0, 0, 0, 0) → lab(96.1596 -0.0828803 -1.13571);
outline: lab(20.5697 -0.638425 -4.44436) none 3px → lab(14.599 -0.159428 -2.99254) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 27 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#075a39` | `#ddf9e4` | 7.41:1 | AAA |
| `#183c81` | `#e5eeff` | 8.99:1 | AAA |
| `#4711bb` | `#f5eeff` | 8.98:1 | AAA |
| `#753501` | `#feeee1` | 8.18:1 | AAA |
| `#0a5a70` | `#daf4fc` | 6.76:1 | AA |
| `#705500` | `#fff3cc` | 6.34:1 | AA |
| `#5c5e63` | `#f4f5f6` | 5.94:1 | AA |

## Design System Score

**Overall: 88/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 80/100 |
| Typography Consistency | 92/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 90/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 201 !important rules — prefer specificity over overrides
- 4066 duplicate CSS declarations

## Gradients

**10 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| radial | at 50% -10% | 2 | brand |
| linear | — | 3 | bold |
| linear | — | 2 | brand |
| linear | 113.96deg | 2 | brand |
| linear | 113.96deg | 2 | brand |
| linear | 131.88deg | 3 | bold |
| repeating-linear | 125deg | 4 | bold |
| linear | 131.88deg | 2 | brand |
| linear | — | 2 | brand |

```css
background: linear-gradient(lab(99.9987 0.0337958 0.000309944), lab(99.9987 0.0337958 0.000309944));
background: radial-gradient(at 50% -10%, lab(12.7212 0.103362 -2.22102) 0%, lab(12.7212 0.103362 -2.22102) 100%);
background: linear-gradient(in oklab, rgb(250, 250, 251) 0%, rgb(255, 255, 255) 100%);
background: linear-gradient(rgb(253, 253, 253) 0%, lab(99.9987 0.0337958 0.000309944) 100%);
background: linear-gradient(113.96deg, rgba(220, 143, 165, 0.08) -25%, rgba(112, 161, 240, 0.08) 125%);
```

## Z-Index Map

**5 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,92 | div.r.e.l.a.t.i.v.e. .z.-.1.0. .b.o.r.d.e.r.-.[.#.E.E.E.F.F.1.]. .b.o.r.d.e.r.-.b.-.[.0...5.p.x.]. .b.g.-.w.h.i.t.e.-.1.0.0. .l.g.:.b.o.r.d.e.r.-.b, div.s.t.i.c.k.y. .t.o.p.-.0. .z.-.(.-.-.s.i.t.e.-.h.e.a.d.e.r.-.z.-.i.n.d.e.x.) |
| base | -1,5 | div.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .-.z.-.1. .b.a.c.k.d.r.o.p.-.b.l.u.r.-.m.d, nav.r.e.l.a.t.i.v.e. .z.-.1, style |

## SVG Icons

**157 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 101 |
| sm | 13 |
| md | 16 |
| lg | 1 |
| xl | 26 |

**Icon colors:** `currentColor`, `#23252A`, `#5C5E63`, `#000000`, `white`, `#505155`, `#232529`, `#75777C`, `#17BDE9`, `#266DF0`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| JetBrains Mono | self-hosted | 100 800 | normal |
| inter | self-hosted | 400, 500, 600, 700 | normal |
| interDisplay | self-hosted | 500, 600, 700 | normal |
| tiemposText | self-hosted | 400 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 299 | objectFit: fill, borderRadius: 7px, shape: rounded |
| avatar | 6 | objectFit: cover, borderRadius: 3.35544e+07px, shape: circular |
| general | 3 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (300x), 2.78:1 (6x), 4:3 (1x), 3:2 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `75ms` | 75 |
| `xs` | `150ms` | 150 |
| `sm` | `250ms` | 250 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **custom** (71 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`, `cubic-bezier(0.65, 0, 0.35, 1)`, `cubic-bezier(0.2, 0, 0, 1)`
- **ease-out** (20 uses) — `cubic-bezier(0, 0, 0, 1)`
- **ease-in** (22 uses) — `cubic-bezier(0.32, 0, 0.67, 0)`, `cubic-bezier(0.3, 0, 1, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `spin` | rotate | transform | 1 |

## Component Anatomy

### button — 30 instances

**Slots:** label, icon
**Variants:** ghost · outline · primary · subtle
**Sizes:** lg · sm · medium · xl · xs

| variant | count | sample label |
|---|---|---|
| outline | 12 | Sign in |
| ghost | 8 | Platform |
| primary | 5 | Start for free |
| subtle | 4 | Ask Attio |
| default | 1 | Add object
Workspace
Standard
Name
Compa |

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **start** (5)
- **explore** (5)
- **talk** (3)
- **platform** (1)
- **resources** (1)
- **customers** (1)
- **pricing** (1)
- **sign** (1)

### Button Copy Patterns

- "start for free" (5×)
- "talk to sales" (3×)
- "platform" (1×)
- "resources" (1×)
- "customers" (1×)
- "pricing" (1×)
- "sign in" (1×)
- "ask attio" (1×)
- "data model" (1×)
- "workflows" (1×)

### Sample Headings

> The revenue platform engineered for scale.
> [01]
POWERFUL PLATFORM
> The intelligent system that never sleeps. 
> Revenue agents at your command.
> Already there when you arrive.
> [01]
POWERFUL PLATFORM
> The intelligent system that never sleeps. 
> Revenue agents at your command.
> Already there when you arrive.
> Continuous context for everyone.

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Powerful, flexible and data-driven, Attio makes it easy to build the exact CRM your business needs.

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): pricing-table → testimonial → bento → logo-wall → nav → nav → nav → footer → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | logo-wall | — | 0.85 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | nav | — | 0.9 |
| 4 | pricing-table | The revenue platform engineered for scale. | 0.9 |
| 5 | testimonial | — | 0.8 |
| 6 | bento · features | [01]
POWERFUL PLATFORM | 0.75 |
| 7 | footer | Platform | 0.95 |
| 8 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.332 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 16px |
| backdrop-filter in use | no |
| Gradients | 10 |

## Imagery Style

**Label:** `screenshot` (confidence 0.074)
**Counts:** total 308, svg 6, icon 314, screenshot-like 17, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** full

## Component Library

**Detected:** `tailwindcss` (confidence 0.674)

Evidence:
- tailwind-like class density 66%

## Component Screenshots

21 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--ghost | 0 | 107 × 36 | `screenshots/button-ghost-0.png` |
| button--ghost | 1 | 122 × 36 | `screenshots/button-ghost-1.png` |
| button--ghost--lg | 0 | 103 × 36 | `screenshots/button-ghost-lg-0.png` |
| button--ghost--lg | 1 | 76 × 36 | `screenshots/button-ghost-lg-1.png` |
| button--outline--sm | 0 | 72 × 36 | `screenshots/button-outline-sm-0.png` |
| button--outline--sm | 1 | 110 × 36 | `screenshots/button-outline-sm-1.png` |
| button--outline--sm | 2 | 116 × 36 | `screenshots/button-outline-sm-2.png` |
| button--primary--sm | 0 | 109 × 36 | `screenshots/button-primary-sm-0.png` |
| button--primary--sm | 1 | 109 × 36 | `screenshots/button-primary-sm-1.png` |
| button--primary--sm | 2 | 109 × 36 | `screenshots/button-primary-sm-2.png` |
| button--subtle--medium | 0 | 256 × 64 | `screenshots/button-subtle-medium-0.png` |
| button--subtle--medium | 1 | 256 × 64 | `screenshots/button-subtle-medium-1.png` |
| button--subtle--medium | 2 | 256 × 64 | `screenshots/button-subtle-medium-2.png` |
| button--ghost--xl | 0 | 159 × 40 | `screenshots/button-ghost-xl-0.png` |
| button--ghost--xl | 1 | 122 × 40 | `screenshots/button-ghost-xl-1.png` |
| button--ghost--xl | 2 | 140 × 40 | `screenshots/button-ghost-xl-2.png` |
| button--outline--xs | 0 | 89 × 32 | `screenshots/button-outline-xs-0.png` |
| button--outline--xs | 1 | 115 × 32 | `screenshots/button-outline-xs-1.png` |
| button--outline--xs | 2 | 61 × 32 | `screenshots/button-outline-xs-2.png` |
| card--default | 0 | 1230 × 817 | `screenshots/card-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `inter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
