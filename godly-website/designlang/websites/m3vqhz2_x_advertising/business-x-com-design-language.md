# Design Language: Advertising

> Extracted from `https://business.x.com/en/advertising` on July 5, 2026
> 1850 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 3622 |
| `#ffffff` | hsl(0, 0%, 100%) | 78 |
| `#999999` | hsl(0, 0%, 60%) | 22 |
| `#f2f2f2` | hsl(0, 0%, 95%) | 18 |
| `#d9d9d9` | hsl(0, 0%, 85%) | 3 |
| `#808080` | hsl(0, 0%, 50%) | 2 |
| `#262626` | hsl(0, 0%, 15%) | 2 |
| `#141414` | hsl(0, 0%, 8%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#f2f2f2`, `#141414`

### Text Colors

Text color palette: `#000000`, `#ffffff`, `#808080`, `#999999`

### Gradients

```css
background-image: linear-gradient(rgb(255, 255, 255), rgba(0, 0, 0, 0));
```

```css
background-image: repeating-linear-gradient(90deg, rgb(0, 0, 0) 0px, rgb(0, 0, 0) 16px, rgba(0, 0, 0, 0) 16px, rgba(0, 0, 0, 0) 32px);
```

```css
background-image: linear-gradient(to top, rgb(255, 255, 255), rgba(0, 0, 0, 0));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 3622 |
| `#ffffff` | background, text, border | 78 |
| `#999999` | text, border | 22 |
| `#f2f2f2` | background, border | 18 |
| `#d9d9d9` | background | 3 |
| `#808080` | text, border | 2 |
| `#262626` | background | 2 |
| `#141414` | background | 1 |

## Typography

### Font Families

- **xVF** — used for all (1849 elements)
- **xVFDisplay** — used for headings (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 48px | 3rem | 500 | 52px | -0.48px | h1 |
| 32px | 2rem | 500 | 36px | -0.32px | h3, p, span |
| 20px | 1.25rem | 500 | 28px | 0.18px | span, a |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 13px | 0.8125rem | 500 | 20px | 0.13008px | a, span, svg, circle |
| 12px | 0.75rem | 500 | 18px | 0.12px | p, a |
| 11px | 0.6875rem | 400 | 18px | 0.11px | p |
| 10.2852px | 0.6428rem | 500 | 15.4278px | 0.102852px | text |
| 10px | 0.625rem | 500 | 13.75px | 0.1px | p |
| 7.5755px | 0.4735rem | 500 | 11.3632px | 0.075755px | text |

### Heading Scale

```css
h1 { font-size: 48px; font-weight: 500; line-height: 52px; }
h3 { font-size: 32px; font-weight: 500; line-height: 36px; }
h3 { font-size: 13px; font-weight: 500; line-height: 20px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (1549x), `500` (297x), `580` (4x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-32 | 32px | 2rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-120 | 120px | 7.5rem |
| spacing-191 | 191px | 11.9375rem |
| spacing-200 | 200px | 12.5rem |
| spacing-280 | 280px | 17.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| lg | 14px | 8 |
| full | 9999px | 3 |

## CSS Custom Properties

### Colors

```css
--x-bg-primary: var(--color-white);
--x-bg-secondary: var(--color-neutral-0);
--x-bg-tertiary: var(--color-neutral-50);
--x-bg-sheets: var(--color-white);
--x-bg-inputs: var(--color-black-a5);
--x-bg-destructive: var(--color-red-50);
--x-bg-success: var(--color-green-50);
--x-bg-info: var(--color-blue-50);
--x-bg-warning: var(--color-yellow-50);
--x-bg-subscribe: var(--color-plum-50);
--x-bg-transparent: transparent;
--x-fg-primary: var(--color-black);
--x-fg-secondary: var(--color-black-a60);
--x-fg-on-color: var(--color-white);
--x-fg-destructive: var(--color-red-500);
--x-border-normal: var(--color-black-a10);
--x-border-hover: var(--color-black-a20);
--x-border-active: var(--color-black-a30);
--x-border-media: var(--color-black-a5);
--x-border-elevated: var(--color-white-a20);
--x-border-destructive: var(--color-red-500);
--x-border-destructive-light: var(--color-red-100);
--x-button-primary: var(--color-black);
--x-button-secondary: var(--color-black-a5);
--x-button-destructive: var(--color-red-500);
--x-button-primary-hover: var(--color-black-a80);
--x-button-primary-pressed: var(--color-black-a70);
--x-button-secondary-hover: var(--color-black-a10);
--x-button-secondary-pressed: var(--color-black-a20);
--x-bg-modal: var(--color-white);
--x-ring: var(--color-blue-500);
--x-toast-bg: #2229;
--tw-ring-shadow: 0 0 #0000;
--color-white-a20: #fff3;
--color-white-a30: #ffffff4d;
--color-black-a80: #000c;
--color-red-900: #67070f;
--color-black-a40: #0006;
--color-neutral-500: gray;
--color-blue-700: #006fd6;
--color-neutral-300: #b2b2b2;
--color-black-a5: #0000000d;
--color-white-a90: #ffffffe5;
--tw-inset-ring-shadow: 0 0 #0000;
--color-neutral-1100: #0d0d0d;
--color-green-1100: #002218;
--color-green-500: #00ba7c;
--tw-ring-offset-color: #fff;
--color-red-400: #f64b5c;
--color-black-a50: #00000080;
--color-white: #fff;
--color-black-a60: #0009;
--color-red-500: #f4212e;
--tw-ring-offset-width: 0px;
--color-black-a70: #000000b3;
--color-neutral-700: #4d4d4d;
--color-white-a60: #fff9;
--color-white-a80: #fffc;
--color-plum-50: #fae0fa;
--color-neutral-50: #ebebeb;
--color-white-a70: #ffffffb3;
--color-neutral-900: #262626;
--tw-ring-offset-shadow: 0 0 #0000;
--color-neutral-100: #d9d9d9;
--color-magenta-500: #f91880;
--color-white-a10: #ffffff1a;
--color-green-50: #dbf8eb;
--color-red-300: #f87580;
--color-bg-primary: #fff;
--color-black-a10: #0000001a;
--color-neutral-1000: #141414;
--color-white-a5: #ffffff12;
--color-red-700: #ae1425;
--color-blue-500: #1d9bf0;
--color-yellow-50: #fffed7;
--color-neutral-0: #f2f2f2;
--color-black-a30: #0000004d;
--color-red-100: #fdc9ce;
--tw-border-style: solid;
--color-red-600: #d11a28;
--color-red-50: #fedee3;
--color-primary: #fff;
--color-plum-1100: #2d032d;
--color-blue-50: #d7f6ff;
--color-yellow-1100: #3d1e02;
--color-white-a40: #fff6;
--color-white-a50: #ffffff80;
--color-black: #000;
--color-neutral-400: #999;
--color-blue-1100: #02113d;
--color-plum-500: #c936cc;
--color-black-a20: #0003;
--color-yellow-500: #ffd400;
--color-red-1100: #3d0105;
--color-black-a90: #000000e5;
```

### Spacing

```css
--text-nav--letter-spacing: .00813rem;
--text-display--letter-spacing: -.01em;
--text-body--letter-spacing: .13px;
--text-h3--letter-spacing: -.32px;
--spacing-sidebar: 13rem;
--toast-svg-margin-end: 0px;
--toast-icon-margin-end: 4px;
--toast-icon-margin-start: -3px;
--text-button--letter-spacing: 0;
--toast-button-margin-start: auto;
--spacing-content-inset: 3.375rem;
--text-faq-answer--letter-spacing: .0075rem;
--text-caption--letter-spacing: .11px;
--spacing: .25rem;
--text-nav-sub--letter-spacing: .00813rem;
--toast-button-margin-end: 0;
--tw-space-y-reverse: 0;
--toast-svg-margin-start: -1px;
--text-meta--letter-spacing: .00625rem;
```

### Typography

```css
--text-hero-description--font-weight: 400;
--text-button--line-height: 1.25rem;
--text-body: .8125rem;
--text-caption--line-height: 1.125rem;
--text-lg: 1.125rem;
--text-meta--line-height: .625rem;
--text-caption: .6875rem;
--text-5xl--line-height: 1;
--font-x-vf-display-variable: "xVFDisplay", "xVFDisplay Fallback";
--text-display: 3rem;
--text-nav-sub--font-weight: 500;
--text-button: .9375rem;
--tracking-wider: .05em;
--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--text-faq-answer--line-height: 1.125rem;
--text-nav-sub: .8125rem;
--font-x-vf-variable: "xVF", "xVF Fallback";
--text-h3--font-weight: 500;
--text-lg--line-height: calc(1.75 / 1.125);
--text-display--line-height: 3.25rem;
--text-faq-answer: .75rem;
--font-sans: "xVF", "xVF Fallback", ui-sans-serif, system-ui, sans-serif;
--text-button--font-weight: 500;
--text-hero-description-mobile--font-weight: 400;
--text-h3: 2rem;
--text-xl: 1.25rem;
--text-nav: .8125rem;
--text-meta--font-weight: 500;
--leading-snug: 1.375;
--text-meta: .625rem;
--text-nav-sub--line-height: 1rem;
--text-nav--font-weight: 500;
--text-xl--line-height: calc(1.75 / 1.25);
--font-weight-semibold: 600;
--font-x-vf-text: "xVF", "xVF Fallback", ui-sans-serif, system-ui, sans-serif;
--text-sm: .875rem;
--text-hero-description--line-height: 1.24556rem;
--text-body--font-weight: 400;
--text-display--font-weight: 500;
--leading-tight: 1.25;
--text-nav--line-height: 1.25rem;
--text-4xl: 2.25rem;
--text-faq-answer--font-weight: 500;
--text-sm--line-height: calc(1.25 / .875);
--text-5xl: 3rem;
--font-weight-medium: 500;
--font-weight-normal: 400;
--text-h3--line-height: 2.25rem;
--text-body--line-height: 1.25rem;
--text-hero-description-mobile--line-height: 1.24556rem;
--text-4xl--line-height: calc(2.5 / 2.25);
--text-caption--font-weight: 400;
--text-hero-description: .8125rem;
--text-base: 1rem;
--default-mono-font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--text-hero-description-mobile: 1rem;
--tracking-tight: -.025em;
```

### Shadows

```css
--x-shadow-toast: 0 8px 32px #0003;
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--x-radius-m: 1;
```

### Other

```css
--x-fg-tertiary: var(--color-black-a30);
--x-fg-inverted: var(--color-white);
--x-fg-brand: var(--color-blue-500);
--x-fg-success: var(--color-green-500);
--x-fg-warning: var(--color-yellow-500);
--x-fg-subscribe: var(--color-plum-500);
--x-button-brand: var(--color-blue-500);
--x-button-danger-hover: var(--color-red-600);
--x-button-danger-pressed: var(--color-red-700);
--x-button-tertiary: var(--color-black-a5);
--x-button-tertiary-hover: var(--color-black-a10);
--x-button-tertiary-pressed: var(--color-black-a20);
--x-button-ghost-hover: var(--color-black-a5);
--x-button-ghost-pressed: var(--color-black-a20);
--x-button-inverted: var(--color-white);
--x-button-inverted-hover: var(--color-white-a90);
--x-button-inverted-pressed: var(--color-white-a80);
--x-hover-subtle: var(--color-black-a5);
--x-fg-alpha-10: var(--color-black-a10);
--x-fg-alpha-40: var(--color-black-a40);
--x-fg-alpha-50: var(--color-black-a50);
--x-fg-alpha-60: var(--color-black-a60);
--x-illustration-track: var(--color-neutral-100);
--x-illustration-panel: var(--color-neutral-50);
--toast-close-button-start: 0;
--blur-lg: 16px;
--tw-outline-style: solid;
--toast-close-button-transform: translate(-35%, -35%);
--container-content: 70rem;
--tw-gradient-from: rgba(0, 0, 0, 0);
--animate-nav-item-in: nav-item-in .3s cubic-bezier(.23, 1, .32, 1) both;
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-scale-z: 1;
--tw-gradient-via-position: 50%;
--container-site: 90rem;
--container-lg: 32rem;
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--toast-close-button-end: ;
--tw-gradient-from-position: 0%;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--container-6xl: 72rem;
--tw-translate-y: 0;
--blur-md: 12px;
--ease-out: cubic-bezier(0, 0, .2, 1);
--ease-out-quint: cubic-bezier(.23, 1, .32, 1);
--animate-spin: spin 1s linear infinite;
--tw-content: "";
--animate-checkmark: checkmark .25s ease-out forwards;
--container-2xl: 42rem;
--tw-translate-x: 0;
--tw-scale-x: 1;
--ease-smooth: cubic-bezier(.32, .72, 0, 1);
--breakpoint-tablet: 768px;
--container-7xl: 80rem;
--blur-sm: 8px;
```

### Dependencies

```css
--x-bg-primary: --color-white;
--x-bg-secondary: --color-neutral-0;
--x-bg-tertiary: --color-neutral-50;
--x-bg-sheets: --color-white;
--x-bg-inputs: --color-black-a5;
--x-bg-destructive: --color-red-50;
--x-bg-success: --color-green-50;
--x-bg-info: --color-blue-50;
--x-bg-warning: --color-yellow-50;
--x-bg-subscribe: --color-plum-50;
--x-fg-primary: --color-black;
--x-fg-secondary: --color-black-a60;
--x-fg-tertiary: --color-black-a30;
--x-fg-inverted: --color-white;
--x-fg-on-color: --color-white;
--x-fg-brand: --color-blue-500;
--x-fg-destructive: --color-red-500;
--x-fg-success: --color-green-500;
--x-fg-warning: --color-yellow-500;
--x-fg-subscribe: --color-plum-500;
--x-border-normal: --color-black-a10;
--x-border-hover: --color-black-a20;
--x-border-active: --color-black-a30;
--x-border-media: --color-black-a5;
--x-border-elevated: --color-white-a20;
--x-border-destructive: --color-red-500;
--x-border-destructive-light: --color-red-100;
--x-button-primary: --color-black;
--x-button-secondary: --color-black-a5;
--x-button-brand: --color-blue-500;
--x-button-destructive: --color-red-500;
--x-button-danger-hover: --color-red-600;
--x-button-danger-pressed: --color-red-700;
--x-button-primary-hover: --color-black-a80;
--x-button-primary-pressed: --color-black-a70;
--x-button-secondary-hover: --color-black-a10;
--x-button-secondary-pressed: --color-black-a20;
--x-button-tertiary: --color-black-a5;
--x-button-tertiary-hover: --color-black-a10;
--x-button-tertiary-pressed: --color-black-a20;
--x-button-ghost-hover: --color-black-a5;
--x-button-ghost-pressed: --color-black-a20;
--x-button-inverted: --color-white;
--x-button-inverted-hover: --color-white-a90;
--x-button-inverted-pressed: --color-white-a80;
--x-bg-modal: --color-white;
--x-hover-subtle: --color-black-a5;
--x-fg-alpha-10: --color-black-a10;
--x-fg-alpha-40: --color-black-a40;
--x-fg-alpha-50: --color-black-a50;
--x-fg-alpha-60: --color-black-a60;
--x-ring: --color-blue-500;
--x-illustration-track: --color-neutral-100;
--x-illustration-panel: --color-neutral-50;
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
| lg | 1024px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.15s`, `0.3s`, `0.2s`, `0.4s`, `0.5s`

### Common Transitions

```css
transition: all;
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.3s cubic-bezier(0.23, 1, 0.32, 1);
transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: clip-path 0.3s cubic-bezier(0.23, 1, 0.32, 1);
transition: font-variation-settings 0.2s, color 0.2s;
transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), translate 0.15s cubic-bezier(0.4, 0, 0.2, 1), scale 0.15s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: grid-template-rows 0.2s cubic-bezier(0.23, 1, 0.32, 1);
transition: width 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**nav-item-in**
```css
@keyframes nav-item-in {
  0% { opacity: 0; transform: translateY(4px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**checkmark**
```css
@keyframes checkmark {
  0% { stroke-dashoffset: 24px; }
  100% { stroke-dashoffset: 0; }
}
```

**swipe-out-left**
```css
@keyframes swipe-out-left {
  0% { transform: var(--y) translateX(var(--swipe-amount-x)); opacity: 1; }
  100% { transform: var(--y) translateX(calc(var(--swipe-amount-x) - 100%)); opacity: 0; }
}
```

**swipe-out-right**
```css
@keyframes swipe-out-right {
  0% { transform: var(--y) translateX(var(--swipe-amount-x)); opacity: 1; }
  100% { transform: var(--y) translateX(calc(var(--swipe-amount-x) + 100%)); opacity: 0; }
}
```

**swipe-out-up**
```css
@keyframes swipe-out-up {
  0% { transform: var(--y) translateY(var(--swipe-amount-y)); opacity: 1; }
  100% { transform: var(--y) translateY(calc(var(--swipe-amount-y) - 100%)); opacity: 0; }
}
```

**swipe-out-down**
```css
@keyframes swipe-out-down {
  0% { transform: var(--y) translateY(var(--swipe-amount-y)); opacity: 1; }
  100% { transform: var(--y) translateY(calc(var(--swipe-amount-y) + 100%)); opacity: 0; }
}
```

**sonner-fade-in**
```css
@keyframes sonner-fade-in {
  0% { opacity: 0; transform: scale(0.8); }
  100% { opacity: 1; transform: scale(1); }
}
```

**sonner-fade-out**
```css
@keyframes sonner-fade-out {
  0% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.8); }
}
```

**sonner-spin**
```css
@keyframes sonner-spin {
  0% { opacity: 1; }
  100% { opacity: 0.15; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (47 instances)

```css
.button {
  background-color: rgba(0, 0, 0, 0.05);
  color: rgb(0, 0, 0);
  font-size: 13px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 3.35544e+07px;
}
```

### Cards (8 instances)

```css
.card {
  border-radius: 0px;
  padding-top: 24px;
  padding-right: 0px;
}
```

### Inputs (9 instances)

```css
.input {
  color: rgb(0, 0, 0);
  border-color: rgba(0, 0, 0, 0.1);
  border-radius: 16.2px;
  font-size: 13px;
  padding-top: 0px;
  padding-right: 16px;
}
```

### Links (108 instances)

```css
.link {
  color: rgba(0, 0, 0, 0.6);
  font-size: 13px;
  font-weight: 500;
}
```

### Navigation (132 instances)

```css
.navigatio {
  background-color: rgba(0, 0, 0, 0.05);
  color: rgba(0, 0, 0, 0.6);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding-top: 64px;
  padding-bottom: 32px;
  font-size: 16px;
}
```

### Modals (4 instances)

```css
.modal {
  border-radius: 16.2px;
  padding-top: 0px;
  padding-right: 16px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 11 instances, 2 variants

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 4px 0px 4px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 16px 0px;
  border-radius: 0px;
  border: 0px 0px 1px solid rgba(0, 0, 0, 0.1);
  font-size: 16px;
  font-weight: 400;
```

### Button — 14 instances, 1 variant

**Variant 1** (14 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 16px 0px 16px;
  border-radius: 3.35544e+07px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  font-size: 13px;
  font-weight: 500;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 120px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 24px 0px 0px 0px;
  border-radius: 0px;
  border: 1px 0px 0px solid rgba(0, 0, 0, 0.1);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(38, 38, 38);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(38, 38, 38);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 16px 0px;
  border-radius: 0px;
  border: 0px 0px 1px solid rgba(0, 0, 0, 0.1);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 16px 0px 16px;
  border-radius: 9999px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  font-size: 13px;
  font-weight: 500;
```

### Input — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 16px 0px 16px;
  border-radius: 16.2px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  font-size: 13px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 12px 16px 12px 16px;
  border-radius: 16.2px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  font-size: 13px;
  font-weight: 400;
```

### Button — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 13px;
  font-weight: 500;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0.05);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**31 grid containers** and **361 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1440px | 0px |
| 1152px | 16px |
| 430px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 17x |
| 8-column | 9x |
| 2-column | 1x |
| 3-column | 1x |

### Grid Templates

```css
grid-template-columns: 116px 116px 116px 116px 116px 116px 116px 116px;
gap: 48px 16px;
grid-template-columns: 116px 116px 116px 116px 116px 116px 116px 116px;
gap: 48px 16px;
grid-template-columns: 116px 116px 116px 116px 116px 116px 116px 116px;
gap: 0px 16px;
grid-template-columns: 116px 116px 116px 116px 116px 116px 116px 116px;
gap: 16px;
grid-template-columns: 116px 116px 116px 116px 116px 116px 116px 116px;
gap: 16px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 111x |
| row/nowrap | 249x |
| column/wrap | 1x |

**Gap values:** `0px 16px`, `10px`, `12px`, `16px`, `24px`, `24px 12px`, `32px`, `40px 32px`, `48px`, `48px 16px`, `4px`, `56px`, `6px`, `8px`, `96px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 8 | Yes | 10218px |
| tablet (768px) | 16px | Yes | 8 | Yes | 9842px |
| desktop (1280px) | 16px | Yes | 8 | Yes | 8030px |
| wide (1920px) | 16px | Yes | 8 | Yes | 8161px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `10218px` → `9842px`

**768px → 1280px** (tablet → desktop):
- Page height: `9842px` → `8030px`

## Interaction States

### Button States

**"Basics"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(29, 155, 240) solid 2px;
```

**"Advertising"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(29, 155, 240) solid 2px;
```

**"Products"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(29, 155, 240) solid 2px;
```

### Input Focus

```css
border-color: rgba(0, 0, 0, 0.1) → rgba(0, 0, 0, 0.255);
outline: rgb(0, 0, 0) none 3px → rgb(29, 155, 240) none 2px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 93/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 92/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 504 duplicate CSS declarations

## Gradients

**3 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| repeating-linear | 90deg | 4 | bold |
| linear | to top | 2 | brand |

```css
background: linear-gradient(rgb(255, 255, 255), rgba(0, 0, 0, 0));
background: repeating-linear-gradient(90deg, rgb(0, 0, 0) 0px, rgb(0, 0, 0) 16px, rgba(0, 0, 0, 0) 16px, rgba(0, 0, 0, 0) 32px);
background: linear-gradient(to top, rgb(255, 255, 255), rgba(0, 0, 0, 0));
```

## Z-Index Map

**6 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,50 | div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .s.t.i.c.k.y. .t.o.p.-.0. .z.-.1.0. .-.m.b.-.1.2. .t.a.b.l.e.t.:.b.l.o.c.k. .h.i.d.d.e.n. .h.-.1.2. .s.h.r.i.n.k.-.0. .b.g.-.[.l.i.n.e.a.r.-.g.r.a.d.i.e.n.t.(.t.o._.b.o.t.t.o.m.,.v.a.r.(.-.-.c.o.l.o.r.-.b.g.-.p.r.i.m.a.r.y.).,.t.r.a.n.s.p.a.r.e.n.t.).], span.r.e.l.a.t.i.v.e. .z.-.1.0. .-.m.r.-.1...5. .s.i.z.e.-.3. .s.h.r.i.n.k.-.0. .b.o.r.d.e.r. .b.o.r.d.e.r.-.f.g.-.p.r.i.m.a.r.y. .b.g.-.b.g.-.p.r.i.m.a.r.y, span.r.e.l.a.t.i.v.e. .z.-.1.0. .-.m.l.-.1...5. .s.i.z.e.-.3. .s.h.r.i.n.k.-.0. .b.o.r.d.e.r. .b.o.r.d.e.r.-.f.g.-.p.r.i.m.a.r.y. .b.g.-.b.g.-.p.r.i.m.a.r.y |
| base | -10,0 | span.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .-.z.-.1.0. .r.o.u.n.d.e.d.-.l.g. .b.g.-.n.e.u.t.r.a.l.-.0. .d.a.r.k.:.b.g.-.n.e.u.t.r.a.l.-.1.1.0.0, div.f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .t.e.x.t.-.f.g.-.p.r.i.m.a.r.y. .a.b.s.o.l.u.t.e. .t.o.p.-.[.v.a.r.(.-.-.o.r.b.i.t.-.l.i.n.e.-.t.o.p.).]. .l.e.f.t.-.1./.2. .z.-.0. .t.a.b.l.e.t.:.w.-.f.u.l.l. .w.-.s.c.r.e.e.n. .-.t.r.a.n.s.l.a.t.e.-.x.-.1./.2. .-.t.r.a.n.s.l.a.t.e.-.y.-.1./.2. .m.a.x.-.[.4.7.9.p.x.].:.h.i.d.d.e.n |

## SVG Icons

**19 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 5 |
| sm | 6 |
| md | 2 |
| xl | 6 |

**Icon colors:** `currentColor`, `var(--x-fg-primary)`, `var(--x-bg-primary)`, `var(--x-fg-secondary)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| xVF | self-hosted | 200 800 | normal |
| xVFDisplay | self-hosted | 200 800 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 8 | objectFit: fill, borderRadius: 0px, shape: square |
| hero | 4 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (8x), 2.17:1 (4x)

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

- **custom** (91 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-out** (61 uses) — `cubic-bezier(0.23, 1, 0.32, 1)`, `cubic-bezier(0, 0, 0.2, 1)`, `cubic-bezier(0.32, 0.72, 0, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `spin` | rotate | transform | 19 |

## Component Anatomy

### button — 39 instances

**Slots:** label, icon
**Variants:** solid · primary · secondary
**Sizes:** lg

| variant | count | sample label |
|---|---|---|
| default | 16 | Basics |
| secondary | 12 | Talk to an Ads expert​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​ |
| primary | 9 | Get started​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌ |
| solid | 2 | Sign In |

### card — 8 instances

**Slots:** heading, media, footer
**Sizes:** lg

### input — 6 instances

**Variants:** primary

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **create** (8)
- **get** (5)
- **talk** (3)
- **select** (2)
- **what** (2)
- **basics** (1)
- **advertising** (1)
- **products** (1)

### Button Copy Patterns

- "create this format​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌" (6×)
- "talk to an ads expert​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​" (3×)
- "get started​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​" (2×)
- "basics" (1×)
- "advertising" (1×)
- "products" (1×)
- "sign in" (1×)
- "claim credits​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍" (1×)
- "create your ad​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​" (1×)
- "01
choose your objective​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​" (1×)

### Sample Headings

> Real-time conversations.
Real results​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌‌‍​‍​﻿​‍‌‍‌​​﻿​﻿​﻿​‌​﻿​‌​﻿​​‌‍​‌​‍﻿‌​﻿​﻿‌‍‌​​﻿‌​‌‍‌‌​‍﻿‌​﻿‌​​﻿​‍‌‍​﻿​﻿‍​​‍﻿‌‌‍​‌​﻿‌‍​﻿​​‌‍‌‍​‍﻿‌​﻿‌​​﻿‍​​﻿‌﻿​﻿​‌​﻿‌‌​﻿​﻿​﻿​﻿​﻿‌‌​﻿‌‌‌‍​‌​﻿‌﻿‌‍​‌​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍‍​‌‍‌‌‌﻿​‍‌‍﻿﻿​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍﻿​‌‍‍‌‌‍﻿‍‌‍‌‌​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌‌‍​‍​﻿​‍‌‍‌​​﻿​﻿​﻿​‌​﻿​‌​﻿​​‌‍​‌​‍﻿‌​﻿​﻿‌‍‌​​﻿‌​‌‍‌‌​‍﻿‌​﻿‌​​﻿​‍‌‍​﻿​﻿‍​​‍﻿‌‌‍​‌​﻿‌‍​﻿​​‌‍‌‍​‍﻿‌​﻿‌​​﻿‍​​﻿‌﻿​﻿​‌​﻿‌‌​﻿​﻿​﻿​﻿​﻿‌‌​﻿‌‌‌‍​‌​﻿‌﻿‌‍​‌​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍‍​‌‍‌‌‌﻿​‍‌‍﻿﻿​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍﻿​‌‍‍‌‌‍﻿‍‌‍‌‌​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌
> Why advertise on X?​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌
> Real-time conversations​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌﻿​‍‌‍‌‌‌‍​‌‌‍﻿​‌﻿‌​‌‍‍‌‌‍﻿‌‌‍‌‌​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌﻿​‍‌‍‌‌‌‍​‌‌‍﻿​‌﻿‌​‌‍‍‌‌‍﻿‌‌‍‌‌​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌
> Reach influential audiences​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌﻿​‍‌‍‌‌‌‍​‌‌‍​﻿‌‍‍​​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌﻿​‍‌‍‌‌‌‍​‌‌‍​﻿‌‍‍​​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌
> Own the moment​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌‍﻿‌‌‍﻿﻿‌‍﻿‌‌‍‌‌‌‍﻿‍‌﻿‌​​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌‍﻿‌‌‍﻿﻿‌‍﻿‌‌‍‌‌‌‍﻿‍‌﻿‌​​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌
> Real-time conversations.
Real results​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌‌‍​‍​﻿​‍‌‍‌​​﻿​﻿​﻿​‌​﻿​‌​﻿​​‌‍​‌​‍﻿‌​﻿​﻿‌‍‌​​﻿‌​‌‍‌‌​‍﻿‌​﻿‌​​﻿​‍‌‍​﻿​﻿‍​​‍﻿‌‌‍​‌​﻿‌‍​﻿​​‌‍‌‍​‍﻿‌​﻿‌​​﻿‍​​﻿‌﻿​﻿​‌​﻿‌‌​﻿​﻿​﻿​﻿​﻿‌‌​﻿‌‌‌‍​‌​﻿‌﻿‌‍​‌​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍‍​‌‍‌‌‌﻿​‍‌‍﻿﻿​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍﻿​‌‍‍‌‌‍﻿‍‌‍‌‌​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌‌‍​‍​﻿​‍‌‍‌​​﻿​﻿​﻿​‌​﻿​‌​﻿​​‌‍​‌​‍﻿‌​﻿​﻿‌‍‌​​﻿‌​‌‍‌‌​‍﻿‌​﻿‌​​﻿​‍‌‍​﻿​﻿‍​​‍﻿‌‌‍​‌​﻿‌‍​﻿​​‌‍‌‍​‍﻿‌​﻿‌​​﻿‍​​﻿‌﻿​﻿​‌​﻿‌‌​﻿​﻿​﻿​﻿​﻿‌‌​﻿‌‌‌‍​‌​﻿‌﻿‌‍​‌​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍‍​‌‍‌‌‌﻿​‍‌‍﻿﻿​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍﻿​‌‍‍‌‌‍﻿‍‌‍‌‌​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌
> Why advertise on X?​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌
> Real-time conversations​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌﻿​‍‌‍‌‌‌‍​‌‌‍﻿​‌﻿‌​‌‍‍‌‌‍﻿‌‌‍‌‌​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌﻿​‍‌‍‌‌‌‍​‌‌‍﻿​‌﻿‌​‌‍‍‌‌‍﻿‌‌‍‌‌​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌
> Reach influential audiences​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌﻿​‍‌‍‌‌‌‍​‌‌‍​﻿‌‍‍​​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌﻿​‍‌‍‌‌‌‍​‌‌‍​﻿‌‍‍​​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌
> Own the moment​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌​‍﻿‍‌‍‍‌‌‍﻿﻿​‍​‍​‍﻿​​‍​‍‌‍‍​‌﻿​‍‌‍‌‌‌‍‌‍​‍​‍​﻿‍‍​‍​‍‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​﻿‍‍​‍﻿﻿​‍﻿﻿‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍﻿﻿‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍﻿﻿‌‍‍‌‌‍﻿‍‌﻿‌​‌‍‌‌‌‍﻿‍‌﻿‌​​‍﻿﻿‌‍‌‌‌‍‌​‌‍‍‌‌﻿‌​​‍﻿﻿‌‍﻿‌‌‍﻿﻿‌‍‌​‌‍‌‌​﻿﻿‌‌﻿​​‌﻿​‍‌‍‌‌‌﻿​﻿‌‍‌‌‌‍﻿‍‌﻿‌​‌‍​‌‌﻿‌​‌‍‍‌‌‍﻿﻿‌‍﻿‍​﻿‍﻿‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​﻿‍﻿‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​﻿‍﻿‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌‍﻿‌‌‍﻿﻿‌‍﻿‌‌‍‌‌‌‍﻿‍‌﻿‌​​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​﻿﻿﻿‌‍​‍‌‍​‌‌﻿​﻿‌‍‌‌‌‌‌‌‌﻿​‍‌‍﻿​​﻿﻿‌‌‍‍​‌﻿‌​‌﻿‌​‌﻿​​‌﻿​﻿​‍‌‌​﻿​﻿‌​​‌​‍‌‌​﻿​‍‌​‌‍​‍‌‌​﻿​‍‌​‌‍‌‍​‍‌﻿‌‌‌﻿​﻿‌‍‍‌‌‍﻿‍‌‍‌‌‌﻿​﻿‌﻿​﻿​‍﻿‍‌﻿‍​​‍﻿‍‌‍​﻿‌‍﻿﻿‌‍﻿‌​‍‌‌​﻿​‍‌​‌‍‌﻿​﻿‌﻿‌​‌﻿‌‌‌‍‌​‌‍‍‌‌‍﻿﻿​‍‌‍‌‍‍‌‌‍‌​​﻿﻿‌​﻿‌​‌‍​‍​﻿‍‌​﻿‌​​﻿‌​​﻿‌​​﻿‍​​﻿​‍​‍﻿‌​﻿‍‌​﻿‌﻿‌‍​‍​﻿‌‌​‍﻿‌​﻿‌​​﻿‍‌‌‍​﻿‌‍​‍​‍﻿‌‌‍​‍‌‍​﻿‌‍‌​​﻿​‌​‍﻿‌‌‍​‍​﻿​‍‌‍​‍​﻿​‍‌‍​﻿‌‍​﻿​﻿‌​​﻿‍‌​﻿‌‍‌‍​﻿‌‍​‌​﻿​﻿​‍‌‍‌﻿‌​‌﻿‍‌‌﻿​​‌‍‌‌​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌​‌﻿‌﻿​‍‌‍‍‌‌‍‌​​‍‌‍‌﻿​​‌‍​‌‌﻿‌​‌‍‍​​﻿﻿‌‌‍​﻿‌‍​‌‌﻿​‍‌‍‌​‌﻿​﻿​‍‌‌​﻿‌‌‌​​‍‌‌﻿﻿‌‍‍﻿‌‍‌‌‌﻿‍‌​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​﻿‌​‌​​‍‌‌​﻿​‍​﻿​‍‌‍﻿‌‌‍﻿﻿‌‍﻿‌‌‍‌‌‌‍﻿‍‌﻿‌​​‍‌‌​﻿​‍​﻿​‍​‍‌‌​﻿‌‌‌​‌​​‍﻿‍‌‍‍​‌‍‌‌‌‍​‌‌‍‌​‌‍‍‌‌‍﻿‍‌‍‌﻿​‍‌‍‌﻿​​‌‍‌‌‌﻿​‍‌﻿​﻿‌﻿​​‌‍‌‌‌‍​﻿‌﻿‌​‌‍‍‌‌﻿‌‍‌‍‌‌​﻿﻿‌‌﻿​​‌﻿‌‌‌‍​‍‌‍﻿​‌‍‍‌‌﻿​﻿‌‍‍​‌‍‌‌‌‍‌​​‍​‍‌﻿﻿‌

## Page Intent

**Type:** `unknown` (confidence 0)

## Section Roles

Reading order (top→bottom): nav → nav → nav → content → hero → feature-grid → nav → pricing-table → hero → hero → content → hero → faq → faq → content → footer → nav → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | content | Real-time conversations.
Real results​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍ | 0.3 |
| 4 | hero | Real-time conversations.
Real results​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍ | 0.85 |
| 5 | feature-grid | Why advertise on X?​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌ | 0.8 |
| 6 | nav | Why advertise on X?​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌ | 0.4 |
| 7 | pricing-table | Get $25 ​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿‍‌‍‍‌‌﻿‌​‌﻿‍‌ | 0.9 |
| 8 | hero | Built for business impact​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​ | 0.4 |
| 9 | hero | Start advertising on X ​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌ | 0.4 |
| 10 | content | Find the right format​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌‌‍﻿ | 0.3 |
| 11 | hero | Connect with an X Ads specialist​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍ | 0.4 |
| 12 | faq | Your questions, answered​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌ | 0.85 |
| 13 | faq | Your questions, answered​​​​‌﻿‍﻿​‍​‍‌‍﻿﻿‌﻿​‍‌‍‍‌‌‍‌﻿‌‍‍‌‌‍﻿‍​‍​‍​﻿‍‍​‍​‍‌﻿​﻿‌‍​‌ | 0.85 |
| 14 | content | — | 0.3 |
| 15 | footer | X Platform | 0.95 |
| 16 | nav | X Platform | 0.9 |
| 17 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 3 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.278)
**Counts:** total 12, svg 12, icon 8, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.73)

Evidence:
- tailwind-like class density 71%

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| blog | https://business.x.com/en/blog | ok |

## Component Screenshots

21 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 160 × 32 | `screenshots/button-default-0.png` |
| button--default | 1 | 160 × 32 | `screenshots/button-default-1.png` |
| button--default | 2 | 160 × 32 | `screenshots/button-default-2.png` |
| button--solid | 0 | 76 × 32 | `screenshots/button-solid-0.png` |
| button--solid | 1 | 103 × 32 | `screenshots/button-solid-1.png` |
| button--primary | 0 | 99 × 24 | `screenshots/button-primary-0.png` |
| button--primary | 1 | 110 × 24 | `screenshots/button-primary-1.png` |
| button--primary | 2 | 120 × 24 | `screenshots/button-primary-2.png` |
| button--secondary | 0 | 159 × 24 | `screenshots/button-secondary-0.png` |
| button--secondary | 1 | 159 × 24 | `screenshots/button-secondary-1.png` |
| button--secondary | 2 | 159 × 24 | `screenshots/button-secondary-2.png` |
| card--default--lg | 0 | 1040 × 862 | `screenshots/card-default-lg-0.png` |
| card--default--lg | 1 | 248 × 281 | `screenshots/card-default-lg-1.png` |
| card--default--lg | 2 | 248 × 281 | `screenshots/card-default-lg-2.png` |
| card--default | 0 | 1040 × 72 | `screenshots/card-default-0.png` |
| input--primary | 0 | 250 × 40 | `screenshots/input-primary-0.png` |
| input--primary | 1 | 250 × 40 | `screenshots/input-primary-1.png` |
| input--primary | 2 | 250 × 40 | `screenshots/input-primary-2.png` |
| button--secondary--lg | 0 | 24 × 24 | `screenshots/button-secondary-lg-0.png` |
| button--secondary--lg | 1 | 24 × 24 | `screenshots/button-secondary-lg-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `xVF` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
