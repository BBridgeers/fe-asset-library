# Modern CSS in 2026 — what the platform now does for you

In 2026 the browser ships features that previously required 30KB of JS + a library. Use them. They run on the **compositor thread** (no main-thread jank). Interop is **uneven by feature** — some are Baseline across all three engines, others are still Chromium-only or behind flags in Firefox/Safari. Each section below states current support; **always ship a `@supports` feature-detect + JS fallback for the not-yet-Baseline ones.** **A high-end site in 2026 that still polyfills the Baseline ones in JS reads as 2022.**

This file covers six platform shifts every premium build should reach for:
1. Scroll-driven animations (CSS-native, compositor-thread)
2. View Transitions API (same-doc Baseline; cross-doc Chrome 126+)
3. Anchor Positioning + Popover API (Popover Baseline; Anchor Positioning Chromium-only at time of writing — see § 3)
4. OKLCH + `color-mix()` + Relative Color Syntax (Baseline)
5. `text-spacing-trim`, `hanging-punctuation`, `text-wrap: balance` / `pretty`
6. Container queries + `:has()` + `@scope` (Baseline)

When to still reach for JS: complex *pinned* timelines (ScrollTrigger pin + scrub), shader-driven hero animations, anything that needs to mix scroll position with mouse/pointer data. **CSS-native handles 70% of the reveal/parallax work that used to be ScrollTrigger.** Reserve GSAP+ScrollTrigger for the bold pinned sequences and the orchestrated cinematic intros.

---

## 1. Scroll-driven animations — the biggest platform shift since flex

### Why this matters
Runs on compositor thread → **0ms main-thread cost** → 60fps regardless of what JS is doing. Where ScrollTrigger previously cost ~15KB + main-thread work for a fade-up reveal, CSS does it natively in 6 declarations.

### Browser support （权威数据见 [_canonical-facts.md §1](_canonical-facts.md)）
- Chrome / Edge: 115+ (since 2023, stable)
- Safari: **26+**（2025 秋起，⚠️ **不是 18+**——Safari 18 不支持，旧文档此处写错过）
- Firefox: behind `layout.css.scroll-driven-animations.enabled` (stable 默认关)

**必须** 包在 `@supports (animation-timeline: view())` 里并提供 IntersectionObserver fallback——Safari < 26 和 Firefox stable 都还没有，覆盖面缺口很大。

### The two timeline functions

```css
/* SCROLL TIMELINE — tracks the scroll progress of an ancestor (0% → 100%) */
@keyframes parallax-y {
  from { translate: 0 -10%; }
  to   { translate: 0 10%; }
}
.hero-bg {
  animation: parallax-y linear;
  animation-timeline: scroll(root block);  /* `root` = nearest scroll container */
}

/* VIEW TIMELINE — tracks an element as it enters/exits the viewport */
@keyframes reveal {
  from { opacity: 0; translate: 0 24px; filter: blur(8px); }
  to   { opacity: 1; translate: 0 0;   filter: blur(0); }
}
.section > * {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 80%;   /* run while entering, finish before fully in */
}
```

### `animation-range` — the killer feature

The phases (replacing IntersectionObserver thresholds entirely):

| Range keyword | Meaning |
|---|---|
| `cover 0% → 100%` | Whole journey across the viewport (default) |
| `entry 0% → 100%` | Element enters from edge into full visibility |
| `exit 0% → 100%` | Element leaves visible area to edge |
| `entry-crossing` | The moment of crossing the viewport edge only |
| `contain 0% → 100%` | Element is fully inside viewport |

### Production patterns to copy

**Reveal-on-enter (one declaration, no IO):**
```css
@supports (animation-timeline: view()) {
  .reveal {
    animation: reveal linear both;
    animation-timeline: view();
    animation-range: entry 10% cover 40%;
  }
}
@keyframes reveal {
  from { opacity: 0; translate: 0 32px; }
  to   { opacity: 1; translate: 0 0; }
}
```

