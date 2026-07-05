# Design Language: Aside | The browser built to do real work for you

> Extracted from `https://aside.com/` on July 4, 2026
> 1050 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 58 |
| `#2c2c2c` | hsl(0, 0%, 17%) | 36 |
| `#ffffff` | hsl(0, 0%, 100%) | 9 |
| `#c8c8c8` | hsl(0, 0%, 78%) | 1 |
| `#d0d6d8` | hsl(195, 9%, 83%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`

### Text Colors

Text color palette: `#010101`, `#2c2c2c`, `#ffffff`, `#d0d6d8`

### Gradients

```css
background-image: radial-gradient(48% 6% at 50% 88%, rgba(0, 0, 0, 0.28) 0%, rgba(0, 0, 0, 0.16) 42%, rgba(0, 0, 0, 0) 100%), radial-gradient(56% 10% at 50% 92%, rgba(0, 0, 0, 0.14) 0%, rgba(0, 0, 0, 0.07) 48%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.94) 100%);
```

```css
background-image: linear-gradient(lab(98.26 0 0) 0%, lab(100 0 0) 100%);
```

```css
background-image: radial-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.28) 28%, rgba(0, 0, 0, 0.1) 54%, rgba(0, 0, 0, 0) 76%);
```

```css
background-image: linear-gradient(lab(100 0 0) 18%, lab(98.26 0 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 58 |
| `#2c2c2c` | text | 36 |
| `#ffffff` | background, text | 9 |
| `#c8c8c8` | background | 1 |
| `#d0d6d8` | text | 1 |

## Typography

### Font Families

- **Geist** — used for body (961 elements)
- **displayFont** — used for all (89 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 48px | 3rem | 400 | 52px | -0.48px | h1, span, br, script |
| 44px | 2.75rem | 450 | 48px | normal | h2, span, br, script |
| 30px | 1.875rem | 500 | 40px | normal | h3, span, script, br |
| 20px | 1.25rem | 400 | 28px | normal | p, span |
| 18px | 1.125rem | 400 | 28px | normal | p, a, br, span |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 14px | 0.875rem | 500 | 20px | normal | ul, li, button, a |
| 13px | 0.8125rem | 500 | 19.5px | normal | div |
| 12px | 0.75rem | 550 | 16px | 0.12px | a, span, svg, path |

### Heading Scale

```css
h1 { font-size: 48px; font-weight: 400; line-height: 52px; }
h2 { font-size: 44px; font-weight: 450; line-height: 48px; }
h3 { font-size: 30px; font-weight: 500; line-height: 40px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (803x), `500` (195x), `450` (48x), `550` (4x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-64 | 64px | 4rem |
| spacing-79 | 79px | 4.9375rem |
| spacing-96 | 96px | 6rem |
| spacing-128 | 128px | 8rem |
| spacing-144 | 144px | 9rem |
| spacing-223 | 223px | 13.9375rem |
| spacing-264 | 264px | 16.5rem |
| spacing-275 | 275px | 17.1875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 2 |
| md | 6px | 3 |
| lg | 11px | 21 |
| xl | 17px | 13 |
| xl | 22px | 2 |
| full | 34px | 2 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455677 0.0000200868 / 0.8) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.147999 -0.00263609 -0.0030061 / 0.2) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0 / 0.15) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0 / 0.15) 0px 0px 0px 0.5px, oklab(0 0 0 / 0.05) 0px 4px 6px -1px, oklab(0 0 0 / 0.05) 0px 2px 4px -2px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0 / 0.15) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.05) 0px 0px 4px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0 / 0.15) 0px 0px 0px 0.5px, oklab(0 0 0 / 0.1) 0px 1px 3px 0px, oklab(0 0 0 / 0.1) 0px 1px 2px -1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 1px 3px 0px, oklab(0 0 0 / 0.1) 0px 1px 2px -1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0 / 0.15) 0px 0px 0px 0.5px, oklab(0 0 0 / 0.1) 0px 10px 15px -3px, oklab(0 0 0 / 0.1) 0px 4px 6px -4px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0 / 0.15) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px inset;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
```

## CSS Custom Properties

### Colors

```css
--card: #fff;
--card-foreground: #0a0a0a;
--popover: #fff;
--popover-foreground: #0a0a0a;
--primary: var(--color-mist-950);
--primary-foreground: #fafafa;
--secondary: #f5f5f5;
--secondary-foreground: #171717;
--muted: #f5f5f5;
--muted-foreground: var(--color-neutral-500);
--accent: #f5f5f5;
--accent-foreground: #171717;
--destructive: #e40014;
--border: #e5e5e5;
--ring: #a1a1a1;
--chart-1: #d4d4d4;
--chart-2: #737373;
--chart-3: #525252;
--chart-4: #404040;
--chart-5: #262626;
--sidebar-foreground: #0a0a0a;
--sidebar-primary: #171717;
--sidebar-primary-foreground: #fafafa;
--sidebar-accent: #f5f5f5;
--sidebar-accent-foreground: #171717;
--sidebar-border: #e5e5e5;
--sidebar-ring: #a1a1a1;
--foreground: var(--color-mist-950);
--surface-primary: #fff;
--surface-secondary: #ffffffd9;
--surface-primary-foreground: #0a0a0ad9;
--surface-secondary-foreground: #0a0a0a8c;
--surface-tertiary-foreground: #0a0a0a40;
--border-surface: #0a0a0a1a;
--border-surface-strong: #0a0a0a26;
--color-muted-foreground: lab(48.496% 0 0);
--color-amber-400: lab(80.1641% 16.6016 99.2089);
--tw-ring-shadow: 0 0 #0000;
--color-sky-500: lab(63.3038% -18.433 -51.0407);
--color-neutral-600: lab(34.924% 0 0);
--color-neutral-500: lab(48.496% 0 0);
--color-neutral-300: lab(84.92% 0 -.0000119209);
--tw-inset-ring-shadow: 0 0 #0000;
--color-neutral-200: lab(90.952% 0 -.0000119209);
--color-green-500: lab(70.5521% -66.5147 45.8073);
--color-emerald-600: lab(55.0481% -49.9246 15.93);
--tw-ring-offset-color: #fff;
--color-white: #fff;
--color-red-400: lab(63.7053% 60.745 31.3109);
--color-red-500: lab(55.4814% 75.0732 48.8528);
--color-background: lab(100% 0 0);
--tw-ring-offset-width: 0px;
--color-neutral-700: lab(27.036% 0 0);
--color-sky-50: lab(97.3623% -2.33802 -4.13098);
--color-neutral-50: lab(98.26% 0 0);
--color-sky-700: lab(41.6013% -9.10804 -42.5647);
--color-neutral-900: lab(7.78201% -.0000149012 0);
--tw-ring-offset-shadow: 0 0 #0000;
--color-neutral-100: lab(96.52% -.0000298023 .0000119209);
--color-orange-500: lab(64.272% 57.1788 90.3583);
--color-sky-400: lab(70.687% -23.6078 -45.9483);
--color-mist-800: lab(15.9728% -2.89693 -2.50866);
--color-amber-500: lab(72.7183% 31.8672 97.9407);
--color-rose-500: lab(56.101% 79.4328 31.4532);
--color-emerald-500: lab(66.9756% -58.27 19.5419);
--color-sky-950: lab(17.8299% -5.31271 -21.1584);
--color-amber-700: lab(47.2709% 42.9082 69.2966);
--tw-border-style: solid;
--color-border: lab(90.952% 0 -.0000119209);
--color-primary: lab(2.93655% -.435196 -.608262);
--color-neutral-950: lab(2.75381% 0 0);
--color-black: #000;
--color-neutral-400: lab(66.128% -.0000298023 .0000119209);
--color-foreground: lab(2.93655% -.435196 -.608262);
--color-neutral-800: lab(15.204% 0 -.00000596046);
--color-mist-950: lab(2.93655% -.435196 -.608262);
--color-amber-50: lab(98.6252% -.635922 8.42309);
```

### Spacing

```css
--tw-space-x-reverse: 0;
--spacing: .25rem;
--tw-space-y-reverse: 0;
```

### Typography

```css
--text-2xl: 1.5rem;
--text-lg: 1.125rem;
--text-5xl--line-height: 1;
--leading-normal: 1.5;
--text-base--line-height: calc(1.5 / 1);
--font-mono: "Geist Mono", "Geist Mono Fallback";
--tracking-display: -.01em;
--text-lg--line-height: calc(1.75 / 1.125);
--font-sans: "Geist", "Geist Fallback";
--font-weight-bold: 700;
--default-font-family: "Geist", "Geist Fallback";
--text-xs--line-height: calc(1 / .75);
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--leading-snug: 1.375;
--text-2xl--line-height: calc(2 / 1.5);
--text-xl--line-height: calc(1.75 / 1.25);
--font-weight-semibold: 600;
--text-sm: .875rem;
--text-4xl: 2.25rem;
--tracking-normal: 0em;
--text-sm--line-height: calc(1.25 / .875);
--text-3xl--line-height: calc(2.25 / 1.875);
--text-5xl: 3rem;
--text-3xl: 1.875rem;
--tracking-widest: .1em;
--font-weight-medium: 500;
--font-weight-normal: 400;
--text-xs: .75rem;
--font-display: "displayFont", "displayFont Fallback";
--text-4xl--line-height: calc(2.5 / 2.25);
--text-base: 1rem;
--default-mono-font-family: "Geist Mono", "Geist Mono Fallback";
--tracking-tight: -.025em;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--drop-shadow-sm: 0 1px 2px #00000026;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius: .625rem;
--radius-2xl: calc(1rem * 1.4);
--radius-md: calc(.375rem * 1.4);
--radius-lg: calc(.5rem * 1.4);
--radius-3xl: calc(1.5rem * 1.4);
--radius-xs: .125rem;
--radius-xl: calc(.75rem * 1.4);
```

### Other

```css
--brand: var(--color-sky-500);
--input: #e5e5e5;
--sidebar: #fafafa;
--background: #fff;
--web-content-background: var(--background);
--surface-tertiary: #ffffff8c;
--container-md: 28rem;
--squircle-factor: 1.4;
--aspect-video: 16 / 9;
--blur-lg: 16px;
--tw-animation-delay: 0s;
--tw-outline-style: solid;
--breakpoint-xl: 80rem;
--tw-animation-direction: normal;
--tw-enter-scale: 1;
--blur-xl: 24px;
--tw-divide-x-reverse: 0;
--tw-gradient-from: rgba(0, 0, 0, 0);
--breakpoint-2xl: 96rem;
--tw-gradient-to: rgba(0, 0, 0, 0);
--blur-3xl: 64px;
--tw-exit-rotate: 0;
--tw-scale-z: 1;
--container-sm: 24rem;
--tw-exit-translate-y: 0;
--tw-gradient-via-position: 50%;
--tw-scroll-snap-strictness: proximity;
--container-lg: 32rem;
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
--container-xs: 20rem;
--tw-gradient-from-position: 0%;
--bottom-mask-height: 24px;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--tw-animation-fill-mode: none;
--tw-exit-blur: 0;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--tw-exit-translate-x: 0;
--container-3xl: 48rem;
--blur-xs: 4px;
--tw-translate-y: 0;
--blur-md: 12px;
--animate-spin: spin 1s linear infinite;
--tw-enter-translate-x: 0;
--container-4xl: 56rem;
--top-mask-height: 0px;
--tw-content: "";
--breakpoint-md: 48rem;
--bottom-mask-solid-height: 0px;
--container-2xl: 42rem;
--tw-exit-scale: 1;
--tw-translate-x: 0;
--tw-enter-rotate: 0;
--top-mask-solid-height: 0px;
--tw-scale-x: 1;
--tw-enter-translate-y: 0;
--tw-enter-blur: 0;
--breakpoint-sm: 40rem;
--container-xl: 36rem;
--tw-enter-opacity: 1;
--blur-sm: 8px;
```

### Dependencies

```css
--primary: --color-mist-950;
--muted-foreground: --color-neutral-500;
--brand: --color-sky-500;
--foreground: --color-mist-950;
--web-content-background: --background;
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

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.15s`, `0.2s`

### Common Transitions

```css
transition: all;
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), fill 0.2s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), translate 0.2s cubic-bezier(0.4, 0, 0.2, 1), scale 0.2s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.2s cubic-bezier(0.4, 0, 0.2, 1), filter 0.2s cubic-bezier(0.4, 0, 0.2, 1), -webkit-backdrop-filter 0.2s cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 0.2s cubic-bezier(0.4, 0, 0.2, 1), display 0.2s cubic-bezier(0.4, 0, 0.2, 1), content-visibility 0.2s cubic-bezier(0.4, 0, 0.2, 1), overlay 0.2s cubic-bezier(0.4, 0, 0.2, 1), pointer-events 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**show-top-mask**
```css
@keyframes show-top-mask {
  100% { --top-mask-height: calc(var(--scroll-fade-mask-height) + var(--top-mask-solid-height)); }
}
```

**hide-bottom-mask**
```css
@keyframes hide-bottom-mask {
  100% { --bottom-mask-height: 0px; }
}
```

**subscription-marquee**
```css
@keyframes subscription-marquee {
  100% { transform: translate(-610px); }
}
```

**thinking-gradient**
```css
@keyframes thinking-gradient {
  0% { background-position: 100% 0px; }
  100% { background-position: -100% 0px; }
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
  0% { opacity: var(--tw-enter-opacity,1); transform: translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0)scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1))rotate(var(--tw-enter-rotate,0)); filter: blur(var(--tw-enter-blur,0)); }
}
```

**exit**
```css
@keyframes exit {
  100% { opacity: var(--tw-exit-opacity,1); transform: translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0)scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1))rotate(var(--tw-exit-rotate,0)); filter: blur(var(--tw-exit-blur,0)); }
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

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (18 instances)

