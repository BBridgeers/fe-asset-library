# Design Language: Chutes | Serverless AI Compute

> Extracted from `https://chutes.ai/` on July 4, 2026
> 2178 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#63d297` | rgb(99, 210, 151) | hsl(148, 55%, 61%) | 185 |
| Secondary | `#fa5d19` | rgb(250, 93, 25) | hsl(18, 96%, 54%) | 60 |
| Accent | `#142030` | rgb(20, 32, 48) | hsl(214, 41%, 13%) | 12 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#f3f4f6` | hsl(220, 14%, 96%) | 3039 |
| `#9ca3af` | hsl(218, 11%, 65%) | 284 |
| `#000000` | hsl(0, 0%, 0%) | 210 |
| `#e5e7eb` | hsl(220, 13%, 91%) | 150 |
| `#ffffff` | hsl(0, 0%, 100%) | 137 |
| `#555d6d` | hsl(220, 12%, 38%) | 48 |
| `#374151` | hsl(217, 19%, 27%) | 30 |
| `#121212` | hsl(0, 0%, 7%) | 22 |
| `#d1d5db` | hsl(216, 12%, 84%) | 21 |
| `#4b5563` | hsl(215, 14%, 34%) | 17 |
| `#647196` | hsl(224, 20%, 49%) | 12 |
| `#333333` | hsl(0, 0%, 20%) | 4 |

### Background Colors

Used on large-area elements: `#121212`, `#000000`

### Text Colors

Text color palette: `#000000`, `#f3f4f6`, `#d1d5db`, `#9ca3af`, `#e5e7eb`, `#63d297`, `#121212`, `#ffffff`, `#fa5d19`, `#555d6d`

### Gradients

```css
background-image: linear-gradient(rgb(18, 18, 18) 0%, rgb(0, 0, 0) 100%);
```

```css
background-image: linear-gradient(90deg, rgb(196, 181, 253) 0%, rgb(249, 168, 212) 25%, rgb(253, 164, 175) 50%, rgb(253, 186, 116) 75%, rgb(252, 211, 77) 100%);
```

```css
background-image: linear-gradient(rgb(0, 0, 0) 0%, rgb(18, 18, 18) 100%);
```

```css
background-image: radial-gradient(80% 80% at 50% -20%, rgba(99, 210, 151, 0.15) 0%, rgba(0, 0, 0, 0) 50%), radial-gradient(60% 60% at 100% 100%, rgba(96, 165, 250, 0.1) 0%, rgba(0, 0, 0, 0) 50%), linear-gradient(rgb(11, 15, 20) 0%, rgba(11, 15, 20, 0.95) 30%, rgba(11, 15, 20, 0.9) 70%, rgb(11, 15, 20) 100%);
```

```css
background-image: radial-gradient(circle, rgba(99, 210, 151, 0.4) 0%, rgba(0, 0, 0, 0) 70%);
```

```css
background-image: radial-gradient(circle, rgba(96, 165, 250, 0.35) 0%, rgba(0, 0, 0, 0) 70%);
```

```css
background-image: radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, rgba(0, 0, 0, 0) 70%);
```

```css
background-image: radial-gradient(circle, rgba(236, 72, 153, 0.25) 0%, rgba(0, 0, 0, 0) 70%);
```

```css
background-image: linear-gradient(rgba(99, 210, 151, 0.5) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(90deg, rgba(99, 210, 151, 0.5) 1px, rgba(0, 0, 0, 0) 1px);
```

```css
background-image: linear-gradient(to right bottom, lab(76.5905 -43.4885 19.263 / 0.6) 0%, lab(76.5905 -43.4885 19.263 / 0.4) 50%, oklab(0.776995 -0.151912 -0.00505525 / 0.3) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.622989 -0.0378531 -0.210606 / 0.6) 0%, oklab(0.706992 -0.043759 -0.159072 / 0.4) 50%, oklab(0.788992 -0.131265 -0.0805134 / 0.3) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.626994 0.147781 -0.219928 / 0.6) 0%, oklab(0.713996 0.117875 -0.165232 / 0.4) 50%, oklab(0.701994 0.0730754 -0.167745 / 0.3) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.656006 0.239783 -0.0238809 / 0.6) 0%, oklab(0.718003 0.198758 -0.035884 / 0.4) 50%, oklab(0.712006 0.188672 0.0450689 / 0.3) 100%);
```

```css
background-image: radial-gradient(2px 2px at 20% 30%, rgba(99, 210, 151, 0.4) 0%, rgba(0, 0, 0, 0) 100%), radial-gradient(2px 2px at 40% 70%, rgba(96, 165, 250, 0.3) 0%, rgba(0, 0, 0, 0) 100%), radial-gradient(1px 1px at 60% 20%, rgba(255, 255, 255, 0.3) 0%, rgba(0, 0, 0, 0) 100%), radial-gradient(2px 2px at 80% 60%, rgba(168, 85, 247, 0.35) 0%, rgba(0, 0, 0, 0) 100%), radial-gradient(1px 1px at 10% 80%, rgba(255, 255, 255, 0.25) 0%, rgba(0, 0, 0, 0) 100%), radial-gradient(1.5px 1.5px at 90% 40%, rgba(99, 210, 151, 0.3) 0%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(lab(7.73625 1.04513 -11.371 / 0.8) 0%, lab(7.73625 1.04513 -11.371 / 0.4) 100%);
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0) 0%, lab(7.73625 1.04513 -11.371 / 0.3) 50%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.622989 -0.0378531 -0.210606 / 0.6) 0%, oklab(0.626994 0.147781 -0.219928 / 0.4) 50%, oklab(0.656006 0.239783 -0.0238809 / 0.6) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.999994 0.0000455678 0.0000200868 / 0.2) 0%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklab(0 0 0 / 0.8) 0%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to right, rgba(0, 0, 0, 0) 0%, oklab(0.999994 0.0000455678 0.0000200868 / 0.2) 50%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.626994 0.147781 -0.219928 / 0.6) 0%, oklab(0.656006 0.239783 -0.0238809 / 0.4) 50%, oklab(0.637009 0.214185 0.101411 / 0.6) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.722997 -0.18884 0.110898 / 0.6) 0%, oklab(0.703995 -0.139863 -0.00609946 / 0.4) 50%, oklab(0.622989 -0.0378531 -0.210606 / 0.6) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.705008 0.143597 0.157306 / 0.6) 0%, oklab(0.637009 0.214185 0.101411 / 0.4) 50%, oklab(0.656006 0.239783 -0.0238809 / 0.6) 100%);
```

