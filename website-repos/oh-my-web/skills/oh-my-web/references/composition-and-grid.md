# Composition & Grid — the architecture under every premium site

This file pairs with three siblings:
- [design-principles.md](design-principles.md) — *which materials* (color, type, motion vocabulary by archetype)
- [materials-and-textures.md](materials-and-textures.md) — *what surfaces* (texture vocabulary)
- [micro-details.md](micro-details.md) — *what furniture* (the lived-in vocabulary that lives on the layout)

This file answers **how the materials and furniture are arranged**. Layout is the highest-leverage decision after typography choice; it's also where AI-default sites lose first. "Centered hero + three feature cards + footer" is the SaaS template, not composition.

The single most useful framing: **a layout is composition (deliberate spatial decisions) or it's a template (defaulted spatial decisions)**. Templates are recognizable on sight; compositions take a beat to read. This file is the technique library for moving from template thinking to compositional thinking.

---

## The Swiss / International Typographic Style — the operating system

Born in 1950s Switzerland (Müller-Brockmann, Hofmann, Lohse), the Swiss style is the foundation of nearly every premium grid in 2026. Its four non-negotiable principles:

1. **Mathematical grid as substrate** — Every element snaps to a measurable column/row system. Not roughly; precisely.
2. **Asymmetric balance over symmetry** — The grid is rigid; what sits on it is dynamic. Big-to-small contrasts, intentional left-or-right weight, ragged column ends.
3. **Sans-serif typography** — Akzidenz-Grotesk, Helvetica, then everything that followed. (In 2026 this no longer means *only* sans — but the principle of "one disciplined typeface system" stands.)
4. **Photography over illustration** — Real imagery, treated rigorously. Generous bleed, intentional crop.

The Swiss grid is the **chassis**. The aesthetic skin (editorial, brutalist, luxury, agency) is what you bolt on top. Without the chassis underneath, even premium materials look thrown together.

---

## Grid systems — pick one and respect it

The choice of grid is the first composition decision. Each implies a different rhythm:

### 12-column grid — the universal default
60–80% of premium sites use it. Divides evenly into 1, 2, 3, 4, 6, 12 — so it handles asymmetric splits (1/3 + 2/3) naturally.

```css
.grid-12 {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: clamp(16px, 1.5vw, 32px);
  padding-inline: clamp(20px, 4vw, 120px);
}
.col-asymmetric-1of3 { grid-column: 1 / 5; }   /* 4 of 12 */
.col-asymmetric-2of3 { grid-column: 5 / 13; }  /* 8 of 12 */
```

**Use when**: the brief is broad — editorial, corporate, agency. Default to this if no other grid serves better.

### 16-column grid — for editorial / magazine work
Allows finer asymmetric splits (5+11, 7+9). Used by The New York Times, It's Nice That, Bloomberg long-form. Reads more "publication" than "marketing."

```css
.grid-16 {
  display: grid;
  grid-template-columns: repeat(16, 1fr);
  column-gap: clamp(12px, 1vw, 24px);
}
```

**Use when**: editorial, news, magazine, long-form content with footnotes/marginalia.

### 4 / 8 columns — for restrained / luxury work
Wider columns, fewer of them, more whitespace per element. The luxury fashion / heritage hotel default. Forces you to commit to fewer elements per row.

```css
.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: clamp(24px, 3vw, 80px);
}
```

**Use when**: luxury, fashion, hospitality, heritage. The wide-column rhythm says "we don't need to cram."

### Modular grid — for art, gallery, archive
Both columns and rows are explicit. Each cell is a slot. Use when content has consistent units (case studies, portfolio items, gallery, archive). Studio Freight portfolio is a modular grid.

```css
.modular {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(280px, auto);
  gap: clamp(20px, 2vw, 60px);
}
```

### Baseline grid — for type-led work
Vertical rhythm where all type aligns to a baseline (e.g., 8px). Critical for editorial. CSS doesn't have a native baseline grid yet; emulate with consistent `line-height` and `margin` set as multiples of the baseline:

```css
:root { --baseline: 8px; --line: 24px; }
body  { line-height: var(--line); }
h2    { line-height: calc(var(--line) * 2); margin-block: calc(var(--baseline) * 4); }
p     { margin-block: var(--baseline); }
```