```css
.button {
  background-color: lab(2.93655 -0.435196 -0.608262);
  color: lab(2.93655 -0.435196 -0.608262);
  font-size: 14px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (9 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 11.2px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (32 instances)

```css
.link {
  color: lab(2.93655 -0.435196 -0.608262);
  font-size: 14px;
  font-weight: 500;
}
```

### Navigation (2 instances)

```css
.navigatio {
  background-color: lab(100 0 0);
  color: lab(2.93655 -0.435196 -0.608262);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 16px;
  padding-right: 16px;
  position: relative;
}
```

### Footer (1 instances)

```css
.foote {
  color: lab(2.93655 -0.435196 -0.608262);
  padding-top: 96px;
  padding-bottom: 96px;
  font-size: 16px;
}
```

### Modals (7 instances)

```css
.modal {
  background-color: lab(2.93655 -0.435196 -0.608262);
  border-radius: 16.8px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px;
  padding-top: 0px;
  padding-right: 12px;
}
```

### Tabs (3 instances)

```css
.tab {
  color: oklab(0.147999 -0.00263609 -0.0030061 / 0.6);
  font-size: 14px;
  font-weight: 500;
  padding-top: 2px;
  padding-right: 12px;
  border-radius: 11.2px;
}
```

### Tooltips (10 instances)

```css
.tooltip {
  color: lab(2.93655 -0.435196 -0.608262);
  font-size: 12px;
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 12px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 11 instances, 1 variant

**Variant 1** (11 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(2.93655 -0.435196 -0.608262);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: lab(2.93655 -0.435196 -0.608262);
  color: lab(98.26 0 0);
  padding: 0px 12px 0px 12px;
  border-radius: 3.35544e+07px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 16px;
  font-weight: 500;
```

### Button — 3 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(48.496 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 16.8px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: lab(2.93655 -0.435196 -0.608262);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 1px solid oklab(0 0 0 / 0.06);
  font-size: 14px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: lab(96.52 -0.0000298023 0.0000119209);
  color: lab(7.78201 -0.0000149012 0);
  padding: 0px 12px 0px 12px;
  border-radius: 16.8px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 16px;
  font-weight: 500;
```

## Layout System

**4 grid containers** and **125 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1536px | 96px |
| 896px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 2x |
| 8-column | 1x |
| 2-column | 1x |

### Grid Templates

```css
grid-template-columns: 330px 330px 330px;
gap: 24px;
grid-template-columns: 330px 330px 330px;
gap: 24px;
grid-template-columns: 436px 436px;
gap: 24px;
grid-template-columns: 400px 400px 400px 400px 400px 400px 400px 400px;
gap: 80px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 112x |
| column/nowrap | 12x |
| row/wrap | 1x |

**Gap values:** `10px`, `12px`, `16px`, `24px`, `24px 12px`, `2px`, `40px`, `4px`, `64px`, `6px`, `80px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 8 | Yes | 7272px |
| tablet (768px) | 16px | Yes | 8 | No | 6980px |
| desktop (1280px) | 16px | Yes | 8 | No | 7700px |
| wide (1920px) | 16px | Yes | 8 | No | 7712px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `36px` → `44px`
- Hamburger menu: `shown` → `hidden`
- Page height: `7272px` → `6980px`

**768px → 1280px** (tablet → desktop):
- H1 size: `44px` → `48px`
- Page height: `6980px` → `7700px`

## Interaction States

### Button States

**"Features"**
```css
/* Focus */
color: lab(2.93655 -0.435196 -0.608262) → oklab(0.489724 -0.000432645 -0.000477448);
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 1px;
```

**"Use cases"**
```css
/* Focus */
color: lab(2.93655 -0.435196 -0.608262) → oklab(0.431804 -0.000806113 -0.000906036);
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 1px;
```

**"Resources"**
```css
/* Focus */
color: lab(2.93655 -0.435196 -0.608262) → oklab(0.523675 -0.000213727 -0.000226219);
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 1px;
```

### Link Hover

```css
background-color: rgba(0, 0, 0, 0) → oklab(0.147999 -0.00263609 -0.0030061 / 0.05);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 87/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 90/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 78/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 105 !important rules — prefer specificity over overrides
- 1156 duplicate CSS declarations

## Gradients

**6 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | — | 4 | bold |
| radial | — | 4 | bold |
| linear | 90deg | 2 | brand |
| linear | — | 2 | brand |
| radial | — | 4 | bold |
| linear | — | 2 | brand |

```css
background: radial-gradient(48% 6% at 50% 88%, rgba(0, 0, 0, 0.28) 0%, rgba(0, 0, 0, 0.16) 42%, rgba(0, 0, 0, 0) 100%);
background: radial-gradient(56% 10% at 50% 92%, rgba(0, 0, 0, 0.14) 0%, rgba(0, 0, 0, 0.07) 48%, rgba(0, 0, 0, 0) 100%);
background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.94) 100%);
background: linear-gradient(lab(98.26 0 0) 0%, lab(100 0 0) 100%);
background: radial-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.28) 28%, rgba(0, 0, 0, 0.1) 54%, rgba(0, 0, 0, 0) 76%);
```

## Z-Index Map

**7 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,50 | div.t.e.x.t.-.f.o.r.e.g.r.o.u.n.d. .b.o.r.d.e.r.-.g.l.a.s.s. .b.g.-.w.e.b.-.c.o.n.t.e.n.t.-.b.a.c.k.g.r.o.u.n.d./.8.0. .@.c.o.n.t.a.i.n.e.r./.b.r.o.w.s.e.r.-.f.r.a.m.e. .m.x.-.a.u.t.o. .f.l.e.x. .w.-.f.u.l.l. .o.v.e.r.f.l.o.w.-.h.i.d.d.e.n. .r.o.u.n.d.e.d.-.2.x.l. .s.h.a.d.o.w.-.x.l. .a.b.s.o.l.u.t.e. .t.o.p.-.p.x. .h.-.[.7.2.0.p.x.]. .m.a.x.-.w.-.n.o.n.e. .a.s.p.e.c.t.-.a.u.t.o. .[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.b.u.f.f.e.r.:.6.0.p.x.]. .[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.h.o.r.i.z.o.n.t.a.l.-.i.n.s.e.t.:.1.2.0.p.x.]. .[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.m.a.x.-.w.i.d.t.h.:.1.3.2.0.p.x.]. .[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.m.i.n.-.w.i.d.t.h.:.1.2.0.0.p.x.]. .[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.t.r.a.n.s.f.o.r.m.:.n.o.n.e.]. .[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.t.r.a.n.s.f.o.r.m.-.o.r.i.g.i.n.-.x.:.l.e.f.t.]. .[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.t.r.a.n.s.f.o.r.m.-.o.r.i.g.i.n.-.y.:.t.o.p.]. .m.a.x.-.[.1.4.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.l.e.f.t.:.c.a.l.c.(.6.6...6.6.6.6.6.7.p.x._.-._.5...5.5.5.5.5.6.%.).]. .m.a.x.-.[.1.4.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.w.i.d.t.h.:.c.a.l.c.(.1.1.1...1.1.1.1.1.1.%._.-._.1.3.3...3.3.3.3.3.3.p.x.).]. .m.a.x.-.[.1.4.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.t.r.a.n.s.f.o.r.m.:.s.c.a.l.e.(.0...9.).]. .m.a.x.-.[.1.4.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.t.r.a.n.s.f.o.r.m.-.o.r.i.g.i.n.-.x.:.c.e.n.t.e.r.]. .m.a.x.-.[.1.2.8.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.b.u.f.f.e.r.:.3.2.p.x.]. .m.a.x.-.[.1.2.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.l.e.f.t.:.c.a.l.c.(.7.5.p.x._.-._.1.2...5.%.).]. .m.a.x.-.[.1.2.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.w.i.d.t.h.:.c.a.l.c.(.1.2.5.%._.-._.1.5.0.p.x.).]. .m.a.x.-.[.1.2.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.t.r.a.n.s.f.o.r.m.:.s.c.a.l.e.(.0...8.).]. .m.a.x.-.[.1.0.6.0.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.l.e.f.t.:.c.a.l.c.(.8.5...7.1.4.2.8.6.p.x._.-._.2.1...4.2.8.5.7.1.%.).]. .m.a.x.-.[.1.0.6.0.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.w.i.d.t.h.:.c.a.l.c.(.1.4.2...8.5.7.1.4.3.%._.-._.1.7.1...4.2.8.5.7.1.p.x.).]. .m.a.x.-.[.1.0.6.0.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.t.r.a.n.s.f.o.r.m.:.s.c.a.l.e.(.0...7.).]. .m.a.x.-.[.9.6.8.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.l.e.f.t.:.6.0.p.x.]. .m.a.x.-.[.9.6.8.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.w.i.d.t.h.:.1.2.1.1...4.2.8.5.7.1.p.x.]. .m.a.x.-.[.9.6.8.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.t.r.a.n.s.f.o.r.m.-.o.r.i.g.i.n.-.x.:.l.e.f.t.]. .m.a.x.-.[.1.0.2.5.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.b.u.f.f.e.r.:.2.8.p.x.]. .m.a.x.-.[.6.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.b.u.f.f.e.r.:.3.6.p.x.]. .m.a.x.-.[.6.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.l.e.f.t.:.m.a.x.(.v.a.r.(.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.b.u.f.f.e.r.).,.c.a.l.c.(.(.1.0.0.%._.-._.c.l.a.m.p.(.v.a.r.(.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.m.i.n.-.w.i.d.t.h.).,.c.a.l.c.(.1.0.0.%._.-._.v.a.r.(.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.h.o.r.i.z.o.n.t.a.l.-.i.n.s.e.t.).).,.v.a.r.(.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.m.a.x.-.w.i.d.t.h.).).)./.2.).).]. .m.a.x.-.[.6.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.w.i.d.t.h.:.c.l.a.m.p.(.v.a.r.(.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.m.i.n.-.w.i.d.t.h.).,.c.a.l.c.(.1.0.0.%._.-._.v.a.r.(.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.h.o.r.i.z.o.n.t.a.l.-.i.n.s.e.t.).).,.v.a.r.(.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.m.a.x.-.w.i.d.t.h.).).]. .m.a.x.-.[.6.4.1.p.x.].:.[.-.-.b.r.o.w.s.e.r.-.f.r.a.m.e.-.t.r.a.n.s.f.o.r.m.:.s.c.a.l.e.(.0...5.).]. .z.-.1.0, div.a.b.s.o.l.u.t.e. .t.o.p.-.0. .r.i.g.h.t.-.0. .l.e.f.t.-.0. .z.-.1.0. .f.l.e.x. .h.-.8. .i.t.e.m.s.-.c.e.n.t.e.r. .g.a.p.-.1...5. .r.o.u.n.d.e.d.-.t.-.x.l. .b.g.-.n.e.u.t.r.a.l.-.2.0.0./.8.0. .p.x.-.3. .t.e.x.t.-.x.s. .l.e.a.d.i.n.g.-.4. .f.o.n.t.-.m.e.d.i.u.m. .t.e.x.t.-.n.e.u.t.r.a.l.-.8.0.0. .b.a.c.k.d.r.o.p.-.b.l.u.r.-.m.d, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .t.o.p.-.0. .r.i.g.h.t.-.0. .b.o.t.t.o.m.-.0. .z.-.1.0. .h.i.d.d.e.n. .w.-.[.3.6.0.p.x.]. .m.a.x.-.[.9.6.8.p.x.].:.b.l.o.c.k. .m.a.x.-.[.6.4.1.p.x.].:.h.i.d.d.e.n |
| base | 0,9 | div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .z.-.0. .r.o.u.n.d.e.d.-.f.u.l.l, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .z.-.0. .r.o.u.n.d.e.d.-.f.u.l.l, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .z.-.0. .r.o.u.n.d.e.d.-.f.u.l.l |

## SVG Icons

**42 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 25 |
| sm | 5 |
| md | 3 |
| lg | 4 |
| xl | 5 |

**Icon colors:** `currentColor`, `#090B0C`, `#FB413B`, `url(#paint0_linear_2799_8053)`, `url(#paint1_linear_2799_8053)`, `white`, `#0ACF83`, `#A259FF`, `#F24E1E`, `#FF7262`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| displayFont | self-hosted | 100 900 | normal |
| Geist | self-hosted | 100 900 | normal |
| Geist Mono | self-hosted | 100 900 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 10 | objectFit: cover, borderRadius: 16.8px, shape: rounded |
| thumbnail | 5 | objectFit: fill, borderRadius: 2px, shape: rounded |
| gallery | 2 | objectFit: fill, borderRadius: 0px, shape: square |
| avatar | 1 | objectFit: fill, borderRadius: 3.35544e+07px, shape: circular |

