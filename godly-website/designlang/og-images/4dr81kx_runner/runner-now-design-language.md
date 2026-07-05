# Design Language: Runner | Start Finishing with AI Workflow Automation

> Extracted from `https://runner.now/` on July 4, 2026
> 2662 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#7495ab` | rgb(116, 149, 171) | hsl(204, 25%, 56%) | 4 |
| Secondary | `#bf7743` | rgb(191, 119, 67) | hsl(25, 49%, 51%) | 6 |
| Accent | `#a86448` | rgb(168, 100, 72) | hsl(18, 40%, 47%) | 32 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 2771 |
| `#1d1b1b` | hsl(0, 4%, 11%) | 1679 |
| `#e7e7e7` | hsl(0, 0%, 91%) | 517 |
| `#888888` | hsl(0, 0%, 53%) | 116 |
| `#464242` | hsl(0, 3%, 27%) | 60 |
| `#ffffff` | hsl(0, 0%, 100%) | 57 |
| `#a1a1a1` | hsl(0, 0%, 63%) | 28 |
| `#282828` | hsl(0, 0%, 16%) | 24 |
| `#100e0e` | hsl(0, 7%, 6%) | 8 |
| `#6e6e6e` | hsl(0, 0%, 43%) | 6 |
| `#7f7973` | hsl(30, 5%, 47%) | 6 |
| `#f5f5f2` | hsl(60, 13%, 95%) | 4 |

### Background Colors

Used on large-area elements: `#fdfdfd`, `#fbfbf9`, `#bd7d44`, `#7495ab`, `#a79e8a`, `#ad6b50`, `#a1a1a1`, `#ffffff`, `#1d1b1b`, `#f5f5f2`

### Text Colors

Text color palette: `#000000`, `#1d1b1b`, `#e7e7e7`, `#a0553a`, `#a1a1a1`, `#252116`, `#fbfbf9`, `#030303`, `#464242`, `#a86448`

### Gradients

```css
background-image: radial-gradient(circle, rgba(0, 0, 0, 0.1) 0.75px, rgba(0, 0, 0, 0) 0.75px), radial-gradient(circle, rgba(0, 0, 0, 0.1) 0.75px, rgba(0, 0, 0, 0) 0.75px);
```

```css
background-image: linear-gradient(rgb(253, 253, 253) 40%, rgba(0, 0, 0, 0) 60%);
```

```css
background-image: radial-gradient(circle, rgba(255, 255, 255, 0.12) 0.75px, rgba(0, 0, 0, 0) 0.75px), radial-gradient(circle, rgba(255, 255, 255, 0.12) 0.75px, rgba(0, 0, 0, 0) 0.75px);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 2771 |
| `#1d1b1b` | text, background, border | 1679 |
| `#e7e7e7` | text | 517 |
| `#888888` | text | 116 |
| `#464242` | text | 60 |
| `#ffffff` | background, text | 57 |
| `#a86448` | background, text | 32 |
| `#a1a1a1` | text, background | 28 |
| `#282828` | text | 24 |
| `#a0553a` | text | 8 |
| `#100e0e` | text | 8 |
| `#bf7743` | background | 6 |
| `#6e6e6e` | text | 6 |
| `#7f7973` | border | 6 |
| `#7495ab` | background | 4 |
| `#f5f5f2` | background | 4 |
| `#a79e8a` | background | 2 |
| `#c4c1bd` | border | 2 |
| `#ff5f57` | background | 1 |
| `#febc2e` | background | 1 |
| `#28c840` | background | 1 |
| `#cccccc` | text | 1 |

## Typography

### Font Families