```css
background-image: radial-gradient(rgba(147, 51, 234, 0.3) 0%, rgba(0, 0, 0, 0) 70%);
```

```css
background-image: linear-gradient(lab(7.73625 1.04513 -11.371 / 0.85) 0%, lab(5.46392 -0.00000745058 -0.00000298023 / 0.4) 100%);
```

```css
background-image: radial-gradient(420px at 50% calc(50% + 140px), rgba(255, 255, 255, 0.08) 0%, rgba(0, 0, 0, 0) 75%);
```

```css
background-image: linear-gradient(to right bottom, lab(52.0183 66.11 -78.2316) 0%, lab(49.5493 79.8381 2.31768) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.999994 0.0000455678 0.0000200868 / 0.06) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to right bottom, lab(11.7584 -1.13059 -12.434 / 0.4) 0%, lab(5.46392 -0.00000745058 -0.00000298023 / 0.4) 100%);
```

```css
background-image: linear-gradient(to right bottom, lab(56.9303 76.8162 -8.07021) 0%, lab(48.4493 77.4328 61.5452) 100%);
```

```css
background-image: linear-gradient(to right bottom, lab(54.1736 13.3369 -74.6839) 0%, lab(43.0295 75.21 -86.5669) 100%);
```

```css
background-image: linear-gradient(to right bottom, lab(64.272 57.1788 90.3583) 0%, lab(62.7799 22.4197 86.1544) 100%);
```

```css
background-image: linear-gradient(to right in oklab, rgb(99, 210, 151) 0%, rgb(78, 184, 127) 100%);
```

```css
background-image: linear-gradient(to right bottom, lab(76.5905 -43.4885 19.263 / 0.6) 0%, oklab(0.695996 -0.162107 0.0511875 / 0.4) 50%, oklab(0.703995 -0.139863 -0.00609946 / 0.6) 100%);
```

```css
background-image: radial-gradient(rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.3) 100%);
```

```css
background-image: linear-gradient(to top, oklab(0 0 0 / 0.8) 0%, oklab(0 0 0 / 0.4) 50%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.626994 0.147781 -0.219928 / 0.6) 0%, oklab(0.656006 0.239783 -0.0238809 / 0.4) 50%, oklab(0.645008 0.235914 0.0696316 / 0.6) 100%);
```

```css
background-image: linear-gradient(to right bottom, oklab(0.622989 -0.0378531 -0.210606 / 0.6) 0%, oklab(0.714993 -0.116823 -0.0824538 / 0.4) 50%, oklab(0.703995 -0.139863 -0.00609946 / 0.6) 100%);
```

```css
background-image: linear-gradient(rgb(18, 18, 18) 0%, lab(5.46392 -0.00000745058 -0.00000298023 / 0.8) 50%, rgb(18, 18, 18) 100%);
```

```css
background-image: linear-gradient(to right bottom, lab(48.295 38.3129 -81.9673) 0%, lab(43.0295 75.21 -86.5669) 100%);
```

```css
background-image: linear-gradient(to right bottom, lab(67.3859 -49.0983 -2.63511) 0%, lab(44.0605 29.0279 -86.0352) 100%);
```

```css
background-image: linear-gradient(135deg, rgba(8, 12, 18, 0.95), rgba(9, 14, 24, 0.98));
```

```css
background-image: radial-gradient(circle at 0px 0px, rgba(99, 210, 151, 0.18), rgba(0, 0, 0, 0) 35%), radial-gradient(circle at 100% 100%, rgba(96, 165, 250, 0.12), rgba(0, 0, 0, 0) 30%);
```

```css
background-image: linear-gradient(233.63deg, rgb(17, 17, 17) -7.06%, rgb(17, 17, 17) 102.8%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#f3f4f6` | text, border, background | 3039 |
| `#9ca3af` | text, border | 284 |
| `#000000` | text, border, background | 210 |
| `#63d297` | text, border, background | 185 |
| `#e5e7eb` | text, border | 150 |
| `#ffffff` | background, border, text | 137 |
| `#fa5d19` | text, background, border | 60 |
| `#555d6d` | text, border | 48 |
| `#374151` | border, background, text | 30 |
| `#121212` | background, text, border | 22 |
| `#d1d5db` | text, border | 21 |
| `#4b5563` | text, border | 17 |
| `#142030` | background, border | 12 |
| `#647196` | text, border | 12 |
| `#f59e0b` | text, border | 6 |
| `#1f2937` | background | 4 |
| `#333333` | text, border | 4 |
| `#3f4c5e` | text, border | 4 |

## Typography

### Font Families

- **Tomato Grotesk** — used for all (1701 elements)
- **Lato** — used for all (450 elements)
- **JetBrains Mono** — used for body (26 elements)
- **Times New Roman** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 60px | 3.75rem | 600 | 66px | -1.5px | h1, span |
| 48px | 3rem | 600 | 48px | -1.2px | h2, span |
| 36px | 2.25rem | 600 | 40px | -0.9px | h2 |
| 30px | 1.875rem | 700 | 36px | normal | span |
| 24px | 1.5rem | 400 | normal | 0.5px | h2 |
| 20px | 1.25rem | 400 | 28px | normal | p, a |
| 18px | 1.125rem | 600 | 28px | -0.45px | span, p, h3 |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 14px | 0.875rem | 400 | 20px | normal | a, svg, path, button |
| 13px | 0.8125rem | 400 | 21.125px | normal | pre, code, span |
| 12px | 0.75rem | 500 | 16px | normal | span, svg, path, p |
| 11px | 0.6875rem | 400 | 17.6px | normal | p |
| 10px | 0.625rem | 500 | 10px | normal | kbd, span, svg, path |

### Heading Scale