**Progress-tied reading bar (replaces `useScrollProgress` hooks):**
```css
.progress-bar {
  position: fixed; top: 0; left: 0; height: 3px;
  background: var(--accent);
  transform-origin: 0 50%;
  animation: progress linear;
  animation-timeline: scroll(root);
}
@keyframes progress { from { scale: 0 1; } to { scale: 1 1; } }
```

**Scroll-driven horizontal-scroll without GSAP pin:**
```css
.horizontal-stage { position: sticky; top: 0; height: 100vh; overflow: hidden; }
.horizontal-track {
  display: flex; height: 100%;
  animation: pan linear;
  animation-timeline: scroll(root);  /* drive panning by page scroll */
  animation-range: contain 0% contain 100%;
}
@keyframes pan { to { translate: calc(-100% + 100vw) 0; } }
```

**`view-timeline-name` for shared progress** (e.g., image scales as you read accompanying text):
```css
.caption { view-timeline-name: --reading; view-timeline-axis: block; }
.illustration {
  animation: scale-with-text linear;
  animation-timeline: --reading;
  animation-range: cover 0% cover 100%;
}
```

### When to still use ScrollTrigger
- Pinning (sticky+scale state changes) with complex sub-animations sequenced
- Mixing scroll with mouse/audio/pointer in the same timeline
- Reverse-on-scroll-up with state machines
- `scrub: true` with eased interpolation on non-linear easings

For pure "this fades up as it enters" and "this header parallaxes": **prefer CSS**. Smaller bundle, smoother, simpler.

---

## 2. View Transitions API — same-doc Baseline, cross-doc Chrome

### Same-document (Baseline Widely Available)
Chrome 111+, Edge 111+, Safari 18+, Firefox 133+. **Use this anywhere a state change needs to feel choreographed.**

```js
// the simplest case — DOM swap with auto crossfade
document.startViewTransition(() => {
  document.body.classList.toggle('dark');
});

// with shared-element morph
.case-thumb { view-transition-name: case-1; }
.case-detail-hero { view-transition-name: case-1; }
// the browser will tween between them when one is removed and the other added
```

### Cross-document (Chrome 126+, Edge 126+ — Safari pending)

Multi-page sites can now have native page transitions. Trigger on any same-origin navigation (link click, form submit). Opt in via:

```css
@view-transition { navigation: auto; }
```

Then style the transition phases:

```css
::view-transition-old(root) {
  animation: fade-out 0.3s cubic-bezier(0.7, 0, 0.3, 1) both;
}
::view-transition-new(root) {
  animation: fade-up 0.5s cubic-bezier(0.3, 1, 0.3, 1) 0.15s both;
}
@keyframes fade-out { to { opacity: 0; } }
@keyframes fade-up  { from { opacity: 0; translate: 0 24px; } }
```

### Safari same-doc additions worth using
- `view-transition-name: auto` (Safari 18.2+) — auto-assigns from element ID, removes the manual name dance
- `view-transition-name: match-element` (Safari 18.4+) — names by DOM identity so the same element morphs across state changes without an ID

### When this replaces GSAP overlay transitions
Most page-to-page reveals. If you only need "fade old, slide new", do not write a JS overlay — use VT API. Reserve overlay-based transitions (see [transitions.md](transitions.md)) for *non-navigation* moments — a "loading complete" reveal, a modal that needs a custom mask shape.

### Cross-doc fallback
Safari + Firefox don't support cross-doc yet. The styles above are silently ignored. Pages still navigate. **Zero fallback work needed.** (This is why progressive enhancement is right; you ship one CSS block and it's a delight on Chrome, neutral on Safari, with no JS bundle.)

---

## 3. Anchor Positioning + Popover API — kill Floating UI

### Why
Floating UI is ~10KB to position one tooltip. In 2026 the platform does it natively, accessibly, with `top-layer` rendering (so nothing else can occlude it).

