# Design Language: Shopify Editions | Spring ’26

> Extracted from `https://www.shopify.com/editions/spring2026` on July 5, 2026
> 3318 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 6196 |
| `#090909` | hsl(0, 0%, 4%) | 494 |
| `#000000` | hsl(0, 0%, 0%) | 36 |
| `#8c8c8c` | hsl(0, 0%, 55%) | 16 |
| `#ececec` | hsl(0, 0%, 93%) | 14 |
| `#2a2a2a` | hsl(0, 0%, 16%) | 8 |
| `#c9c9c9` | hsl(0, 0%, 79%) | 6 |
| `#6a7282` | hsl(220, 10%, 46%) | 2 |

### Background Colors

Used on large-area elements: `#090909`, `#ffffff`

### Text Colors

Text color palette: `#ffffff`, `#090909`, `#000000`, `#8c8c8c`, `#2a2a2a`, `#c9c9c9`

### Gradients

```css
background-image: linear-gradient(oklab(0 0 0 / 0.3) 0%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(rgba(9, 9, 9, 0.4), rgba(9, 9, 9, 0.4));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.6));
```

```css
background-image: linear-gradient(to top, rgb(9, 9, 9) 0%, rgba(0, 0, 0, 0) 34%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | text, border, background | 6196 |
| `#090909` | background, text, border | 494 |
| `#000000` | text, border, background | 36 |
| `#8c8c8c` | text, border | 16 |
| `#ececec` | border, background | 14 |
| `#2a2a2a` | border, text | 8 |
| `#c9c9c9` | text, background, border | 6 |
| `#6a7282` | border | 2 |

## Typography

### Font Families

