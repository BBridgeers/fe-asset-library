# Design Language: Orior AI — Create Photorealistic UGC Characters & Post Everywhere

> Extracted from `https://www.oriorai.com/` on July 4, 2026
> 334 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 161 |
| `#f5f5f2` | hsl(60, 13%, 95%) | 136 |
| `#000000` | hsl(0, 0%, 0%) | 48 |

### Background Colors

Used on large-area elements: `#f7f6f3`, `#000000`, `#ffffff`

### Text Colors

Text color palette: `#ffffff`, `#f5f5f2`, `#000000`

### Gradients

```css
background-image: linear-gradient(to right, oklab(0 0 0 / 0.25) 0%, oklab(0 0 0 / 0.25) 100%);
```

```css
background-image: linear-gradient(to right, rgba(0, 0, 0, 0) 0%, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 50%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: radial-gradient(rgba(255, 255, 255, 0.04) 0%, rgba(0, 0, 0, 0) 70%);
```

```css
background-image: radial-gradient(rgba(255, 255, 255, 0.06) 0%, rgba(0, 0, 0, 0) 70%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | text, background, border | 161 |
| `#f5f5f2` | text, background | 136 |
| `#000000` | text, background, border | 48 |

## Typography

### Font Families

- **Geist** — used for all (334 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 58.88px | 3.68rem | 600 | 61.824px | -2.0608px | h1 |
| 48px | 3rem | 600 | 50.4px | -1.68px | h2, br |
| 20px | 1.25rem | 500 | 28px | normal | p, span |
| 18px | 1.125rem | 400 | 28.8px | normal | p |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 14px | 0.875rem | 500 | 20px | normal | a, button, span, svg |

### Heading Scale

```css
h1 { font-size: 58.88px; font-weight: 600; line-height: 61.824px; }
h2 { font-size: 48px; font-weight: 600; line-height: 50.4px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 500; line-height: 20px; }
```

### Font Weights in Use

`400` (272x), `500` (40x), `600` (22x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-6 | 6px | 0.375rem |
| spacing-96 | 96px | 6rem |
| spacing-112 | 112px | 7rem |
| spacing-144 | 144px | 9rem |
| spacing-160 | 160px | 10rem |
| spacing-192 | 192px | 12rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| lg | 14px | 13 |
| full | 32px | 4 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.06) 0px 10px 15px -3px, oklab(0 0 0 / 0.06) 0px 4px 6px -4px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.08) 0px 20px 25px -5px, oklab(0 0 0 / 0.08) 0px 8px 10px -6px;
```

## CSS Custom Properties

### Colors

```css
--foreground: #0a0a0a;
--card: #fff;
--card-foreground: #0a0a0a;
--popover: #fff;
--popover-foreground: #0a0a0a;
--primary: #171717;
--primary-foreground: #fafafa;
--secondary: #f5f5f5;
--secondary-foreground: #171717;
--muted: #f5f5f5;
--muted-foreground: #737373;
--accent: #f5f5f5;
--accent-foreground: #171717;
--destructive: #df2225;
--border: #e5e5e5;
--ring: #a1a1a1;
--chart-1: #90c5ff;
--chart-2: #3080ff;
--chart-3: #155dfc;
--chart-4: #1447e6;
--chart-5: #193cb8;
--sidebar-foreground: #1a1a1a;
--sidebar-primary: #171717;
--sidebar-primary-foreground: #fafafa;
--sidebar-accent: #0000000d;
--sidebar-accent-foreground: #1a1a1a;
--sidebar-border: #00000014;
--sidebar-ring: #a1a1a1;
--brand-foreground: #1a1a1a;
--success-foreground: #fff;
--glass-bg: #00000005;
--glass-bg-hover: #0000000a;
--glass-border: #00000014;
--glass-border-hover: #00000026;
--gradient-border-bg: #f7f7f5;
--gradient-border-from: #0000001a;
--gradient-border-to: #00000040;
--color-amber-400: lab(80.1641% 16.6016 99.2089);
--tw-ring-shadow: 0 0 #0000;
--color-purple-500: lab(52.0183% 66.11 -78.2316);
--color-emerald-300: lab(83.9203% -48.7124 13.8849);
--color-sky-500: lab(63.3038% -18.433 -51.0407);
--color-pink-500: lab(56.9303% 76.8162 -8.07021);
--color-orange-600: lab(57.1026% 64.2584 89.8886);
--color-neutral-600: lab(34.924% 0 0);
--color-neutral-500: lab(48.496% 0 0);
--color-neutral-300: lab(84.92% 0 -.0000119209);
--color-green-100: lab(96.1861% -13.8464 6.52365);
--tw-inset-ring-shadow: 0 0 #0000;
--color-red-200: lab(86.017% 19.8815 7.75869);
--color-neutral-200: lab(90.952% 0 -.0000119209);
--color-amber-300: lab(86.4156% 6.13147 78.3961);
--color-gray-500: lab(47.7841% -.393182 -10.0268);
--color-green-500: lab(70.5521% -66.5147 45.8073);
--tw-ring-offset-color: #fff;
--color-red-400: lab(63.7053% 60.745 31.3109);
--color-white: #fff;
--color-gray-400: lab(65.9269% -.832707 -8.17473);
--color-blue-400: lab(65.0361% -1.42065 -56.9802);
--color-yellow-300: lab(89.7033% -.480294 84.4917);
--color-gray-100: lab(96.1596% -.0823438 -1.13575);
--color-red-500: lab(55.4814% 75.0732 48.8528);
--tw-ring-offset-width: 0px;
--color-purple-600: lab(43.0295% 75.21 -86.5669);
--color-neutral-700: lab(27.036% 0 0);
--color-neutral-900: lab(7.78201% -.0000149012 0);
--color-orange-300: lab(80.8059% 21.7313 50.4455);
--tw-ring-offset-shadow: 0 0 #0000;
--color-gray-800: lab(16.1051% -1.18239 -11.7533);
--color-green-600: lab(59.0978% -58.6621 41.2579);
--color-zinc-900: lab(8.30603% .618205 -2.16572);
--color-red-300: lab(76.5514% 36.422 15.5335);
--color-orange-500: lab(64.272% 57.1788 90.3583);
--color-zinc-800: lab(15.7305% .613764 -2.16959);
--color-amber-500: lab(72.7183% 31.8672 97.9407);
--color-orange-400: lab(70.0429% 42.5156 75.8207);
--color-pink-600: lab(49.5493% 79.8381 2.31768);
--color-emerald-500: lab(66.9756% -58.27 19.5419);
--color-blue-500: lab(54.1736% 13.3369 -74.6839);
--color-gray-900: lab(8.11897% .811279 -12.254);
--color-gray-700: lab(27.1134% -.956401 -12.3224);
--color-gray-600: lab(35.6337% -1.58697 -10.8425);
--color-purple-400: lab(63.6946% 47.6127 -59.2066);
--tw-border-style: solid;
--color-red-600: lab(48.4493% 77.4328 61.5452);
--color-gray-200: lab(91.6229% -.159115 -2.26791);
--color-black: #000;
--color-emerald-400: lab(75.0771% -60.7313 19.4147);
--color-neutral-400: lab(66.128% -.0000298023 .0000119209);
--color-green-700: lab(47.0329% -47.0239 31.4788);
--color-purple-700: lab(36.1758% 69.8525 -80.0381);
--color-neutral-800: lab(15.204% 0 -.00000596046);
```

### Spacing

```css
--tw-space-x-reverse: 0;
--spacing: .25rem;
--tw-space-y-reverse: 0;
```

### Typography

```css
--brand-text: #b0539e;
--text-2xl: 1.5rem;
--text-lg: 1.125rem;
--text-5xl--line-height: 1;
--leading-normal: 1.5;
--text-base--line-height: calc(1.5/1);
--tracking-wider: .05em;
--font-mono: ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
--text-lg--line-height: calc(1.75/1.125);
--font-weight-bold: 700;
--text-6xl: 3.75rem;
--text-xs--line-height: calc(1/.75);
--default-font-family: "Geist","Geist Fallback";
--font-weight-light: 300;
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--leading-snug: 1.375;
--tracking-tighter: -.05em;
--text-2xl--line-height: calc(2/1.5);
--tracking-wide: .025em;
--text-xl--line-height: calc(1.75/1.25);
--font-weight-semibold: 600;
--text-sm: .875rem;
--leading-tight: 1.25;
--text-4xl: 2.25rem;
--tracking-normal: 0em;
--text-sm--line-height: calc(1.25/.875);
--text-3xl--line-height: calc(2.25/1.875);
--text-5xl: 3rem;
--text-3xl: 1.875rem;
--tracking-widest: .1em;
--text-xs: .75rem;
--font-weight-medium: 500;
--font-weight-normal: 400;
--font-display: "Geist","Geist Fallback";
--text-6xl--line-height: 1;
--text-4xl--line-height: calc(2.5/2.25);
--text-base: 1rem;
--default-mono-font-family: ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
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
```

### Other

```css
--background: #fff;
--input: #e5e5e5;
--sidebar: #fff;
--app-shell: #fff;
--app-panel: #eeeeef;
--app-surface: #fff;
--app-elevated: #fff;
--app-hairline: #0000000f;
--app-subtle: #6b6b6b;
--app-faint: #9a9a9a;
--skeleton-sheen: #0000000d;
--app-scrim-soft: #0000002e;
--app-scrim: #00000073;
--app-scrim-strong: #000000b3;
--app-lightbox: #000000e6;
--brand: #ffb4f4;
--success: #15803d;
--scrollbar-thumb: #0003;
--scrollbar-thumb-hover: #0000004d;
--container-md: 28rem;
--aspect-video: 16/9;
--blur-lg: 16px;
--tw-animation-delay: 0s;
--tw-outline-style: solid;
--tw-animation-direction: normal;
--tw-enter-scale: 1;
--animate-ping: ping 1s cubic-bezier(0,0,.2,1)infinite;
--blur-xl: 24px;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--blur-3xl: 64px;
--tw-exit-rotate: 0;
--tw-scale-z: 1;
--blur-2xl: 40px;
--container-sm: 24rem;
--tw-exit-translate-y: 0;
--tw-gradient-via-position: 50%;
--tw-scroll-snap-strictness: proximity;
--container-lg: 32rem;
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4,0,.6,1)infinite;
--container-xs: 20rem;
--tw-gradient-from-position: 0%;
--ease-in-out: cubic-bezier(.4,0,.2,1);
--default-transition-timing-function: cubic-bezier(.4,0,.2,1);
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--tw-animation-fill-mode: none;
--container-5xl: 64rem;
--tw-exit-blur: 0;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--container-6xl: 72rem;
--tw-exit-translate-x: 0;
--container-3xl: 48rem;
--blur-xs: 4px;
--tw-translate-y: 0;
--blur-md: 12px;
--ease-out: cubic-bezier(0,0,.2,1);
--animate-spin: spin 1s linear infinite;
--tw-enter-translate-x: 0;
--container-4xl: 56rem;
--tw-content: "";
--tw-divide-y-reverse: 0;
--container-2xl: 42rem;
--tw-exit-scale: 1;
--tw-translate-x: 0;
--tw-enter-rotate: 0;
--tw-enter-translate-y: 0;
--tw-scale-x: 1;
--tw-enter-blur: 0;
--container-xl: 36rem;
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

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.5s`, `0.15s`

### Common Transitions

```css
transition: all;
transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), translate 0.5s cubic-bezier(0.4, 0, 0.2, 1), scale 0.5s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.5s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), translate 0.15s cubic-bezier(0.4, 0, 0.2, 1), scale 0.15s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**marqueeScroll**
```css
@keyframes marqueeScroll {
  0% { transform: translate(0px); }
  100% { transform: translate(-50%); }
}
```

