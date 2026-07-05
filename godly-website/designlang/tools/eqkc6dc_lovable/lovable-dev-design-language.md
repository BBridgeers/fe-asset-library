# Design Language: AI App Builder | Vibe Code Apps & Websites with AI, Fast

> Extracted from `https://lovable.dev` on July 4, 2026
> 1006 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#f7f4ed` | rgb(247, 244, 237) | hsl(42, 38%, 95%) | 20 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#eceae4` | hsl(45, 17%, 91%) | 993 |
| `#030303` | hsl(0, 0%, 1%) | 732 |
| `#1c1c1c` | hsl(0, 0%, 11%) | 75 |
| `#636363` | hsl(0, 0%, 39%) | 16 |

### Background Colors

Used on large-area elements: `#fafafa`, `#fcfbf8`, `#f8f6ef`, `#f7f4ed`

### Text Colors

Text color palette: `#000000`, `#030303`, `#fafafa`, `#1c1c1c`, `#5f5f5d`, `#636363`

### Gradients

```css
background-image: linear-gradient(rgba(0, 0, 0, 0), oklch(0 0 0 / 0.88));
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0), oklch(0 0 0 / 0.04));
```

```css
background-image: linear-gradient(90deg, rgb(28, 28, 28) 0px, rgb(28, 28, 28) 33.33%, rgb(130, 188, 255) 40%, rgb(36, 131, 255) 45%, rgb(255, 102, 244) 50%, rgb(255, 48, 41) 55%, rgb(254, 123, 2) 60%, rgba(0, 0, 0, 0) 66.67%, rgba(0, 0, 0, 0));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#eceae4` | border | 993 |
| `#030303` | text, background, border | 732 |
| `#1c1c1c` | text | 75 |
| `#f7f4ed` | background, text | 20 |
| `#636363` | text | 16 |

## Typography

### Font Families