```css
h1 { font-size: 60px; font-weight: 600; line-height: 66px; }
h2 { font-size: 48px; font-weight: 600; line-height: 48px; }
h2 { font-size: 36px; font-weight: 600; line-height: 40px; }
h2 { font-size: 24px; font-weight: 400; line-height: normal; }
h3 { font-size: 18px; font-weight: 600; line-height: 28px; }
h2 { font-size: 16px; font-weight: 400; line-height: 24px; }
h3 { font-size: 14px; font-weight: 400; line-height: 20px; }
```

### Body Text

```css
body { font-size: 10px; font-weight: 500; line-height: 10px; }
```

### Font Weights in Use

`400` (1912x), `500` (164x), `600` (99x), `700` (3x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-30 | 30px | 1.875rem |
| spacing-36 | 36px | 2.25rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-52 | 52px | 3.25rem |
| spacing-64 | 64px | 4rem |
| spacing-96 | 96px | 6rem |
| spacing-120 | 120px | 7.5rem |
| spacing-160 | 160px | 10rem |
| spacing-168 | 168px | 10.5rem |
| spacing-272 | 272px | 17rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 1 |
| md | 6px | 3 |
| md | 9px | 4 |
| lg | 12px | 7 |
| lg | 15px | 1 |
| xl | 24px | 23 |
| full | 50px | 5 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.782966 -0.123928 0.0503315 / 0.05) 0px 25px 50px -12px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.3) 0px 0px 0px 2px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.07) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(76.5905 -43.4885 19.263 / 0.5) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.95) 0px 28px 60px -20px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.55) 0px 18px 80px 0px;
```

**sm** — blur: 6px
```css
box-shadow: rgba(27, 61, 146, 0.08) 0px 2px 6px 0px;
```

**lg** — blur: 16px
```css
box-shadow: rgba(27, 61, 146, 0.08) 0px -2px 16px 0px;
```

**lg** — blur: 21px
```css
box-shadow: rgba(27, 61, 146, 0.12) 0px 7px 21px 0px;
```

**xl** — blur: 40px
```css
box-shadow: rgba(99, 210, 151, 0.3) 0px 0px 40px 0px;
```

**xl** — blur: 40px
```css
box-shadow: rgba(96, 165, 250, 0.3) 0px 0px 40px 0px;
```

**xl** — blur: 40px
```css
box-shadow: rgba(168, 85, 247, 0.3) 0px 0px 40px 0px;
```

**xl** — blur: 40px
```css
box-shadow: rgba(236, 72, 153, 0.3) 0px 0px 40px 0px;
```

## CSS Custom Properties

### Colors

```css
--bg-base: #121212;
--bg-deep: #050709;
--bg-elevated: #111726;
--bg-surface: #1f2937;
--bg-surface-hover: #374151;
--text-primary: #f3f4f6;
--text-secondary: #e5e7eb;
--text-muted: #9ca3af;
--accent-moss: #63d297;
--accent-moss-hover: #63d297e6;
--accent-papaya: #fa5d19;
--accent-mountain: #8b5cf6;
--accent-mango: #f59e0b;
--accent-banana: #fcd34d;
--border-default: #1f2937;
--border-subtle: #374151;
--color-ink-200: #9ca3af;
--color-amber-400: lab(80.1641% 16.6016 99.2089);
--tw-ring-shadow: 0 0 #0000;
--color-purple-300: lab(78.3298% 26.2195 -34.9499);
--color-indigo-300: lab(74.0235% 8.54138 -41.6075);
--color-purple-500: lab(52.0183% 66.11 -78.2316);
--color-cyan-400: lab(76.6045% -40.9406 -29.6231);
--color-indigo-400: lab(59.866% 22.4834 -64.4485);
--color-emerald-300: lab(83.9203% -48.7124 13.8849);
--color-sky-500: lab(63.3038% -18.433 -51.0407);
--color-yellow-600: lab(62.7799% 22.4197 86.1544);
--color-pink-500: lab(56.9303% 76.8162 -8.07021);
--color-red-900: lab(28.5139% 44.5539 29.0463);
--color-neutral-600: lab(34.924% 0 0);
--color-cyan-300: lab(85.3886% -36.7636 -21.5716);
--color-teal-400: lab(76.0109% -53.3483 -2.27906);
--color-neutral-500: lab(48.496% 0 0);
--color-amber-600: lab(60.3514% 40.5624 87.1228);
--color-yellow-800: lab(38.7484% 23.5833 51.4916);
--color-neutral-300: lab(84.92% 0 -.0000119209);
--color-pink-400: lab(64.5597% 64.3615 -12.7988);
--color-green-100: lab(96.1861% -13.8464 6.52365);
--tw-inset-ring-shadow: 0 0 #0000;
--color-red-200: lab(86.017% 19.8815 7.75869);
--color-blue-300: lab(77.5052% -6.4629 -36.42);
--color-neutral-200: lab(90.952% 0 -.0000119209);
--color-gray-300: lab(85.1236% -.612259 -3.7138);
--color-yellow-400: lab(83.2664% 8.65132 106.895);
--color-purple-900: lab(24.9401% 45.2703 -51.2728);
--color-amber-300: lab(86.4156% 6.13147 78.3961);
--color-gray-500: lab(47.7841% -.393182 -10.0268);
--color-green-500: lab(70.5521% -66.5147 45.8073);
--color-violet-400: lab(62.8239% 34.9159 -60.0512);
--tw-ring-offset-color: #fff;
--color-red-400: lab(63.7053% 60.745 31.3109);
--color-white: #fff;
--color-gray-400: lab(65.9269% -.832707 -8.17473);
--color-blue-400: lab(65.0361% -1.42065 -56.9802);
--color-yellow-300: lab(89.7033% -.480294 84.4917);
--color-teal-600: lab(55.0223% -41.0774 -3.90277);
--color-gray-100: lab(96.1596% -.0823438 -1.13575);
--color-red-800: lab(33.7174% 55.8993 41.0293);
--color-red-500: lab(55.4814% 75.0732 48.8528);
--color-rose-400: lab(64.4125% 63.0291 19.2068);
--color-emerald-200: lab(90.2247% -31.039 9.47084);
--tw-ring-offset-width: 0px;
--color-purple-600: lab(43.0295% 75.21 -86.5669);
--color-neutral-700: lab(27.036% 0 0);
--color-neutral-50: lab(98.26% 0 0);
--color-ink-800: #111726;
--color-green-900: lab(30.797% -29.6927 17.382);
--color-blue-800: lab(30.2514% 27.7853 -70.2699);
--color-ink-300: #6b7280;
--color-orange-300: lab(80.8059% 21.7313 50.4455);
--color-neutral-900: lab(7.78201% -.0000149012 0);
--color-text-primary: #f3f4f6;
--color-yellow-100: lab(97.3564% -4.51407 27.344);
--tw-ring-offset-shadow: 0 0 #0000;
--color-neutral-100: lab(96.52% -.0000298023 .0000119209);
--color-blue-100: lab(92.0301% -2.24757 -11.6453);
--color-moss: #63d297;
--color-green-600: lab(59.0978% -58.6621 41.2579);
--color-red-300: lab(76.5514% 36.422 15.5335);
--color-sky-300: lab(80.3307% -20.2945 -31.385);
--color-cyan-500: lab(67.805% -35.3952 -30.2018);
--color-orange-500: lab(64.272% 57.1788 90.3583);
--color-indigo-950: lab(12.4853% 14.9672 -31.3418);
--color-emerald-900: lab(28.8637% -26.9249 5.45986);
--color-sky-400: lab(70.687% -23.6078 -45.9483);
--color-emerald-950: lab(15.0582% -17.9507 2.38369);
--color-amber-500: lab(72.7183% 31.8672 97.9407);
--color-orange-400: lab(70.0429% 42.5156 75.8207);
--color-yellow-700: lab(47.8202% 25.2426 66.5015);
--color-pink-600: lab(49.5493% 79.8381 2.31768);
--color-rose-300: lab(76.6339% 38.3549 9.68835);
--color-green-800: lab(37.4616% -36.7971 22.9692);
--color-rose-500: lab(56.101% 79.4328 31.4532);
--color-green-400: lab(78.503% -64.9265 39.7492);
--color-indigo-200: lab(84.4329% 3.18977 -23.9688);
--color-emerald-500: lab(66.9756% -58.27 19.5419);
--color-blue-500: lab(54.1736% 13.3369 -74.6839);
--color-amber-900: lab(31.2288% 30.2627 40.0378);
--color-yellow-900: lab(32.3865% 21.1273 38.5959);
--color-indigo-500: lab(48.295% 38.3129 -81.9673);
--color-gray-600: lab(35.6337% -1.58697 -10.8425);
--color-yellow-200: lab(94.3433% -5.00429 52.9663);
--color-red-100: lab(92.243% 10.2865 3.83865);
--color-purple-400: lab(63.6946% 47.6127 -59.2066);
--color-blue-600: lab(44.0605% 29.0279 -86.0352);
--color-green-200: lab(92.4222% -26.4702 12.9427);
--tw-border-style: solid;
--color-ink-700: #142030;
--color-red-600: lab(48.4493% 77.4328 61.5452);
--color-green-300: lab(86.9953% -47.2691 25.0054);
--color-blue-200: lab(86.15% -4.04379 -21.0797);
--color-gray-200: lab(91.6229% -.159115 -2.26791);
--color-ink-100: #d1d5db;
--color-neutral-950: lab(2.75381% 0 0);
--color-red-950: lab(13.003% 29.04 16.7519);
--color-emerald-400: lab(75.0771% -60.7313 19.4147);
--color-neutral-400: lab(66.128% -.0000298023 .0000119209);
--color-black: #000;
--color-purple-700: lab(36.1758% 69.8525 -80.0381);
--color-amber-100: lab(95.916% -1.21653 23.111);
--color-neutral-800: lab(15.204% 0 -.00000596046);
--color-teal-500: lab(67.3859% -49.0983 -2.63511);
--color-yellow-500: lab(76.3898% 14.5258 98.4589);
--color-ink-500: #374151;
--color-ink-900: #121212;
--color-amber-50: lab(98.6252% -.635922 8.42309);
--color-emerald-800: lab(35.3675% -33.1188 8.04002);
--color-amber-200: lab(91.7203% -.505269 49.9084);
```

### Spacing

```css
--space-unit: 4px;
--hc_baseFontSize: 16;
--tw-space-x-reverse: 0;
--spacing: .25rem;
--tw-space-y-reverse: 0;
```

### Typography

```css
--text-tertiary: #d1d5db;
--text-placeholder: #6b7280;
--text-dark: #111827;
--font-display: "Tomato Grotesk",Inter,system-ui,sans-serif;
--font-ui: "Power Grotesk","Tomato Grotesk",Inter,system-ui,sans-serif;
--font-mono: "JetBrains Mono","SF Mono",Consolas,monospace;
--hc_baseFontUnit: 1rem;
--text-2xl: 1.5rem;
--text-7xl: 4.5rem;
--text-lg: 1.125rem;
--text-5xl--line-height: 1;
--text-base--line-height: calc(1.5/1);
--tracking-wider: .05em;
--text-lg--line-height: calc(1.75/1.125);
--font-weight-bold: 700;
--text-6xl: 3.75rem;
--default-font-family: "Tomato Grotesk",Inter,system-ui,sans-serif;
--font-weight-light: 300;
--text-xs--line-height: calc(1/.75);
--text-7xl--line-height: 1;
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
--text-xs: .75rem;
--tracking-widest: .1em;
--font-weight-medium: 500;
--font-weight-normal: 400;
--font-weight-thin: 100;
--text-6xl--line-height: 1;
--text-4xl--line-height: calc(2.5/2.25);
--text-base: 1rem;
--default-mono-font-family: "JetBrains Mono","SF Mono",Consolas,monospace;
--tracking-tight: -.025em;
```

### Shadows

```css
--shadow-sm: 0 1px 2px 0 #0000000d;
--shadow-md: 0 4px 6px -1px #0000004d;
--shadow-lg: 0 10px 15px -3px #0006;
--shadow-xl: 0 20px 25px -5px #00000080;
--shadow-2xl: 0 25px 50px -12px #00000080;
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-2xl: 24px;
--radius-full: 9999px;
--radius-3xl: 1.5rem;
--radius-xs: .125rem;
```

### Other

```css
--transition-fast: .15s ease;
--transition-base: .2s ease;
--transition-slow: .3s ease;
--container-md: 28rem;
--aspect-video: 16/9;
--blur-lg: 16px;
--tw-outline-style: solid;
--ease-in: cubic-bezier(.4,0,1,1);
--breakpoint-xl: 80rem;
--blur-xl: 24px;
--tw-gradient-from: rgba(0, 0, 0, 0);
--breakpoint-2xl: 96rem;
--tw-gradient-to: rgba(0, 0, 0, 0);
--blur-3xl: 64px;
--tw-scale-z: 1;
--blur-2xl: 40px;
--container-sm: 24rem;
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
--container-5xl: 64rem;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--container-6xl: 72rem;
--breakpoint-lg: 64rem;
--container-3xl: 48rem;
--tw-translate-y: 0;
--blur-md: 12px;
--ease-out: cubic-bezier(0,0,.2,1);
--animate-spin: spin 1s linear infinite;
--container-4xl: 56rem;
--tw-content: "";
--tw-divide-y-reverse: 0;
--breakpoint-md: 48rem;
--container-2xl: 42rem;
--tw-translate-x: 0;
--tw-scale-x: 1;
--animate-bounce: bounce 1s infinite;
--breakpoint-sm: 40rem;
--container-xl: 36rem;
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
| sm | 420px | max-width |
| sm | 421px | min-width |
| sm | 425px | max-width |
| sm | 450px | max-width |
| sm | 480px | max-width |
| md | 767px | max-width |
| md | 768px | max-width |
| 1180px | 1180px | max-width |
| 1921px | 1921px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.15s`, `0.2s`, `0.7s`, `0.5s`, `0.3s`, `1s`, `0s`, `0.8s`, `0.6s`

### Common Transitions

```css
transition: all;
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**holographic-shift**
```css
@keyframes holographic-shift {
  0%, 100% { filter: hue-rotate(); }
  50% { filter: hue-rotate(30deg); }
}
```

