# Intro & Reveal Choreography — the first 2 seconds

The opening of a premium site is its **most expensive real estate**. The user decides in 1.5–2 seconds whether to stay or close the tab. AI-default sites fade in everything at once. Premium sites *choreograph* — like a film opening, with deliberate pacing, deliberate stages, deliberate hold.

> *GSAP timeline / position-parameter / SplitText / ScrambleText API details live in the official `gsap-timeline` and `gsap-plugins` skills — refer there for exact signatures. This file's contribution is the **act structure, beat timing, and which technique fits which brief**.*

This file is the complete vocabulary for choreographing both the **first paint reveal** (the opening 0–2s) and the **scroll-into-view reveals** (every reveal thereafter). All techniques are production-tested, with concrete timings and GSAP/CSS recipes.

The core principle: **stages, not simultaneity.** Three to five distinct moments separated by short holds (200–400ms) read as *directed*. Everything-at-once reads as a fade.

---

## The Opening — anatomy of a 2-second intro

A premium intro has 4–6 acts. Standard pacing:

```
0.0s ──┐
       │  Act 1 — Threshold:     Pure dark canvas + grain forming
0.3s ──┤
       │  Act 2 — Brand mark:    Logo / wordmark reveal, masked
0.7s ──┤
       │  Act 3 — Composition:   Hero structure assembles (lines, frames)
1.0s ──┤
       │  Act 4 — Headline:      The display type lands, line by line
1.4s ──┤
       │  Act 5 — Atmosphere:    Shader/photo background fades in beneath
1.7s ──┤
       │  Act 6 — Interactivity: Cursor, links, micro-UI activate
2.0s ──┘
```

Each act is 200–400ms. Each ends with a brief "settle" before the next begins. This is what makes the difference between "things appearing" and "the site composing itself."

### The "hold" — what amateurs cut

Between every act there should be a brief hold (100–250ms). Amateurs cut the holds because "it feels slow"; the result feels rushed and undirected. Premium sites *trust the hold*. Look at Apple product reveals: the headline lands, then there's air, then the body fades in. The air is the design.

### The GSAP timeline for a 6-act intro

```js
const tl = gsap.timeline({
  defaults: { ease: 'expo.out', duration: 0.6 },
});

// Act 1 — threshold (0.0 — 0.3s)
// Grain layer fades from black to its rest opacity
tl.fromTo('.grain-layer', { opacity: 0 }, { opacity: 0.06, duration: 0.3 }, 0);

// Act 2 — brand mark (0.4 — 0.7s)
tl.fromTo('.brand-mark', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)', duration: 0.6 }, 0.4);

// hold 0.7 — 0.85

// Act 3 — composition (0.85 — 1.0s)
tl.fromTo('.hero-rule', { scaleX: 0 }, { scaleX: 1, duration: 0.6, transformOrigin: '0 50%' }, 0.85);
tl.fromTo('.eyebrow', { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.95);

// Act 4 — headline (1.0 — 1.6s) — cascaded line-by-line
const lines = new SplitText('.hero-headline', { type: 'lines', linesClass: 'line-mask' }).lines;
tl.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.12 }, 1.0);

// Act 5 — atmosphere (1.3 — 1.8s) — fades up behind the type
tl.fromTo('.shader-canvas', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.3);

// Act 6 — interactivity (1.7 — 2.0s)
tl.fromTo('.nav-item, .cta', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05 }, 1.7);

// After intro completes, hand control to scroll
tl.call(() => document.body.classList.add('intro-done'));
```

Note the **overlap** at 1.3 (atmosphere starts before headline finishes). Overlap is what makes it feel *choreographed* rather than queued. Adjacent acts should overlap by 100–200ms.

---

## Six premium reveal techniques (beyond fade-up)

Fade-up is the default. Premium sites use these:

### 1. Mask reveal (clip-path inset)
The headline appears as if wiped onto the page from a starting edge.

```css
.headline {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.9s cubic-bezier(0.7, 0, 0.3, 1);
}
.intro-done .headline { clip-path: inset(0 0 0 0); }
```

Variants: from-left (`inset(0 100% 0 0)`), from-right (`inset(0 0 0 100%)`), from-bottom (`inset(100% 0 0 0)`), from-center (`inset(50% 50%)` → `inset(0)`).

### 2. Line-by-line vertical wipe (the magazine reveal)

Type is split into lines wrapped in a `overflow: hidden` mask. Each line slides up from below 100%.