### Browser support (verify on caniuse before shipping)
- Anchor Positioning: Chromium-only (Chrome / Edge 125+) at the time of writing. Firefox + Safari are still in progress — Firefox tracks it under `layout.css.anchor-positioning.enabled` (off by default in stable as of mid-2026); Safari has partial implementation behind flags in Technology Preview but no stable shipping yet.
- Popover API itself: Baseline since 2024, fully usable.
- `popover="hint"` (hover-tooltips): Chrome 126+, behind flag elsewhere — wrap in feature detect.

**Practical posture**: ship anchor positioning as **progressive enhancement** behind `@supports (anchor-name: --x)`. Provide a Floating UI / JS fallback for the non-Chromium half of your traffic until interop lands. Do **not** treat this as Baseline yet despite the "2026" framing.

### Pattern — tooltip in 6 declarations, no JS

```html
<button popovertarget="tip" aria-describedby="tip">Hover</button>
<div id="tip" popover="hint" anchor="trigger">Pricing breakdown</div>
```

```css
button { anchor-name: --trigger; }

[popover="hint"] {
  position-anchor: --trigger;
  top: anchor(bottom);
  left: anchor(center);
  translate: -50% 8px;

  /* fallback positions when bottom is clipped */
  position-try-fallbacks: --above, --right;
}

@position-try --above {
  top: auto;
  bottom: anchor(top);
  translate: -50% -8px;
}
@position-try --right {
  top: anchor(center);
  left: anchor(right);
  translate: 8px -50%;
}
```

The `position-try-fallbacks` is the killer — Floating UI's "auto-flip" in 3 lines of CSS, no observer, no JS.

### Popover entry/exit animations

Pair with `@starting-style` (Baseline 2024) for entry animations without JS state:

```css
[popover] {
  opacity: 0;
  translate: 0 -8px;
  transition:
    opacity 200ms,
    translate 200ms,
    overlay 200ms allow-discrete,
    display 200ms allow-discrete;
}
[popover]:popover-open { opacity: 1; translate: 0 0; }
@starting-style {
  [popover]:popover-open { opacity: 0; translate: 0 -8px; }
}
```

---

## 4. OKLCH + `color-mix()` + Relative Color Syntax — the new color system

### Why OKLCH
Perceptually uniform: `L=0.7` looks equally bright across all hues (unlike HSL where blue at 50% lightness looks darker than yellow at 50%). Lets you reason about contrast in code.

```css
:root {
  /* one brand color, everything else derived */
  --brand: oklch(0.62 0.21 28);   /* warm vermilion */

  /* derive a 12-step ramp without picking colors */
  --brand-50:  oklch(from var(--brand) 0.97 calc(c * 0.2) h);
  --brand-100: oklch(from var(--brand) 0.93 calc(c * 0.3) h);
  --brand-200: oklch(from var(--brand) 0.86 calc(c * 0.5) h);
  --brand-500: var(--brand);
  --brand-700: oklch(from var(--brand) 0.45 c h);
  --brand-900: oklch(from var(--brand) 0.20 calc(c * 0.6) h);

  /* hover state — bump L 6%, no manual color picking */
  --brand-hover: oklch(from var(--brand) calc(l + 0.06) c h);
}
```

### `color-mix()` — for tinted glass, soft borders, subtle washes

```css
/* glass tint that adapts to brand without picking a new hex */
.glass {
  background: color-mix(in oklch, var(--brand) 8%, white 92%);
  border: 1px solid color-mix(in oklch, var(--brand) 18%, transparent);
}

/* hover that darkens brand uniformly across hues */
.btn:hover { background: color-mix(in oklch, var(--brand), black 12%); }
```

**Always mix `in oklch`** (or `in oklab`). Mixing `in srgb` produces muddy mid-grays during gradient transitions — the dreaded "dead zone."

### Where this lives in the design system
- One brand `oklch()`, every shade derived with relative color syntax → palette changes by editing 1 line
- Dark mode: derive by inverting L only (`oklch(from var(--text) calc(1 - l) c h)`)
- Accessible contrast: programmatic checks (`L gap ≥ 0.5` is roughly WCAG AA for large text)