- **Geist** — used for all (2178 elements)
- **Geist Mono** — used for all (97 elements)
- **Exposure** — used for all (78 elements)
- **Rage Italic** — used for body (37 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 48px | 3rem | 400 | 48px | -2.09px | h1, br, span |
| 34px | 2.125rem | 400 | 37.4px | -0.5px | h2, span, img, picture |
| 30px | 1.875rem | 400 | 36px | -0.5px | span |
| 24px | 1.5rem | 400 | 32px | normal | h3 |
| 20px | 1.25rem | 400 | 24px | -0.5px | div, svg, g, line |
| 18px | 1.125rem | 400 | 21.6px | normal | h3 |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 15px | 0.9375rem | 400 | 22.5px | normal | div, span, svg, path |
| 14px | 0.875rem | 400 | 19.6px | normal | button, span, svg, path |
| 13px | 0.8125rem | 400 | 19.5px | -0.24px | button, svg, rect, div |
| 12px | 0.75rem | 400 | 16px | normal | nav, a, button, p |
| 11px | 0.6875rem | 500 | 15.7143px | normal | span, button, svg, path |
| 10px | 0.625rem | 400 | 14px | normal | p |

### Heading Scale

```css
h1 { font-size: 48px; font-weight: 400; line-height: 48px; }
h2 { font-size: 34px; font-weight: 400; line-height: 37.4px; }
h3 { font-size: 24px; font-weight: 400; line-height: 32px; }
h3 { font-size: 20px; font-weight: 400; line-height: 24px; }
h3 { font-size: 18px; font-weight: 400; line-height: 21.6px; }
h3 { font-size: 14px; font-weight: 400; line-height: 19.6px; }
h4 { font-size: 12px; font-weight: 400; line-height: 16px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (2622x), `500` (35x), `600` (5x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-20 | 20px | 1.25rem |
| spacing-24 | 24px | 1.5rem |
| spacing-30 | 30px | 1.875rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-56 | 56px | 3.5rem |
| spacing-60 | 60px | 3.75rem |
| spacing-64 | 64px | 4rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-148 | 148px | 9.25rem |
| spacing-160 | 160px | 10rem |
| spacing-179 | 179px | 11.1875rem |
| spacing-183 | 183px | 11.4375rem |
| spacing-192 | 192px | 12rem |
| spacing-203 | 203px | 12.6875rem |
| spacing-218 | 218px | 13.625rem |
| spacing-226 | 226px | 14.125rem |
| spacing-235 | 235px | 14.6875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 10 |
| md | 6px | 29 |
| md | 10px | 1 |
| lg | 16px | 4 |
| full | 30px | 1 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(37, 33, 22, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 1px -0.5px, rgba(0, 0, 0, 0.06) 0px 3px 3px -1.5px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(37, 33, 22, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 1px -0.5px, rgba(0, 0, 0, 0.06) 0px 3px 3px -1.5px, rgba(0, 0, 0, 0.06) 0px 6px 6px -3px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 1px 3px 0px;
```

## CSS Custom Properties

### Colors

```css
--c-primary: #1d1b1b;
--c-secondary: #6e6e6e;
--c-warm-accent: #a0553a;
--c-cool-accent: #9fa69f;
--foreground: #0a0a0a;
--popover: #fff;
--popover-foreground: #0a0a0a;
--border: #0000001a;
--ring: #a1a1a1;
--marketing-page-bg: #fdfdfd;
--marketing-card: #ffffffeb;
--marketing-card-strong: #fffffff5;
--marketing-card-subtle: #ffffff7a;
--marketing-card-muted: #c4c1bd3d;
--marketing-card-cream: #f5f5f2;
--marketing-border: #c4c1bd;
--marketing-border-strong: #1d1b1b2e;
--marketing-highlight-bg: #ffffff85;
--marketing-highlight-border: #1d1b1b14;
--marketing-header-bg: #fdfdfdb8;
--marketing-header-bg-strong: #fdfdfde0;
--marketing-header-border: #1d1b1b1a;
--marketing-primary-bg: #1d1b1b;
--marketing-primary-bg-hover: var(--marketing-primary-bg);
--marketing-primary-text: #e7e7e7;
--marketing-secondary-bg: #4420200f;
--marketing-secondary-bg-hover: #1d1b1b1a;
--marketing-secondary-text: #1d1b1b;
--marketing-badge-border: #1d1b1b1f;
--marketing-badge-bg: #ffffff9e;
--marketing-hero-panel-border: #c4c1bd3d;
--marketing-hero-panel-bg: #fdfdfd;
--marketing-hero-button-bg: #1d1b1b;
--marketing-soft-panel-bg: #fdfdfdd1;
--marketing-soft-panel-border: #c4c1bd2e;
--marketing-recommended-bg: #fdfdfd;
--marketing-footer-bg: #fdfdfd;
--marketing-footer-muted: #a1a1a1;
--marketing-accent: #a86448;
--marketing-accent-warm: #cd704c;
--marketing-accent-brown: #824b2f;
--marketing-muted: #c4c1bd;
--marketing-ambient-primary: #a8644826;
--marketing-ambient-secondary: #cd704c1a;
--tw-ring-shadow: 0 0 #0000;
--tw-inset-ring-shadow: 0 0 #0000;
--tw-ring-offset-color: #fff;
--color-white: #fff;
--color-gray-100: lab(96.1596% -.0823438 -1.13575);
--tw-ring-offset-width: 0px;
--tw-ring-offset-shadow: 0 0 #0000;
--color-green-600: lab(59.0978% -58.6621 41.2579);
--color-stone-100: lab(96.5286% -.0991821 .364268);
--border-angle: 0deg;
--tw-border-style: solid;
--color-red-600: lab(48.4493% 77.4328 61.5452);
--color-black: #000;
```

### Spacing

```css
--font-size: 16px;
--spacing: .25rem;
--tw-space-y-reverse: 0;
```

### Typography

```css
--marketing-header-text: #1d1b1b;
--marketing-badge-text: #474444;
--marketing-hero-panel-text: #1d1b1b;
--marketing-hero-button-text: #e7e7e7;
--marketing-soft-panel-text: #474444;
--marketing-soft-panel-strong-text: #1d1b1b;
--marketing-footer-text: #1d1b1b;
--text-2xl: 1.5rem;
--text-lg: 1.125rem;
--text-base--line-height: calc(1.5 / 1);
--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--text-lg--line-height: calc(1.75 / 1.125);
--font-sans: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--text-xs--line-height: calc(1 / .75);
--default-font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--font-weight-light: 300;
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--leading-snug: 1.375;
--text-2xl--line-height: calc(2 / 1.5);
--tracking-wide: .025em;
--font-weight-semibold: 600;
--text-sm: .875rem;
--leading-tight: 1.25;
--text-sm--line-height: calc(1.25 / .875);
--text-3xl--line-height: calc(2.25 / 1.875);
--text-3xl: 1.875rem;
--tracking-widest: .1em;
--text-xs: .75rem;
--font-weight-medium: 500;
--font-weight-normal: 400;
--text-base: 1rem;
--default-mono-font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--tracking-tight: -.025em;
```

### Shadows

```css
--marketing-header-shadow: none;
--marketing-hero-button-shadow: none;
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius-sm: .25rem;
--radius-2xl: 1rem;
--radius-md: .375rem;
--radius-lg: .5rem;
--radius-xs: .125rem;
--radius-xl: .75rem;
```

### Other

```css
--c-background: #fdfdfd;
--c-line: #bbb7b3;
--background: #fff;
--marketing-heading: #1d1b1b;
--marketing-copy: #1d1b1b;
--marketing-copy-strong: #1d1b1b;
--marketing-copy-soft: #464242;
--marketing-eyebrow: #a1a1a1;
--marketing-header-subtle: #a1a1a1;
--marketing-footer-subtle: #c4c1bd;
--marketing-footer-link: #1d1b1b;
--container-md: 28rem;
--tw-animation-delay: 0s;
--tw-outline-style: solid;
--lightningcss-dark: ;
--tw-animation-direction: normal;
--tw-enter-scale: 1;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-exit-rotate: 0;
--tw-scale-z: 1;
--container-sm: 24rem;
--tw-exit-translate-y: 0;
--tw-gradient-via-position: 50%;
--container-lg: 32rem;
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
--tw-gradient-from-position: 0%;
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--tw-animation-fill-mode: none;
--tw-exit-blur: 0;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--container-6xl: 72rem;
--tw-exit-translate-x: 0;
--container-3xl: 48rem;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0, 0, .2, 1);
--animate-spin: spin 1s linear infinite;
--tw-enter-translate-x: 0;
--tw-content: "";
--lightningcss-light: ;
--container-2xl: 42rem;
--tw-exit-scale: 1;
--tw-translate-x: 0;
--tw-enter-rotate: 0;
--tw-enter-translate-y: 0;
--tw-scale-x: 1;
--tw-enter-blur: 0;
--container-xl: 36rem;
--tw-enter-opacity: 1;
```

### Dependencies

```css
--marketing-primary-bg-hover: --marketing-primary-bg;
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
| sm | 640px | min-width |
| lg | 1024px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.2s`, `0.15s`, `0.68s`

### Common Transitions

```css
transition: all;
transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), fill 0.3s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), translate 0.2s cubic-bezier(0.4, 0, 0.2, 1), scale 0.2s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.68s cubic-bezier(0.22, 1, 0.36, 1);
transition: width 0.15s cubic-bezier(0, 0, 0.2, 1);
transition: transform 0.3s cubic-bezier(0, 0, 0.2, 1), translate 0.3s cubic-bezier(0, 0, 0.2, 1), scale 0.3s cubic-bezier(0, 0, 0.2, 1), rotate 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: opacity 0.3s ease-out, transform 0.3s ease-out;
```

### Keyframe Animations

**fadeIn**
```css
@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(4px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**slideInLeft**
```css
@keyframes slideInLeft {
  0% { opacity: 0; transform: translate(-8px); }
  100% { opacity: 1; transform: translate(0px); }
}
```

**heroPhraseIn**
```css
@keyframes heroPhraseIn {
  0% { opacity: 0; filter: blur(10px); transform: translateY(22px); }
  100% { opacity: 1; filter: blur(); transform: translateY(0px); }
}
```

**reveal-up**
```css
@keyframes reveal-up {
  0% { opacity: 0; transform: translateY(18px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**start-title-from-right**
```css
@keyframes start-title-from-right {
  0% { opacity: 0; transform: translate(28px); }
}
```

**start-title-from-left**
```css
@keyframes start-title-from-left {
  0% { opacity: 0; transform: translate(-28px); }
}
```

**start-title-to-left**
```css
@keyframes start-title-to-left {
  100% { opacity: 0; transform: translate(-28px); }
}
```

**start-title-to-right**
```css
@keyframes start-title-to-right {
  100% { opacity: 0; transform: translate(28px); }
}
```

**slow-float**
```css
@keyframes slow-float {
  0%, 100% { transform: translate(0px); }
  50% { transform: translateY(-18px); }
}
```

**app-cloud-scroll-left**
```css
@keyframes app-cloud-scroll-left {
  0% { transform: translate(0px); }
  100% { transform: translate(-50%); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (25 instances)

```css
.button {
  background-color: rgb(29, 27, 27);
  color: rgb(29, 27, 27);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 6px;
}
```

### Cards (27 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 6px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 1px 3px 0px;
  padding-top: 12px;
  padding-right: 12px;
}
```

### Links (75 instances)

```css
.link {
  color: rgb(29, 27, 27);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (1 instances)

```css
.navigatio {
  color: rgb(29, 27, 27);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: absolute;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(29, 27, 27);
  color: rgb(231, 231, 231);
  padding-top: 0px;
  padding-bottom: 80px;
  font-size: 16px;
}
```

### Modals (24 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Accordions (5 instances)

```css
.accordion {
  color: rgb(29, 27, 27);
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgba(0, 0, 0, 0.1);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(29, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 12px;
  font-weight: 400;
```

### Button — 14 instances, 6 variants

**Variant 1** (2 instances)

```css
  background: rgb(29, 27, 27);
  color: rgb(231, 231, 231);
  padding: 5px 10px 5px 16px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 13px;
  font-weight: 400;
```

**Variant 2** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: color(srgb 0.564706 0.556863 0.531373);
  padding: 0px 0px 0px 0px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 16px;
  font-weight: 400;
```

**Variant 3** (2 instances)

```css
  background: color(srgb 0.942353 0.941569 0.931961);
  color: rgb(37, 33, 22);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 16px;
  font-weight: 400;
```

**Variant 4** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(29, 27, 27);
  padding: 16px 0px 16px 0px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 20px;
  font-weight: 500;
```

**Variant 5** (1 instance)

```css
  background: rgb(253, 253, 253);
  color: rgb(29, 27, 27);
  padding: 5px 10px 5px 16px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 13px;
  font-weight: 400;
```

**Variant 6** (1 instance)

```css
  background: oklab(0.999994 0.0000455678 0.0000200868 / 0.2);
  color: rgb(231, 231, 231);
  padding: 5px 10px 5px 16px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 13px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(29, 27, 27);
  padding: 0px 16px 0px 16px;
  border-radius: 0px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 14px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(161, 161, 161);
  padding: 0px 16px 0px 16px;
  border-radius: 0px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 14px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: color(srgb 0.564706 0.556863 0.531373);
  padding: 0px 6px 0px 6px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 11px;
  font-weight: 400;
```

### Link — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(255, 255, 255, 0.92);
  color: rgb(29, 27, 27);
  padding: 24px 24px 24px 24px;
  border-radius: 0px;
  border: 2px dashed rgb(196, 193, 189);
  font-size: 16px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgb(245, 245, 242);
  color: rgb(29, 27, 27);
  padding: 16px 16px 16px 16px;
  border-radius: 16px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(245, 245, 242);
  color: rgb(29, 27, 27);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(0, 0, 0, 0.1);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**27 grid containers** and **372 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1220px | 0px |
| 1120px | 0px |
| 100% | 0px |
| 840px | 20px |
| 90% | 0px |
| 330px | 12px |
| 320px | 0px |
| 400px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 8x |
| 24-column | 6x |
| 12-column | 5x |
| 4-column | 4x |
| 2-column | 3x |
| 1-column | 1x |

### Grid Templates

```css
grid-template-columns: 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px;
grid-template-columns: 57.6562px 57.6562px 57.6562px 57.6562px 57.6562px 57.6562px 57.6562px 57.6562px 57.6562px 57.6562px 57.6562px 57.6562px;
gap: 48px;
grid-template-columns: 396px 396px 396px;
gap: 16px;
grid-template-columns: 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px 101.656px;
grid-template-columns: 406.656px 406.672px 406.656px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 292x |
| column/nowrap | 68x |
| row/wrap | 12x |

**Gap values:** `12px`, `16px`, `20px`, `2px`, `32px`, `48px`, `4px`, `6px`, `8px`, `normal 20px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 3 | Yes | 20447px |
| tablet (768px) | 16px | Yes | 4 | No | 13942px |
| desktop (1280px) | 16px | Yes | 4 | No | 10849px |
| wide (1920px) | 16px | Yes | 4 | No | 10849px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `36px` → `48px`
- Nav visibility: `hidden` → `visible`
- Hamburger menu: `shown` → `hidden`
- Max grid columns: `3` → `4`
- Page height: `20447px` → `13942px`

**768px → 1280px** (tablet → desktop):
- Page height: `13942px` → `10849px`

## Interaction States

### Button States

**"Usecases"**
```css
/* Hover */
opacity: 0.5 → 0.93124;
```
```css
/* Focus */
opacity: 0.5 → 1;
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) auto 1px;
```

**"Get started"**
```css
/* Hover */
background-color: rgb(29, 27, 27) → oklab(0.202174 0.00249437 0.000781573);
```
```css
/* Focus */
background-color: rgb(29, 27, 27) → color(srgb 0.0909804 0.0847059 0.0847059);
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) auto 1px;
```

**"Track open loops"**
```css
/* Focus */
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) auto 2px;
```

### Link Hover

```css
opacity: 0.5 → 0.887866;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 3 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#e7e7e7` | `#1d1b1b` | 13.86:1 | AAA |
| `#1d1b1b` | `#fdfdfd` | 16.86:1 | AAA |

## Design System Score

**Overall: 83/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 50/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 33 !important rules — prefer specificity over overrides
- 1276 duplicate CSS declarations

## Gradients

**3 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | circle | 2 | brand |
| linear | — | 2 | brand |
| radial | circle | 2 | brand |

```css
background: radial-gradient(circle, rgba(0, 0, 0, 0.1) 0.75px, rgba(0, 0, 0, 0) 0.75px);
background: linear-gradient(rgb(253, 253, 253) 40%, rgba(0, 0, 0, 0) 60%);
background: radial-gradient(circle, rgba(255, 255, 255, 0.12) 0.75px, rgba(0, 0, 0, 0) 0.75px);
```

## Z-Index Map

**6 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 100,100 | div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.x.-.0. .t.o.p.-.0. .z.-.[.1.0.0.]. .h.-.[.3.0.0.p.x.] |
| sticky | 10,50 | div.r.e.l.a.t.i.v.e. .z.-.1.0, svg.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.1.0, svg.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.1.0 |
| base | 0,9 | img.a.b.s.o.l.u.t.e. .-.b.o.t.t.o.m.-.2.0. .l.e.f.t.-.[.1.0.%.]. .z.-.0. .m.i.n.-.w.-.[.3.2.0.p.x.]. .m.a.x.-.w.-.[.3.2.0.p.x.]. .h.-.a.u.t.o, img.a.b.s.o.l.u.t.e. .t.o.p.-.4. .l.e.f.t.-.4. .l.g.:.t.o.p.-.[.8.0.p.x.]. .l.g.:.l.e.f.t.-.4. .z.-.1.1. .l.g.:.z.-.9. .h.-.[.8.5.p.x.]. .l.g.:.h.-.[.1.5.5.p.x.]. .w.-.a.u.t.o. .l.g.:.-.r.o.t.a.t.e.-.6 |

## SVG Icons

**46 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 14 |
| sm | 7 |
| md | 1 |
| lg | 3 |
| xl | 21 |

**Icon colors:** `rgba(255,255,255,0.15)`, `#e7e7e7`, `var(--marketing-border)`, `#A86448`, `currentColor`, `#ffffff`, `rgb(0, 0, 0)`, `white`, `black`, `rgba(0,0,0,0.12)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| MD Thermochrome | self-hosted | 400, 500 | normal |
| Geist | self-hosted | 400, 500, 600 | normal |
| Geist Mono | self-hosted | 400, 500, 700 | normal |
| Instrument Serif | self-hosted | 400 | normal, italic |
| Inter | self-hosted | 400, 500, 600, 700 | normal |
| Exposure | self-hosted | 400 | normal |
| Rage Italic | self-hosted | 400 | italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 130 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 16 | objectFit: contain, borderRadius: 0px, shape: square |
| gallery | 2 | objectFit: fill, borderRadius: 0px, shape: square |
| hero | 1 | objectFit: cover, borderRadius: 30px 6px 6px, shape: pill |

**Aspect ratios:** 1:1 (121x), 4:3 (11x), 5.9:1 (7x), 3:2 (3x), 2:3 (3x), 16:9 (2x), 2.1:1 (1x), 21:9 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `680ms` | 680 |

### Easing Families

- **custom** (136 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-out** (18 uses) — `cubic-bezier(0.22, 1, 0.36, 1)`, `cubic-bezier(0, 0, 0.2, 1)`
- **ease-in-out** (70 uses) — `ease`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `fadeIn` | slide-y | opacity, transform | 12 |
| `slideInLeft` | slide | opacity, transform | 8 |
| `heroPhraseIn` | slide-y | opacity, filter, transform | 1 |
| `accordion-down` | custom | height | 1 |
| `accordion-up` | custom | height | 4 |

## Component Anatomy

### button — 20 instances

**Slots:** label
**Variants:** primary · outline
**Sizes:** xs · md

| variant | count | sample label |
|---|---|---|
| primary | 8 | Get started |
| default | 7 | Usecases |
| outline | 5 | What is Runner? |

### card — 4 instances

**Slots:** heading, description

## Brand Voice

**Tone:** friendly · **Pronoun:** we→you · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **get** (4)
- **usecases** (1)
- **track** (1)
- **run** (1)
- **prep** (1)
- **clear** (1)
- **my** (1)
- **create** (1)

### Button Copy Patterns

- "get started" (4×)
- "usecases" (1×)
- "track open loops" (1×)
- "run my outreach" (1×)
- "prep & follow up" (1×)
- "clear every inbox" (1×)
- "my project" (1×)
- "create your own

build any workflow in 1 minute, with just your voice." (1×)
- "what is runner?" (1×)
- "which apps and tools does runner work with?" (1×)

### Sample Headings

> The AI app that saves
you 14+ hours a week
> Talk to, monitor, and automate the apps 
 you use everyday
> Today
> Buy back your time with these popular workflows
> Track open loops
> The AI app that saves
you 14+ hours a week
> Talk to, monitor, and automate the apps 
 you use everyday
> Today
> Buy back your time with these popular workflows
> Track open loops

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** Stop asking. Start finishing. Runner connects Gmail, Calendar, Drive, Slack, and local files so you can prep meetings, draft follow-through, and get work done.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): steps → cta → faq → content → nav → steps → content → testimonial → comparison → content → content → testimonial → pricing-table → faq → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | faq | — | 0.85 |
| 1 | nav | — | 0.9 |
| 2 | steps | The AI app that saves
you 14+ hours a week | 0.75 |
| 3 | cta | The AI app that saves
you 14+ hours a week | 0.75 |
| 4 | steps | Today | 0.75 |
| 5 | content | Buy back your time with these popular workflows | 0.3 |
| 6 | content | You talk, Runner runs | 0.3 |
| 7 | testimonial | Buy back your time with these popular workflows | 0.8 |
| 8 | comparison | What makes Runner different? | 0.7 |
| 9 | content | Your data is kept safe | 0.3 |
| 10 | content | Connects to the apps you already use | 0.3 |
| 11 | testimonial | You’re in good company with Runner | 0.8 |
| 12 | pricing-table | Pricing | 0.9 |
| 13 | faq | FAQ | 0.85 |
| 14 | footer | Use AI to buy back your time | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.228 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 30px |
| backdrop-filter in use | no |
| Gradients | 3 |

## Imagery Style

**Label:** `photography` (confidence 0.023)
**Counts:** total 149, svg 103, icon 127, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.596)

Evidence:
- tailwind-like class density 60%

## Component Screenshots

17 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default--xs | 0 | 56 × 16 | `screenshots/button-default-xs-0.png` |
| button--primary--md | 0 | 200 × 45 | `screenshots/button-primary-md-0.png` |
| button--primary--md | 1 | 260 × 45 | `screenshots/button-primary-md-1.png` |
| button--primary--md | 2 | 200 × 45 | `screenshots/button-primary-md-2.png` |
| button--primary | 0 | 305 × 32 | `screenshots/button-primary-0.png` |
| button--primary | 1 | 305 × 32 | `screenshots/button-primary-1.png` |
| button--primary | 2 | 305 × 32 | `screenshots/button-primary-2.png` |
| button--default | 0 | 24 × 24 | `screenshots/button-default-0.png` |
| button--default | 1 | 24 × 24 | `screenshots/button-default-1.png` |
| button--default | 2 | 28 × 28 | `screenshots/button-default-2.png` |
| card--default--lg | 0 | 396 × 220 | `screenshots/card-default-lg-0.png` |
| card--default | 0 | 359 × 180 | `screenshots/card-default-0.png` |
| card--default | 1 | 359 × 180 | `screenshots/card-default-1.png` |
| card--default | 2 | 359 × 180 | `screenshots/card-default-2.png` |
| button--outline--md | 0 | 903 × 62 | `screenshots/button-outline-md-0.png` |
| button--outline--md | 1 | 903 × 62 | `screenshots/button-outline-md-1.png` |
| button--outline--md | 2 | 903 × 62 | `screenshots/button-outline-md-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Geist` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