**characterGlow**
```css
@keyframes characterGlow {
  0%, 100% { box-shadow: rgba(255, 255, 255, 0.45) 0px 0px; }
  50% { box-shadow: rgba(255, 255, 255, 0) 0px 0px 0px 6px; }
}
```

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**ping**
```css
@keyframes ping {
  75%, 100% { opacity: 0; transform: scale(2); }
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

**moveHorizontal**
```css
@keyframes moveHorizontal {
  0% { transform: translate(-50%) translateY(-10%); }
  50% { transform: translate(50%) translateY(10%); }
  100% { transform: translate(-50%) translateY(-10%); }
}
```

**moveInCircle**
```css
@keyframes moveInCircle {
  0% { transform: rotate(0deg); }
  50% { transform: rotate(180deg); }
  100% { transform: rotate(360deg); }
}
```

**moveVertical**
```css
@keyframes moveVertical {
  0% { transform: translateY(-50%); }
  50% { transform: translateY(50%); }
  100% { transform: translateY(-50%); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (1 instances)

```css
.button {
  background-color: lab(84.92 0 -0.0000119209);
  color: lab(7.78201 -0.0000149012 0);
  font-size: 14px;
  font-weight: 600;
  padding-top: 0px;
  padding-right: 20px;
  border-radius: 3.35544e+07px;
}
```

### Cards (1 instances)

```css
.card {
  background-color: oklab(0.999994 0.0000455677 0.0000200868 / 0.8);
  border-radius: 3.35544e+07px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.08) 0px 20px 25px -5px, oklab(0 0 0 / 0.08) 0px 8px 10px -6px;
  padding-top: 0px;
  padding-right: 8px;
}
```

### Links (10 instances)

```css
.link {
  color: oklab(0 0 0 / 0.6);
  font-size: 14px;
  font-weight: 500;
}
```

### Navigation (2 instances)

```css
.navigatio {
  color: rgb(245, 245, 242);
  padding-top: 20px;
  padding-bottom: 20px;
  padding-left: 40px;
  padding-right: 40px;
  position: static;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(247, 246, 243);
  color: rgb(245, 245, 242);
  padding-top: 28px;
  padding-bottom: 28px;
  font-size: 16px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: lab(84.92 0 -0.0000119209);
  color: lab(7.78201 -0.0000149012 0);
  padding: 0px 20px 0px 20px;
  border-radius: 3.35544e+07px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 600;
```

## Layout System

**0 grid containers** and **40 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 960px | 0px |
| 1152px | 48px |
| 896px | 48px |

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 34x |
| column/nowrap | 5x |
| row/wrap | 1x |

**Gap values:** `10px`, `16px`, `20px`, `32px`, `64px`, `6px`, `8px`, `8px 24px`, `96px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 0 | No | 6664px |
| tablet (768px) | 16px | Yes | 0 | No | 9454px |
| desktop (1280px) | 16px | Yes | 0 | No | 7527px |
| wide (1920px) | 16px | Yes | 0 | No | 9935px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `28px` → `35.328px`
- Page height: `6664px` → `9454px`

**768px → 1280px** (tablet → desktop):
- H1 size: `35.328px` → `58.88px`
- Page height: `9454px` → `7527px`

**1280px → 1920px** (desktop → wide):
- H1 size: `58.88px` → `60px`
- Page height: `7527px` → `9935px`

## Interaction States

### Button States

**"Start creating"**
```css
/* Hover */
background-color: lab(84.92 0 -0.0000119209) → oklab(0.869998 -0.00000879169 0.0000203252 / 0.8619);
```
```css
/* Focus */
background-color: lab(84.92 0 -0.0000119209) → oklab(0.869998 -0.00000879169 0.0000203252 / 0.85);
border-color: rgba(0, 0, 0, 0) → oklab(0.555999 -0.00000530481 0.000012964 / 0.836269);
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.555999 -0.00000530481 0.000012964 / 0.418134) 0px 0px 0px 2.50881px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: oklab(0.555999 -0.00000530481 0.000012964 / 0.5) none 3px → oklab(0.555999 -0.00000530481 0.000012964 / 0.5) none 1px;
```

### Link Hover

```css
color: oklab(0 0 0 / 0.6) → oklab(0 0 0 / 0.968397);
background-color: rgba(0, 0, 0, 0) → oklab(0 0 0 / 0.0460496);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 95/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 100/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 13 !important rules — prefer specificity over overrides
- 1866 duplicate CSS declarations

## Gradients

**4 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | to right | 2 | brand |
| linear | to right | 3 | bold |
| radial | — | 2 | brand |
| radial | — | 2 | brand |

```css
background: linear-gradient(to right, oklab(0 0 0 / 0.25) 0%, oklab(0 0 0 / 0.25) 100%);
background: linear-gradient(to right, rgba(0, 0, 0, 0) 0%, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 50%, rgba(0, 0, 0, 0) 100%);
background: radial-gradient(rgba(255, 255, 255, 0.04) 0%, rgba(0, 0, 0, 0) 70%);
background: radial-gradient(rgba(255, 255, 255, 0.06) 0%, rgba(0, 0, 0, 0) 70%);
```

## Z-Index Map

**5 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,50 | div.a.b.s.o.l.u.t.e. .t.o.p.-.[.1.5.%.]. .z.-.1.0. .f.l.e.x. .f.l.e.x.-.c.o.l. .i.t.e.m.s.-.c.e.n.t.e.r. .t.e.x.t.-.c.e.n.t.e.r. .p.x.-.4. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e, div.a.b.s.o.l.u.t.e. .z.-.1.0. .h.i.d.d.e.n. .m.d.:.b.l.o.c.k. .l.e.f.t.-.[.6.2.%.]. .t.o.p.-.[.2.5.%.], div.a.b.s.o.l.u.t.e. .z.-.1.0. .h.i.d.d.e.n. .m.d.:.b.l.o.c.k. .l.e.f.t.-.[.5.9.%.]. .t.o.p.-.[.4.4.%.] |
| base | -10,-10 | div.a.b.s.o.l.u.t.e. .-.i.n.s.e.t.-.4. .-.z.-.1.0. .r.o.u.n.d.e.d.-.[.2.r.e.m.]. .b.g.-.[.r.a.d.i.a.l.-.g.r.a.d.i.e.n.t.(.e.l.l.i.p.s.e._.a.t._.c.e.n.t.e.r.,.r.g.b.a.(.2.5.5.,.2.5.5.,.2.5.5.,.0...0.6.)._.0.%.,.t.r.a.n.s.p.a.r.e.n.t._.7.0.%.).]. .b.l.u.r.-.x.l, div.a.b.s.o.l.u.t.e. .-.i.n.s.e.t.-.4. .-.z.-.1.0. .r.o.u.n.d.e.d.-.[.2.r.e.m.]. .b.g.-.[.r.a.d.i.a.l.-.g.r.a.d.i.e.n.t.(.e.l.l.i.p.s.e._.a.t._.c.e.n.t.e.r.,.r.g.b.a.(.2.5.5.,.2.5.5.,.2.5.5.,.0...0.6.)._.0.%.,.t.r.a.n.s.p.a.r.e.n.t._.7.0.%.).]. .b.l.u.r.-.x.l, div.a.b.s.o.l.u.t.e. .-.i.n.s.e.t.-.4. .-.z.-.1.0. .r.o.u.n.d.e.d.-.[.2.r.e.m.]. .b.g.-.[.r.a.d.i.a.l.-.g.r.a.d.i.e.n.t.(.e.l.l.i.p.s.e._.a.t._.c.e.n.t.e.r.,.r.g.b.a.(.2.5.5.,.2.5.5.,.2.5.5.,.0...0.6.)._.0.%.,.t.r.a.n.s.p.a.r.e.n.t._.7.0.%.).]. .b.l.u.r.-.x.l |

## SVG Icons

**4 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| sm | 2 |
| md | 1 |
| xl | 1 |

**Icon colors:** `currentColor`, `rgb(0, 0, 0)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Geist | self-hosted | 100 900 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 4 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 2 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (4x), 2.98:1 (1x), 1:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `lg` | `500ms` | 500 |

### Easing Families

- **custom** (11 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `spin` | rotate | transform | 1 |

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (tight)

### Top CTA Verbs

- **start** (1)

### Button Copy Patterns

- "start creating" (1×)

### Sample Headings

> One character. Endless content.
> See them in motion.
> One character. Endless content.
> See them in motion.
> Create anywhere.
Post everywhere.
> One character. Endless content.
> See them in motion.
> One character. Endless content.
> See them in motion.
> Create anywhere.
Post everywhere.

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Generate photorealistic AI characters with precise pose control. Create images, videos with lip-sync, and auto-post to Instagram, X, TikTok, Threads, YouTube & Snapchat. Used by 10,000+ creators. Star

## Section Roles

Reading order (top→bottom): nav → nav → testimonial → testimonial → content → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | testimonial | One character. Endless content. | 0.8 |
| 3 | testimonial | One character. Endless content. | 0.8 |
| 4 | content | Create anywhere.
Post everywhere. | 0.3 |
| 5 | footer | — | 0.95 |
| 6 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.004 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 32px |
| backdrop-filter in use | no |
| Gradients | 4 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 6, svg 1, icon 1, screenshot-like 0, photo-like 0
**Dominant aspect:** portrait
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.77)

Evidence:
- tailwind-like class density 74%

## Component Screenshots

1 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--destructive--sm | 0 | 138 × 40 | `screenshots/button-destructive-sm-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Geist` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