**ticker**
```css
@keyframes ticker {
  0% { transform: translate(0px); }
  100% { transform: translate(-50%); }
}
```

**chat-landing-fade-in**
```css
@keyframes chat-landing-fade-in {
  0% { opacity: 0; transform: translateY(8px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**shimmer**
```css
@keyframes shimmer {
  0% { background-position: 200% 0px; }
  100% { background-position: -200% 0px; }
}
```

**chat-iridescent-drift**
```css
@keyframes chat-iridescent-drift {
  0% { transform: translate(-50%, 55%) rotate(-4deg) scale(1.05); }
  50% { transform: translate(-50%, 55%) rotate(4deg) scale(1.05); }
  100% { transform: translate(-50%, 55%) rotate(-4deg) scale(1.05); }
}
```

**composer-spin-once**
```css
@keyframes composer-spin-once {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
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

**bounce**
```css
@keyframes bounce {
  0%, 100% { animation-timing-function: cubic-bezier(0.8, 0, 1, 1); transform: translateY(-25%); }
  50% { animation-timing-function: cubic-bezier(0, 0, 0.2, 1); transform: none; }
}
```

**zohohc-asap-helpertips-popupanimation**
```css
@keyframes zohohc-asap-helpertips-popupanimation {
  0% { transform: scale(0.7); }
  100% { transform: scale(1); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (26 instances)

```css
.button {
  background-color: rgb(17, 17, 17);
  color: rgb(243, 244, 246);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (21 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 8px;
  box-shadow: rgba(27, 61, 146, 0.08) 0px 2px 6px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (4 instances)

```css
.input {
  background-color: lab(7.73625 1.04513 -11.371 / 0.5);
  color: rgb(243, 244, 246);
  border-color: lab(16.1354 -1.18133 -10.5743 / 0.3);
  border-radius: 16px;
  font-size: 16px;
  padding-top: 12px;
  padding-right: 16px;
}
```

### Links (86 instances)

```css
.link {
  color: rgb(243, 244, 246);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (14 instances)

```css
.navigatio {
  background-color: rgb(18, 18, 18);
  color: rgb(243, 244, 246);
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
  background-color: rgb(18, 18, 18);
  color: rgb(243, 244, 246);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (13 instances)

```css
.modal {
  background-color: lab(5.46392 -0.00000745058 -0.00000298023 / 0.98);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.95) 0px 28px 60px -20px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 672px;
}
```

### Dropdowns (3 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(243, 244, 246);
  padding-top: 0px;
}
```

### Avatars (1 instances)

```css
.avatar {
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: lab(7.73625 1.04513 -11.371 / 0.5);
  color: rgb(156, 163, 175);
  padding: 6px 12px 6px 12px;
  border-radius: 12px;
  border: 1px solid lab(11.7584 -1.13059 -12.434 / 0.6);
  font-size: 14px;
  font-weight: 400;
```

### Button — 6 instances, 3 variants

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(243, 244, 246);
  padding: 8px 16px 8px 16px;
  border-radius: 3.35544e+07px;
  border: 1px solid lab(76.5905 -43.4885 19.263 / 0.4);
  font-size: 14px;
  font-weight: 600;
```

**Variant 2** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(99, 210, 151);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(99, 210, 151);
  font-size: 12px;
  font-weight: 500;
```

**Variant 3** (1 instance)

```css
  background: rgb(17, 17, 17);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: lab(5.46392 -0.00000745058 -0.00000298023 / 0.4);
  color: rgb(156, 163, 175);
  padding: 6px 12px 6px 12px;
  border-radius: 3.35544e+07px;
  border: 1px solid lab(16.1354 -1.18133 -10.5743 / 0.4);
  font-size: 14px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(243, 244, 246);
  padding: 0px 0px 0px 0px;
  border-radius: 24px;
  border: 0px solid rgb(243, 244, 246);
  font-size: 16px;
  font-weight: 400;
```

### Card — 15 instances, 1 variant

**Variant 1** (15 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(243, 244, 246);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 1px solid lab(16.1354 -1.18133 -10.5743 / 0.25);
  font-size: 16px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: lab(7.73625 1.04513 -11.371 / 0.5);
  color: rgb(243, 244, 246);
  padding: 12px 16px 12px 48px;
  border-radius: 16px;
  border: 1px solid lab(16.1354 -1.18133 -10.5743 / 0.3);
  font-size: 16px;
  font-weight: 400;
```

### Button — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(20, 32, 48);
  color: rgb(243, 244, 246);
  padding: 8px 8px 8px 8px;
  border-radius: 12px;
  border: 0px solid rgb(243, 244, 246);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(156, 163, 175);
  padding: 8px 8px 8px 8px;
  border-radius: 12px;
  border: 0px solid rgb(156, 163, 175);
  font-size: 16px;
  font-weight: 400;
```

### Button — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(243, 244, 246);
  padding: 10px 16px 10px 16px;
  border-radius: 0px;
  border: 0px solid rgb(243, 244, 246);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**12 grid containers** and **284 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1280px | 32px |
| 896px | 0px |
| 100% | 0px |
| 672px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 6x |
| 2-column | 4x |
| 4-column | 1x |
| 5-column | 1x |

### Grid Templates

```css
grid-template-columns: 289px 289px 289px 289px;
gap: 20px;
grid-template-columns: 280px 904px;
gap: 32px;
grid-template-columns: 290.656px 290.672px 290.656px;
gap: 16px;
grid-template-columns: 660.672px 515.328px;
gap: 40px;
grid-template-columns: 394.656px 394.672px 394.656px;
gap: 16px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 243x |
| row/wrap | 19x |
| column/nowrap | 22x |

**Gap values:** `10px`, `12px`, `16px`, `20px`, `24px`, `2px`, `32px`, `40px`, `48px`, `4px`, `64px`, `6px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 2 | Yes | 13102px |
| tablet (768px) | 16px | Yes | 3 | No | 12050px |
| desktop (1280px) | 16px | Yes | 5 | No | 8220px |
| wide (1920px) | 16px | Yes | 5 | No | 7661px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `36px` → `48px`
- Hamburger menu: `shown` → `hidden`
- Max grid columns: `2` → `3`
- Page height: `13102px` → `12050px`

**768px → 1280px** (tablet → desktop):
- H1 size: `48px` → `60px`
- Max grid columns: `3` → `5`
- Page height: `12050px` → `8220px`

**1280px → 1920px** (desktop → wide):
- Page height: `8220px` → `7661px`

## Interaction States

### Button States

**"SearchCtrlK"**
```css
/* Hover */
color: rgb(156, 163, 175) → rgb(228, 231, 235);
border-color: lab(11.7584 -1.13059 -12.434 / 0.6) → oklab(0.277915 -0.00672981 -0.0288363 / 0.997162);
outline: rgb(156, 163, 175) none 3px → rgb(228, 231, 235) none 3px;
```
```css
/* Focus */
color: rgb(156, 163, 175) → rgb(229, 231, 235);
border-color: lab(11.7584 -1.13059 -12.434 / 0.6) → rgb(31, 41, 55);
outline: rgb(156, 163, 175) none 3px → rgb(33, 33, 33) auto 1px;
```

**"Sign In"**
```css
/* Hover */
background-color: rgba(0, 0, 0, 0) → oklab(0.782966 -0.123928 0.0503315 / 0.099613);
border-color: lab(76.5905 -43.4885 19.263 / 0.4) → oklab(0.782966 -0.123928 0.0503315 / 0.599226);
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → lab(76.5905 -43.4885 19.263 / 0.1);
border-color: lab(76.5905 -43.4885 19.263 / 0.4) → lab(76.5905 -43.4885 19.263 / 0.6);
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(18, 18, 18, 0.863) 0px 0px 0px 1.72471px, rgba(99, 210, 151, 0.863) 0px 0px 0px 3.44943px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: rgb(243, 244, 246) none 3px → rgb(47, 47, 48) none 1px;
```

**"Copy"**
```css
/* Hover */
color: rgb(156, 163, 175) → rgb(243, 244, 246);
border-color: lab(16.1354 -1.18133 -10.5743 / 0.4) → lab(76.5905 -43.4885 19.263 / 0.4);
outline: rgb(156, 163, 175) none 3px → rgb(243, 244, 246) none 3px;
```
```css
/* Focus */
color: rgb(156, 163, 175) → rgb(243, 244, 246);
border-color: lab(16.1354 -1.18133 -10.5743 / 0.4) → oklab(0.782966 -0.123928 0.0503315 / 0.4);
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(18, 18, 18) 0px 0px 0px 2px, lab(76.5905 -43.4885 19.263 / 0.7) 0px 0px 0px 4px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: rgb(156, 163, 175) none 3px → rgb(243, 244, 246) none 1px;
```

### Link Hover

```css
color: rgb(209, 213, 219) → rgb(243, 244, 246);
border-color: rgb(209, 213, 219) → rgb(243, 244, 246);
outline: rgb(209, 213, 219) none 3px → rgb(243, 244, 246) none 3px;
```

### Input Focus

```css
border-color: lab(16.1354 -1.18133 -10.5743 / 0.3) → oklab(0.758181 -0.118175 0.0464463 / 0.484155);
outline: rgb(243, 244, 246) none 3px → rgb(34, 34, 34) none 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 50%** — 5 passing, 5 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#374151` | `#111726` | 1.73:1 | FAIL | kbd (4x) |
| `#4b5563` | `#111726` | 2.37:1 | FAIL | kbd (1x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#121212` | `#63d297` | 9.99:1 | AAA |
| `#121212` | `#ffffff` | 18.73:1 | AAA |
| `#ffffff` | `#111111` | 18.88:1 | AAA |

## Design System Score

**Overall: 76/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 78/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 50/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Consistent border radii, Good CSS variable tokenization

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 5 WCAG contrast failures
- 68 !important rules — prefer specificity over overrides
- 2410 duplicate CSS declarations

## Gradients

**53 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| linear | 90deg | 5 | complex |
| linear | — | 2 | brand |
| radial | — | 3 | bold |
| radial | — | 3 | bold |
| linear | — | 4 | bold |
| radial | circle | 2 | brand |
| radial | circle | 2 | brand |
| radial | circle | 2 | brand |
| radial | circle | 2 | brand |
| linear | — | 2 | brand |
| linear | 90deg | 2 | brand |
| linear | to right bottom | 3 | bold |
| linear | to right bottom | 3 | bold |
| linear | to right bottom | 3 | bold |

```css
background: linear-gradient(rgb(18, 18, 18) 0%, rgb(0, 0, 0) 100%);
background: linear-gradient(90deg, rgb(196, 181, 253) 0%, rgb(249, 168, 212) 25%, rgb(253, 164, 175) 50%, rgb(253, 186, 116) 75%, rgb(252, 211, 77) 100%);
background: linear-gradient(rgb(0, 0, 0) 0%, rgb(18, 18, 18) 100%);
background: radial-gradient(80% 80% at 50% -20%, rgba(99, 210, 151, 0.15) 0%, rgba(0, 0, 0, 0) 50%);
background: radial-gradient(60% 60% at 100% 100%, rgba(96, 165, 250, 0.1) 0%, rgba(0, 0, 0, 0) 50%);
```

## Z-Index Map

**11 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 2147483645,2147483646 | button.z.d.-.l.a.u.n.c.h.e.r.-.c.l.o.s.e._._.a.p.p. .z.d._.a.s.a.p._.l.a.u.n.c.h.e.r._.c.l.o.s.e. .z.d.-.l.a.u.n.c.h.e.r.-.r.o.u.n.d. .z.d.-.l.a.u.n.c.h.e.r.-.r.i.g.h.t. .z.d.-.l.a.u.n.c.h.e.r.-.i.m.a.g.e._.b.l.u.r. .z.d.-.l.a.u.n.c.h.e.r.-.b.u.t.t.o.n. .z.d._.a.s.a.p._.l.a.u.n.c.h.e.r._.b.u.t.t.o.n. .d.a.t.a.-.t.h.e.m.e.-.a.s.a.p.-.l.a.u.n.c.h.e.r.-.c.u.s.t.o.m, div.z.d.-.a.s.a.p.-.n.e.w.r.o.w.-.c.o.m.m.o.n. .z.d.-.a.s.a.p.-.l.a.y.o.u.t.s.t.y.l.e.-.c.o.l.u.m.n. .c.u.s.t.o.m._.r.o.w._.c.o.n.t.a.i.n.e.r. .z.d.-.a.s.a.p.-.a.p.p.l.a.y.o.u.t.-.c.o.n.t.a.i.n.e.r. .z.d._.a.s.a.p._.a.p.p._.c.o.n.t.a.i.n.e.r. .e.n. .z.d.-.a.s.a.p.-.a.p.p.a.c.c.e.s.s.i.b.i.l.i.t.y.-.c.o.n.t.a.i.n.e.r. .z.d.-.a.s.a.p.-.a.p.p.l.a.y.o.u.t.-.c.l.o.s.e.A.p.p. .z.d.-.a.s.a.p.-.a.p.p.l.a.y.o.u.t.-.t.r.a.n.s.f.o.r.m.S.t.y.l.e. .z.d._.a.s.a.p._.a.p.p._.c.l.o.s.e. .z.d.-.a.s.a.p.-.a.p.p.l.a.y.o.u.t.-.s.m.a.l.l. .z.d._.a.s.a.p._.l.a.r.g.e._.v.i.e.w. .z.d.-.a.s.a.p.-.a.p.p.l.a.y.o.u.t.-.r.i.g.h.t |
| dropdown | 100,100 | div.f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.[.1.0.0.]. .f.l.e.x. .i.t.e.m.s.-.s.t.a.r.t. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .p.t.-.[.1.0.v.h.]. .s.m.:.p.t.-.[.1.5.v.h.]. .p.x.-.4. .o.v.e.r.f.l.o.w.-.y.-.a.u.t.o. .o.v.e.r.s.c.r.o.l.l.-.c.o.n.t.a.i.n |
| sticky | 10,50 | div.r.e.l.a.t.i.v.e. .z.-.1.0. .m.a.x.-.w.-.7.x.l. .m.x.-.a.u.t.o. .p.x.-.4. .s.m.:.p.x.-.6. .l.g.:.p.x.-.8, div.r.e.l.a.t.i.v.e. .z.-.1.0. .m.a.x.-.w.-.7.x.l. .m.x.-.a.u.t.o. .p.x.-.4. .s.m.:.p.x.-.6. .l.g.:.p.x.-.8, div.r.e.l.a.t.i.v.e. .z.-.1.0. .m.a.x.-.w.-.7.x.l. .m.x.-.a.u.t.o. .p.x.-.4. .s.m.:.p.x.-.6. .l.g.:.p.x.-.8 |
| base | -10,2 | div.a.b.s.o.l.u.t.e. .-.i.n.s.e.t.-.4. .-.z.-.1.0. .b.l.u.r.-.3.x.l. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .t.r.a.n.s.i.t.i.o.n.-.a.l.l. .d.u.r.a.t.i.o.n.-.5.0.0. .o.p.a.c.i.t.y.-.5.0, video.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .m.x.-.a.u.t.o. .h.-.f.u.l.l. .w.-.f.u.l.l. .o.b.j.e.c.t.-.c.o.v.e.r. .o.b.j.e.c.t.-.t.o.p. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.7.0.0, div.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.0 |

**Issues:**
- [object Object]

## SVG Icons

**24 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 7 |
| sm | 6 |
| md | 9 |
| lg | 1 |
| xl | 1 |

**Icon colors:** `currentColor`, `url(#paint0_linear_10244_130)`, `#63D297`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Tomato Grotesk | self-hosted | 300, 400, 600 | normal, italic |
| Power Grotesk | self-hosted | 500, 700 | normal |
| JetBrains Mono | self-hosted | 400 | normal |
| zohodeskkbeditorinner | self-hosted | 400 | normal |
| ZohoPuvi | self-hosted | 300, 400, 500, 600, 700, 800 | normal |
| Roboto | self-hosted | 300, 400, 500, 700 | normal |
| Lato | self-hosted | 300, 400, 600, 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 18 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 10 | objectFit: fill, borderRadius: 0px, shape: square |
| avatar | 7 | objectFit: cover, borderRadius: 3.35544e+07px, shape: circular |
| hero | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (30x), 3.56:1 (1x), 2.67:1 (1x), 7.11:1 (1x), 6:1 (1x), 3.43:1 (1x), 7.53:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `800ms` | 800 |

### Easing Families

- **custom** (223 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-in-out** (5 uses) — `ease`
- **ease-in** (10 uses) — `cubic-bezier(0.4, 0, 1, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `pulse` | fade | opacity | 2 |
| `zd-asap-modulepopup-menuanmation` | fade | opacity | 1 |
| `float` | slide-y | transform | 4 |
| `float` | slide-y | transform | 4 |
| `float` | slide-y | transform | 4 |
| `float` | slide-y | transform | 4 |
| `orbFloat1` | slide | transform | 1 |
| `orbFloat2` | slide | transform | 1 |
| `orbFloat3` | slide | transform, opacity | 1 |
| `orbFloat4` | slide | transform | 1 |
| `particleFloat` | slide-y | transform | 1 |
| `launched` | slide-y | opacity, transform | 1 |
| `launched` | slide-y | opacity, transform | 1 |

## Component Anatomy

### button — 19 instances

**Slots:** label, icon
**Variants:** secondary · outline · primary
**Sizes:** sm · xl · xs · lg

| variant | count | sample label |
|---|---|---|
| default | 13 | Image |
| primary | 3 | Copy |
| secondary | 2 | Search
Ctrl
K |
| outline | 1 | Sign In |

### card — 15 instances

**Slots:** media
**Sizes:** xl

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Title Case (tight)

### Top CTA Verbs

- **page** (3)
- **view** (2)
- **search** (1)
- **sign** (1)
- **copy** (1)
- **image** (1)
- **video** (1)
- **speech** (1)

### Button Copy Patterns

- "view limits" (2×)
- "search
ctrl
k" (1×)
- "sign in" (1×)
- "copy" (1×)
- "image" (1×)
- "video" (1×)
- "speech" (1×)
- "music" (1×)
- "docs
quickstart
get started with chutes in minutes" (1×)
- "page
chutes chat
chat with ai models" (1×)

### Sample Headings

> Breakthrough Serverless Compute for AI, at Scale.
> SOTA Open-Source LLMs, Available here first.
> There's a Chute for Everything
> Sam3
> Z image turbo
> Breakthrough Serverless Compute for AI, at Scale.
> SOTA Open-Source LLMs, Available here first.
> There's a Chute for Everything
> Sam3
> Z image turbo

## Page Intent

**Type:** `pricing` (confidence 0.42)
**Description:** Deploy, run and scale any AI model in seconds. Try directly through our platform, or use our easy-to-use API in seconds.

Alternates: landing (0.45), legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): pricing-table → pricing-table → content → content → testimonial → nav → nav → pricing-table → testimonial → nav → cta → content → content → pricing-table → pricing-table → cta → footer → sidebar

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | pricing-table | Breakthrough Serverless Compute for AI, at Scale. | 0.9 |
| 3 | pricing-table | Breakthrough Serverless Compute for AI, at Scale. | 0.9 |
| 4 | content | — | 0.3 |
| 5 | content | — | 0.3 |
| 6 | testimonial | SOTA Open-Source LLMs, Available here first. | 0.8 |
| 7 | pricing-table | There's a Chute for Everything | 0.9 |
| 8 | cta | Made for hyperscaling AI powered products | 0.4 |
| 9 | content | AI capabilities on Chutes | 0.3 |
| 10 | content | Model types on Chutes | 0.3 |
| 11 | pricing-table | Pricing | 0.9 |
| 12 | pricing-table | Top Models Available Always On, Ready to Scale. | 0.9 |
| 13 | cta | AI Compute for Everyone. | 0.4 |
| 14 | footer | Features | 0.95 |
| 15 | testimonial | — | 0.8 |
| 16 | sidebar | Hey there! | 0.4 |
| 17 | nav | Hey there! | 0.4 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.28 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 53 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 36, svg 0, icon 8, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** full

## Component Library

**Detected:** `tailwindcss` (confidence 0.775)

Evidence:
- tailwind-like class density 75%

Also considered: tailwind-ui (0.54)

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| pricing | https://chutes.ai/pricing | ok |

## Component Screenshots

17 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--secondary--sm | 0 | 150 × 34 | `screenshots/button-secondary-sm-0.png` |
| button--outline--sm | 0 | 81 × 38 | `screenshots/button-outline-sm-0.png` |
| button--primary--sm | 0 | 85 × 34 | `screenshots/button-primary-sm-0.png` |
| button--primary--sm | 1 | 88 × 46 | `screenshots/button-primary-sm-1.png` |
| button--default--xl | 0 | 137 × 137 | `screenshots/button-default-xl-0.png` |
| button--default | 0 | 134 × 134 | `screenshots/button-default-0.png` |
| button--default | 1 | 134 × 134 | `screenshots/button-default-1.png` |
| button--default | 2 | 134 × 134 | `screenshots/button-default-2.png` |
| card--default--xl | 0 | 291 × 437 | `screenshots/card-default-xl-0.png` |
| card--default--xl | 1 | 291 × 437 | `screenshots/card-default-xl-1.png` |
| card--default--xl | 2 | 291 × 437 | `screenshots/card-default-xl-2.png` |
| button--default--xs | 0 | 62 × 16 | `screenshots/button-default-xs-0.png` |
| button--default--xs | 1 | 62 × 16 | `screenshots/button-default-xs-1.png` |
| input--primary--xl | 0 | 902 × 52 | `screenshots/input-primary-xl-0.png` |
| button--primary--lg | 0 | 36 × 36 | `screenshots/button-primary-lg-0.png` |
| button--secondary--lg | 0 | 36 × 36 | `screenshots/button-secondary-lg-0.png` |
| button--default--sm | 0 | 91 × 46 | `screenshots/button-default-sm-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Tomato Grotesk` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