- **ShopifyInter** — used for all (1621 elements)
- **National2** — used for all (1606 elements)
- **Inter-Variable** — used for body (42 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 103.6px | 6.475rem | 400 | 155.4px | -8.288px | span |
| 88.3696px | 5.5231rem | 400 | 84.8348px | -5.30218px | h2 |
| 58.2772px | 3.6423rem | 400 | 55.9461px | -2.33109px | h3, h4 |
| 40px | 2.5rem | 400 | 36.8px | -1.2px | h2 |
| 24px | 1.5rem | 400 | 26.4px | -0.72px | div, p |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 14px | 0.875rem | 400 | 21px | normal | body, div, header, nav |
| 13px | 0.8125rem | 400 | 16.9px | -0.52px | ul, li, a, span |
| 12px | 0.75rem | 400 | 12px | 0% | p |
| 11px | 0.6875rem | 500 | 11px | 0% | button |
| 10px | 0.625rem | 400 | 12px | -0.3px | div, span, p, a |

### Heading Scale

```css
h2 { font-size: 88.3696px; font-weight: 400; line-height: 84.8348px; }
h3 { font-size: 58.2772px; font-weight: 400; line-height: 55.9461px; }
h2 { font-size: 40px; font-weight: 400; line-height: 36.8px; }
h1 { font-size: 14px; font-weight: 400; line-height: 21px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 21px; }
```

### Font Weights in Use

`400` (3293x), `500` (25x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-20 | 20px | 1.25rem |
| spacing-28 | 28px | 1.75rem |
| spacing-32 | 32px | 2rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |
| spacing-96 | 96px | 6rem |
| spacing-100 | 100px | 6.25rem |
| spacing-140 | 140px | 8.75rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 3px | 15 |
| md | 6px | 5 |
| xl | 18px | 1 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 0px 1px;
```

## CSS Custom Properties

### Colors

```css
--tw-ring-shadow: 0 0 #0000;
--color-purple-500: oklch(62.7% .265 303.9);
--color-pink-500: oklch(65.6% .241 354.308);
--color-red-900: oklch(39.6% .141 25.723);
--color-theme-cta-bg-disabled: #fff3;
--color-yellow-800: oklch(47.6% .114 61.907);
--color-green-100: oklch(96.2% .044 156.743);
--tw-inset-ring-shadow: 0 0 #0000;
--color-theme-cta-text-disabled: #fff6;
--color-red-200: oklch(88.5% .062 18.334);
--color-theme-cta-text: #090909;
--color-gray-300: oklch(87.2% .01 258.338);
--color-yellow-400: oklch(85.2% .199 91.936);
--color-gray-500: oklch(55.1% .027 264.364);
--color-gray-50: oklch(98.5% .002 247.839);
--tw-ring-offset-color: #fff;
--color-red-400: oklch(70.4% .191 22.216);
--color-white: #fff;
--color-yellow-300: oklch(90.5% .182 98.111);
--color-gray-100: oklch(96.7% .003 264.542);
--color-red-800: oklch(44.4% .177 26.899);
--color-red-500: oklch(63.7% .237 25.331);
--color-theme-focus-ring: #0062d3;
--tw-ring-offset-width: 0px;
--color-theme-error: #e21c1c;
--color-violet-500: oklch(60.6% .25 292.717);
--color-theme-heading: #ffffffe6;
--color-lime-500: oklch(76.8% .233 130.85);
--color-yellow-100: oklch(97.3% .071 103.193);
--tw-ring-offset-shadow: 0 0 #0000;
--color-gray-800: oklch(27.8% .033 256.848);
--color-green-600: oklch(62.7% .194 149.214);
--color-theme-link: #fff;
--color-green-50: oklch(98.2% .018 155.826);
--color-red-300: oklch(80.8% .114 19.571);
--color-cyan-500: oklch(71.5% .143 215.221);
--color-orange-500: oklch(70.5% .213 47.604);
--color-amber-500: oklch(76.9% .188 70.08);
--color-green-800: oklch(44.8% .119 151.328);
--color-rose-500: oklch(64.5% .246 16.439);
--color-red-700: oklch(50.5% .213 27.518);
--color-green-400: oklch(79.2% .209 151.711);
--color-emerald-500: oklch(69.6% .17 162.48);
--color-blue-500: oklch(62.3% .214 259.815);
--color-gray-900: oklch(21% .034 264.665);
--color-link-underline: #fff9;
--color-gray-700: oklch(37.3% .034 259.733);
--color-indigo-500: oklch(58.5% .233 277.117);
--color-yellow-200: oklch(94.5% .129 101.54);
--color-red-100: oklch(93.6% .032 17.717);
--color-blue-600: oklch(54.6% .245 262.881);
--color-theme-cta-focus-ring: #0062d3;
--color-green-200: oklch(92.5% .084 155.995);
--tw-border-style: solid;
--color-red-600: oklch(57.7% .245 27.325);
--color-red-50: oklch(97.1% .013 17.38);
--color-green-300: oklch(87.1% .15 154.449);
--color-gray-200: oklch(92.8% .006 264.531);
--color-black: #000;
--color-theme-cta-bg: #fff;
--color-theme-body: #fff9;
--color-theme-cta-bg-hover: #ffffffe6;
--color-theme-cta-bg-pressed: #fffc;
--color-link-underline-hover: #fff;
```

### Spacing

```css
--spacing-grid-margin-sm: 32px;
--spacing-grid-margin: 16px;
--spacing-grid-gutter-sm: 32px;
--tw-space-x-reverse: 0;
--spacing-grid-margin-lg: 120px;
--spacing: .25rem;
--tw-space-y-reverse: 0;
--spacing-grid-gutter: 16px;
```

### Typography

```css
--text-2xl: 1.5rem;
--text-base--line-height: 1.5;
--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--tracking-wider: .05em;
--font-sans: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--font-weight-bold: 700;
--text-xs--line-height: calc(1 / .75);
--default-font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--leading-snug: 1.375;
--text-2xl--line-height: calc(2 / 1.5);
--tracking-wide: .025em;
--font-weight-semibold: 600;
--text-sm: .875rem;
--text-sm--line-height: calc(1.25 / .875);
--text-xs: .75rem;
--font-weight-medium: 500;
--font-weight-normal: 400;
--text-base: 1rem;
--default-mono-font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius-sm: .25rem;
--radius-lg: .5rem;
--radius-xl: .75rem;
```

### Other

```css
--aspect-video: 16 / 9;
--ease-snappy: cubic-bezier(.16, 1, .3, 1);
--tw-outline-style: solid;
--scroll-reveal: 0;
--blur-xl: 24px;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-scale-z: 1;
--blur-2xl: 40px;
--tw-gradient-via-position: 50%;
--tw-scroll-snap-strictness: proximity;
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--tw-gradient-from-position: 0%;
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--container-6xl: 72rem;
--container-3xl: 48rem;
--tw-translate-y: 0;
--blur-md: 12px;
--ease-out: cubic-bezier(0, 0, .2, 1);
--tw-content: "";
--z-shared-tooltip: 9990;
--container-2xl: 42rem;
--tw-translate-x: 0;
--tw-scale-x: 1;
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
| xs | 375px | min-width |
| 390px | 390px | max-width |
| sm | 430px | min-width |
| sm | 600px | max-width |
| md | 768px | min-width |
| md | 769px | max-width |
| 939px | 939px | min-width |
| 940px | 940px | min-width |
| lg | 1024px | min-width |
| xl | 1280px | min-width |
| 1440px | 1440px | min-width |
| 1680px | 1680px | min-width |
| 1920px | 1920px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.12s`, `0.15s`, `0.2s`, `0.36s`, `0.18s`, `0.09s`, `0.11s`, `0.16s`, `0.001s`, `0.012s`, `0.024s`, `0.036s`, `0.048s`, `0.06s`, `0.072s`, `0.084s`, `0.114s`, `0.138s`, `0.162s`, `0.186s`, `0.21s`, `0.096s`, `0.108s`, `0.08s`, `0.22s`, `0.648s`, `0.639s`, `0.63s`, `0.621s`, `0.612s`, `0.603s`, `0.594s`, `0.585s`, `0.576s`, `0.567s`, `0.558s`, `0.549s`, `0.54s`, `0.531s`, `0.522s`, `0.513s`, `0.504s`, `0.495s`, `0.486s`, `0.477s`, `0.468s`, `0.459s`, `0.45s`, `0.441s`, `0.432s`, `0.423s`, `0.414s`, `0.405s`, `0.396s`, `0.387s`, `0.378s`, `0.369s`, `0.351s`, `0.342s`, `0.333s`, `0.324s`, `0.315s`, `0.306s`, `0.297s`, `0.288s`, `0.279s`, `0.27s`, `0.261s`, `0.252s`, `0.243s`, `0.234s`, `0.225s`, `0.213s`, `0.204s`, `0.195s`, `0.177s`, `0.168s`, `0.159s`, `0.111s`, `0.102s`, `0.093s`, `0.075s`, `0.045s`, `0.027s`, `0.018s`, `0.009s`, `0.231s`, `0.222s`, `0.129s`, `0.063s`, `0.054s`, `0.5s`, `1s`, `0.1s`

### Common Transitions

```css
transition: all;
transition: opacity 0.3s ease-in-out, transform 0.12s ease-out;
transition: grid-template-columns 0.3s;
transition: opacity 0.3s;
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: background-color cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: cubic-bezier(0.33, 1, 0.68, 1);
transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), fill 0.3s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.3s cubic-bezier(0.4, 0, 0.2, 1), translate 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (43 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (15 instances)

```css
.card {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (2 instances)

```css
.input {
  color: rgb(0, 0, 0);
  border-color: rgb(106, 114, 130);
  border-radius: 0px;
  font-size: 14px;
  padding-top: 8px;
  padding-right: 16px;
}
```

### Links (352 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (17 instances)

```css
.navigatio {
  background-color: rgb(9, 9, 9);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 0px 1px;
}
```

### Footer (1 instances)

```css
.foote {
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 40px;
  font-size: 14px;
}
```

### Modals (2 instances)

```css
.modal {
  background-color: rgba(9, 9, 9, 0.7);
  border-radius: 0px;
  padding-top: 12px;
  padding-right: 12px;
}
```

### Dropdowns (4 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
  padding-top: 0px;
}
```

### Badges (45 instances)

```css
.badge {
  background-color: rgb(236, 236, 236);
  color: rgb(9, 9, 9);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Tabs (4 instances)

```css
.tab {
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(255, 255, 255);
  border-radius: 4px;
}
```

### Tooltips (5 instances)

```css
.tooltip {
  background-color: rgb(255, 255, 255);
  color: rgba(9, 9, 9, 0.9);
  font-size: 10px;
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 12 instances, 1 variant

**Variant 1** (12 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 5px 8px 5px 8px;
  border-radius: 4px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 500;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 8px 16px 8px 16px;
  border-radius: 0px;
  border: 0px none rgb(106, 114, 130);
  font-size: 14px;
  font-weight: 400;
```

### Button — 12 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(236, 236, 236);
  color: rgb(42, 42, 42);
  padding: 0px 8px 0px 8px;
  border-radius: 4px;
  border: 0px solid rgb(42, 42, 42);
  font-size: 11px;
  font-weight: 500;
```

**Variant 2** (11 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(9, 9, 9);
  padding: 8px 16px 8px 16px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(9, 9, 9);
  font-size: 14px;
  font-weight: 400;
```

### Button — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(9, 9, 9);
  padding: 0px 12px 0px 12px;
  border-radius: 0px;
  border: 0px solid rgb(9, 9, 9);
  font-size: 14px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(255, 255, 255, 0.1);
  font-size: 14px;
  font-weight: 400;
```

### Card — 13 instances, 1 variant

**Variant 1** (13 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(255, 255, 255, 0.1);
  font-size: 14px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(9, 9, 9);
  padding: 7px 8px 7px 8px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(9, 9, 9);
  font-size: 13px;
  font-weight: 500;
```

## Layout System

**272 grid containers** and **670 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 1680px | 32px |
| 1264px | 32px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 6-column | 202x |
| 12-column | 52x |
| 1-column | 14x |
| 3-column | 2x |
| 8-column | 2x |

### Grid Templates

```css
grid-template-columns: 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px;
gap: 64px 32px;
grid-template-columns: 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6719px 70.6719px 70.6562px 70.6562px 70.6562px 70.6562px;
gap: 40px 32px;
grid-template-columns: 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px;
gap: 64px 32px;
grid-template-columns: 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px;
gap: 40px 32px;
grid-template-columns: 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px 70.6562px;
gap: 64px 32px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 174x |
| column/nowrap | 479x |
| row/wrap | 17x |

**Gap values:** `0px 24px`, `10px`, `12px`, `12px 32px`, `12px normal`, `16px`, `16px 32px`, `16px normal`, `20px`, `23px`, `24px`, `24px 32px`, `24px 48px`, `24px normal`, `28px`, `2px`, `40px`, `40px 32px`, `4px`, `4px 40px`, `5px`, `64px 32px`, `8px`, `8px 12px`, `normal 16px`, `normal 32px`, `normal 8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 14px | Yes | 8 | Yes | 55202px |
| tablet (768px) | 14px | Yes | 6 | Yes | 43749px |
| desktop (1280px) | 14px | Yes | 12 | Yes | 37095px |
| wide (1920px) | 14px | Yes | 12 | Yes | 45145px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Max grid columns: `8` → `6`
- Page height: `55202px` → `43749px`

**768px → 1280px** (tablet → desktop):
- Max grid columns: `6` → `12`
- Page height: `43749px` → `37095px`

**1280px → 1920px** (desktop → wide):
- Page height: `37095px` → `45145px`

## Interaction States

### Button States

**"Editions"**
```css
/* Hover */
color: rgb(255, 255, 255) → rgb(177, 177, 177);
background-color: rgba(0, 0, 0, 0) → rgba(255, 255, 255, 0.306);
border-color: rgb(255, 255, 255) → rgb(177, 177, 177);
outline: rgb(255, 255, 255) none 3px → rgb(177, 177, 177) none 3px;
```
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(20, 20, 20);
background-color: rgba(0, 0, 0, 0) → rgba(255, 255, 255, 0.92);
border-color: rgb(255, 255, 255) → rgb(20, 20, 20);
outline: rgb(255, 255, 255) none 3px → rgb(18, 18, 18) auto 1px;
```

**"Search"**
```css
/* Hover */
color: rgb(255, 255, 255) → rgb(177, 177, 177);
background-color: rgba(0, 0, 0, 0) → rgba(255, 255, 255, 0.306);
border-color: rgb(255, 255, 255) → rgb(177, 177, 177);
outline: rgb(255, 255, 255) none 3px → rgb(177, 177, 177) none 3px;
```
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(20, 20, 20);
background-color: rgba(0, 0, 0, 0) → rgba(255, 255, 255, 0.92);
border-color: rgb(255, 255, 255) → rgb(20, 20, 20);
outline: rgb(255, 255, 255) none 3px → rgb(19, 19, 19) auto 1px;
```

### Link Hover

```css
color: rgb(255, 255, 255) → rgb(177, 177, 177);
background-color: rgba(0, 0, 0, 0) → rgba(255, 255, 255, 0.306);
border-color: rgb(255, 255, 255) → rgb(177, 177, 177);
outline: rgb(255, 255, 255) none 3px → rgb(177, 177, 177) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 16 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#090909` | `#ffffff` | 19.91:1 | AAA |
| `#000000` | `#ffffff` | 21:1 | AAA |
| `#2a2a2a` | `#ececec` | 12.15:1 | AAA |

## Design System Score

**Overall: 91/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 40 !important rules — prefer specificity over overrides
- 1326 duplicate CSS declarations

## Gradients

**4 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | to top | 2 | brand |

```css
background: linear-gradient(oklab(0 0 0 / 0.3) 0%, rgba(0, 0, 0, 0) 100%);
background: linear-gradient(rgba(9, 9, 9, 0.4), rgba(9, 9, 9, 0.4));
background: linear-gradient(rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.6));
background: linear-gradient(to top, rgb(9, 9, 9) 0%, rgba(0, 0, 0, 0) 34%);
```

## Z-Index Map

**9 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9990,9999 | div.s.h.a.r.e.d.-.t.o.o.l.t.i.p, div.f.i.x.e.d. .t.o.p.-.0. .l.e.f.t.-.0. .w.-.f.u.l.l. .z.-.9.9.9.9. .[.&.>.a.].:.n.o.-.u.n.d.e.r.l.i.n.e. .p.r.i.n.t.:.h.i.d.d.e.n, div.f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.9.9.9.9. .h.i.d.d.e.n. .o.v.e.r.f.l.o.w.-.h.i.d.d.e.n |
| dropdown | 100,100 | div.f.i.x.e.d. .i.n.s.e.t.-.0. .w.-.f.u.l.l. .h.-.f.u.l.l. .b.g.-.b.1.0.0./.7.0. .f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .s.m.:.p.-.1.2. .z.-.[.1.0.0.]. .h.i.d.d.e.n |
| sticky | 10,50 | a.-.t.r.a.n.s.l.a.t.e.-.y.-.f.u.l.l. .a.b.s.o.l.u.t.e. .z.-.1.0. .f.l.e.x. .h.-.f.u.l.l. .p.x.-.2.0. .i.t.e.m.s.-.c.e.n.t.e.r. .n.o.-.u.n.d.e.r.l.i.n.e. .r.o.u.n.d.e.d.-.t.-.n.o.n.e. .t.o.p.-.0. .t.r.a.n.s.i.t.i.o.n.-.a.l.l. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.t.r.a.n.s.l.a.t.e.-.y.-.0. .f.o.c.u.s.-.r.i.n.g. .b.g.-.g.1. .t.e.x.t.-.g.7, button.f.i.x.e.d. .s.i.z.e.-.s.c.r.e.e.n. .i.n.s.e.t.-.0. .b.g.-.g.7. .g.l.o.b.a.l.-.l.g.:.h.i.d.d.e.n. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0. .z.-.1.0. .f.o.c.u.s.-.r.i.n.g. .h.i.d.d.e.n. .o.p.a.c.i.t.y.-.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e, button.f.i.x.e.d. .s.i.z.e.-.s.c.r.e.e.n. .i.n.s.e.t.-.0. .b.g.-.g.7. .g.l.o.b.a.l.-.l.g.:.h.i.d.d.e.n. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0. .z.-.1.0. .f.o.c.u.s.-.r.i.n.g. .h.i.d.d.e.n. .o.p.a.c.i.t.y.-.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e |
| base | 0,2 | div.f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.0. .w.-.f.u.l.l. .h.-.l.v.h. .b.g.-.b.1.0.0, h1.f.i.x.e.d. .i.n.s.e.t.-.x.-.0. .t.o.p.-.[.4.2...2.v.m.i.n.]. .t.a.l.l.-.p.h.o.n.e.:.t.o.p.-.[.5.4...5.v.m.i.n.]. .s.m.a.l.l.-.p.h.o.n.e.:.t.o.p.-.[.3.0...8.v.m.i.n.]. .m.o.b.i.l.e.-.l.a.n.d.s.c.a.p.e.:.t.o.p.-.[.2...8.v.m.i.n.]. .s.m.:.t.o.p.-.[.1.6...6.v.m.i.n.]. .x.s.-.t.a.l.l.-.r.e.s.p.o.n.s.i.v.e.:.t.o.p.-.[.2.2...4.v.m.i.n.]. .t.a.l.l.-.r.e.s.p.o.n.s.i.v.e.:.t.o.p.-.[.8...6.v.m.i.n.]. .m.d.:.t.o.p.-.[.1.2...6.v.m.i.n.]. .l.g.:.t.o.p.-.[.9...2.v.m.i.n.]. .z.-.0. .f.l.e.x. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .m.-.0. .[.-.-.h.e.r.o.-.r.i.n.g.-.r.a.d.i.u.s.:.3.7.v.m.i.n.], div.s.e.c.t.i.o.n.-.b.a.c.k.g.r.o.u.n.d.-.p.a.r.a.l.l.a.x. .s.t.i.c.k.y. .w.-.f.u.l.l. .o.v.e.r.f.l.o.w.-.c.l.i.p. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .z.-.0 |

## SVG Icons

**2 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| sm | 1 |
| xl | 1 |

**Icon colors:** `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Inter-Variable | self-hosted | 400, normal | normal |
| National2 | self-hosted | 400 | normal |
| ShopifyInter | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 42 | objectFit: cover, borderRadius: 0px, shape: square |
| hero | 22 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 21 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 3 | objectFit: contain, borderRadius: 0px, shape: square |

**Aspect ratios:** 4:3 (45x), 3:2 (22x), 16:9 (12x), 1:1 (9x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `1ms` | 1 |
| `xs` | `84ms` | 84 |
| `sm` | `159ms` | 159 |
| `md` | `252ms` | 252 |
| `lg` | `405ms` | 405 |
| `xl` | `1s` | 1000 |

### Easing Families

- **ease-in-out** (2 uses) — `ease`
- **custom** (147 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-out** (262 uses) — `cubic-bezier(0.33, 1, 0.68, 1)`, `cubic-bezier(0, 0, 0.2, 1)`, `cubic-bezier(0.16, 1, 0.3, 1)`
- **steps** (204 uses) — `steps(1)`
- **linear** (242 uses) — `linear`

## Component Anatomy

### button — 27 instances

**Slots:** label
**Variants:** outline
**Sizes:** sm · lg · small

| variant | count | sample label |
|---|---|---|
| outline | 22 | A
g
e
n
t
i
c
S
i
d
e
k
i
c
k
O
n
l
i
n
 |
| default | 5 | Editions |

### card — 15 instances

**Sizes:** md

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **back** (10)
- **search** (2)
- **get** (2)
- **add** (2)
- **editions** (1)
- **clear** (1)
- **a** (1)
- **custom** (1)

### Button Copy Patterns

- "back to navigation" (10×)
- "search" (2×)
- "editions" (1×)
- "clear" (1×)
- "a
g
e
n
t
i
c
s
i
d
e
k
i
c
k
o
n
l
i
n
e
r
e
t
a
i
l
m
a
r
k
e
t
i
n
g
o
p
e
r
a
t
i
o
n
s
s
h
o
p
 
a
p
p
p
a
y
m
e
n
t
s
f
i
n
a
n
c
e
d
e
v
e
l
o
p
e
r" (1×)
- "get shopify inbox" (1×)
- "get the everywhere cap" (1×)
- "add product" (1×)
- "custom discount" (1×)
- "add customer" (1×)

### Sample Headings

> Shopify Editions
Spring ’26
> Shopify Editions
Spring ’26
> E
v
e
r
y
w
h
e
r
e
E
v
e
r
y
w
h
e
r
e
E
v
e
r
y
w
h
e
r
e
> Agentic
> Your products optimized for AI
> Product data structured for agents
> Checkout on more surfaces
> E
v
e
r
y
w
h
e
r
e
E
v
e
r
y
w
h
e
r
e
E
v
e
r
y
w
h
e
r
e
> Agentic
> Your products optimized for AI

## Page Intent

**Type:** `blog-post` (confidence 0.23)
**Description:** Sell face to face, online, in social channels, and AI chats with 150+ updates to Shopify. The only platform you need to sell everywhere. 

Alternates: landing (0.3)

## Section Roles

Reading order (top→bottom): testimonials → hero → pricing → pricing → testimonials → testimonials → feature-grid → feature-grid → testimonials → testimonials → nav → nav → nav → nav → nav → testimonials → testimonials → comparison → comparison → feature-grid → feature-grid → feature-grid → feature-grid → pricing-table → pricing-table → content → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | Shopify Editions
Spring ’26 | 0.4 |
| 1 | nav | Shopify Editions
Spring ’26 | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | nav | — | 0.9 |
| 4 | testimonials | E
v
e
r
y
w
h
e
r
e
E
v
e
r
y
w
h
e
r
e
E
v
e
r
y
w
h
e
r
e | 0.4 |
| 5 | hero | E
v
e
r
y
w
h
e
r
e
E
v
e
r
y
w
h
e
r
e
E
v
e
r
y
w
h
e
r
e | 0.85 |
| 6 | nav | — | 0.9 |
| 7 | pricing | Agentic | 0.4 |
| 8 | pricing | Your products optimized for AI | 0.4 |
| 9 | testimonials | Sidekick | 0.4 |
| 10 | testimonials | Sidekick works with your apps | 0.4 |
| 11 | feature-grid | Online | 0.8 |
| 12 | feature-grid | Your AI sales associate | 0.8 |
| 13 | testimonials | Retail | 0.4 |
| 14 | testimonials | Our fastest-ever POS | 0.4 |
| 15 | testimonials | Marketing | 0.4 |
| 16 | testimonials | Introducing Campaign Autopilot | 0.4 |
| 17 | comparison | Operations | 0.7 |
| 18 | comparison | Plugins | 0.7 |
| 19 | feature-grid | Shop app | 0.8 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.023 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 18px |
| backdrop-filter in use | no |
| Gradients | 4 |

## Imagery Style

**Label:** `photography` (confidence 0.176)
**Counts:** total 88, svg 0, icon 9, screenshot-like 0, photo-like 31
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.354)

Evidence:
- tailwind-like class density 39%

## Component Screenshots

15 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 92 × 34 | `screenshots/button-default-0.png` |
| button--default | 1 | 85 × 34 | `screenshots/button-default-1.png` |
| button--default | 2 | 126 × 45 | `screenshots/button-default-2.png` |
| input--outline | 0 | 480 × 46 | `screenshots/input-outline-0.png` |
| button--default--lg | 0 | 32 × 32 | `screenshots/button-default-lg-0.png` |
| button--outline | 0 | 1200 × 675 | `screenshots/button-outline-0.png` |
| button--outline | 1 | 1200 × 675 | `screenshots/button-outline-1.png` |
| button--outline | 2 | 379 × 284 | `screenshots/button-outline-2.png` |
| card--default--md | 0 | 1200 × 69 | `screenshots/card-default-md-0.png` |
| card--default--md | 1 | 1200 × 165 | `screenshots/card-default-md-1.png` |
| card--default--md | 2 | 1200 × 394 | `screenshots/card-default-md-2.png` |
| button--outline--small | 0 | 120 × 23 | `screenshots/button-outline-small-0.png` |
| button--outline--lg | 0 | 90 × 12 | `screenshots/button-outline-lg-0.png` |
| button--outline--lg | 1 | 120 × 12 | `screenshots/button-outline-lg-1.png` |
| button--outline--lg | 2 | 101 × 12 | `screenshots/button-outline-lg-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `ShopifyInter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
