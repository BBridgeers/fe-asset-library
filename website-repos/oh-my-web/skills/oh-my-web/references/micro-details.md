# Micro-details — the "someone lived here" vocabulary

The difference between *I designed this* and *someone lived in this* is **micro-detail density**. Premium sites don't just have a hero and content; they have a live clock, GPS coordinates, an availability pulse, numbered eyebrows, footnote markers, issue numbers, ornamental rules. None of these elements *do* anything functional. They are the typographic furniture that signals: this is a craft object.

Most "modern" sites have one or two of these. Premium sites have **eight to fifteen**. The cumulative effect is what readers describe as "the site feels considered" without being able to name why. This file is the complete vocabulary.

The rule: **microtype always uses a different family than body type.** Monospace + uppercase + letter-spaced is the most common pattern. The visual register switch is the cue that "this is metadata, not content."

```css
:root {
  --font-mono: 'JetBrains Mono', 'Söhne Mono', ui-monospace, monospace;
  --t-micro: 11px;                                  /* always small */
  --t-micro-tracked: 0.12em;                        /* always letter-spaced */
}
.micro {
  font-family: var(--font-mono);
  font-size: var(--t-micro);
  letter-spacing: var(--t-micro-tracked);
  text-transform: uppercase;
  color: var(--muted);
  line-height: 1;
}
```

This base class enables ~70% of what follows.

---

## 1. Live clock (timezone-specific)

The single highest-leverage micro-detail. Says "we're real, we're here, we're working."

```html
<div class="micro" data-clock>
  <span data-clock-time>14:23:08</span>
  <span> · </span>
  <span data-clock-tz>BERLIN</span>
</div>
```

```js
const time = document.querySelector('[data-clock-time]');
const tz = 'Europe/Berlin';  // or 'America/New_York', 'Asia/Shanghai', etc.
const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: tz,
  hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
});

function tick() {
  time.textContent = fmt.format(new Date());
}
tick();
setInterval(tick, 1000);
```

**Variants**:
- **Multi-zone clock** for international studios: `BER 14:23 · NYC 08:23 · TYO 21:23`
- **Custom day labels**: replace `Mon Tue Wed` with abbreviated brand-locale labels (`月 火 水` for Japanese studios)
- **Add weekday + date**: `THU · 14 MAY · 14:23 BERLIN`

**Where to place**: top-right corner of nav, or anchor in footer. Never in body content.

---

## 2. Availability indicator

A small dot + status text that signals "we're taking new work" / "currently full." Universal in agency/studio sites.

```html
<div class="availability micro">
  <span class="availability-dot" data-status="open"></span>
  <span>Accepting projects · Q3 2026</span>
</div>
```

```css
.availability-dot {
  display: inline-block;
  width: 8px; height: 8px;
  border-radius: 50%;
  background: #4AC07A;        /* open: warm green */
  margin-right: 8px;
  vertical-align: middle;
  animation: pulse 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  box-shadow: 0 0 0 0 currentColor;
}
.availability-dot[data-status="busy"]   { background: #E8985C; }   /* amber */
.availability-dot[data-status="closed"] { background: #847E76; animation: none; }

@keyframes pulse {
  0%   { box-shadow: 0 0 0 0   color-mix(in oklch, #4AC07A 70%, transparent); }
  60%  { box-shadow: 0 0 0 12px transparent; }
  100% { box-shadow: 0 0 0 0  transparent; }
}
```

The expanding ring on the dot is what sells it. **Always animate.** A static dot reads as a bullet point.

---

## 3. GPS coordinates / location

A small typographic flourish that makes the site feel *placed*. Use real coordinates of the studio.

```html
<div class="micro location">
  52.5200° N · 13.4050° E
</div>
```

The degree sign + cardinal markers do the heavy lifting. **Pair with the city name** for context: `BERLIN · 52.5200° N · 13.4050° E`.

For traveling/distributed teams, swap dynamically to "wherever the editor is today" — a fun footer easter egg.

---

## 4. Numbered eyebrows

Small section labels with a number prefix. Editorial / agency / studio vocabulary.

```html
<div class="eyebrow">
  <span class="eyebrow-num">§ 01</span>
  <span class="eyebrow-sep">◆</span>
  <span class="eyebrow-label">Premise</span>
</div>
```