### When NOT to use OKLCH
Brand palettes locked to hex deliveries — keep the source-of-truth hex, but still derive states with `color-mix()`. **Do not** ship a site with hand-picked hover colors when one `color-mix()` line removes 12 declarations and a maintenance hazard.

---

## 5. CJK & long-form text quality — `text-spacing-trim`, `hanging-punctuation`, `text-wrap: balance` / `pretty`

These do for typography what `box-sizing: border-box` did for layout — fix decades of jank with one declaration.

### `text-spacing-trim: trim-start` (CJK)
Removes the leading full-width punctuation indent that makes Chinese paragraphs look "off by half a character." **Apply globally on CJK content.** Chrome 123+, Safari 18+, Firefox 144+.

```css
:lang(zh), :lang(ja), :lang(ko) {
  text-spacing-trim: trim-start;
}
```

### `hanging-punctuation: first last`
Hangs opening quotes / closing punctuation outside the type column, restoring optical alignment. **Safari has shipped it for years; Firefox added support recently; Chrome / Edge still don't implement it as of mid-2026** — apply anyway, it's a pure progressive enhancement (rendering is identical when unsupported, just without the hang).

```css
.editorial-prose { hanging-punctuation: first last; }
```

### `text-wrap: balance` (headlines) and `text-wrap: pretty` (long-form)
Eliminates orphans and lonely last lines. Baseline 2024.

```css
h1, h2, h3, .lede { text-wrap: balance; }       /* spreads across lines evenly */
.prose p          { text-wrap: pretty; }        /* avoids single-word last lines */
```

The cheapest typography upgrade in the entire CSS spec. Apply everywhere with editorial content.

---

## 6. Container queries + `:has()` + `@scope` — the layout primitives high-end sites should be using

### Container queries — the right tool for "card looks different based on its container width"

```css
.case-list { container-type: inline-size; container-name: case-list; }
.case-card {
  display: grid;
  grid-template-columns: 1fr;
}
@container case-list (min-width: 720px) {
  .case-card { grid-template-columns: 1.2fr 2fr; }
}
```

Cards that **adapt to where they're placed** — sidebar narrow, full-width wide — without viewport media queries.

### `:has()` — selector-level state without JS

```css
/* dim siblings when one is hovered (the awwwards "stacked stack" effect) */
.gallery:has(.item:hover) .item:not(:hover) {
  opacity: 0.35; filter: blur(2px); transition: 0.4s;
}

/* style a card differently when it contains a featured tag */
.card:has([data-featured]) { border-color: var(--accent); }
```

### `@scope` — styles that don't leak

```css
@scope (.case-study) to (.nested-component) {
  h2 { font-size: clamp(2rem, 4vw, 4rem); }
}
```

Replaces the BEM dance for component-scoped styles in vanilla CSS.

---

## What this changes about the skill's defaults

1. **The default first reveal pattern is now CSS scroll-driven** — not GSAP+IO. Use ScrollTrigger only when the choreography demands it (pinned sequences, scrubbed timelines mixing multiple inputs).
2. **Page transitions default to View Transitions API** for same-origin nav. JS overlay transitions are reserved for non-navigation moments.
3. **Tooltips and popovers use Anchor Positioning + Popover API**. Floating UI is no longer installed by default.
4. **Color tokens are OKLCH-based**, derived with relative color syntax. One brand color drives the entire scale. Mixing happens `in oklch`.
5. **All CJK content gets `text-spacing-trim: trim-start`** and headings get `text-wrap: balance`. Both are free quality wins.
6. **Layout reactivity uses container queries**, not viewport breakpoints for component-level concerns. Viewport queries reserve for page layout shifts.

The litmus test: if a high-end site in 2026 still polyfills any of these in JS, the dev team hasn't read the spec since 2023. **Don't be that team.**