**Always test** with a baseline overlay during development:
```css
body::before {
  content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 9999;
  background: repeating-linear-gradient(to bottom,
    transparent, transparent calc(var(--line) - 1px),
    rgba(255, 0, 100, 0.15) var(--line));
}
```
(Toggle on a query param: `?baseline`.)

### Broken / asymmetric grids — when to break the rules
A premium move is to set up a strict grid for 80% of the page, then **break it deliberately** in one or two places — a headline that escapes the left margin, an image that bleeds past the right edge, a caption that hangs in the gutter. Breaking a grid only reads as intentional when the rest of the page has earned it.

```css
.break-out-left { margin-left: calc(-1 * var(--gutter)); }
.break-out-right { margin-right: calc(-1 * var(--gutter)); }
.full-bleed { width: 100vw; margin-inline: calc(50% - 50vw); }
```

---

## The 8 / 8.5×11 / golden / modular scale — proportion as system

Random padding values (`padding: 22px; margin: 17px;`) are the fastest way to look amateur. **Premium sites use a single proportional scale for every spacing decision.** Three approaches:

### 1. 8-point grid (the modern default)
All spacing is a multiple of 8px (4px for small adjustments). Used by Material Design, Apple HIG, Linear, Vercel.

```css
:root {
  --space-1: 4px;    --space-2: 8px;
  --space-3: 12px;   --space-4: 16px;
  --space-5: 24px;   --space-6: 32px;
  --space-7: 48px;   --space-8: 64px;
  --space-9: 96px;   --space-10: 128px;
  --space-11: 192px; --space-12: 256px;
}
```

### 2. Modular scale (the editorial choice)
A multiplicative ratio between sizes. Choose **1.250 (Major Third)** for soft hierarchy, **1.333 (Perfect Fourth)** for confident hierarchy, **1.618 (Golden Ratio)** for dramatic hierarchy.

```css
:root {
  --ratio: 1.333;
  --t-base: 1rem;
  --t-sm:   calc(var(--t-base) / var(--ratio));
  --t-lg:   calc(var(--t-base) * var(--ratio));
  --t-xl:   calc(var(--t-base) * var(--ratio) * var(--ratio));
  --t-2xl:  calc(var(--t-base) * var(--ratio) * var(--ratio) * var(--ratio));
  --t-3xl:  calc(var(--t-base) * var(--ratio) * var(--ratio) * var(--ratio) * var(--ratio));
  /* … */
}
```

The result: every type size and every space mathematically belongs.

### 3. Fluid type with `clamp()` (the responsive answer)
Type and space *scale* with viewport rather than stepping at breakpoints. The current premium default for hero work.

```css
:root {
  --t-body:    clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --t-h3:      clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem);
  --t-h2:      clamp(2.25rem, 1.5rem + 3vw, 4rem);
  --t-h1:      clamp(3.5rem, 2rem + 7vw, 8rem);
  --t-display: clamp(4rem, 1rem + 14vw, 16rem);  /* hero size */

  --s-section: clamp(48px, 4vw + 16px, 120px);
  --s-block:   clamp(24px, 2vw + 8px, 64px);
}
```

The `clamp(min, preferred, max)` syntax means *fluid between min and max viewport widths*, with `preferred` being the formula that drives the in-between scaling. **One viewport-vw line in the middle is what unlocks the fluidity.**

---

## Asymmetric balance — the premium spatial gesture

Centered layouts feel safe. **Asymmetric layouts feel intentional.** Three composition principles that drive asymmetry:

### The rule of thirds
Place focal elements at 1/3 or 2/3 of the canvas (horizontally or vertically), not at center. The first composition lesson every photographer learns, applied to web.

```css
.hero {
  display: grid;
  grid-template-columns: 1fr 2fr;   /* 1/3 + 2/3 — feels active */
  /* or: 2fr 1fr (right-heavy)
        1fr 1fr 1fr with content in col 2 only (centered with breathing room) */
}
```

### Weight balance — visual mass, not pixel symmetry
A large image on the left can balance a tiny piece of text on the right *if the text is high-contrast*. Visual weight ≠ pixel area. Practical rules:
- **Dark mass = heavy.** A small near-black block balances a much larger light gray one.
- **Saturation = weight.** A small saturated red dot balances a large gray expanse.
- **Type weight = weight.** Bold display balances 3× its area of light body copy.