```css
.eyebrow {
  display: inline-flex; align-items: center; gap: 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}
.eyebrow-num   { color: var(--accent); font-weight: 500; }
.eyebrow-sep   { opacity: 0.5; font-size: 8px; }
.eyebrow-label { opacity: 0.85; }
```

### Numeral systems to choose from
- **§ 01** — section symbol, formal/legal
- **No. 01** — issue-magazine
- **№ 01** — Cyrillic numero, sophisticated
- **/01** — modern web/agency
- **001** — three-digit padding, archive feel
- **MMXXVI · 01** — Roman year + section number, heritage
- **01 / 12** — current-of-total, gallery exhibition feel

### The separator glyph (the secret ingredient)
- **◆** filled diamond — agency, formal
- **◇** outline diamond — softer
- **/** slash — modern/dev
- **·** middle dot — editorial restrained
- **※** Japanese reference mark — editorial/literary
- **+** plus — wayfinding/architectural
- **❯** angle bracket — terminal/tech

A diamond between number and label is a tiny premium signal. Costs nothing.

---

## 5. Microtype labels — the typographic register switch

Beyond eyebrows, the ALL CAPS + LETTER-SPACED + MONOSPACED pattern works for:
- **Captions** under images
- **Navigation items** (or use grotesque sans, but tracked)
- **Footer links**
- **Form labels**
- **Time stamps** (`14 MAY 2026`)
- **Metadata** (`ATELIER · ESTABLISHED 2019`)

The litmus test: **anything that is *about* the content (not the content itself) should be in microtype.** It separates frame from picture.

---

## 6. Masthead with metadata

The site's "imprint." Usually top-left or in the footer. Includes:
- The studio/site name
- A volume/issue number
- A date
- Optionally: edition, location, GPS

```html
<div class="masthead micro">
  <div>The Quarterly</div>
  <div>Vol. 04 · Issue № 12</div>
  <div>MMXXVI · BERLIN</div>
</div>
```

Editorial sites *must* have a masthead. Agency sites benefit from one in the footer.

---

## 7. Footnote markers

Inline numerical references to footnotes elsewhere in the page. The single most editorial-feeling micro-detail.

```html
<p>
  The market has shifted dramatically<sup class="footnote-ref"><a href="#fn1">¹</a></sup>
  since the second quarter of 2026.
</p>

<aside class="footnotes">
  <ol>
    <li id="fn1" class="micro">
      <span class="footnote-num">¹</span>
      Per quarterly figures from the Berlin Industrial Review, May 2026.
    </li>
  </ol>
</aside>
```

### The premium move: hover-preview footnotes
With CSS-native Anchor Positioning + Popover (see [modern-css-2026.md](modern-css-2026.md#3-anchor-positioning--popover-api--kill-floating-ui)), hovering a footnote marker shows the footnote in a popover. **No JS required.**

```html
<sup>
  <a href="#fn1" popovertarget="fn1-pop" anchor="fn1-ref" id="fn1-ref">¹</a>
</sup>
<aside popover id="fn1-pop" class="footnote-pop">…footnote text…</aside>
```

```css
#fn1-ref { anchor-name: --fn1; }
.footnote-pop {
  position-anchor: --fn1;
  top: anchor(bottom);
  left: anchor(center); translate: -50% 8px;
  position-try-fallbacks: --above;
}
@position-try --above { top: auto; bottom: anchor(top); translate: -50% -8px; }
```

---

## 8. Drop caps

The opening letter of a long-form article rendered large. Editorial signature. CSS does this natively:

```css
.prose > p:first-of-type::first-letter {
  initial-letter: 3 2;             /* 3 lines tall, drops 2 below */
  font-family: var(--font-display);
  color: var(--accent);
  margin-right: 12px;
  font-weight: 600;
}
```

The `initial-letter` property is supported in Safari & Chromium. Firefox falls back to default first-letter sizing.

### Variant: drop cap with ornamental box
Wrap the cap in a colored box for heritage/luxury work:

```css
.prose > p:first-of-type::first-letter {
  initial-letter: 3 2;
  font-family: var(--font-display);
  color: var(--bg);
  background: var(--accent);
  padding: 8px 16px;
  margin-right: 12px;
}
```

---

## 9. Pull quotes with attribution

Inline emphasized quotes within long-form content. The premium pattern uses **oversize quote glyph + italic + attribution rule**:

```html
<blockquote class="pull-quote">
  <span class="pull-quote-mark">"</span>
  <p>The site you make is the building someone walks into.</p>
  <footer class="pull-quote-attr">— Lao Wang, <em>Design Notes</em></footer>