- **Camera Plain Variable** — used for all (1000 elements)
- **Times New Roman** — used for body (6 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 60px | 3.75rem | 480 | 60px | normal | div, span, h2 |
| 48px | 3rem | 600 | 48px | normal | h2, span |
| 36px | 2.25rem | 600 | 39.6px | -0.9px | h3 |
| 20px | 1.25rem | 400 | 25px | normal | p, h1 |
| 18px | 1.125rem | 400 | 24.75px | normal | p |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 15px | 0.9375rem | 400 | 24px | normal | button, span, svg, path |
| 14px | 0.875rem | 480 | 21px | normal | a, button, span, svg |
| 12px | 0.75rem | 400 | 16px | normal | div |

### Heading Scale

```css
h2 { font-size: 60px; font-weight: 480; line-height: 60px; }
h2 { font-size: 48px; font-weight: 600; line-height: 48px; }
h3 { font-size: 36px; font-weight: 600; line-height: 39.6px; }
h1 { font-size: 20px; font-weight: 400; line-height: 25px; }
h3 { font-size: 14px; font-weight: 480; line-height: 21px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (974x), `480` (19x), `600` (13x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-80 | 80px | 5rem |
| spacing-128 | 128px | 8rem |
| spacing-144 | 144px | 9rem |
| spacing-160 | 160px | 10rem |
| spacing-176 | 176px | 11rem |
| spacing-192 | 192px | 12rem |
| spacing-352 | 352px | 22rem |
| spacing-364 | 364px | 22.75rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 6px | 1 |
| md | 10px | 9 |
| lg | 16px | 5 |
| xl | 19px | 1 |
| xl | 24px | 3 |
| full | 28px | 2 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(247, 244, 237, 0.008) 0px -0.0072408px 0px 0px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(0, 0, 0) 0px 0px 0px 1px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: oklch(0 0 0 / 0.25) 0px 0px 0px 1px inset;
```

**sm** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 1px, lab(98.2716 0 0) 0px 0px 0px 1px, rgba(119, 119, 113, 0.16) 0px 0px 0px 2px, rgba(0, 0, 0, 0.04) 0px 2px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 1px -0.5px, rgba(0, 0, 0, 0.04) 0px 4px 3px -1.5px, rgba(0, 0, 0, 0.04) 0px 7px 6px -3px, rgba(0, 0, 0, 0.04) 0px 13px 12px -6px, rgba(0, 0, 0, 0.04) 0px 25px 24px -12px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: oklch(0 0 0 / 0.16) 0px 0px 0px 1px inset;
```

**sm** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 1px, lab(98.2716 0 0) 0px 0px 0px 1px, rgba(119, 119, 113, 0.16) 0px 0px 0px 2px, rgba(0, 0, 0, 0.04) 0px 2px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 1px -0.5px, rgba(0, 0, 0, 0.04) 0px 4px 3px -1.5px, rgba(0, 0, 0, 0.04) 0px 7px 6px -3px;
```

**xs (inset)** — blur: 0px
```css
box-shadow: oklch(1 0 0 / 0.08) 0px 0.5px 0px 0px inset, oklch(0 0 0 / 0.16) 0px -0.5px 0px 0px inset;
```

**xs (inset)** — blur: 0px
```css
box-shadow: oklch(0 0 0 / 0.08) 0px 0.5px 0px 0px inset, oklch(0 0 0 / 0.16) 0px -0.5px 0px 0px inset;
```

**xs (inset)** — blur: 0px
```css
box-shadow: oklch(0.98 0.01 0 / 0.24) 0px 1px 0px 0px inset, oklch(0.98 0.01 0) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0) 0px 0.5px 0px 0px inset, rgba(0, 0, 0, 0) 0px -0.5px 0px 0px inset;
```

**xs (inset)** — blur: 0px
```css
box-shadow: oklch(1 0 0) 0px 2px 0px -1px inset, oklch(1 0 0 / 0.8) 0px -2px 0px -1px inset;
```

**sm** — blur: 2px
```css
box-shadow: oklch(0.2 0 0 / 0.12) 0px 2px 2px -1px, oklch(0.2 0 0 / 0.12) 0px 4px 4px -2px;
```

**sm** — blur: 2px
```css
box-shadow: oklch(0 0 0 / 0.04) 0px 2px 2px -1px, oklch(0 0 0 / 0.02) 0px 4px 4px -2px;
```

## CSS Custom Properties

### Colors

```css
--border-default: 1px;
--bg-depth: #f0f0f0;
--bg-base: #f5f5f5;
--bg-primary: #fafafa;
--bg-secondary: #fff;
--bg-tertiary: #fff;
--bg-quaternary: #fff;
--bg-accent: #1f55f1;
--bg-accent-translucent: #1f55f129;
--bg-destructive: #e12429;
--bg-destructive-translucent: #e1242929;
--bg-special: #8e48ff;
--bg-special-translucent: #8e48ff29;
--bg-positive: #338500;
--bg-positive-translucent: #33850029;
--bg-attention: #ce4700;
--bg-attention-translucent: #ce470029;
--bg-translucent: #fffc;
--bg-scrim: #fffc;
--bg-muted: #77777129;
--bg-inverse: #000000e0;
--fg-primary: #030303;
--fg-secondary: #2e2e2d;
--fg-accent: #123ec5;
--fg-destructive: #b90e19;
--border-depth: #c4c4c466;
--border-base: #c9c9c966;
--border-primary: #cecece66;
--border-secondary: #d3d3d366;
--border-tertiary: #d3d3d366;
--border-quaternary: #d3d3d366;
--border-accent: #4279ff66;
--border-destructive: #fd504a66;
--border-special: #a475ff66;
--border-positive: #50a13066;
--border-attention: #ed642f66;
--border-translucent: #72727029;
--border-glow-on-surface-hover: #77777552;
--border-glow-on-accent: #00000010;
--glow-on-accent-hover: #00000014;
--glow-on-accent-pressed: #00000029;
--glow-accent-hover: #1f55f114;
--glow-accent-pressed: #1f55f129;
--glow-destructive-hover: #e1242914;
--glow-destructive-pressed: #e1242929;
--shadow-surface-border-alpha: .16;
--shadow-button-accent: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #11318c, inset 0px 1px 0px 0px #ffffff29, inset 0px -1px 0px 0px #ffffff14, 0px 2px 2px -1px #091a481f, 0px 4px 4px -2px #091a481f;
--shadow-button-destructive: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #8d0e13, inset 0px 1px 0px 0px #ffffff29, inset 0px -1px 0px 0px #ffffff14, 0px 2px 2px -1px #440b0c1f, 0px 4px 4px -2px #440b0c1f;
--foreground: 0 0% 1.2%;
--card: 0 0% 98%;
--card-foreground: 0 0% 1.2%;
--popover: 0 0% 98%;
--popover-foreground: 0 0% 1.2%;
--primary: 0 0% 1.2%;
--primary-foreground: 0 0% 98%;
--secondary: 0 0% 96.1%;
--secondary-foreground: 0 0% 1.2%;
--muted: 0 0% 96.1%;
--muted-foreground: 0 0% 38.8%;
--muted-foreground-subtle: 0 0% 60.8%;
--border: 60 2% 90.4%;
--ring: 60 3.6% 11%;
--muted-border: 60 2% 90.4%;
--muted-hover: 0 0% 80.8%;
--muted-active: 60 2% 90.4%;
--accent: 219.2 48.1% 89.4%;
--accent-foreground: 225.3 83.3% 42.2%;
--accent-primary: 224.6 88.2% 53.3%;
--accent-primary-foreground: 218.6 58.3% 95.3%;
--destructive: 8 100% 93.5%;
--destructive-foreground: 357.4 82.2% 30.4%;
--destructive-primary: 358.4 75.9% 51.2%;
--destructive-primary-foreground: 0 100% 97%;
--success-foreground: 100.1 89.2% 16.2%;
--success-primary: 97 99.9% 26.1%;
--success-primary-foreground: 105.8 69.8% 97.1%;
--warning-foreground: 19 97.2% 25.3%;
--warning-primary: 16.8 84.1% 55.7%;
--warning-primary-foreground: 24 100% 97.8%;
--notification-primary: 2.1 98% 64.2%;
--notification-primary-foreground: 0 0% 100%;
--affirmative-foreground: 224.1 78.7% 30.8%;
--affirmative-primary: 224.6 88.2% 53.3%;
--affirmative-primary-foreground: 0 0% 96%;
--brand-ocean-primary: 222.6 100% 62.8%;
--brand-sapphire-foreground: 225.2 83.6% 42.1%;
--brand-sapphire-primary: 224.6 88.2% 53.3%;
--brand-sapphire-primary-foreground: 0 0% 96%;
--brand-twilight-foreground: 250 50% 34%;
--brand-twilight-primary: 262 56% 51.4%;
--brand-twilight-primary-foreground: 233 100% 97%;
--brand-bubblegum-foreground: 332.5 71.6% 30.7%;
--brand-bubblegum-primary: 329.8 86.1% 37.8%;
--brand-bubblegum-primary-foreground: 0 0% 98%;
--brand-flamingo-foreground: 332.5 71.6% 30.7%;
--brand-flamingo-primary: 329.8 86.1% 37.8%;
--brand-flamingo-primary-foreground: 0 0% 96%;
--brand-tiger-foreground: 19 97.2% 25.3%;
--brand-tiger-primary: 20.7 100% 40.4%;
--brand-tiger-primary-foreground: 0 0% 96%;
--brand-saffron-foreground: 19 97.2% 25.3%;
--brand-saffron-primary: 19.7 96.1% 33%;
--brand-saffron-primary-foreground: 24 100% 97.8%;
--_switch-bg-muted: #77777129;
--sidebar-primary-foreground: 45 40% 98%;
--color-security-risk-critical-fg: #ff1f2d;
--color-pink-500: lab(49.6658% 72.0872 -.169945);
--color-orange-600: lab(39.9704% 44.217 50.8368);
--color-red-900: lab(11.3467% 23.1124 13.0545);
--color-orange-800: lab(20.7889% 28.1789 29.6578);
--color-blue-700: lab(23.4989% 18.6481 -54.6706);
--color-purple-800: lab(21.6788% 13.4154 -23.4395);
--color-orange-900: lab(11.4446% 20.2717 16.7199);
--tw-inset-ring-shadow: 0 0 #0000;
--color-orange-50: lab(98.6158% 3.95963 3.80654);
--color-blue-300: lab(64.8421% 4.78992 -49.8068);
--color-gray-300: lab(67.9906% -.878572 3.29211);
--color-gray-550: lab(49.8943% -.875205 3.29613);
--color-yellow-400: lab(83.2664% 8.65132 106.895);
--color-gray-500: lab(54.9384% -1.25644 4.77065);
--color-green-500: lab(48.9452% -41.3464 51.1223);
--color-security-risk-critical-bg: #ff1f2d1a;
--color-white: lab(100% 0 0);
--color-gray-400: lab(60.0329% -.87741 3.29353);
--color-blue-400: lab(52.8042% 18.2982 -74.3349);
--color-security-risk-high-bg: #ff5c1a1f;
--color-gray-100: lab(89.5106% -.0991523 .364268);
--color-purple-600: lab(38.881% 45.4169 -65.237);
--color-security-risk-high-fg: #ff5c1a;
--color-security-risk-low-bg: #eab30833;
--chart-2: hsl(262 56% 51.4%);
--color-green-900: lab(10.8904% -15.0065 14.2029);
--color-blue-800: lab(15.6683% 7.37663 -32.3971);
--sidebar-primary: 0 0% 11%;
--color-blue-100: lab(88.759% -.529796 -9.62044);
--color-green-600: lab(38.646% -33.8635 41.3478);
--color-gray-25: lab(96.517% -.0991523 .364292);
--color-yellow-950: lab(16.8146% 15.7422 23.1133);
--color-gray-350: lab(64.5769% -.974566 3.66025);
--background-color-depth-pulse: lab(94.7684% 0 0);
--color-red-300: lab(70.8432% 48.5363 29.4891);
--color-security-risk-low-fg: #eab308;
--color-orange-500: lab(49.7965% 52.6911 61.1861);
--color-security-risk-medium-fg: #f59e4b;
--color-pink-600: lab(39.7921% 63.5121 -.137252);
--color-green-400: lab(59.4688% -41.3373 48.2604);
--color-yellow-50: lab(98.6846% -1.79055 9.7766);
--sidebar-border: 45 17% 91%;
--color-orange-100: lab(93.0848% 8.06859 7.74254);
--color-purple-400: lab(58.7318% 50.9793 -76.8913);
--color-yellow-200: lab(94.3433% -5.00429 52.9663);
--color-blue-600: lab(31.7736% 30.003 -75.3703);
--color-green-200: lab(81.1621% -22.6647 23.5168);
--tw-border-style: solid;
--color-red-600: lab(39.8214% 62.2671 44.6079);
--color-border: hsl(60 2% 90.4%);
--color-blue-50: lab(94.8354% -.348836 -5.3088);
--color-black: lab(0% 0 0);
--color-gray-850: lab(15.5858% -.389114 1.46446);
--chart-3: hsl(329.8 86.1% 37.8%);
--sidebar-ring: 40 9% 75%;
--chart-1: hsl(224.6 88.2% 53.3%);
--color-orange-200: lab(81.9171% 23.9438 23.0322);
--tw-ring-shadow: 0 0 #0000;
--color-purple-500: lab(47.9156% 57.9535 -81.2975);
--color-pink-300: lab(71.1868% 50.5119 -.236499);
--color-yellow-600: lab(62.7799% 22.4197 86.1544);
--color-yellow-800: lab(38.7484% 23.5833 51.4916);
--color-pink-400: lab(60.1262% 68.0264 -.225472);
--color-green-100: lab(92.4582% -8.11845 8.11387);
--sidebar-accent-foreground: 0 0% 11%;
--color-red-200: lab(81.8644% 27.1645 15.9204);
--color-purple-900: lab(12.5924% 5.26338 -10.3083);
--background-color-quaternary-pulse: lab(99.9884% -.0000298023 0);
--color-gray-50: lab(94.777% -.0991821 .364304);
--color-purple-100: lab(93.525% 3.70705 -8.37733);
--tw-ring-offset-color: #fff;
--color-red-400: lab(59.9944% 65.9674 42.9035);
--background-color-base-pulse: lab(96.5084% -.0000596046 0);
--background-color-tertiary-pulse: lab(99.9884% -.0000298023 0);
--sidebar-foreground: 60 1% 25%;
--sidebar-accent: 42 38% 95%;
--color-red-800: lab(20.7543% 36.0571 24.2074);
--color-red-500: lab(49.6786% 69.526 48.442);
--background-color-secondary-pulse: lab(99.9884% -.0000298023 0);
--tw-ring-offset-width: 0px;
--color-gray-0: lab(98.2716% 0 0);
--chart-4: hsl(329.8 86.1% 37.8%);
--color-orange-300: lab(70.741% 44.7796 44.9511);
--tw-ring-offset-shadow: 0 0 #0000;
--color-gray-800: lab(22.0786% -.48694 1.83064);
--color-orange-700: lab(30.2803% 36.5787 41.7554);
--color-green-50: lab(98.427% -4.0195 3.98464);
--color-orange-400: lab(60.0882% 51.9682 55.566);
--color-gray-150: lab(84.4903% -.394702 1.45898);
--color-yellow-700: lab(47.8202% 25.2426 66.5015);
--color-green-800: lab(19.635% -21.1533 24.7227);
--color-red-700: lab(30.2007% 50.1858 35.4232);
--color-security-risk-medium-bg: #f59e4b29;
--color-blue-500: lab(41.4547% 30.9431 -84.4155);
--color-gray-900: lab(11.6997% -.388153 1.46558);
--color-blue-900: lab(7.82199% 1.72602 -15.719);
--color-muted: hsl(0 0% 96.1%);
--chart-5: hsl(20.7 100% 40.4%);
--color-yellow-900: lab(32.3865% 21.1273 38.5959);
--color-gray-700: lab(33.5015% -.585541 2.19568);
--color-gray-750: lab(25.2339% -.487655 1.82984);
--color-purple-50: lab(98.9584% 1.80754 -4.17525);
--color-red-100: lab(92.764% 11.6434 6.73252);
--background-color-primary-pulse: lab(98.2716% 0 0);
--color-red-50: lab(98.1605% 6.89232 3.97437);
--color-green-300: lab(70.3504% -38.3783 42.6767);
--color-blue-200: lab(76.7748% -.180781 -25.3536);
--border-width-0_5: .5px;
--color-gray-200: lab(76.9039% -.394553 1.45912);
--color-green-700: lab(28.8964% -27.6695 33.7037);
--color-purple-700: lab(30.3661% 27.8701 -43.3549);
--color-yellow-500: lab(76.3898% 14.5258 98.4589);
--color-purple-300: lab(70.6957% 30.0045 -52.7229);
```

### Spacing

```css
--tw-space-x-reverse: 0;
--spacing: .25rem;
--tw-space-y-reverse: 0;
--spacing-tighter: .9;
```

### Typography

```css
--text-base--line-height: ;
--font-mono: "Roboto Mono Variable", monospace;
--tracking-wider: .05em;
--text-9xl--line-height: ;
--font-weight-bold: 700;
--text-xs--line-height: ;
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--text-9xl: 8rem;
--leading-snug: 1.375;
--text-2xl--line-height: ;
--text-8xl: 6rem;
--text-xl--line-height: ;
--text-sm: .875rem;
--leading-tight: 1.25;
--text-4xl--line-height: ;
--tracking-tight: -.025em;
--text-2xl: 1.5rem;
--text-7xl: 4.5rem;
--text-lg: 1.125rem;
--text-8xl--line-height: ;
--text-5xl--line-height: ;
--leading-normal: 1.5;
--text-lg--line-height: ;
--font-sans: "Camera Plain Variable", ui-sans-serif, system-ui, sans-serif;
--text-6xl: 3.75rem;
--default-font-family: "Camera Plain Variable", ui-sans-serif, system-ui, sans-serif;
--text-7xl--line-height: ;
--tracking-tighter: -.05em;
--font-weight-black: 900;
--tracking-wide: .025em;
--font-weight-semibold: 600;
--font-weight-extrabold: 800;
--text-4xl: 2.25rem;
--tracking-normal: 0em;
--text-sm--line-height: ;
--text-3xl--line-height: ;
--text-5xl: 3rem;
--text-3xl: 1.875rem;
--text-xs: .75rem;
--tracking-widest: .1em;
--font-weight-medium: 480;
--font-weight-normal: 400;
--font-serif: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
--text-6xl--line-height: ;
--leading-loose: 2;
--text-base: 1rem;
--default-mono-font-family: "Roboto Mono Variable", monospace;
```

### Shadows

```css
--shadow-surface-xxs: 0 0 0 var(--border-default) rgba(119, 119, 113, var(--shadow-surface-border-alpha)), 0 1px 1px 0 #0000000a;
--shadow-surface-xs: 0px 0px 0px var(--border-default) var(--surface-shadow-highlight,#fff), 0px 0px 0px var(--border-default) var(--surface-shadow-base,var(--background-color-primary-pulse)), 0px 0px 0px calc(var(--border-default) * 2) rgba(119, 119, 113, var(--shadow-surface-border-alpha)), 0px calc(1px + var(--border-default)) 1px 0px #0000000a, 0px calc(1px + var(--border-default)) 1px -.5px #0000000a;
--shadow-surface-sm: 0px 0px 0px var(--border-default) var(--surface-shadow-highlight,#fff), 0px 0px 0px var(--border-default) var(--surface-shadow-base,var(--background-color-primary-pulse)), 0px 0px 0px calc(var(--border-default) * 2) rgba(119, 119, 113, var(--shadow-surface-border-alpha)), 0px calc(1px + var(--border-default)) 1px 0px #0000000a, 0px calc(1px + var(--border-default)) 1px -.5px #0000000a, 0px calc(3px + var(--border-default)) 3px -1.5px #0000000a;
--shadow-surface-md: 0px 0px 0px var(--border-default) var(--surface-shadow-highlight,#fff), 0px 0px 0px var(--border-default) var(--surface-shadow-base,var(--background-color-primary-pulse)), 0px 0px 0px calc(var(--border-default) * 2) rgba(119, 119, 113, var(--shadow-surface-border-alpha)), 0px calc(1px + var(--border-default)) 1px 0px #0000000a, 0px calc(1px + var(--border-default)) 1px -.5px #0000000a, 0px calc(3px + var(--border-default)) 3px -1.5px #0000000a, 0px calc(6px + var(--border-default)) 6px -3px #0000000a;
--shadow-surface-lg: 0px 0px 0px var(--border-default) var(--surface-shadow-highlight,#fff), 0px 0px 0px var(--border-default) var(--surface-shadow-base,var(--background-color-primary-pulse)), 0px 0px 0px calc(var(--border-default) * 2) rgba(119, 119, 113, var(--shadow-surface-border-alpha)), 0px calc(1px + var(--border-default)) 1px 0px #0000000a, 0px calc(1px + var(--border-default)) 1px -.5px #0000000a, 0px calc(3px + var(--border-default)) 3px -1.5px #0000000a, 0px calc(6px + var(--border-default)) 6px -3px #0000000a, 0px calc(12px + var(--border-default)) 12px -6px #0000000a;
--shadow-surface-xl: 0px 0px 0px var(--border-default) var(--surface-shadow-highlight,#fff), 0px 0px 0px var(--border-default) var(--surface-shadow-base,var(--background-color-primary-pulse)), 0px 0px 0px calc(var(--border-default) * 2) rgba(119, 119, 113, var(--shadow-surface-border-alpha)), 0px calc(1px + var(--border-default)) 1px 0px #0000000a, 0px calc(1px + var(--border-default)) 1px -.5px #0000000a, 0px calc(3px + var(--border-default)) 3px -1.5px #0000000a, 0px calc(6px + var(--border-default)) 6px -3px #0000000a, 0px calc(12px + var(--border-default)) 12px -6px #0000000a, 0px calc(24px + var(--border-default)) 24px -12px #0000000a;
--shadow-tooltip: 0 0 0 var(--border-default) #0000001f, inset 0 0 0 var(--border-default) #ffffff1f, 0px 1px 1px -.5px #0000000a, 0px 3px 3px -1.5px #0000000a, 0px 6px 6px -3px #0000000a, 0px 12px 12px -6px #0000000a;
--shadow-button-neutral: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #00000029, inset 0px 1px 0px 0px #fff, inset 0px -1px 0px 0px #fffc, 0px 2px 2px -1px #0000000a, 0px 4px 4px -2px #00000005;
--shadow-button-special: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #53388c, inset 0px 1px 0px 0px #ffffff29, inset 0px -1px 0px 0px #ffffff14, 0px 2px 2px -1px #2b164d1f, 0px 4px 4px -2px #2b164d1f;
--shadow-button-positive: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #1d4e04, inset 0px 1px 0px 0px #ffffff29, inset 0px -1px 0px 0px #ffffff14, 0px 2px 2px -1px #0f28001f, 0px 4px 4px -2px #0f28001f;
--shadow-button-attention: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #7f2902, inset 0px 1px 0px 0px #ffffff29, inset 0px -1px 0px 0px #ffffff14, 0px 2px 2px -1px #3e15001f, 0px 4px 4px -2px #3e15001f;
--shadow-button-inverse: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #000, inset 0px 1px 0px 0px #ffffff3d, inset 0px -1px 0px 0px #ffffff29, 0px 2px 2px -1px #0000001f, 0px 4px 4px -2px #0000001f;
--shadow-button-pressed-neutral: inset 0 0 0 var(--border-default) #77777166;
--shadow-button-pressed-semantic: inset 0 0 0 var(--border-default) #00000029;
--shadow-button-pressed-inverse: inset 0 0 0 var(--border-default) #000;
--shadow-input-base: inset 0px 2px 2px -1px #0000000a, inset 0px 4px 4px -2px #00000005, 0px var(--border-default) 0px 0px #fff;
--shadow-switch-thumb: inset 0px var(--border-default) 0px 0px #fff, inset 0px calc(-1 * var(--border-default)) 0px 0px #fffc, inset 0px 0px 0px 1px #fff, 0px 2px 2px -1px #0000000a, 0px 4px 4px -2px #00000005, 0px 0px 0px var(--border-default) #0000003d;
--shadow-switch-track: inset 0px 2px 2px -1px #0000000a, inset 0px 4px 4px -2px #0000000a, inset 0px 0px 0px var(--border-default) #0000001f;
--_checkbox-shadow: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #00000029, inset 0px 1px 0px 0px #fff, inset 0px -1px 0px 0px #fffc, 0px 2px 2px -1px #0000000a, 0px 4px 4px -2px #00000005;
--_checkbox-shadow-checked: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #11318c, inset 0px 1px 0px 0px #ffffff29, inset 0px -1px 0px 0px #ffffff14, 0px 2px 2px -1px #091a481f, 0px 4px 4px -2px #091a481f;
--_radio-shadow-solid: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #00000029, inset 0px 1px 0px 0px #fff, inset 0px -1px 0px 0px #fffc, 0px 2px 2px -1px #0000000a, 0px 4px 4px -2px #00000005;
--_radio-shadow-outline: inset 0px 2px 2px -1px #0000000a, inset 0px 4px 4px -2px #00000005, 0px var(--border-default) 0px 0px #fff;
--_radio-shadow-checked: inset 0px var(--border-default) 0px 0px #00000014, inset 0px calc(-1 * var(--border-default)) 0px 0px #00000029, inset 0px 0px 0px var(--border-default) #11318c, inset 0px 1px 0px 0px #ffffff29, inset 0px -1px 0px 0px #ffffff14, 0px 2px 2px -1px #091a481f, 0px 4px 4px -2px #091a481f;
--_radio-shadow-dot: inset 0px var(--border-default) 0px 0px #fff, inset 0px calc(-1 * var(--border-default)) 0px 0px #fffc, inset 0px 0px 0px var(--border-default) #fff, 0px 2px 2px -1px #0000000a, 0px 4px 4px -2px #00000005, 0px 0px 0px var(--border-default) #0000003d;
--_switch-shadow-thumb: inset 0px var(--border-default) 0px 0px #fff, inset 0px calc(-1 * var(--border-default)) 0px 0px #fffc, inset 0px 0px 0px 1px #fff, 0px 2px 2px -1px #0000000a, 0px 4px 4px -2px #00000005, 0px 0px 0px var(--border-default) #0000003d;
--_switch-shadow-thumb-active: inset 0px 2px 0px 0px #fff, inset 0px -2px 0px 0px #fffc, inset 0px 0px 0px calc(var(--border-default) / 1.625) #fff, 0px 2px 2px -1px #0000000a, 0px 4px 4px -2px #00000005, 0px 0px 0px calc(var(--border-default) / 1.625) #0000003d;
--_switch-shadow-track: inset 0px 2px 2px -1px #0000000a, inset 0px 4px 4px -2px #0000000a, inset 0px 0px 0px var(--border-default) #0000001f;
--tw-inset-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--drop-shadow-sm: 0 1px 2px #00000026;
--drop-shadow-xl: 0 9px 7px #0000001a;
--tw-drop-shadow-alpha: 100%;
--drop-shadow-md: 0 3px 3px #0000001f;
--drop-shadow-xs: 0 1px 1px #0000000d;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius: .5rem;
```

### Other

```css
--silk-100-lvh-dvh-pct: max(100%,100vh);
--fg-inverse: #fafafa;
--fg-tertiary: #636363;
--fg-quaternary: #9b9b9b;
--fg-emphasis: #fff;
--fg-special: #713ec8;
--fg-positive: #296807;
--fg-attention: #a53803;
--glow-on-neutral-hover: #0000000a;
--glow-on-neutral-pressed: #00000014;
--glow-neutral-hover: #0000000a;
--glow-neutral-pressed: #00000014;
--glow-on-inverse-hover: #000000e0;
--glow-on-inverse-pressed: #000;
--glow-special-hover: #8e48ff14;
--glow-special-pressed: #8e48ff29;
--glow-positive-hover: #33850014;
--glow-positive-pressed: #33850029;
--glow-attention-hover: #ce470014;
--glow-attention-pressed: #ce470029;
--gradient-button-neutral: linear-gradient(to bottom, transparent, #0000000a);
--gradient-button-semantic: linear-gradient(to bottom, transparent, #00000014);
--gradient-button-inverse: linear-gradient(to bottom, #0000, #000000e0);
--gradient-input-fill: linear-gradient(to bottom, #00000005, transparent);
--gradient-switch-thumb: linear-gradient(to bottom, transparent, #0000000a);
--gradient-switch-track-off: linear-gradient(to bottom, transparent, #ffffff0a);
--gradient-switch-track-on: linear-gradient(to bottom, transparent, #ffffff14);
--background: 0 0% 98%;
--input: 60 2% 90.4%;
--success: 105.7 37.5% 89.3%;
--warning: 15.6 100% 93.3%;
--affirmative: 220 48.5% 89.4%;
--brand-sapphire: 220 48.5% 89.4%;
--brand-twilight: 247 63% 92%;
--brand-bubblegum: 339.4 100% 94.7%;
--brand-flamingo: 339.4 100% 94.7%;
--brand-tiger: 15.6 100% 93.3%;
--brand-saffron: 15.6 100% 93.3%;
--safe-area-inset-top: env(safe-area-inset-top,0px);
--safe-area-inset-right: env(safe-area-inset-right,0px);
--safe-area-inset-bottom: env(safe-area-inset-bottom,0px);
--safe-area-inset-left: env(safe-area-inset-left,0px);
--mobile-top-chrome-height: 0px;
--_checkbox-gradient: linear-gradient(to bottom, transparent, #0000000a);
--_checkbox-gradient-checked: linear-gradient(to bottom, transparent, #00000014);
--_radio-gradient-solid: linear-gradient(to bottom, transparent, #0000000a);
--_radio-gradient-outline: linear-gradient(to bottom, #00000005, transparent);
--_radio-gradient-checked: linear-gradient(to bottom, transparent, #00000014);
--_radio-gradient-dot: linear-gradient(to bottom, transparent, #0000000a);
--_switch-gradient-thumb: linear-gradient(to bottom, transparent, #0000000a);
--_switch-gradient-track-off: linear-gradient(to bottom, transparent, #ffffff0a);
--_switch-gradient-track-on: linear-gradient(to bottom, transparent, #ffffff14);
--container-md: 28rem;
--aspect-video: 16 / 9;
--animate-shimmer-gradient-slow: shimmer-gradient 4s ease-in-out infinite;
--tw-outline-style: solid;
--ease-in: cubic-bezier(.4, 0, 1, 1);
--animate-dot-pulse: dot-pulse 2.6s ease-out infinite;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--animate-cmdk-exit: cmdk-exit .1s ease-in forwards;
--blur-2xl: 40px;
--tw-gradient-via-position: 50%;
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
--container-xs: 20rem;
--sidebar-background: 45 40% 98%;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--min-height-dialog-form: 450px;
--animate-gradient: gradient 6s ease-in-out infinite alternate;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--container-6xl: 72rem;
--container-3xl: 48rem;
--tw-translate-y: 0;
--ease-out-quint: cubic-bezier(.23, 1, .32, 1);
--blur-xs: 4px;
--ease-out: cubic-bezier(0, 0, .2, 1);
--promo-indigo: 262 56% 51.4%;
--tw-content: "";
--animate-loader-sweep-loop: loader-sweep 2s linear infinite;
--tw-translate-x: 0;
--animate-map-globe-spin: map-globe-spin 120s linear infinite;
--animate-shine: shine 14s infinite linear;
--animate-bounce: bounce 1s infinite;
--container-xl: 36rem;
--animate-shimmer-gradient: shimmer-gradient 1.4s ease-in-out infinite;
--animate-cmdk-enter: cmdk-enter .15s ease-out;
--breakpoint-xl: 80rem;
--blur-xl: 24px;
--tw-divide-x-reverse: 0;
--breakpoint-2xl: 96rem;
--blur-3xl: 64px;
--tw-scale-z: 1;
--container-sm: 24rem;
--tw-scroll-snap-strictness: proximity;
--container-lg: 32rem;
--tw-gradient-from-position: 0%;
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
--container-5xl: 64rem;
--ease-out-cubic: cubic-bezier(.215, .61, .355, 1);
--ease-in-out-quad: cubic-bezier(.455, .03, .515, .955);
--blur-md: 12px;
--animate-spin: spin 1s linear infinite;
--container-4xl: 56rem;
--tw-divide-y-reverse: 0;
--breakpoint-md: 48rem;
--container-2xl: 42rem;
--ease-in-cubic: cubic-bezier(.55, .055, .675, .19);
--tw-scale-x: 1;
--container-7xl: 80rem;
--blur-sm: 8px;
```

### Dependencies

```css
--shadow-surface-xxs: --border-default,--shadow-surface-border-alpha;
--shadow-surface-xs: --border-default,--surface-shadow-highlight,--border-default,--surface-shadow-base,--background-color-primary-pulse,--border-default,--shadow-surface-border-alpha,--border-default,--border-default;
--shadow-surface-sm: --border-default,--surface-shadow-highlight,--border-default,--surface-shadow-base,--background-color-primary-pulse,--border-default,--shadow-surface-border-alpha,--border-default,--border-default,--border-default;
--shadow-surface-md: --border-default,--surface-shadow-highlight,--border-default,--surface-shadow-base,--background-color-primary-pulse,--border-default,--shadow-surface-border-alpha,--border-default,--border-default,--border-default,--border-default;
--shadow-surface-lg: --border-default,--surface-shadow-highlight,--border-default,--surface-shadow-base,--background-color-primary-pulse,--border-default,--shadow-surface-border-alpha,--border-default,--border-default,--border-default,--border-default,--border-default;
--shadow-surface-xl: --border-default,--surface-shadow-highlight,--border-default,--surface-shadow-base,--background-color-primary-pulse,--border-default,--shadow-surface-border-alpha,--border-default,--border-default,--border-default,--border-default,--border-default,--border-default;
--shadow-tooltip: --border-default,--border-default;
--shadow-button-neutral: --border-default,--border-default,--border-default;
--shadow-button-accent: --border-default,--border-default,--border-default;
--shadow-button-destructive: --border-default,--border-default,--border-default;
--shadow-button-special: --border-default,--border-default,--border-default;
--shadow-button-positive: --border-default,--border-default,--border-default;
--shadow-button-attention: --border-default,--border-default,--border-default;
--shadow-button-inverse: --border-default,--border-default,--border-default;
--shadow-button-pressed-neutral: --border-default;
--shadow-button-pressed-semantic: --border-default;
--shadow-button-pressed-inverse: --border-default;
--shadow-input-base: --border-default;
--shadow-switch-thumb: --border-default,--border-default,--border-default;
--shadow-switch-track: --border-default;
--_checkbox-shadow: --border-default,--border-default,--border-default;
--_checkbox-shadow-checked: --border-default,--border-default,--border-default;
--_radio-shadow-solid: --border-default,--border-default,--border-default;
--_radio-shadow-outline: --border-default;
--_radio-shadow-checked: --border-default,--border-default,--border-default;
--_radio-shadow-dot: --border-default,--border-default,--border-default,--border-default;
--_switch-shadow-thumb: --border-default,--border-default,--border-default;
--_switch-shadow-thumb-active: --border-default,--border-default;
--_switch-shadow-track: --border-default;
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

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.35s`, `0.15s`, `0.1s`, `0.2s`, `0.5s`, `0s`, `1.2s`, `0.27s`

### Common Transitions

```css
transition: all;
transition: background 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.35s cubic-bezier(0.33, 1, 0.68, 1);
transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.1s cubic-bezier(0, 0, 0.2, 1) 0.1s, transform 0.1s cubic-bezier(0, 0, 0.2, 1) 0.1s;
transition: opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), translate 0.2s cubic-bezier(0.4, 0, 0.2, 1), scale 0.2s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.5s;
```

### Keyframe Animations

**heartbeat**
```css
@keyframes heartbeat {
  0% { transform: scale(1); }
  10% { transform: scale(1.07); }
  20% { transform: scale(1.02); }
  40% { transform: scale(1.02); }
  50% { transform: scale(1.06); }
  60% { transform: scale(1); }
}
```

**shake**
```css
@keyframes shake {
  0%, 100% { transform: translate(0px); }
  10%, 30%, 50%, 70%, 90% { transform: translate(-2px); }
  20%, 40%, 60%, 80% { transform: translate(2px); }
}
```

**animate-blink**
```css
@keyframes animate-blink {
  0%, 45% { opacity: 1; }
  50%, 95% { opacity: 0; }
  100% { opacity: 1; }
}
```

**task-status-spin**
```css
@keyframes task-status-spin {
  0% { transform: rotate(-90deg); }
  100% { transform: rotate(270deg); }
}
```

**gradient-sweep**
```css
@keyframes gradient-sweep {
  0% { filter: blur(1px); background-position: 100% 0px; }
  100% { filter: blur(); background-position: 0px 0px; }
}
```

**message-highlight**
```css
@keyframes message-highlight {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
```

**enter**
```css
@keyframes enter {
  0% { opacity: var(--tw-enter-opacity,1); transform: translate3d(var(--tw-enter-translate-x,0), var(--tw-enter-translate-y,0), 0) scale3d(var(--tw-enter-scale,1), var(--tw-enter-scale,1), var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0)); }
}
```

**exit**
```css
@keyframes exit {
  100% { opacity: var(--tw-exit-opacity,1); transform: translate3d(var(--tw-exit-translate-x,0), var(--tw-exit-translate-y,0), 0) scale3d(var(--tw-exit-scale,1), var(--tw-exit-scale,1), var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0)); }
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

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (19 instances)

```css
.button {
  background-color: lab(0 0 0 / 0.88);
  color: lab(0.903296 0 0);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 3.35544e+07px;
}
```

### Links (85 instances)

```css
.link {
  color: lab(0.903296 0 0);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (16 instances)

```css
.navigatio {
  background-color: rgb(247, 244, 237);
  color: rgb(3, 3, 3);
  padding-top: 7px;
  padding-bottom: 9px;
  padding-left: 12px;
  padding-right: 12px;
  position: static;
  box-shadow: rgb(255, 255, 255) 0px 0px 0px 1px, lab(98.2716 0 0) 0px 0px 0px 1px, rgba(119, 119, 113, 0.16) 0px 0px 0px 2px, rgba(0, 0, 0, 0.04) 0px 2px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 1px -0.5px, rgba(0, 0, 0, 0.04) 0px 4px 3px -1.5px, rgba(0, 0, 0, 0.04) 0px 7px 6px -3px;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(247, 244, 237);
  color: rgb(3, 3, 3);
  padding-top: 56px;
  padding-bottom: 56px;
  font-size: 16px;
}
```

### Modals (8 instances)

```css
.modal {
  background-color: rgb(247, 244, 237);
  border-radius: 0px;
  box-shadow: rgb(255, 255, 255) 0px 0px 0px 1px, lab(98.2716 0 0) 0px 0px 0px 1px, rgba(119, 119, 113, 0.16) 0px 0px 0px 2px, rgba(0, 0, 0, 0.04) 0px 2px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 1px -0.5px, rgba(0, 0, 0, 0.04) 0px 4px 3px -1.5px, rgba(0, 0, 0, 0.04) 0px 7px 6px -3px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (14 instances)

```css
.dropdown {
  background-color: rgb(250, 250, 250);
  border-radius: 10px;
  border-color: rgb(231, 231, 230);
  padding-top: 7px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: oklab(0.226664 0.0000103414 0.00000451505 / 0.8);
  padding: 4px 0px 4px 6px;
  border-radius: 0px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 15px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(3, 3, 3);
  padding: 4px 0px 4px 6px;
  border-radius: 0px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 15px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(0.903296 0 0);
  padding: 6px 10px 6px 10px;
  border-radius: 8px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 14px;
  font-weight: 400;
```

### Button — 29 instances, 2 variants

**Variant 1** (7 instances)

```css
  background: oklch(0 0 0);
  color: lab(0.903296 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (22 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(0.903296 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 14px;
  font-weight: 400;
```

### Button — 5 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: lab(0 0 0 / 0.88);
  color: lab(98.2716 0 0);
  padding: 6px 10px 6px 10px;
  border-radius: 8px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (4 instances)

```css
  background: lab(100 0 0 / 0.8);
  color: lab(0.903296 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 14px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(3, 3, 3);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 16px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(0.903296 0 0);
  padding: 6px 10px 6px 10px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 14px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(3, 3, 3);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(95, 95, 93);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(236, 234, 228);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**7 grid containers** and **181 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 768px | 0px |
| 1280px | 80px |
| 1024px | 0px |
| 512px | 0px |
| 576px | 0px |
| 1152px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 3x |
| 4-column | 1x |
| 3-column | 1x |
| 6-column | 1x |

### Grid Templates

```css
grid-template-columns: 141px 141px 141px 141px 141px 141px;
gap: 48px 32px;
grid-template-columns: 262px 262px 262px 262px;
gap: 24px;
grid-template-columns: 368px 368px 368px;
gap: 8px;
grid-template-columns: 560px;
grid-template-columns: 742px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 45x |
| row/nowrap | 132x |
| row/wrap | 4x |

**Gap values:** `12px`, `144px`, `160px`, `16px`, `24px`, `2px`, `2px normal`, `48px`, `48px 32px`, `4px`, `6px`, `80px`, `8px`, `normal 12px`, `normal 14px`, `normal 2px`, `normal 4px`, `normal 56px`, `normal 6px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 2 | Yes | 7486px |
| tablet (768px) | 16px | Yes | 3 | Yes | 5663px |
| desktop (1280px) | 16px | Yes | 6 | Yes | 4150px |
| wide (1920px) | 16px | Yes | 6 | Yes | 4470px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Max grid columns: `2` → `3`
- Page height: `7486px` → `5663px`

**768px → 1280px** (tablet → desktop):
- Max grid columns: `3` → `6`
- Page height: `5663px` → `4150px`

**1280px → 1920px** (desktop → wide):
- Page height: `4150px` → `4470px`

## Interaction States

### Button States

**"Solutions"**
```css
/* Hover */
color: rgb(3, 3, 3) → oklab(0.214069 0.00000976352 0.000004265 / 0.815921);
outline: rgb(3, 3, 3) none 3px → oklab(0.214069 0.00000976352 0.000004265 / 0.815921) none 3px;
```
```css
/* Focus */
color: rgb(3, 3, 3) → oklab(0.226664 0.0000103414 0.00000451505 / 0.8);
outline: rgb(3, 3, 3) none 3px → rgba(18, 18, 18, 0.97) auto 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 1 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#fafafa` | `#030303` | 19.76:1 | AAA |

## Design System Score

**Overall: 93/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 92/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 78/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 372 !important rules — prefer specificity over overrides
- 6376 duplicate CSS declarations

## Gradients

**3 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | 90deg | 9 | complex |

```css
background: linear-gradient(rgba(0, 0, 0, 0), oklch(0 0 0 / 0.88));
background: linear-gradient(rgba(0, 0, 0, 0), oklch(0 0 0 / 0.04));
background: linear-gradient(90deg, rgb(28, 28, 28) 0px, rgb(28, 28, 28) 33.33%, rgb(130, 188, 255) 40%, rgb(36, 131, 255) 45%, rgb(255, 102, 244) 50%, rgb(255, 48, 41) 55%, rgb(254, 123, 2) 60%, rgba(0, 0, 0, 0) 66.67%, rgba(0, 0, 0, 0));
```

## Z-Index Map

**10 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999,9999 | a.b.g.-.p.r.i.m.a.r.y. .t.e.x.t.-.p.r.i.m.a.r.y.-.f.o.r.e.g.r.o.u.n.d. .r.o.u.n.d.e.d.-.1...5. .f.i.x.e.d. .t.o.p.-.4. .l.e.f.t.-.4. .z.-.[.9.9.9.9.]. .p.x.-.4. .p.y.-.2. .t.e.x.t.-.s.m. .f.o.n.t.-.m.e.d.i.u.m. .[.&.:.n.o.t.(.:.f.o.c.u.s.).].:.s.r.-.o.n.l.y |
| sticky | 10,50 | div.r.e.l.a.t.i.v.e. .z.-.1.0. .p.b.-.4. .s.m.:.p.b.-.8. .l.g.:.p.b.-.1.6. .x.l.:.p.b.-.2.0. .2.x.l.:.p.b.-.2.4. .p.r.i.n.t.:.h.i.d.d.e.n, div.r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x. .g.a.p.-.x.-.3. .t.r.a.n.s.i.t.i.o.n.-.[.o.p.a.c.i.t.y.,.t.r.a.n.s.f.o.r.m.,.f.i.l.t.e.r.]. .[.o.p.a.c.i.t.y.:.v.a.r.(.-.-.o.p.a.c.i.t.y.).]. .[.f.i.l.t.e.r.:.b.l.u.r.(.v.a.r.(.-.-.b.l.u.r.).).]. .[.t.r.a.n.s.f.o.r.m.:.t.r.a.n.s.l.a.t.e.X.(.v.a.r.(.-.-.t.r.a.n.s.l.a.t.e.).).], div.r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x. .g.a.p.-.x.-.3. .t.r.a.n.s.i.t.i.o.n.-.[.o.p.a.c.i.t.y.,.t.r.a.n.s.f.o.r.m.,.f.i.l.t.e.r.]. .[.o.p.a.c.i.t.y.:.v.a.r.(.-.-.o.p.a.c.i.t.y.).]. .[.f.i.l.t.e.r.:.b.l.u.r.(.v.a.r.(.-.-.b.l.u.r.).).]. .[.t.r.a.n.s.f.o.r.m.:.t.r.a.n.s.l.a.t.e.X.(.v.a.r.(.-.-.t.r.a.n.s.l.a.t.e.).).] |
| base | -1,4 | span.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .r.o.u.n.d.e.d.-.[.i.n.h.e.r.i.t.]. .w.i.l.l.-.c.h.a.n.g.e.-.o.p.a.c.i.t.y. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.1.5.0. .g.r.o.u.p.-.h.o.v.e.r.:.d.u.r.a.t.i.o.n.-.0. .g.r.o.u.p.-.a.c.t.i.v.e.:.d.u.r.a.t.i.o.n.-.0. .z.-.[.-.1.]. .[.[.d.a.t.a.-.b.u.t.t.o.n.].:.a.c.t.i.v.e._.&.].:.o.p.a.c.i.t.y.-.0. .[.[.d.a.t.a.-.b.u.t.t.o.n.].:.d.i.s.a.b.l.e.d._.&.].:.o.p.a.c.i.t.y.-.0. .[.[.d.a.t.a.-.b.u.t.t.o.n.].[.a.r.i.a.-.d.i.s.a.b.l.e.d.=.'.t.r.u.e.'.]._.&.].:.o.p.a.c.i.t.y.-.0, span.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .r.o.u.n.d.e.d.-.[.i.n.h.e.r.i.t.]. .w.i.l.l.-.c.h.a.n.g.e.-.o.p.a.c.i.t.y. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.1.5.0. .g.r.o.u.p.-.h.o.v.e.r.:.d.u.r.a.t.i.o.n.-.0. .g.r.o.u.p.-.a.c.t.i.v.e.:.d.u.r.a.t.i.o.n.-.0. .z.-.[.-.1.]. .[.[.d.a.t.a.-.b.u.t.t.o.n.].:.a.c.t.i.v.e._.&.].:.o.p.a.c.i.t.y.-.0. .[.[.d.a.t.a.-.b.u.t.t.o.n.].:.d.i.s.a.b.l.e.d._.&.].:.o.p.a.c.i.t.y.-.0. .[.[.d.a.t.a.-.b.u.t.t.o.n.].[.a.r.i.a.-.d.i.s.a.b.l.e.d.=.'.t.r.u.e.'.]._.&.].:.o.p.a.c.i.t.y.-.0, span.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .r.o.u.n.d.e.d.-.[.i.n.h.e.r.i.t.]. .w.i.l.l.-.c.h.a.n.g.e.-.o.p.a.c.i.t.y. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.1.5.0. .g.r.o.u.p.-.h.o.v.e.r.:.d.u.r.a.t.i.o.n.-.0. .g.r.o.u.p.-.a.c.t.i.v.e.:.d.u.r.a.t.i.o.n.-.0. .z.-.[.-.1.]. .[.[.d.a.t.a.-.b.u.t.t.o.n.].:.a.c.t.i.v.e._.&.].:.o.p.a.c.i.t.y.-.0. .[.[.d.a.t.a.-.b.u.t.t.o.n.].:.d.i.s.a.b.l.e.d._.&.].:.o.p.a.c.i.t.y.-.0. .[.[.d.a.t.a.-.b.u.t.t.o.n.].[.a.r.i.a.-.d.i.s.a.b.l.e.d.=.'.t.r.u.e.'.]._.&.].:.o.p.a.c.i.t.y.-.0 |

## SVG Icons

**19 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| sm | 6 |
| lg | 2 |
| xl | 11 |

**Icon colors:** `currentColor`, `url(#_R_7bqisbmepdpfknqhldb_-a)`, `#4B73FF`, `#FF66F4`, `#FF0105`, `#FE7B02`, `url(#_R_3bisbmepdpfknqhldb_-gradient)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Roboto Mono Variable | self-hosted | 100 700 | normal |
| Camera Plain Variable | self-hosted | 100 900, 400 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 10 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 1 | objectFit: contain, borderRadius: 0px, shape: square |
| hero | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 16:9 (8x), 1:1 (2x), 5.85:1 (1x), 3:4 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `270ms` | 270 |
| `lg` | `500ms` | 500 |

### Easing Families

- **custom** (136 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`, `cubic-bezier(0.45, 0, 0.25, 1)`
- **ease-out** (6 uses) — `cubic-bezier(0.33, 1, 0.68, 1)`, `cubic-bezier(0, 0, 0.2, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `gradient-sweep` | custom | filter, background-position | 3 |
| `enter` | slide | opacity, transform | 2 |
| `background-enter` | slide-y | opacity, transform | 1 |

## Component Anatomy

### button — 47 instances

**Slots:** label, icon
**Sizes:** sm

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **build** (4)
- **solutions** (1)
- **resources** (1)
- **log** (1)
- **get** (1)
- **start** (1)
- **watch** (1)
- **ship** (1)

### Button Copy Patterns

- "build" (4×)
- "solutions" (1×)
- "resources" (1×)
- "log in" (1×)
- "get started" (1×)
- "start with an idea

describe the app or website you want to create or drop in screenshots and docs" (1×)
- "watch it come to life

see your vision transform into a working prototype in real-time as ai builds it for you" (1×)
- "refine and ship

iterate on your creation with simple feedback and deploy it to the world with one click" (1×)
- "en" (1×)

### Sample Headings

> Build something Lovable
> Meet Lovable
> Start with an idea
> Watch it come to life
> Refine and ship
> Build something Lovable
> Meet Lovable
> Start with an idea
> Watch it come to life
> Refine and ship

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Build apps, websites, and digital products faster using Lovable's AI-powered platform, no deep coding skills required.

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): pricing-table → hero → nav → nav → content → content → pricing → pricing → footer → nav → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | pricing-table | Build something Lovable | 0.9 |
| 2 | hero | Build something Lovable | 0.85 |
| 3 | content | — | 0.3 |
| 4 | content | Meet Lovable | 0.3 |
| 5 | pricing | Discover templates | 0.4 |
| 6 | pricing | Lovable in numbers | 0.4 |
| 7 | footer | Company | 0.95 |
| 8 | nav | Company | 0.9 |
| 9 | content | — | 0.3 |
| 10 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.015 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 28px |
| backdrop-filter in use | no |
| Gradients | 3 |

## Imagery Style

**Label:** `mixed` (confidence 0.472)
**Counts:** total 12, svg 2, icon 1, screenshot-like 4, photo-like 9
**Dominant aspect:** landscape
**Radius profile on images:** soft

## Component Library

**Detected:** `shadcn/ui` (confidence 0.65)

Evidence:
- shadcn css tokens

Also considered: tailwindcss (0.3)

## Component Screenshots

6 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 84 × 32 | `screenshots/button-default-0.png` |
| button--default | 1 | 95 × 32 | `screenshots/button-default-1.png` |
| button--default | 2 | 96 × 32 | `screenshots/button-default-2.png` |
| button--default--sm | 0 | 60 × 32 | `screenshots/button-default-sm-0.png` |
| button--default--sm | 1 | 96 × 32 | `screenshots/button-default-sm-1.png` |
| button--default--sm | 2 | 32 × 32 | `screenshots/button-default-sm-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Camera Plain Variable` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
