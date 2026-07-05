# Typography — the design system that does the most work

On high-end sites typography is often the entire design. Get this right and you can ship with almost no imagery.

> **⚠️ Chinese / CJK content?** This file covers Latin typography. **Chinese sites have their own rules** — different line-height (≥1.7), no negative tracking, full-width punctuation, CJK+Latin spacing rules, font subsetting. Open [typography-chinese.md](typography-chinese.md) first. Premium Chinese fonts (思源宋体/思源黑体/HarmonyOS Sans/阿里巴巴普惠体/霞鹜文楷/得意黑), 5 curated 中英文混排 pairings, and `cn-font-split` loading strategy live there.

## Font selection — the shortlist

### Free / open source (no excuse not to use)
- **PP Neue Montreal** (Pangram Pangram) — sharp grotesque, the agency default 2023–now
- **PP Editorial New** — serif display with personality, the post-Migra favorite
- **Cabinet Grotesk** — versatile sans, free on Fontshare
- **Boska** — display serif with sharp terminals
- **Author** — clean text serif
- **Söhne** (paid, ~$100) — the prestige choice; if budget allows, use this for everything
- **Migra** (Pangram Pangram, free) — the "trendy serif" of 2022–24
- **GT America / GT Sectra** (paid, GrillI Type) — used by Linear, Vercel, Stripe
- **Authentic Sans** (Just Another Foundry) — characterful sans

### What to avoid (or use with extreme intentionality)
- **Inter, Roboto, Open Sans, Lato, Poppins, Montserrat** — recognizable from every SaaS template. Inter itself isn't bad (Linear / Vercel / Stripe use it to great effect), but using it *without* the intentional restraint and tuning those studios bring reads as "I took the default." If your brief is explicitly "calm productivity tool in the Linear/Arc vein" AND you're prepared to dial in variable font settings, letter-spacing, and custom metrics, Inter works. Otherwise: Cabinet Grotesk, PP Neue Montreal, or Söhne instead.
- Anything from the Google Fonts top 20 unless deeply intentional
- Comic Sans (yes, people still try)

### Where to source
- **Pangram Pangram** (pangrampangram.com) — free + paid, all premium
- **Fontshare** (fontshare.com, by Indian Type Foundry) — free
- **GrillI Type** — paid, top-tier
- **Klim Type** — paid (Söhne, Calibre, Domaine)
- **Lineto, Colophon, Dinamo** — boutique foundries, paid

## Font loading the right way

```html
<link rel="preload" href="/fonts/PPNeueMontreal-Bold.woff2" as="font" type="font/woff2" crossorigin>
```

```css
@font-face {
  font-family: 'PP Neue Montreal';
  src: url('/fonts/PPNeueMontreal-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
  /* match fallback metrics to prevent CLS */
  size-adjust: 100%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}
```