**Aspect ratios:** 1:1 (14x), 16:9 (2x), 3:2 (1x), 3.39:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |

### Easing Families

- **custom** (19 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

## Component Anatomy

### button — 16 instances

**Slots:** label
**Variants:** outline · destructive
**Sizes:** medium · xl · sm · md

| variant | count | sample label |
|---|---|---|
| outline | 9 | Features |
| destructive | 7 | Download |

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (balanced)

### Top CTA Verbs

- **download** (4)
- **features** (2)
- **use** (2)
- **resources** (2)
- **online** (1)
- **bu** (1)
- **odyssey** (1)
- **learn** (1)

### Button Copy Patterns

- "download" (4×)
- "features" (2×)
- "use cases" (2×)
- "resources" (2×)
- "online-mind2web" (1×)
- "bu bench v1" (1×)
- "odyssey" (1×)
- "learn more" (1×)

### Sample Headings

> The most intelligent AI assistant,
but it’s a browser.
> Anything you do in a browser,
Aside can do for you.
> The SOTA browser agent.
> Memory that knows what you’re working on.
> Password that works with AI.
> The most intelligent AI assistant,
but it’s a browser.
> Anything you do in a browser,
Aside can do for you.
> The SOTA browser agent.
> Memory that knows what you’re working on.
> Password that works with AI.

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** A browser that gets complex work done across your websites, accounts, and history.

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): feature-grid → nav → hero → content → nav → features → footer → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | feature-grid | The most intelligent AI assistant,
but it’s a browser. | 0.8 |
| 1 | nav | — | 0.9 |
| 2 | hero | The most intelligent AI assistant,
but it’s a browser. | 0.85 |
| 3 | nav | — | 0.9 |
| 4 | content | Anything you do in a browser,
Aside can do for you. | 0.3 |
| 5 | features | Password that works with AI. | 0.4 |
| 6 | footer | — | 0.95 |
| 7 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.007 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 34px |
| backdrop-filter in use | no |
| Gradients | 6 |