</blockquote>
```

```css
.pull-quote {
  position: relative;
  padding: 32px 0;
  margin-block: 48px;
  border-block: 1px solid var(--rule);
}
.pull-quote-mark {
  position: absolute; top: -16px; left: -8px;
  font-family: var(--font-display);
  font-size: 6rem;
  line-height: 1;
  color: var(--accent);
  opacity: 0.5;
}
.pull-quote p {
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(1.5rem, 2.5vw, 2.5rem);
  line-height: 1.25;
}
.pull-quote-attr {
  display: block;
  margin-top: 16px;
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
}
```

The oversize quote that bleeds *past* the column edge is the editorial move.

---

## 10. Reading progress / time estimate

Two related details, both editorial:

### Reading progress bar (top of viewport)
```css
.progress {
  position: fixed; top: 0; left: 0; right: 0;
  height: 2px;
  background: var(--accent);
  transform-origin: 0 50%;
  z-index: 100;
  animation: progress linear;
  animation-timeline: scroll(root);
}
@keyframes progress { from { scale: 0 1; } to { scale: 1 1; } }
```

CSS-native scroll-driven animation. Zero JS.

### Reading time estimate (article meta)
```html
<div class="article-meta micro">
  <span>8 min read</span>
  <span>·</span>
  <span>Published 14 May 2026</span>
  <span>·</span>
  <span>1,847 words</span>
</div>
```

Calculate from word count: assume 220 wpm.

---

## 11. Ornamental dividers

Section breaks that are *not* just `<hr>`. The premium set:

```html
<!-- diamond rule -->
<div class="rule rule-diamond"></div>
```

```css
.rule {
  display: flex; align-items: center; gap: 16px;
  color: var(--rule);
  margin-block: 64px;
}
.rule::before, .rule::after {
  content: '';
  flex: 1;
  height: 1px;
  background: currentColor;
}
.rule-diamond::before { background: currentColor; }
.rule-diamond { color: var(--accent); }
.rule-diamond::middle { content: '◆'; }     /* not real CSS but conceptually */
```

### Glyph-centered rule
```html
<div class="rule">
  <span class="rule-line"></span>
  <span class="rule-glyph">◆</span>
  <span class="rule-line"></span>
</div>
```

The glyph options to know:
- **◆** filled diamond — classic editorial
- **❖** decorated diamond — heritage
- **✦** four-point star — luxury
- **※** reference mark — Japanese editorial
- **❦** floral heart — vintage book
- **§** section symbol — legal/formal
- **—** em dash — minimalist
- **/ / /** triple slash — modern editorial
- **+** plus — architectural

---

## 12. Custom text selection

```css
::selection { background: var(--accent); color: var(--bg); }
```

Three lines, fully considered. Use the brand accent. Always do this.

For dark mode where the accent might be too bright:
```css
@media (prefers-color-scheme: dark) {
  ::selection {
    background: color-mix(in oklch, var(--accent) 75%, var(--bg));
    color: var(--fg);
  }
}
```

---

## 13. Underline draw-on hover (the awwwards link)

Instead of the default underline (which appears suddenly), the underline *draws* on hover from one side.

```css
a.link {
  position: relative;
  text-decoration: none;
  color: inherit;
}
a.link::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: -2px;
  height: 1px;
  background: currentColor;
  transform-origin: 0 50%;
  transform: scaleX(0);
  transition: transform 0.4s cubic-bezier(0.7, 0, 0.3, 1);
}
a.link:hover::after { transform: scaleX(1); }
a.link:not(:hover)::after { transform-origin: 100% 50%; }  /* unwinds from the right */
```

The `transform-origin` flip on `:not(:hover)` is the polish move — the line draws in from the left, then *retreats to the right* on un-hover. Reads as deliberate.

---

## 14. Magnetic CTA (the buttons that pull)

```js
import gsap from 'gsap';
document.querySelectorAll('[data-magnetic]').forEach(el => {
  const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.3)' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.3)' });
  
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    xTo((e.clientX - cx) * 0.3);
    yTo((e.clientY - cy) * 0.3);
  });
  el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
});
```

The 0.3 multiplier is the standard "subtle pull." The elastic ease on release is what sells it.

---

## 15. Vertical type — side labels

`writing-mode: vertical-rl` for editorial side-labels. Stacks type rotated 90° down the page edge.

```html
<aside class="side-label">
  <span>§ 02 — Vol. 04 — Issue 12 — 14 May 2026</span>