Use **Modern Font Stacks** (https://modernfontstacks.com) for tasteful fallbacks: e.g. `font-family: 'PP Neue Montreal', 'Helvetica Neue', Helvetica, Arial, sans-serif;`

Use the **fontaine** library or Fontsource's automatic metrics adjustment to prevent layout shift when web font swaps in.

## Type scale — the premium proportions

Reject default `1.25` modular scale (it's the Bootstrap scale, too tight). High-end sites use **dramatic scale** with one outsized hero size:

```css
:root {
  --fs-xs: 0.75rem;     /* 12px — eyebrow labels, captions */
  --fs-sm: 0.875rem;    /* 14px — meta */
  --fs-base: 1rem;      /* 16px — body */
  --fs-lg: 1.25rem;     /* 20px — lead body */
  --fs-xl: 2rem;        /* 32px — section labels */
  --fs-2xl: 3.5rem;     /* 56px — section headlines */
  --fs-3xl: 6rem;       /* 96px — page titles */
  --fs-hero: clamp(4rem, 12vw, 14rem);  /* hero — the outsized gesture */
}
```

The hero jumps to 12vw, way outside the modular scale. This is intentional. It's the one big moment.

## Spacing & rhythm

```css
:root {
  --tracking-tight: -0.03em;    /* display headings */
  --tracking-normal: -0.005em;  /* body */
  --tracking-wide: 0.08em;      /* uppercase eyebrow labels */
  --leading-tight: 0.95;        /* display */
  --leading-snug: 1.1;
  --leading-body: 1.55;
}

h1, h2, h3 {
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
  font-weight: 500;             /* premium tends to use 500, not 700 */
}
body { letter-spacing: var(--tracking-normal); line-height: var(--leading-body); }
.eyebrow { text-transform: uppercase; letter-spacing: var(--tracking-wide); font-size: var(--fs-xs); }
```

## Variable fonts — unlock hover weight

```css
@font-face {
  font-family: 'Inter Display';
  src: url('/fonts/InterDisplay.var.woff2') format('woff2-variations');
  font-weight: 100 900;        /* range */
  font-style: normal;
  font-display: swap;
}

.heading {
  font-family: 'Inter Display', sans-serif;
  font-weight: 400;
  font-variation-settings: 'wght' 400, 'opsz' 32;
  transition: font-variation-settings 0.5s cubic-bezier(0.7, 0, 0.3, 1);
}
.heading:hover {
  font-variation-settings: 'wght' 800, 'opsz' 144;
}
```

The smooth weight interpolation on hover is uniquely a variable font effect — instantly signals quality.

## Kinetic text techniques

### 1. Split-text mask reveal (the #1 most-used)
See [scroll-and-motion.md](scroll-and-motion.md#text-reveal-patterns).

### 2. Char-by-char hover scramble
```js
import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
gsap.registerPlugin(ScrambleTextPlugin);

document.querySelectorAll('[data-scramble]').forEach(el => {
  const original = el.textContent;
  el.addEventListener('mouseenter', () => {
    gsap.to(el, { duration: 0.6, scrambleText: { text: original, chars: 'upperCase', revealDelay: 0.2 } });
  });
});
```

### 3. Infinite marquee (CSS-only fallback)
```html
<div class="marquee">
  <div class="marquee__inner">
    <span>Available for projects · Available for projects · </span>
    <span>Available for projects · Available for projects · </span>
  </div>
</div>
```
```css
.marquee { overflow: hidden; }
.marquee__inner {
  display: inline-flex;
  white-space: nowrap;
  animation: marquee 30s linear infinite;
}
@keyframes marquee {
  to { transform: translateX(-50%); }
}
.marquee:hover .marquee__inner { animation-play-state: paused; }
```

For scroll-velocity-reactive marquee, see [scroll-and-motion.md](scroll-and-motion.md#marquee).

### 4. Word-flip on hover (each word slides up to reveal a different one)
```html
<h1>We build <span class="flip"><i>websites</i><i>experiences</i></span> for ambitious brands.</h1>
```
```css
.flip {
  display: inline-block;
  height: 1em;
  overflow: hidden;
  vertical-align: top;
}
.flip i {
  display: block;
  font-style: normal;
  transition: transform 0.5s cubic-bezier(0.7, 0, 0.3, 1);
}
.flip:hover i { transform: translateY(-100%); }
```

### 5. Scroll-velocity skew (the agency tell)
See [scroll-and-motion.md](scroll-and-motion.md#marquee) — apply skew based on `lenis.velocity`.

### 6. Type that distorts through a shader
Place text in a canvas using THREE's `TroikaText` or render HTML text and apply a CSS `filter: url(#displacement)` with an SVG filter. Niche but striking.

## Display-type tricks

### Outline + fill on hover
```css
.h1 {
  -webkit-text-stroke: 1px currentColor;
  color: transparent;
  transition: color 0.5s;
}
.h1:hover { color: currentColor; }
```

### Stagger-color (each word a different brand color)
```html
<h1>
  <span style="color: #ff0080">Make</span>
  <span style="color: #00f0c8">Something</span>
  <span style="color: #ffd200">Extraordinary</span>
</h1>
```

### Vertically stacked display
```css
.vertical {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}
```

## Drop caps & editorial flourishes

```css
.lede::first-letter {
  font-family: var(--font-display);
  font-size: 5em;
  line-height: 0.85;
  float: left;
  margin: 0.1em 0.15em 0 0;
}
```

Pair with small italic captions, number labels (`01 — Vision`), and footnote-style asides for editorial sites.

## Common typography mistakes

1. **Mixing 3+ typefaces** — stick to two
2. **Body type smaller than 16px** on desktop — premium sites use 17–20px body
3. **Tracking too loose on display** — display almost always wants tight negative tracking
4. **Justified text on the web** — produces rivers. Always left-align unless you have hyphenation set up properly
5. **`text-align: center`** for body copy paragraphs — only OK for short hero subheads
6. **No vertical rhythm** — use a baseline grid or at least consistent `--space-*` tokens
7. **Bold weights too heavy** — try 500 / 600 instead of 700 for "premium soft" feel
8. **`text-transform: uppercase`** without extra tracking — uppercase text without `letter-spacing: 0.05em+` looks crammed