```css
.line-mask  { overflow: hidden; line-height: 1.05; }
.line-mask > * {
  display: inline-block;
  transform: translateY(110%);
  transition: transform 0.9s cubic-bezier(0.7, 0, 0.3, 1);
}
.intro-done .line-mask > * { transform: translateY(0); }
```

With staggered children:
```js
gsap.to('.line-mask > *', {
  yPercent: 0,
  duration: 0.9,
  stagger: 0.12,
  ease: 'expo.out',
});
```

This is the **single most premium-looking type reveal**. Almost every awwwards site uses some variant.

### 3. Per-character cascade (the kinetic type tell)

For shorter headlines (1–6 words), split per-char and stagger.

```js
const split = new SplitText('.hero', { type: 'chars' });
gsap.from(split.chars, {
  opacity: 0,
  y: 24,
  rotateX: -90,
  duration: 0.6,
  stagger: 0.025,
  ease: 'back.out(2)',
});
```

Reserve for hero. **Don't use on long lines** — looks fragmented above 8 words.

### 4. Variable font weight reveal

For variable-font hero type, animate the weight axis from light to display weight.

```css
@property --intro-weight { syntax: '<number>'; inherits: false; initial-value: 100; }
.hero-display {
  font-variation-settings: 'wght' var(--intro-weight);
  transition: --intro-weight 1.2s ease-out;
}
.intro-done .hero-display { --intro-weight: 800; }
```

Subtle, sophisticated, no movement involved. Pairs beautifully with the mask reveal above (the type wipes in *while* getting heavier). One of those moves that feels expensive but takes 8 lines of CSS.

### 5. Ink-bleed / organic reveal

Used by editorial and luxury. The text appears as if absorbed from a paper surface — with `filter: blur()` going from blur(8px) to 0 and a slight irregular `mask-image`.

```css
.ink-bleed {
  opacity: 0;
  filter: blur(8px);
  letter-spacing: 0.05em;
  transition: opacity 1.2s ease, filter 1.2s ease, letter-spacing 1.2s ease;
}
.intro-done .ink-bleed {
  opacity: 1;
  filter: blur(0);
  letter-spacing: 0;  /* tighter when "settled" */
}
```

The letter-spacing change is the move. Type "settles into its final position" rather than just appearing.

### 6. Scramble / decode reveal

Characters cycle through random glyphs before resolving to their final letter. Tech-aesthetic; reserve for sci-fi/agency briefs.

```js
import ScrambleText from 'gsap/ScrambleTextPlugin';
gsap.registerPlugin(ScrambleText);

gsap.to('.hero', {
  duration: 1.4,
  scrambleText: {
    text: 'The original headline',
    chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
    speed: 0.4,
    revealDelay: 0.3,
  },
});
```

Premium variant: use Unicode block characters or katakana for the in-flight glyphs (`█▓▒░`, `ァィゥ`). Always reveal to the same final text at the same final timing.

---

## Loading patterns — what to show before the hero

A site that takes 1.5+ seconds to load needs a loading state. **Spinners are amateur.** Premium loading patterns:

### 1. Counter loader

A number animates from 00 → 100% (or 000 → site capacity). Numeric, fast-reading, gives a sense of progress.

```html
<div class="loader">
  <span class="loader-num" data-loader>00</span>
  <span class="loader-pct">/100</span>
</div>
```

```js
let pct = 0;
const target = 100;
const el = document.querySelector('[data-loader]');
const tick = () => {
  pct = Math.min(target, pct + 1 + Math.random() * 4);
  el.textContent = String(Math.floor(pct)).padStart(2, '0');
  if (pct < target) requestAnimationFrame(tick);
  else loaderDone();
};
tick();

// Pair to real asset load progress when possible:
const assets = ['/hero.jpg', '/font.woff2', '/model.glb'];
let loaded = 0;
assets.forEach(url => {
  fetch(url).then(() => {
    loaded++;
    pct = Math.max(pct, (loaded / assets.length) * 100);
  });
});
```

Type the counter in monospace at a substantial size — 4–8vw. This is the loader for editorial and tech-futurist sites.

### 2. Brand-mark draw

The logo path animates in via `stroke-dasharray` / `stroke-dashoffset`. Works only for vector logos (SVG).

```css
.logo-path {
  stroke-dasharray: var(--len);
  stroke-dashoffset: var(--len);
  animation: draw 1.6s cubic-bezier(0.7, 0, 0.3, 1) forwards;
}
@keyframes draw { to { stroke-dashoffset: 0; } }
```