## Imagery Style

**Label:** `mixed` (confidence 0.111)
**Counts:** total 18, svg 0, icon 7, screenshot-like 1, photo-like 4
**Dominant aspect:** square-ish
**Radius profile on images:** full

## Component Library

**Detected:** `shadcn/ui` (confidence 0.65)

Evidence:
- shadcn css tokens

Also considered: tailwindcss (0.3)

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| pricing | https://aside.com/pricing | ok |

## Component Screenshots

11 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--outline | 0 | 60 × 20 | `screenshots/button-outline-0.png` |
| button--outline | 1 | 71 × 20 | `screenshots/button-outline-1.png` |
| button--outline | 2 | 73 × 20 | `screenshots/button-outline-2.png` |
| button--destructive--medium | 0 | 86 × 36 | `screenshots/button-destructive-medium-0.png` |
| button--destructive--medium | 1 | 86 × 36 | `screenshots/button-destructive-medium-1.png` |
| button--destructive--xl | 0 | 124 × 40 | `screenshots/button-destructive-xl-0.png` |
| button--destructive--xl | 1 | 25 × 25 | `screenshots/button-destructive-xl-1.png` |
| button--destructive--xl | 2 | 108 × 40 | `screenshots/button-destructive-xl-2.png` |
| button--outline--md | 0 | 150 × 32 | `screenshots/button-outline-md-0.png` |
| button--outline--md | 1 | 107 × 32 | `screenshots/button-outline-md-1.png` |
| button--outline--md | 2 | 87 × 32 | `screenshots/button-outline-md-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Geist` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