**Practical layout**: a 70vw photo on the left + an 8vw italic display headline + tiny meta caption on the right reads balanced.

### The Z and F reading paths
Western readers scan in a Z (top-left → top-right → bottom-left → bottom-right) for hero/marketing layouts, and in an F (top-left, scanning down-and-right) for content-heavy pages.

- **For hero**: place the headline top-left, the CTA bottom-right or top-right.
- **For long-form**: lead with a strong top-left element; secondary content can drift further right at lower visual priorities.
- **For luxury**: deliberately put the headline at the *bottom* or *right* edge — defying the F path makes the user slow down and read.

### Diagonal tension
Place three or more focal points on a roughly diagonal line. The eye traces the diagonal. Used by every poster designer since Lissitzky. On web: a top-left headline, a center-right image, a bottom-left CTA, with negative space around all three.

---

## Whitespace — the luxury material

Premium sites have **2× to 3× the whitespace** of average sites. Specific numbers to internalize:

| Element | Average web | Premium site | Luxury site |
|---|---|---|---|
| Section padding-top | 60–80px | 120–160px | 180–240px |
| Margin between H2 and following paragraph | 16px | 24–32px | 40–56px |
| Container max-width | 1280px | 1440–1600px | full-bleed with internal margins |
| Padding-inline on container | 24px | 40–80px | 120–200px |

Whitespace works at three nested scales:
- **Macro** (between sections) — sets pace; communicates "we don't rush."
- **Meso** (between elements within a section) — sets relationship; what's grouped, what's separate.
- **Micro** (within an element — letter-spacing, line-height, padding) — sets refinement; the difference between feeling considered and feeling produced.

**The premium move**: increase whitespace at the macro and micro scales aggressively; keep meso tight so groups feel cohesive.

---

## Hierarchy — what to use beyond size

Size differentials are the brute-force tool. The refined toolkit:

| Tool | What it does | When to use |
|---|---|---|
| **Size** | Most obvious hierarchy | Always; sets the primary tier |
| **Weight** | Variable font weight axis | Secondary; pair with size for refined hierarchy |
| **Color / saturation** | Warm + saturated advances, cool + muted recedes | When two elements need similar size but different priority |
| **Indent / column position** | Place key items at column 1, secondary at column 5+ | Long-form / editorial |
| **Type case** | DISPLAY > Title > body > microtype | Use sparingly; small caps for transitional tier |
| **Italic** | Quote, term-of-art, "the moment" | Reserves a tier without changing size |
| **Whitespace before** | More white above = more importance | The most underused; use it |
| **Vertical position** | Top-of-page = most important | The Z path; use for hero |
| **Tracking / letter-spacing** | Wider tracking on UPPERCASE = label | Microtype, eyebrows, footer meta |
| **Number labels** | `01 — Strategy` `§ 02` | Editorial / agency / studio sites |

**Premium hierarchy uses 4 of these at once for each element.** A headline isn't just big — it's big, italic, displaced left, with 96px of whitespace above. A label isn't just small — it's small, uppercase, monospaced, letter-spaced 0.12em, in muted color.

---

## Vertical rhythm — the silent quality multiplier

The eye notices when type doesn't line up across columns. Vertical rhythm = all baselines align to a common grid.

```css
:root {
  --baseline: 8px;       /* the unit */
  --body-line: 24px;     /* line-height of body = 3 baselines */
}
body  { line-height: 24px; }
h2    { line-height: 40px; margin-block: 32px 16px; }   /* all multiples of 8 */
p     { margin-block: 0 16px; }
ul    { margin-block: 16px; }
li    { margin-block: 8px; }
```

For mixed Latin + CJK, the baseline math gets harder (different font metrics). Workaround: set line-height directly in pixels (or rems set in pixels) rather than as a unitless multiplier, so the rhythm holds across languages.

---

## Common compositional moves in 2026 (use these by name)

### 1. The Oversized Anchor
A headline so large it bleeds beyond the column width (clip-path or `overflow: visible`). One word per line. Everything else on the page is tiny by comparison. Editorial/agency.

### 2. The Hanging Margin
A section where the headline hangs in the *gutter* to the left of the content column. Reads as a footnote-inversion. Brutalist editorial.

### 3. The Half-Field
The hero is split exactly in half: image on one side, content on the other. The split runs the full viewport height. Luxury / heritage / fashion.

