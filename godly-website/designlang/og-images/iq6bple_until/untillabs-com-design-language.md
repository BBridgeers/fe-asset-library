# Design Language: until

> Extracted from `https://www.untillabs.com/` on July 5, 2026
> 1158 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#6c853b` | rgb(108, 133, 59) | hsl(80, 39%, 38%) | 9 |
| Secondary | `#ede5d6` | rgb(237, 229, 214) | hsl(39, 39%, 88%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#121212` | hsl(0, 0%, 7%) | 1521 |
| `#f7f3ec` | hsl(38, 41%, 95%) | 380 |
| `#000000` | hsl(0, 0%, 0%) | 260 |
| `#ffffff` | hsl(0, 0%, 100%) | 19 |
| `#bebebe` | hsl(0, 0%, 75%) | 8 |

### Background Colors

Used on large-area elements: `#f7f3ec`, `#ffffff`, `#121212`, `#121c0f`, `#ede5d6`

### Text Colors

Text color palette: `#000000`, `#121212`, `#f7f3ec`, `#6c853b`, `#bebebe`

### Gradients

```css
background-image: radial-gradient(50% 100% at 50% 100%, rgba(190, 190, 190, 0.3) 0%, rgba(190, 190, 190, 0) 100%), none;
```

```css
background-image: linear-gradient(45deg, rgba(255, 255, 255, 0.24) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.16) 100%);
```

```css
background-image: linear-gradient(rgba(247, 243, 236, 0.15) 0%, rgba(247, 243, 236, 0.5) 100%);
```

```css
background-image: linear-gradient(90deg, rgba(247, 243, 236, 0) 34.99%, rgba(247, 243, 236, 0.75) 100%);
```

```css
background-image: linear-gradient(90deg, rgb(203, 53, 15) 0%, rgb(244, 224, 153) 50%, rgb(171, 193, 227) 100%);
```

```css
background-image: linear-gradient(270deg, rgba(247, 243, 236, 0) 34.99%, rgba(247, 243, 236, 0.75) 100%);
```

```css
background-image: linear-gradient(to right in oklab, rgb(247, 243, 236) 0%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to left in oklab, rgb(247, 243, 236) 0%, rgba(0, 0, 0, 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#121212` | text, border, background | 1521 |
| `#f7f3ec` | background, text, border | 380 |
| `#000000` | text, border | 260 |
| `#ffffff` | background, border | 19 |
| `#6c853b` | text, border, background | 9 |
| `#bebebe` | text, border | 8 |
| `#ede5d6` | background | 1 |

## Typography

### Font Families

- **neueHaasText** — used for all (836 elements)
- **neueHaasDisplay** — used for all (183 elements)
- **Geist Mono** — used for body (56 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 66.88px | 4.18rem | 500 | 63.536px | -1.68px | h2, div |
| 56px | 3.5rem | 500 | 53.2px | -1.68px | span |
| 54.08px | 3.38rem | 500 | 54.08px | -1.352px | div, h3, h2 |
| 37.44px | 2.34rem | 500 | 35.568px | -1.68px | h2, h3 |
| 32px | 2rem | 500 | 32px | -0.48px | a, h3, span |
| 24px | 1.5rem | 500 | 24px | -0.24px | h3 |
| 20px | 1.25rem | 400 | 24px | -0.4px | p |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 14px | 0.875rem | 400 | 14px | -0.1225px | a, span, p, time |
| 13.76px | 0.86rem | 400 | 13.76px | 0.1376px | div, img, span |
| 12px | 0.75rem | 500 | 16.8px | 0.6px | span |

### Heading Scale

```css
h2 { font-size: 66.88px; font-weight: 500; line-height: 63.536px; }
h3 { font-size: 54.08px; font-weight: 500; line-height: 54.08px; }
h2 { font-size: 37.44px; font-weight: 500; line-height: 35.568px; }
h3 { font-size: 32px; font-weight: 500; line-height: 32px; }
h3 { font-size: 24px; font-weight: 500; line-height: 24px; }
h2 { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (966x), `500` (192x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-122 | 122px | 7.625rem |
| spacing-226 | 226px | 14.125rem |
| spacing-371 | 371px | 23.1875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 6px | 4 |
| xl | 18px | 4 |
| xl | 24px | 104 |
| full | 32px | 48 |
| full | 50px | 4 |
| full | 64px | 9 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(255, 255, 255, 0.1) 0px -1px 2px 0px inset, rgba(255, 255, 255, 0.1) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.1) 0px 0px 2px 0px, rgba(0, 0, 0, 0.05) 0px 3px 17px 0px;
```

**xs (inset)** — blur: 1.773px
```css
box-shadow: rgba(255, 255, 255, 0.1) 0px 0.887px 1.773px 0px inset, rgba(255, 255, 255, 0.1) 0px -0.887px 1.773px 0px inset;
```

**xl (inset)** — blur: 30px
```css
box-shadow: rgba(0, 0, 0, 0.043) 0px 7.5px 30px 0px, rgba(255, 255, 255, 0.3) 0px 1px 1px 0px inset;
```

## CSS Custom Properties

### Colors

```css
--leva-colors-highlight3: #fefefe;
--tw-ring-shadow: 0 0 #0000;
--leva-borderWidths-active: 1px;
--color-orange-dark: #a32506;
--color-blue-dark: #183b71;
--leva-colors-elevation2: #181c20;
--tw-inset-ring-shadow: 0 0 #0000;
--color-yellow-light: #f4e099;
--color-gray-300: lab(85.1236% -.612259 -3.7138);
--leva-colors-accent2: #007bff;
--color-gray-500: lab(47.7841% -.393182 -10.0268);
--color-gray-50: lab(98.2596% -.247031 -.706708);
--color-orange: #cb350f;
--tw-ring-offset-color: #fff;
--color-white: #fff;
--color-green-dark: #293423;
--leva-borderWidths-hover: 1px;
--leva-colors-highlight1: #535760;
--color-background: #f7f3ec;
--tw-ring-offset-width: 0px;
--leva-colors-toolTipBackground: #fefefe;
--color-orange-light: #ff6a44;
--leva-colors-toolTipText: #181c20;
--color-green: #465724;
--color-light-grey: #bebebe;
--color-blue: #5880bd;
--color-blue-light: #abc1e3;
--color-pink-light: #f2c2e6;
--tw-ring-offset-shadow: 0 0 #0000;
--leva-colors-elevation1: #292d39;
--leva-colors-folderTextColor: #fefefe;
--leva-colors-accent1: #0066dc;
--color-off-white: #f7f3ec;
--color-pink-dark: #a55592;
--leva-colors-folderWidgetColor: #8c92a4;
--color-yellow: #f2d159;
--leva-colors-highlight2: #8c92a4;
--leva-sizes-colorPickerWidth: 160px;
--color-dark-grey: #1f1f1f;
--color-gray-600: lab(35.6337% -1.58697 -10.8425);
--color-blue-600: lab(44.0605% 29.0279 -86.0352);
--leva-colors-elevation3: #373c4b;
--tw-border-style: solid;
--color-red-600: lab(48.4493% 77.4328 61.5452);
--color-gray-200: lab(91.6229% -.159115 -2.26791);
--color-yellow-dark: #b29733;
--leva-borderWidths-root: 0px;
--color-black: #000;
--leva-borderWidths-focus: 1px;
--leva-colors-vivid1: #ffcc00;
--leva-colors-accent3: #3c93ff;
--leva-sizes-colorPickerHeight: 100px;
--color-green-light: #6c853b;
--leva-borderWidths-input: 1px;
--color-pink: #cf9cc3;
--leva-borderWidths-folder: 1px;
--color-off-black: #121212;
```

### Spacing

```css
--leva-sizes-checkboxSize: 16px;
--leva-sizes-joystickHeight: 100px;
--leva-space-colGap: 7px;
--leva-sizes-rootWidth: 280px;
--leva-sizes-joystickWidth: 100px;
--tw-space-x-reverse: 0;
--leva-space-sm: 6px;
--leva-sizes-imagePreviewWidth: 160px;
--leva-sizes-monitorHeight: 60px;
--leva-space-xs: 3px;
--leva-sizes-controlWidth: 160px;
--leva-sizes-imagePreviewHeight: 100px;
--leva-fontSizes-root: 11px;
--leva-space-md: 10px;
--spacing: .25rem;
--leva-sizes-scrubberWidth: 8px;
--leva-sizes-folderTitleHeight: 20px;
--leva-sizes-titleBarHeight: 39px;
--leva-sizes-scrubberHeight: 16px;
--leva-sizes-rowHeight: 24px;
--leva-fontSizes-toolTip: 11px;
--tw-space-y-reverse: 0;
--leva-space-rowGap: 7px;
--leva-sizes-numberInputMinWidth: 38px;
```

### Typography

```css
--text-d1-value: clamp(6rem,5.2rem + 3.4vw,8.75rem);
--text-d2-value: clamp(4.5rem,3.9rem + 2.1vw,6rem);
--text-h1-value: clamp(3.5rem,2.9rem + 1.6vw,4.5rem);
--text-h2-value: clamp(2.5rem,2.1rem + 1.6vw,3.5rem);
--text-h3-value: clamp(2rem,1.7rem + .8vw,2.5rem);
--text-h4-value: clamp(1.5rem,1.2rem + 1.3vw,2rem);
--text-h5-value: clamp(1.25rem,1.1rem + .6vw,1.5rem);
--text-h6-value: clamp(1rem,.9rem + .4vw,1.25rem);
--text-p-value: 1rem;
--text-p-small-value: .875rem;
--text-small-value: clamp(.75rem,.7rem + .2vw,.875rem);
--text-smaller-value: .75rem;
--tracking-tight: -.025em;
--leva-fontWeights-folder: normal;
--text-2xl: 1.5rem;
--text-lg: 1.125rem;
--current-text: #121212;
--leading-normal: 1.5;
--text-base--line-height: calc(1.5/1);
--tracking-wider: .05em;
--font-mono: ;
--leva-fontWeights-button: normal;
--text-lg--line-height: calc(1.75/1.125);
--font-weight-bold: 700;
--default-font-family: ;
--text-xs--line-height: calc(1/.75);
--leva-fontWeights-label: normal;
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--text-2xl--line-height: calc(2/1.5);
--leva-fonts-mono: ui-monospace, SFMono-Regular, Menlo, 'Roboto Mono', monospace;
--tracking-wide: .025em;
--text-xl--line-height: calc(1.75/1.25);
--font-weight-semibold: 600;
--text-sm: .875rem;
--tracking-normal: 0em;
--text-sm--line-height: calc(1.25/.875);
--text-xs: .75rem;
--font-weight-medium: 500;
--font-weight-normal: 400;
--font-display: ;
--leva-fonts-sans: system-ui, sans-serif;
--tw-text-shadow-alpha: 100%;
--text-base: 1rem;
--default-mono-font-family: ;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--drop-shadow-2xl: 0 25px 25px #00000026;
--leva-shadows-level2: 0 4px 14px #00000033;
--leva-shadows-level1: 0 0 9px 0 #00000088;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius-4xl: 2rem;
--radius-sm: .25rem;
--radius-2xl: 1rem;
--radius-md: .375rem;
--radius-lg: .5rem;
--radius-3xl: 1.5rem;
--radius-xl: .75rem;
```

### Other

```css
--aspect-video: 16/9;
--tw-animation-delay: 0s;
--ease-in: cubic-bezier(.4,0,1,1);
--tw-animation-direction: normal;
--tw-enter-scale: 1;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-exit-rotate: 0;
--tw-scale-z: 1;
--blur-2xl: 40px;
--tw-exit-translate-y: 0;
--tw-gradient-via-position: 50%;
--ease-until: cubic-bezier(.4,.25,.2,1);
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--tw-gradient-from-position: 0%;
--ease-in-out: cubic-bezier(.4,0,.2,1);
--leva-radii-sm: 3px;
--leva-radii-lg: 10px;
--default-transition-timing-function: cubic-bezier(.4,0,.2,1);
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--tw-animation-fill-mode: none;
--tw-exit-blur: 0;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--leva-radii-xs: 2px;
--tw-exit-translate-x: 0;
--tw-translate-y: 0;
--blur-xs: 4px;
--ease-out: cubic-bezier(0,0,.2,1);
--animate-spin: spin 1s linear infinite;
--container-4xl: 56rem;
--tw-enter-translate-x: 0;
--duration-until: .382s;
--tw-content: "";
--current-background: #f7f3ec;
--container-2xl: 42rem;
--tw-exit-scale: 1;
--tw-translate-x: 0;
--tw-enter-rotate: 0;
--tw-scale-x: 1;
--tw-enter-translate-y: 0;
--tw-enter-blur: 0;
--tw-enter-opacity: 1;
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
| xs | 360px | max-width |
| sm | 480px | max-width |
| md | 767px | max-width |
| md | 768px | min-width |
| lg | 1024px | max-width |
| 1920px | 1920px | min-width |
| 1921px | 1921px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.382s`, `0.3s`, `0.15s`

### Common Transitions

```css
transition: all;
transition: color 0.382s cubic-bezier(0.4, 0.25, 0.2, 1), background-color 0.382s cubic-bezier(0.4, 0.25, 0.2, 1), border-color 0.382s cubic-bezier(0.4, 0.25, 0.2, 1), outline-color 0.382s cubic-bezier(0.4, 0.25, 0.2, 1), text-decoration-color 0.382s cubic-bezier(0.4, 0.25, 0.2, 1), fill 0.382s cubic-bezier(0.4, 0.25, 0.2, 1), stroke 0.382s cubic-bezier(0.4, 0.25, 0.2, 1), --tw-gradient-from 0.382s cubic-bezier(0.4, 0.25, 0.2, 1), --tw-gradient-via 0.382s cubic-bezier(0.4, 0.25, 0.2, 1), --tw-gradient-to 0.382s cubic-bezier(0.4, 0.25, 0.2, 1);
transition: 0.382s cubic-bezier(0.4, 0.25, 0.2, 1);
transition: transform 0.3s cubic-bezier(0, 0, 0.2, 1), translate 0.3s cubic-bezier(0, 0, 0.2, 1), scale 0.3s cubic-bezier(0, 0, 0.2, 1), rotate 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**hero-fade-in-animation**
```css
@keyframes hero-fade-in-animation {
  100% { opacity: 1; }
}
```

**underline-wave-right**
```css
@keyframes underline-wave-right {
  0% { transform-origin: 100% center; opacity: 1; transform: scaleX(1); }
  33% { transform-origin: 100% center; opacity: 1; transform: scaleX(1); }
  66% { transform-origin: 100% center; opacity: 0; transform: scaleX(0); }
  67% { transform-origin: 0px center; opacity: 0; transform: scaleX(0); }
  100% { transform-origin: 0px center; opacity: 1; transform: scaleX(1); }
}
```

**underline-wave-left**
```css
@keyframes underline-wave-left {
  0% { transform-origin: 0px center; opacity: 1; transform: scaleX(1); }
  33% { transform-origin: 0px center; opacity: 1; transform: scaleX(1); }
  66% { transform-origin: 0px center; opacity: 0; transform: scaleX(0); }
  67% { transform-origin: 100% center; opacity: 0; transform: scaleX(0); }
  100% { transform-origin: 100% center; opacity: 1; transform: scaleX(1); }
}
```

**marquee**
```css
@keyframes marquee {
  0% { transform: translate(0px); }
  100% { transform: translate(-100%); }
}
```

**marquee-reverse**
```css
@keyframes marquee-reverse {
  0% { transform: translate(-100%); }
  100% { transform: translate(0px); }
}
```

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**enter**
```css
@keyframes enter {
  0% { opacity: var(--tw-enter-opacity,1); transform: translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0)scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1))rotate(var(--tw-enter-rotate,0)); filter: blur(var(--tw-enter-blur,0)); }
}
```

**exit**
```css
@keyframes exit {
  100% { opacity: var(--tw-exit-opacity,1); transform: translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0)scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1))rotate(var(--tw-exit-rotate,0)); filter: blur(var(--tw-exit-blur,0)); }
}
```

**accordion-down**
```css
@keyframes accordion-down {
  0% { height: 0px; }
  100% { height: var(--radix-accordion-content-height,var(--bits-accordion-content-height,var(--reka-accordion-content-height,var(--kb-accordion-content-height,var(--ngp-accordion-content-height,auto))))); }
}
```

**accordion-up**
```css
@keyframes accordion-up {
  0% { height: var(--radix-accordion-content-height,var(--bits-accordion-content-height,var(--reka-accordion-content-height,var(--kb-accordion-content-height,var(--ngp-accordion-content-height,auto))))); }
  100% { height: 0px; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (7 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(18, 18, 18);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 64px;
}
```

### Cards (51 instances)

```css
.card {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.043) 0px 7.5px 30px 0px, rgba(255, 255, 255, 0.3) 0px 1px 1px 0px inset;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (83 instances)

```css
.link {
  color: rgb(18, 18, 18);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (2 instances)

```css
.navigatio {
  color: rgb(247, 243, 236);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (2 instances)

```css
.foote {
  background-color: rgb(247, 243, 236);
  color: rgb(18, 18, 18);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (2 instances)

```css
.modal {
  background-color: rgb(247, 243, 236);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (7 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(18, 18, 18);
  padding-top: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(247, 243, 236);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(247, 243, 236);
  font-size: 16px;
  font-weight: 400;
```

### Card — 48 instances, 1 variant

**Variant 1** (48 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(18, 18, 18);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(18, 18, 18);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**5 grid containers** and **338 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1080px | 16px |
| 100% | 0px |
| 553px | 0px |
| max-content | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 12-column | 3x |
| 13-column | 1x |
| 4-column | 1x |

### Grid Templates

```css
grid-template-columns: 104px 104px 104px 104px 104px 104px 104px 104px 104px 104px 104px 104px;
grid-template-columns: 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.344px;
grid-template-columns: 83.1562px 83.1562px 83.1562px 83.1562px 83.1562px 83.1562px 83.1562px 83.1562px 83.1562px 83.1562px 83.1562px 83.1562px;
gap: 0px 17px;
grid-template-columns: 76.375px 76.375px 76.375px 76.375px 76.375px 76.375px 76.375px 76.375px 76.375px 76.375px 76.375px 76.375px 76.375px;
gap: 16px;
grid-template-columns: 252.625px 252.625px 252.625px 252.625px;
gap: 32px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 191x |
| column/nowrap | 147x |

**Gap values:** `0px 17px`, `0px normal`, `10px`, `12px`, `16px`, `28px`, `32px`, `48px`, `48px normal`, `4px`, `8px`, `normal 32px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 13 | Yes | 32727px |
| tablet (768px) | 16px | No | 13 | Yes | 40968px |
| desktop (1280px) | 16px | Yes | 13 | No | 32265px |
| wide (1920px) | 16px | Yes | 14 | No | 42788px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `32727px` → `40968px`

**768px → 1280px** (tablet → desktop):
- Nav visibility: `hidden` → `visible`
- Hamburger menu: `shown` → `hidden`
- Page height: `40968px` → `32265px`

**1280px → 1920px** (desktop → wide):
- Max grid columns: `13` → `14`
- Page height: `32265px` → `42788px`

## Interaction States

### Button States

**""**
```css
/* Focus */
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(247, 243, 236) 0px 0px 0px 2px, rgb(203, 53, 15) 0px 0px 0px 4px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: rgb(247, 243, 236) none 3px → rgb(16, 16, 16) none 1px;
```

**"Curious about..."**
```css
/* Hover */
transform: matrix(0.999033, -0.0439681, 0.0439681, 0.999033, 0, 0) → matrix(0.9992, -0.040001, 0.040001, 0.9992, 0, 0);
```
```css
/* Focus */
transform: matrix(0.999033, -0.0439681, 0.0439681, 0.999033, 0, 0) → matrix(0.999974, -0.00717499, 0.00717499, 0.999974, 0, 0);
outline: rgb(18, 18, 18) none 3px → rgb(16, 16, 16) none 1px;
```

**"Feel free to reach out!"**
```css
/* Hover */
transform: matrix(0.999864, 0.0165188, -0.0165188, 0.999864, 0, 0) → matrix(0.999872, 0.0160092, -0.0160092, 0.999872, 0, 0);
```
```css
/* Focus */
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(247, 243, 236) 0px 0px 0px 2px, rgb(203, 53, 15) 0px 0px 0px 4px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
transform: matrix(0.999864, 0.0165188, -0.0165188, 0.999864, 0, 0) → matrix(0.999862, 0.0166409, -0.0166409, 0.999862, 0, 0);
outline: rgb(18, 18, 18) none 3px → rgb(16, 16, 16) none 1px;
```

### Link Hover

```css
color: rgb(18, 18, 18) → oklab(0.965308 0.00150549 0.0101545 / 0.5);
border-color: rgb(18, 18, 18) → oklab(0.965308 0.00150549 0.0101545 / 0.5);
outline: rgb(18, 18, 18) none 3px → oklab(0.965308 0.00150549 0.0101545 / 0.5) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 4 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#f7f3ec` | `#121212` | 16.94:1 | AAA |
| `#121212` | `#f7f3ec` | 16.94:1 | AAA |

## Design System Score

**Overall: 93/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 136 !important rules — prefer specificity over overrides
- 1190 duplicate CSS declarations

## Gradients

**8 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | — | 3 | bold |
| linear | 45deg | 3 | bold |
| linear | — | 2 | brand |
| linear | 90deg | 2 | brand |
| linear | 90deg | 3 | bold |
| linear | 270deg | 2 | brand |
| linear | to right in oklab | 2 | brand |
| linear | to left in oklab | 2 | brand |

```css
background: radial-gradient(50% 100% at 50% 100%, rgba(190, 190, 190, 0.3) 0%, rgba(190, 190, 190, 0) 100%);
background: linear-gradient(45deg, rgba(255, 255, 255, 0.24) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.16) 100%);
background: linear-gradient(rgba(247, 243, 236, 0.15) 0%, rgba(247, 243, 236, 0.5) 100%);
background: linear-gradient(90deg, rgba(247, 243, 236, 0) 34.99%, rgba(247, 243, 236, 0.75) 100%);
background: linear-gradient(90deg, rgb(203, 53, 15) 0%, rgb(244, 224, 153) 50%, rgb(171, 193, 227) 100%);
```

## Z-Index Map

**12 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1000 | div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .z.-.1.0.0.0.!. .b.g.-.o.f.f.-.b.l.a.c.k. .m.o.b.i.l.e.-.c.o.n.n.e.c.t.o.r.-.m.o.d.u.l.e._._.0.V.v.T.J.G._._.m.o.b.i.l.e.-.c.o.n.n.e.c.t.o.r.-.h.o.r.i.z.o.n.t.a.l. .m.o.b.i.l.e.-.c.o.n.n.e.c.t.o.r.-.d.a.r.k. .o.r.i.g.i.n.-.t.o.p. .o.p.a.c.i.t.y.-.0, div.w.i.l.l.-.c.h.a.n.g.e.-.o.p.a.c.i.t.y. .f.i.x.e.d. .t.o.p.-.[.1.2.%.]. .l.e.f.t.-.0. .!.z.-.[.1.0.0.0.]. .h.i.d.d.e.n. .h.-.f.u.l.l. .m.a.x.-.h.-.[.4.0.0.p.x.]. .w.-.f.u.l.l. .m.a.x.-.w.-.[.5.0.p.x.]. .-.t.r.a.n.s.l.a.t.e.-.y.-.[.1.2.%.]. .f.l.e.x.-.c.o.l. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.s.t.a.r.t. .g.a.p.-.2. .r.o.u.n.d.e.d.-.m.d. .o.p.a.c.i.t.y.-.1.0.0. .m.d.:.t.o.p.-.1./.6. .m.d.:.l.e.f.t.-.1.2. .m.d.:.m.a.x.-.h.-.[.3.8.0.p.x.]. .m.d.:.-.t.r.a.n.s.l.a.t.e.-.y.-.1./.6. .2.x.l.:.l.e.f.t.-.2.0. .2.x.l.:.m.a.x.-.h.-.[.5.0.0...2.8.p.x.], div.w.i.l.l.-.c.h.a.n.g.e.-.o.p.a.c.i.t.y. .b.g.-.o.f.f.-.w.h.i.t.e. .r.e.l.a.t.i.v.e. .z.-.1.0.0.0.!. .h.i.d.d.e.n. .h.-.f.u.l.l. .w.-.f.u.l.l. .m.a.x.-.w.-.f.u.l.l. .f.l.e.x.-.c.o.l. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .g.a.p.-.2. .r.o.u.n.d.e.d.-.m.d. .o.p.a.c.i.t.y.-.1.0.0. .m.d.:.f.l.e.x |
| dropdown | 100,500 | button.z.-.1.0.0. .m.x.-.2. .m.t.-.2. .f.l.e.x. .w.-.f.i.t. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .l.g.:.h.i.d.d.e.n. .r.e.l.a.t.i.v.e. .i.s.o.l.a.t.e. .a.f.t.e.r.:.a.b.s.o.l.u.t.e. .a.f.t.e.r.:.-.i.n.s.e.t.-.2. .a.f.t.e.r.:.c.o.n.t.e.n.t.-.[.'.'.]. .t.o.u.c.h.-.a.c.t.i.o.n.-.m.a.n.i.p.u.l.a.t.i.o.n. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.r.i.n.g.-.2. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.r.i.n.g.-.b.l.u.e.-.6.0.0. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.r.i.n.g.-.o.f.f.s.e.t.-.2. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.u.t.l.i.n.e.-.n.o.n.e, section.t.e.x.t.-.o.f.f.-.b.l.a.c.k. .u.n.t.i.l.-.s.e.c.t.i.o.n. .p.x.-.x.-.s.e.c.t.i.o.n. .r.e.l.a.t.i.v.e. .z.-.1.0.0.!. .h.-.[.3.2.0.0.v.h.], section.b.g.-.o.f.f.-.w.h.i.t.e./.9.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .r.e.l.a.t.i.v.e. .z.-.1.0.0.!. .f.l.e.x. .h.-.s.c.r.e.e.n. .w.-.f.u.l.l. .f.l.e.x.-.c.o.l. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .g.a.p.-.y.-.1.2. .p.y.-.2.4. .b.a.c.k.d.r.o.p.-.b.l.u.r.-.x.s |
| sticky | 10,50 | span.i.n.l.i.n.e.-.f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .g.r.o.u.p. .f.o.n.t.-.m.e.d.i.u.m. .l.e.a.d.i.n.g.-.n.o.n.e. .w.h.i.t.e.s.p.a.c.e.-.n.o.w.r.a.p. .r.o.u.n.d.e.d.-.[.1.8.p.x.]. .t.r.a.n.s.i.t.i.o.n.-.a.l.l. .d.u.r.a.t.i.o.n.-.u.n.t.i.l. .e.a.s.e.-.u.n.t.i.l. .c.u.r.s.o.r.-.p.o.i.n.t.e.r. .r.i.n.g.-.o.f.f.s.e.t.-.w.h.i.t.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.u.t.l.i.n.e.-.n.o.n.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.r.i.n.g.-.2. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.r.i.n.g.-.c.u.r.r.e.n.t. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.r.i.n.g.-.o.f.f.s.e.t.-.2. .d.i.s.a.b.l.e.d.:.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .d.i.s.a.b.l.e.d.:.o.p.a.c.i.t.y.-.5.0. .m.o.t.i.o.n.-.r.e.d.u.c.e.:.t.r.a.n.s.i.t.i.o.n.-.n.o.n.e. .[.&._.s.v.g.].:.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .[.&._.s.v.g.].:.s.i.z.e.-.4. .[.&._.s.v.g.].:.s.h.r.i.n.k.-.0. .h.o.v.e.r.:.b.r.i.g.h.t.n.e.s.s.-.1.1.0. .g.r.o.u.p.-.h.o.v.e.r.:.b.r.i.g.h.t.n.e.s.s.-.1.1.0. .[.b.a.c.k.g.r.o.u.n.d.:.r.a.d.i.a.l.-.g.r.a.d.i.e.n.t.(.5.0.%._.1.0.0.%._.a.t._.5.0.%._.1.0.0.%.,._.r.g.b.a.(.1.9.0.,._.1.9.0.,._.1.9.0.,._.0...3.0.)._.0.%.,._.r.g.b.a.(.1.9.0.,._.1.9.0.,._.1.9.0.,._.0...0.0.)._.1.0.0.%.).,._.#.F.7.F.3.E.C.]. .s.h.a.d.o.w.-.u.n.t.i.l. .t.e.x.t.-.o.f.f.-.b.l.a.c.k. .h.o.v.e.r.:.b.g.-.o.f.f.-.b.l.a.c.k. .h.o.v.e.r.:.t.e.x.t.-.o.f.f.-.w.h.i.t.e. .h.-.9. .p.x.-.8. .r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x. .w.-.f.u.l.l, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.1.0. .b.g.-.[.#.1.2.1.C.0.F.], img.z.-.1.0.!. .h.-.f.u.l.l. .w.-.f.u.l.l. .m.d.:.a.b.s.o.l.u.t.e. .m.d.:.s.c.a.l.e.-.1.2.0. .m.d.:.o.b.j.e.c.t.-.c.o.n.t.a.i.n. .l.g.:.s.c.a.l.e.-.1.0.0. .x.l.:.o.b.j.e.c.t.-.c.o.v.e.r |
| base | 0,5 | div.g.o.o.1. .a.b.s.o.l.u.t.e. .-.r.i.g.h.t.-.1.2. .b.o.t.t.o.m.-.3.6. .z.-.0. .f.l.e.x. .h.-.[.1.2.0.p.x.]. .w.-.[.1.2.0.p.x.]. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .r.o.u.n.d.e.d.-.[.6.4.p.x.]. .b.g.-.w.h.i.t.e, div.g.o.o.2. .a.b.s.o.l.u.t.e. .-.r.i.g.h.t.-.3.2. .b.o.t.t.o.m.-.2.0. .z.-.0. .f.l.e.x. .h.-.[.1.2.0.p.x.]. .w.-.[.1.2.0.p.x.]. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .r.o.u.n.d.e.d.-.[.6.4.p.x.]. .b.g.-.w.h.i.t.e, div.g.o.o.3. .a.b.s.o.l.u.t.e. .b.o.t.t.o.m.-.1. .l.e.f.t.-.1.5. .z.-.0. .f.l.e.x. .h.-.[.1.2.0.p.x.]. .w.-.[.1.2.0.p.x.]. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .r.o.u.n.d.e.d.-.[.6.4.p.x.]. .b.g.-.w.h.i.t.e |

## SVG Icons

**7 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| md | 3 |
| xl | 4 |

**Icon colors:** `rgb(0, 0, 0)`, `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Geist Mono | self-hosted | 100 900 | normal |
| neueHaasDisplay | self-hosted | 400, 500 | normal |
| neueHaasText | self-hosted | 400, 500, 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| avatar | 48 | objectFit: cover, borderRadius: 3.35544e+07px, shape: circular |
| thumbnail | 48 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 4 | objectFit: cover, borderRadius: 24px, shape: pill |
| hero | 2 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (51x), 9:16 (48x), 21:9 (2x), 3:2 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `md` | `300ms` | 300 |

### Easing Families

- **custom** (83 uses) — `cubic-bezier(0.4, 0.25, 0.2, 1)`, `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-out** (2 uses) — `cubic-bezier(0, 0, 0.2, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `hero-fade-in-animation` | fade | opacity | 1 |

## Component Anatomy

### card — 48 instances

**Slots:** media

## Brand Voice

**Tone:** friendly · **Pronoun:** we→you · **Headings:** Title Case (balanced)

### Sample Headings

> What looks like a peaceful afternoon,
>      
> What looks like a peaceful afternoon,
>      
> Reversible cryopreservation has one core principle: Pause molecular motion and resume it, without ice formation.
> We are scaling this principle to create a fundamentally new way to prevent donor organs from timing out.
> From Principle to Protocol
> Inside the Science
> The Until Path
> Join our team. We are looking for ambitious physicists, chemists, biologists, data scientists, engineers and surgeons.

## Page Intent

**Type:** `landing` (confidence 0.75)
**Description:** Until is building a pause button for biology, so every single transplantable organ finds a recipient and saves a life.

## Section Roles

Reading order (top→bottom): nav → pricing-table → content → faq → nav → content → content → content → content → testimonials → pricing → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | faq | — | 0.85 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | pricing-table | What looks like a peaceful afternoon, | 0.9 |
| 4 | content | What looks like a peaceful afternoon, | 0.3 |
| 5 | content | Reversible cryopreservation has one core principle: Pause molecular motion and r | 0.3 |
| 6 | content | From Principle to Protocol | 0.3 |
| 7 | content | Inside the Science | 0.3 |
| 8 | content | The Until Path | 0.3 |
| 9 | testimonials | Join our team. We are looking for ambitious physicists, chemists, biologists, da | 0.4 |
| 10 | pricing | — | 0.4 |
| 11 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.1 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 64px |
| backdrop-filter in use | no |
| Gradients | 8 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 102, svg 32, icon 48, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** full

## Component Library

**Detected:** `tailwindcss` (confidence 0.741)

Evidence:
- tailwind-like class density 72%

## Component Screenshots

1 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default--lg | 0 | 120 × 24 | `screenshots/button-default-lg-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `neueHaasText` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