</aside>
```

```css
.side-label {
  position: fixed;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  writing-mode: vertical-rl;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}
```

---

## 16. Running heads — sticky section indicators

A small label at the top of the viewport that updates with the current section. The premium way: not on the page, but in the URL fragment via Scroll API + a small sticky bar.

```html
<div class="running-head micro" data-running>§ 01 — Premise</div>
```

```js
const sections = document.querySelectorAll('section[data-name]');
const head = document.querySelector('[data-running]');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) head.textContent = e.target.dataset.name;
  });
}, { rootMargin: '-30% 0px -50% 0px' });
sections.forEach(s => obs.observe(s));
```

For deep sites with many sections, this is the editorial-grade compass.

---

## 17. Scroll velocity skew

The whole page skews subtly as the user scrolls fast. Sells the "kinetic" agency feel.

```js
import Lenis from 'lenis';
const lenis = new Lenis();

let skew = 0;
const skewTo = gsap.quickTo('main', 'skewY', { duration: 0.6, ease: 'power3.out' });

lenis.on('scroll', ({ velocity }) => {
  const v = Math.max(-3, Math.min(3, velocity * 0.03));
  skewTo(v);
});

function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
requestAnimationFrame(raf);
```

A 3° max skew is plenty. More reads as broken.

---

## 18. Inline tag chips

For case studies / portfolio items: a small horizontal list of capability tags.

```html
<ul class="tags micro">
  <li>Brand</li><li>·</li><li>Web</li><li>·</li><li>3D</li>
</ul>
```

```css
.tags { display: flex; gap: 8px; list-style: none; padding: 0; }
.tags li { color: var(--muted); }
```

Premium variant: replace the `·` separator with a hairline rule per tag:
```css
.tag {
  display: inline-block;
  padding: 4px 12px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
```

---

## 19. Page-number / pagination metadata

For long-form or multi-page sites:
```html
<div class="micro">01 / 12 — Premise</div>
```

Lean on the **monospaced numerals**. Variable fonts with `tnum` (tabular nums) feature also work:
```css
.pagination { font-variant-numeric: tabular-nums; }
```

---

## 20. Cursor-following indicator on links

When hovering a link, show a tiny indicator near the cursor — typically `→` or `↗` to indicate where it goes (internal vs external).

```css
.link-arrow::after {
  content: '↗';
  display: inline-block;
  margin-left: 0.25em;
  transition: transform 0.4s cubic-bezier(0.7, 0, 0.3, 1);
}
.link-arrow:hover::after { transform: translate(3px, -3px); }
```

For external links:
```css
a[href^="http"]:not([href*="yourdomain"])::after { content: ' ↗'; }
```

---

## Density goals — how many micro-details for a premium site

| Site type | Target detail count |
|---|---|
| Landing page (1 page) | 8–12 |
| Portfolio / agency | 12–18 |
| Editorial / publication | 15–25 |
| App / dashboard | 6–10 (subtler density — these distract in tool contexts) |
| Luxury / minimal | 6–10 (each detail more spaced and prominent) |

Aim for **at least 10 of the 20** above on any premium project. Distribute through the layout — corners (clock, availability), section anchors (eyebrows, dividers), body (drop caps, footnotes, pull quotes), interactions (cursor, magnetic, underline draw, scroll skew).

---

## What makes density work vs. clutter

The same details, badly used, become decoration. The discipline:

1. **All microtype uses the same family + same scale.** One mono, one size, one tracking value across the whole site. Variation is the enemy.
2. **Color discipline**: microtype is `var(--muted)` unless it's an accent moment (current section, availability dot). It does not compete with body text.
3. **No micro-detail interrupts the user.** No animations >300ms drawing eye. The clock ticks, but no flicker. The availability pulses, but slowly.
4. **Pairing matters more than count**: 8 well-chosen details on an otherwise restrained page reads premium. 20 details on a cluttered page reads chaotic.
5. **Edge zones for "site metadata," middle zone for content.** Clock + availability at corners; eyebrows + numbers anchoring sections; details inside content are subtler (footnote markers, italic) so they don't compete.

The litmus test for a premium site: **screenshot it and crop out the central content.** What remains should still feel like a designed object. If the corners and edges are empty, you haven't earned the premium tier.