### 4. The Pinned Eyebrow
A small label (`§ 01 — Premise`) pins to the top of the viewport while content scrolls past underneath. Combines `position: sticky` with `view()` timeline. Editorial / cinematic.

### 5. The Margin Marginalia
Footnotes, annotations, dates, GPS coordinates live in a 1-column-wide margin to the right of the main text column. Used by old magazine print, now reviving online. Editorial.

### 6. The Single-Column Read
Long-form content in one column, 60–80ch wide, centered. No sidebar, no widgets. The "read this without distraction" pattern. Editorial / essay / personal site.

### 7. The Diagonal Stagger
A grid of items where each row is offset horizontally by a fraction (`translateX(8%)`). Each row tilts the eye further along a diagonal. Agency / portfolio.

```css
.staggered-row:nth-child(2) { transform: translateX(8%); }
.staggered-row:nth-child(3) { transform: translateX(16%); }
.staggered-row:nth-child(4) { transform: translateX(24%); }
```

### 8. The Full-Bleed Stack
Sections that are 100vw, each one a different background color or image, with content perfectly centered. Reads cinematic. Used by Apple product pages, A24, Mubi.

### 9. The Index Page
Content as a numbered list. `001. PROJECT — DESCRIPTION — DATE`. Hovering an item reveals a preview. Used by Studio Freight, Locomotive index. Editorial / agency.

### 10. The Asymmetric Bento
NOT the symmetric 6-square bento of 2023. **Asymmetric bento**: 1 large image + 3 different-sized text blocks + 1 small image, irregular gutters. Apple-style. Bento can be premium if the cells are intentionally different sizes.

---

## Section transitions — the joins

The boundary between two sections matters more than the section content. Five premium patterns:

### Hard line transition
A 1px hairline rule (`border-block-end: 1px solid var(--rule)`) between sections. Editorial default. **Use when restraint serves.**

### Numbered marker transition
`§ 03 — TRANSCENDENCE` as a small eyebrow at the start of each new section. Anchors hierarchy across the long scroll.

### Full-bleed swap
Sections share no margin; one ends, the next begins with a different background that spans the full viewport. Cinematic. Apple-style.

### Sticky-pin transition
The trailing element of section N pins as section N+1 enters from below, overlapping briefly. Adds momentum without animation.

```css
.section { position: relative; }
.section-end-pin {
  position: sticky;
  bottom: 0;
  /* this element stays visible as next section scrolls over it */
}
```

### Mask reveal transition
The next section enters via a `clip-path` reveal animated on scroll-into-view. Lower-cost than view-transition cross-doc, works inside one page.

---

## What to avoid (compositional anti-patterns)

- **Center-symmetric hero with eyebrow + h1 + sub + CTA + image-right** — the SaaS template. Instant recognizable.
- **3-card "Our Services" row with icons** — the cliché of clichés.
- **Symmetric three-column "Why us / How we work / Our values"** — every B2B template since 2018.
- **Container max-width 1140px with consistent 20px gutters everywhere** — Bootstrap fingerprint.
- **Cards stacked vertically on every section** — uniform card shapes betray template thinking.
- **Padding values that don't match each other** (`pt: 50, pb: 60, mt: 22`) — read as accidental.
- **Headlines floating in empty horizontal center** without compositional context — the default if you don't think.
- **Every section the same height** — premium sites have section heights that vary deliberately, communicating tempo.

---

## The composition checklist before declaring "done"

- [ ] Grid system named and consistent (12-col, 16-col, modular, etc.). Inspect via baseline overlay.
- [ ] At least one deliberate asymmetric composition (the headline displaced, the image bleeding, the content right-anchored)
- [ ] Spacing values all on the same scale (8-point grid OR modular ratio OR fluid clamp — pick one)
- [ ] At least one composition has 3 elements arranged on a diagonal or in a deliberate weight balance
- [ ] Hierarchy uses 4+ tools (size, weight, color, position, case, italic, whitespace-above, indent, numbering) — not just size
- [ ] Whitespace ratio is premium-scale (sections 120px+ padding, not 60px)
- [ ] Section transitions use one of the 5 named patterns, not default `margin-block: 80px`
- [ ] No SaaS-template hero anywhere
- [ ] Vertical rhythm: baselines align across columns when checked with overlay