Use `getTotalLength()` in JS to set `--len` precisely:
```js
const path = document.querySelector('.logo-path');
path.style.setProperty('--len', path.getTotalLength());
```

This is the loader for agency, fashion, brand-forward briefs.

### 3. Lines-converging composition

Three or four hairline rules slide in from the page edges, converging on the center where the brand mark will appear. Visualizes "the page is being composed."

```css
.compose-line { 
  position: absolute; background: var(--accent); 
  transform-origin: 0 50%; transform: scaleX(0);
  animation: line-in 0.7s cubic-bezier(0.7, 0, 0.3, 1) forwards;
}
.compose-line--top    { top: 12%;    left: 0; right: 0; height: 1px; }
.compose-line--right  { right: 12%; top: 0; bottom: 0; width: 1px; animation-delay: 0.1s; }
.compose-line--bottom { bottom: 12%; left: 0; right: 0; height: 1px; animation-delay: 0.2s; }
.compose-line--left   { left: 12%;  top: 0; bottom: 0; width: 1px; animation-delay: 0.3s; }
@keyframes line-in { to { transform: scaleX(1); } }
```

Architectural, editorial. Pairs perfectly with serif typography brands.

### 4. Marquee preloader

A horizontally-scrolling marquee announces the site name + a wait state. Brutalist, agency, kinetic-type briefs.

```css
.preload-marquee {
  position: fixed; inset: 0; display: grid; place-items: center; background: var(--bg);
}
.preload-marquee-text {
  font-size: 12vw; white-space: nowrap;
  animation: pre-scroll 8s linear infinite;
}
@keyframes pre-scroll { to { transform: translateX(-50%); } }
```

### 5. Progressive image reveal (the cinematic option)

The hero image is the loader. It loads at low quality (LQIP — Low-Quality Image Placeholder), then sharpens. Combined with a slight zoom and brightness ramp.

```css
.hero-img { filter: blur(12px) brightness(0.5); transform: scale(1.08); transition: 1.4s; }
.intro-done .hero-img { filter: blur(0) brightness(1); transform: scale(1); }
```

The luxurious "the image is developing in front of you" feel.

---

## Choreographing assets and content together

The hardest part of intro choreography is coordinating: assets (images, fonts, 3D models) need to be ready *before* the visual choreography starts, or the reveal stutters.

### The "wait until everything is ready" pattern

```js
async function bootIntro() {
  // 1. wait for critical fonts
  await document.fonts.ready;

  // 2. wait for hero image to decode
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) await heroImg.decode().catch(() => {});

  // 3. wait for hero 3D model if any
  if (window.__heroModelPromise) await window.__heroModelPromise;

  // 4. small additional pad — lets the user "see" the load completed
  await new Promise(r => setTimeout(r, 120));

  // 5. now run the intro
  document.body.classList.add('ready');
  runIntroTimeline();
}

bootIntro();
```

The 120ms pad is critical — without it, on a fast load, the loader "completes" instantly and the user feels cheated. The pad gives the loader a moment to feel real.

### Maximum loading time hard ceiling

Premium or not, **no site should hold a user on a loader for >4 seconds**. After 4s, skip to a partial intro (just the hero composition, no shader). After 6s, just show the page.

```js
const HARD_CEILING_MS = 4000;
const ceiling = new Promise(r => setTimeout(r, HARD_CEILING_MS));
const ready = Promise.all([...assetPromises]);
await Promise.race([ready, ceiling]);
runIntroTimeline();
```

### Skip-on-return — never make returning visitors wait

```js
if (sessionStorage.getItem('seen')) {
  document.documentElement.classList.add('skip-intro');
} else {
  sessionStorage.setItem('seen', '1');
}
```

```css
.skip-intro .grain-layer { opacity: 0.06; transition: none; }
.skip-intro .hero-headline > * { transform: none; transition: none; }
/* etc — everything is at its final state with no animation */
```

A returning user should see the page immediately. **Every premium site does this.**

---

## Scroll-into-view reveals — the rules

Beyond the intro, every section needs a reveal. The discipline:

### 1. One technique per page
If your intro uses line-by-line wipes, every scroll reveal should also use line-by-line wipes. **Mixing reveal techniques across sections reads as undirected.** Consistency is the discipline.

