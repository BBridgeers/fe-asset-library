# Design Language: Icebug Webshop – Largest selection of Icebug shoes | Webshop

> Extracted from `https://www.icebug.com/en-GB?ref=minimal.gallery` on July 5, 2026
> 1587 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#262626` | hsl(0, 0%, 15%) | 2355 |
| `#ffffff` | hsl(0, 0%, 100%) | 540 |
| `#ececec` | hsl(0, 0%, 93%) | 64 |
| `#808080` | hsl(0, 0%, 50%) | 58 |
| `#444444` | hsl(0, 0%, 27%) | 8 |
| `#000000` | hsl(0, 0%, 0%) | 3 |
| `#cecece` | hsl(0, 0%, 81%) | 1 |
| `#f6f6f6` | hsl(0, 0%, 96%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#000000`, `#ececec`, `#262626`, `#3c4c3d`

### Text Colors

Text color palette: `#262626`, `#ffffff`, `#444444`, `#000000`, `#3c4c3d`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#262626` | text, border, background | 2355 |
| `#ffffff` | background, text, border | 540 |
| `#ececec` | background, border | 64 |
| `#808080` | border | 58 |
| `#444444` | text, border, background | 8 |
| `#000000` | background, text, border | 3 |
| `#cecece` | background | 1 |
| `#f6f6f6` | background | 1 |

## Typography

### Font Families

- **suisseIntlMono** — used for all (1188 elements)
- **suisseIntlMedium** — used for all (194 elements)
- **Times New Roman** — used for body (141 elements)
- **suisseIntlRegular** — used for body (54 elements)
- **suisseIntlSemiBold** — used for all (10 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 88px | 5.5rem | 400 | 79.2px | -1.76px | h1, h2 |
| 64px | 4rem | 400 | 67.2px | -1.28px | p |
| 28px | 1.75rem | 500 | 33.6px | -0.28px | h3, p |
| 15px | 0.9375rem | 400 | normal | -0.13px | div, button, h3, table |
| 13.5px | 0.8438rem | 400 | normal | -0.13px | tr, td |
| 13px | 0.8125rem | 400 | 19.5px | -0.13px | body, div, style, p |
| 12.15px | 0.7594rem | 400 | normal | -0.13px | a, span |
| 12px | 0.75rem | 400 | normal | -0.13px | div, input, button, a |
| 10.5px | 0.6563rem | 400 | normal | -0.13px | span |
| 10px | 0.625rem | 400 | normal | normal | html, head, meta, link |
| 9.45px | 0.5906rem | 400 | normal | -0.13px | a |

### Heading Scale

```css
h1 { font-size: 88px; font-weight: 400; line-height: 79.2px; }
h3 { font-size: 28px; font-weight: 500; line-height: 33.6px; }
h3 { font-size: 15px; font-weight: 400; line-height: normal; }
h2 { font-size: 12px; font-weight: 400; line-height: normal; }
```

### Body Text

```css
body { font-size: 15px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (1321x), `500` (197x), `700` (65x), `600` (4x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-10 | 10px | 0.625rem |
| spacing-14 | 14px | 0.875rem |
| spacing-19 | 19px | 1.1875rem |
| spacing-24 | 24px | 1.5rem |
| spacing-30 | 30px | 1.875rem |
| spacing-36 | 36px | 2.25rem |
| spacing-40 | 40px | 2.5rem |
| spacing-43 | 43px | 2.6875rem |
| spacing-46 | 46px | 2.875rem |
| spacing-56 | 56px | 3.5rem |
| spacing-59 | 59px | 3.6875rem |
| spacing-71 | 71px | 4.4375rem |
| spacing-99 | 99px | 6.1875rem |
| spacing-180 | 180px | 11.25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 5px | 2 |
| full | 999px | 2 |

## Box Shadows

**lg** — blur: 20px
```css
box-shadow: rgba(0, 0, 0, 0.12) 0px 5px 20px 0px;
```

## CSS Custom Properties

### Colors

```css
--color-black-rgb: 38, 38, 38;
--color-gray-text-rgb: 136, 136, 136;
--color-white-rgb: 256, 256, 256;
--color-error-rgb: 204, 102, 119;
--color-success-rgb: 51, 172, 107;
--color-pending-rgb: 231, 142, 70;
--color-border-rgb: 236, 236, 236;
--color-border-dark-rgb: 219, 219, 219;
--color-focused-rgb: 0, 128, 255;
--color-green-rgb: 60, 76, 61;
--color-dark-green-rgb: 60, 76, 61;
--color-blue-rgb: 112, 129, 138;
--color-orange-rgb: 207, 122, 82;
--color-accessible-gray-rgb: 100, 100, 100;
--color-placeholder-rgb: 136, 136, 136;
--color-gray-disabled-rgb: 171, 171, 171;
--color-gray: rgba(var(--color-black-rgb), .08);
--color-gray-text: rgb(var(--color-gray-text-rgb));
--color-black: rgb(var(--color-black-rgb));
--color-black-hover: rgba(var(--color-black-rgb), .9);
--color-white: rgb(var(--color-white-rgb));
--color-border: rgb(var(--color-border-rgb));
--color-border-dark: rgb(var(--color-border-dark-rgb));
--color-error: rgb(var(--color-error-rgb));
--color-pending: rgb(var(--color-pending-rgb));
--color-success: rgb(var(--color-success-rgb));
--color-focused: rgb(var(--color-focused-rgb));
--color-green: rgb(var(--color-green-rgb));
--color-dark-green: rgb(var(--color-dark-green-rgb));
--color-blue: rgb(var(--color-blue-rgb));
--color-image-bg: var(--color-border);
--color-backdrop: rgba(var(--color-black-rgb), .5);
--color-orange: rgb(var(--color-orange-rgb));
--color-accessible-gray: rgb(var(--color-accessible-gray-rgb));
--color-placeholder: rgb(var(--color-placeholder-rgb));
--color-gray-disabled: rgb(var(--color-gray-disabled-rgb));
--border-radius: .2rem;
--main-color: #2C622C;
--link-color: #234923;
--text-color: #222;
--hover-color: #234923;
--decline-color: #f6f6f6;
```

### Spacing

```css
--site-padding: 2.4rem;
--control-padding-y: 1.2rem;
--control-padding-x: 1.6rem;
--grid-column-gap: 2.4rem;
--page-top-margin: 19.2rem;
--page-module-gap: 18rem;
```

### Typography

```css
--decline-text: #000;
--font-mono: "suisseIntlMono", "suisseIntlMono Fallback", system-ui, sans-serif;
--font-sans-semi-bold: "suisseIntlSemiBold", "suisseIntlSemiBold Fallback", system-ui, sans-serif;
--font-sans-medium: "suisseIntlMedium", "suisseIntlMedium Fallback", system-ui, sans-serif;
--font-sans-regular: "suisseIntlRegular", "suisseIntlRegular Fallback", system-ui, sans-serif;
```

### Other

```css
--sw: 1;
--header-height: 5.2rem;
--modal-width: calc(100vw / 3);
--dialog-max-width: calc(((100vw + 4.5 * var(--site-padding)) * 5 / 16));
--input-height: 5.2rem;
--input-height-small: 4.2rem;
--site-banner-height: 3.2rem;
--button-height-small: 3.2rem;
--button-height-medium: 4.8rem;
--button-height-large: 6rem;
--accordion-item-height: 5rem;
--safe-area-inset-top: env(safe-area-inset-top);
--safe-area-inset-right: env(safe-area-inset-right);
--safe-area-inset-bottom: env(safe-area-inset-bottom);
--safe-area-inset-left: env(safe-area-inset-left);
--grid-column-width-8: calc((100vw - var(--site-padding) * 9) / 8);
--grid-column-width-16: calc((100vw - var(--site-padding) * 17) / 16);
--offset-xxs: -.1rem;
--offset-xs: -.3rem;
--offset-s: -.5rem;
--offset-m: -.8rem;
--offset-l: -1.2rem;
--header-scroll-offset: 200;
--ratio-product: .66;
--ratio-product-page: .66;
--ratio-list-product: .606;
--ratio-landscape: .5625;
--ratio-portrait: .75;
--ratio-square: 1;
--ratio-highlight: 1.25;
--ratio-highlight-portrait: 1.5;
--ratio-16-9: .5625;
--aspect-ratio-1-1: 1/1;
--aspect-ratio-3-2: 3/2;
--aspect-ratio-4-3: 4/3;
--aspect-ratio-5-4: 5/4;
--aspect-ratio-16-9: 16/9;
--aspect-ratio-4-5: 4/5;
--header-z-index: 9;
--dialog-z-index: 12;
--backdrop-z-index: 11;
--backdrop-subnav-z-index: 7;
--easeOutQuart: cubic-bezier(.165, .84, .44, 1);
--underline-offset: .3em;
--placeholder-display: none;
--opacity: .35;
--decline-hover: #dddddd;
--footer-background: #f6f6f6;
```

### Dependencies

```css
--dialog-max-width: --site-padding;
--grid-column-width-8: --site-padding;
--grid-column-width-16: --site-padding;
--color-gray: --color-black-rgb;
--color-gray-text: --color-gray-text-rgb;
--color-black: --color-black-rgb;
--color-black-hover: --color-black-rgb;
--color-white: --color-white-rgb;
--color-border: --color-border-rgb;
--color-border-dark: --color-border-dark-rgb;
--color-error: --color-error-rgb;
--color-pending: --color-pending-rgb;
--color-success: --color-success-rgb;
--color-focused: --color-focused-rgb;
--color-green: --color-green-rgb;
--color-dark-green: --color-dark-green-rgb;
--color-blue: --color-blue-rgb;
--color-image-bg: --color-border;
--color-backdrop: --color-black-rgb;
--color-orange: --color-orange-rgb;
--color-accessible-gray: --color-accessible-gray-rgb;
--color-placeholder: --color-placeholder-rgb;
--color-gray-disabled: --color-gray-disabled-rgb;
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
| xs | 350px | max-width |
| sm | 450px | max-width |
| sm | 576px | max-width |
| md | 767px | max-width |
| md | 768px | min-width |
| lg | 1023px | max-width |
| lg | 1024px | max-width |
| lg | 1025px | min-width |
| xl | 1280px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.2s`, `0.1s`, `0.4s`, `0.12s`

### Common Transitions

```css
transition: all;
transition: 0.3s ease-in-out;
transition: 0.3s;
transition: background-color 0.2s;
transition: opacity 0.1s, transform 0.2s cubic-bezier(0.165, 0.84, 0.44, 1);
transition: fill 0.2s ease-out;
transition: opacity 0.1s, transform 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
transition: opacity 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
transition: opacity 0.1s ease-out;
transition: opacity 0.2s ease-out;
```

### Keyframe Animations

**Accordion-module-scss-module__iVA7lq__slideDown**
```css
@keyframes Accordion-module-scss-module__iVA7lq__slideDown {
  0% { height: 0px; }
  100% { height: var(--radix-accordion-content-height); }
}
```

**Accordion-module-scss-module__iVA7lq__slideUp**
```css
@keyframes Accordion-module-scss-module__iVA7lq__slideUp {
  0% { height: var(--radix-accordion-content-height); }
  100% { height: 0px; }
}
```

**RevalidateButton-module-scss-module__60kdnq__spin**
```css
@keyframes RevalidateButton-module-scss-module__60kdnq__spin {
  100% { transform: rotate(360deg); }
}
```

**ShoeFinderMediaBackground-module-scss-module__NGz55q__fadeIn**
```css
@keyframes ShoeFinderMediaBackground-module-scss-module__NGz55q__fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**scroll**
```css
@keyframes scroll {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-100%); }
}
```

**ci-bounce**
```css
@keyframes ci-bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0px); }
  40% { transform: translateY(-30px); }
  60% { transform: translateY(-20px); }
}
```

**ci-bounce**
```css
@keyframes ci-bounce {
  0%, 20%, 50%, 80%, 100% {  }
  40% { transform: translateY(-30px); }
  60% { transform: translateY(-20px); }
}
```

**imboxFadeUp**
```css
@keyframes imboxFadeUp {
  0% { opacity: 0; transform: translateY(50px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**imboxFadeUp**
```css
@keyframes imboxFadeUp {
  0% { opacity: 0; transform: translateY(50px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**imboxFadeDown**
```css
@keyframes imboxFadeDown {
  0% { opacity: 1; transform: translateY(0px); }
  100% { opacity: 0; transform: translateY(20px); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (36 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(38, 38, 38);
  font-size: 12px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (368 instances)

```css
.card {
  background-color: rgb(236, 236, 236);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (2 instances)

```css
.input {
  color: rgb(38, 38, 38);
  border-color: rgb(38, 38, 38);
  border-radius: 0px;
  font-size: 12px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (122 instances)

```css
.link {
  color: rgb(38, 38, 38);
  font-size: 13px;
  font-weight: 400;
}
```

### Navigation (26 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(38, 38, 38);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (29 instances)

```css
.foote {
  background-color: rgb(255, 255, 255);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 12px;
}
```

### Modals (7 instances)

```css
.modal {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 100%;
}
```

### Dropdowns (1 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
  padding-top: 0px;
}
```

### Tables (3 instances)

```css
.table {
  border-color: rgb(128, 128, 128);
  cell-style: [object Object];
}
```

### Badges (23 instances)

```css
.badge {
  color: rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Tabs (6 instances)

```css
.tab {
  color: rgb(38, 38, 38);
  font-size: 15px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(38, 38, 38);
  border-radius: 0px;
}
```

### Switches (8 instances)

```css
.switche {
  background-color: rgb(38, 38, 38);
  border-radius: 0px;
  border-color: rgb(38, 38, 38);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 23 instances, 4 variants

**Variant 1** (10 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(38, 38, 38);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(38, 38, 38);
  font-size: 15px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(38, 38, 38);
  padding: 19px 24px 19px 24px;
  border-radius: 0px;
  border: 1px solid rgb(38, 38, 38);
  font-size: 15px;
  font-weight: 400;
```

**Variant 3** (1 instance)

```css
  background: rgb(38, 38, 38);
  color: rgb(255, 255, 255);
  padding: 20px 24px 20px 24px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 15px;
  font-weight: 400;
```

**Variant 4** (11 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(38, 38, 38);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(38, 38, 38);
  font-size: 15px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(38, 38, 38);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(38, 38, 38);
  font-size: 15px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 13px;
  font-weight: 400;
```

### Button — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(60, 76, 61);
  padding: 0px 12px 0px 12px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 400;
```

## Layout System

**7 grid containers** and **292 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 55% | 0px |
| 918px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 16-column | 6x |
| 8-column | 1x |

### Grid Templates

```css
grid-template-columns: 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px;
gap: normal 24px;
grid-template-columns: 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px;
gap: normal 24px;
grid-template-columns: 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px;
gap: 24px;
grid-template-columns: 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px;
gap: 24px;
grid-template-columns: 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px 54.5px;
gap: 24px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 127x |
| column/wrap | 3x |
| row/nowrap | 156x |
| row/wrap | 4x |
| column-reverse/nowrap | 2x |

**Gap values:** `10px`, `12px`, `14px`, `15px`, `16px`, `180px`, `1px`, `21px`, `22px`, `24px`, `30px`, `44px`, `4px`, `5px`, `6px`, `normal 24px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | Yes | 0 | Yes | 812px |
| tablet (768px) | 12px | Yes | 0 | Yes | 1024px |
| desktop (1280px) | 13px | Yes | 16 | Yes | 800px |
| wide (1920px) | 13.2378px | Yes | 16 | Yes | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Body font size: `12px` → `13px`
- H1 size: `44px` → `88px`
- Max grid columns: `0` → `16`
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Body font size: `13px` → `13.2378px`
- H1 size: `88px` → `89.6098px`
- Page height: `800px` → `1080px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 6 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#262626` | 15.13:1 | AAA |
| `#262626` | `#ffffff` | 15.13:1 | AAA |
| `#000000` | `#f6f6f6` | 19.43:1 | AAA |

## Design System Score

**Overall: 80/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 50/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 5 font families — consider limiting to 2 (heading + body)
- 286 !important rules — prefer specificity over overrides
- 86% of CSS is unused — consider purging
- 5703 duplicate CSS declarations

## Z-Index Map

**12 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,2147483647 | div, div.c.o.i.-.b.a.n.n.e.r._._.p.a.g.e.-.f.o.o.t.e.r, div.c.o.i.-.b.a.n.n.e.r._._.p.a.g.e.-.f.o.o.t.e.r |
| dropdown | 100,100 | div.N.a.v.O.v.e.r.l.a.y.-.m.o.d.u.l.e.-.s.c.s.s.-.m.o.d.u.l.e._._.k.2.T.8.S.q._._.o.v.e.r.l.a.y |
| sticky | 10,11 | div, div.i.m.b.o.x.-.f.r.a.m.e, button.B.a.c.k.d.r.o.p.-.m.o.d.u.l.e.-.s.c.s.s.-.m.o.d.u.l.e._._.v.f.Y.v.0.G._._.b.a.c.k.d.r.o.p |
| base | 0,9 | div.V.i.d.e.o.-.m.o.d.u.l.e.-.s.c.s.s.-.m.o.d.u.l.e._._.4.d.V.K.a.W._._.c.o.n.t.a.i.n.e.r. .V.i.d.e.o.-.m.o.d.u.l.e.-.s.c.s.s.-.m.o.d.u.l.e._._.4.d.V.K.a.W._._.f.i.l.l, div.V.i.d.e.o.-.m.o.d.u.l.e.-.s.c.s.s.-.m.o.d.u.l.e._._.4.d.V.K.a.W._._.c.o.n.t.a.i.n.e.r. .V.i.d.e.o.-.m.o.d.u.l.e.-.s.c.s.s.-.m.o.d.u.l.e._._.4.d.V.K.a.W._._.f.i.l.l, div.V.i.d.e.o.-.m.o.d.u.l.e.-.s.c.s.s.-.m.o.d.u.l.e._._.4.d.V.K.a.W._._.c.o.n.t.a.i.n.e.r. .V.i.d.e.o.-.m.o.d.u.l.e.-.s.c.s.s.-.m.o.d.u.l.e._._.4.d.V.K.a.W._._.f.i.l.l |

**Issues:**
- [object Object]

## SVG Icons

**6 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| sm | 1 |
| xl | 5 |

**Icon colors:** `rgb(0, 0, 0)`, `currentColor`, `var(--color-white)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| suisseIntlRegular | self-hosted | 450 | normal |
| suisseIntlMedium | self-hosted | 500 | normal |
| suisseIntlSemiBold | self-hosted | 600 | normal |
| suisseIntlMono | self-hosted | 400 | normal |
| Suisse | self-hosted | 400, 600 | normal |
| SuisseIntl Medium | self-hosted | 500 | normal |
| SuisseMono | self-hosted | 400 | normal |
| SuisseWorks_Bold | self-hosted | 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 93 | objectFit: contain, borderRadius: 0px, shape: square |
| thumbnail | 10 | objectFit: cover, borderRadius: 0px, shape: square |
| hero | 3 | objectFit: cover, borderRadius: 0px, shape: square |
| gallery | 2 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (93x), 3:4 (9x), 16:9 (4x), 3:2 (1x), 2:1 (1x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |

### Easing Families

- **ease-in-out** (30 uses) — `ease`
- **ease-out** (3 uses) — `cubic-bezier(0.165, 0.84, 0.44, 1)`
- **linear** (4 uses) — `linear`

## Component Anatomy

### button — 31 instances

**Slots:** label

## Brand Voice

**Tone:** neutral · **Pronoun:** we→you · **Headings:** Title Case (tight)

### Top CTA Verbs

- **prev** (4)
- **next** (4)
- **strictly** (3)
- **hide** (1)
- **marketing** (1)
- **unclassified** (1)
- **accept** (1)
- **women** (1)

### Button Copy Patterns

- "prev" (4×)
- "next" (4×)
- "strictly necessary" (2×)
- "hide details" (1×)
- "marketing" (1×)
- "unclassified" (1×)
- "strictly necessary
accept all" (1×)
- "accept all" (1×)
- "women" (1×)
- "men" (1×)

### Sample Headings

> This website uses cookies
> Strictly necessary
> Marketing
> Unclassified
> Cookie Policy
> One Shoe for Every Summer Plan
> SPRING NEWS
> Run with a great traction
> TRAIL RUNNING SHOES
> SHOE FINDER

## Page Intent

**Type:** `legal` (confidence 0.26)
**Description:** Explore Icebug's innovative outdoor shoes designed for all terrains. Discover unmatched traction and durability for hiking, running, and more. Shop now!

Alternates: blog-post (0.35), landing (0.3)

## Section Roles

Reading order (top→bottom): faq → nav → nav → nav → content → hero → hero → nav → gallery → content → gallery → hero → gallery → content → pricing → gallery → content → testimonials → footer → nav → nav → nav → cta

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | faq | This website uses cookies | 0.85 |
| 1 | nav | — | 0.4 |
| 2 | nav | — | 0.4 |
| 3 | nav | — | 0.4 |
| 4 | nav | — | 0.9 |
| 5 | content | One Shoe for Every Summer Plan | 0.3 |
| 6 | hero | One Shoe for Every Summer Plan | 0.85 |
| 7 | hero | One Shoe for Every Summer Plan | 0.85 |
| 8 | gallery | SPRING NEWS | 0.7 |
| 9 | content | — | 0.3 |
| 10 | gallery | — | 0.7 |
| 11 | hero | Run with a great traction | 0.4 |
| 12 | gallery | TRAIL RUNNING SHOES | 0.7 |
| 13 | content | SHOE FINDER | 0.3 |
| 14 | pricing | ROVER 2 MID RB9X GTX | 0.4 |
| 15 | gallery | HIKING SHOES | 0.7 |
| 16 | content | OUR PROMISE TO YOU | 0.3 |
| 17 | testimonials | WE’RE IN IT FOR THE LONG RUN. AND SO IS OUR GEAR. | 0.4 |
| 18 | footer | INFO | 0.95 |
| 19 | nav | INFO | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.435)
**Counts:** total 108, svg 0, icon 0, screenshot-like 0, photo-like 92
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 118 × 20 | `screenshots/button-default-0.png` |
| button--default | 1 | 552 × 132 | `screenshots/button-default-1.png` |
| button--default | 2 | 552 × 60 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `suisseIntlMono` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