### 2. Use `view()` timelines where possible
CSS-native, compositor-thread, free perf budget. See [modern-css-2026.md § scroll-driven](modern-css-2026.md#1-scroll-driven-animations--the-biggest-platform-shift-since-flex).

```css
.reveal {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 5% cover 30%;
}
@keyframes reveal {
  from { opacity: 0; transform: translateY(32px); filter: blur(4px); }
  to   { opacity: 1; transform: translateY(0); filter: blur(0); }
}
```

### 3. Stagger across siblings
Even when each item uses a `view()` timeline, give them different `animation-delay` so they cascade as a group enters the viewport.

```css
.reveal:nth-child(2) { animation-delay: 0.06s; }
.reveal:nth-child(3) { animation-delay: 0.12s; }
.reveal:nth-child(4) { animation-delay: 0.18s; }
```

(Or use `--idx` custom property: `animation-delay: calc(var(--idx) * 60ms)`.)

### 4. Reveal once, don't re-trigger
Scroll-up should not reverse the reveal. Items stay revealed. The `both` keyword on `animation-fill-mode` handles this.

### 5. Reveal-in is faster than reveal-out (when used)
Some choreography reveals on enter AND exits on leave. If you do this: reveal-in is fast (0.6s, expo.out), reveal-out is slow (1.0s, expo.in) — feels like elements *drift away*.

---

## Easing — what to use when

The reveal feel is 60% about the easing curve. Use these by name:

| Easing | Curve | Feel | Use for |
|---|---|---|---|
| `power3.out` | aggressive ease-out | Default — confident, settled | 80% of reveals |
| `expo.out` | very aggressive ease-out | Dramatic, cinematic | Hero headline lands |
| `power2.inOut` | smooth both ends | Soft, calm | Cross-fades, soft drifts |
| `back.out(1.7)` | overshoots then settles | Playful, bouncy | Hover scales, badge appearances |
| `circ.inOut` | tactile, physical | Physical, feels weighty | Button presses, dragger reveals |
| `cubic-bezier(0.7, 0, 0.3, 1)` | aggressive S | The agency favorite | Page transitions |
| `cubic-bezier(0.3, 1.5, 0.6, 1)` | spring-like overshoot | M3 Expressive vocabulary | Shape morphs, M3-style buttons |

**Never use**:
- `bounce.*` — instantly dated. The 2014 "fun" tell.
- `elastic.*` — same, unless very deliberate for whimsical brands.
- `linear` — for animations < 800ms. (Linear is OK for ambient loops > 5s.)
- The browser default (`ease`) — too generic, the AI-default tell.

### Durations — what to use when

| Type of reveal | Duration |
|---|---|
| Hover state change (color, scale) | 150–250ms |
| Small element fade-up | 400–600ms |
| Section reveal (multiple staggered items) | 700–900ms (per item) |
| Hero headline | 900ms–1.4s |
| Hero composition (intro choreography) | 1.6–2.4s total, with 4–6 acts |
| Page transition (overlay) | 700ms–1.2s |
| Page transition (view transition crossfade) | 400–700ms |

---

## Reduced-motion fallback

```css
@media (prefers-reduced-motion: reduce) {
  /* every element at its final state, instantly */
  .reveal,
  .line-mask > *,
  .hero-headline,
  .ink-bleed {
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
    clip-path: none !important;
    transition: none !important;
    animation: none !important;
  }
  
  /* explicit skip flag for JS-driven timelines */
  body { --skip-intro: 1; }
}
```

In JS:
```js
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('skip-intro');
  // also: don't run the GSAP timeline, just set the end-state class
}
```

**The reduced-motion site must still look composed.** Not just functional. The final-state composition should be its own designed view.

---

## Anti-patterns

1. **Everything fades up at once.** The unchoreographed default. Stage it.
2. **Spinner.** Never. Use one of the loaders above.
3. **3+ second mandatory intro.** Hostile. Respect the user's time. Skip on return.
4. **Reveal animation on every scroll** (re-triggers on scroll up). Reveal once.
5. **Intro that blocks interaction.** The user must always be able to click past it (logo click → instant-jump-to-page).
6. **Intro on every page navigation.** The opening intro plays once per session; subsequent pages use the page-transition vocabulary, not the intro.
7. **Music in the intro without warning.** Mute by default. Always.
8. **Same easing for everything.** Hover is 200ms cubic-bezier; reveal is 800ms expo.out; transition is 1.2s power2.inOut. Different roles, different curves.
