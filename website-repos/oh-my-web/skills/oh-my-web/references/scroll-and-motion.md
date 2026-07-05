# Scroll & Motion — Lenis + GSAP + ScrollTrigger

This is the engine room of every high-end site. If you only get one thing right from this skill, get this right.

> **Division of labor with the official `gsap-*` skills.**
> The user has the **GreenSock-official `gsap-skills` set** installed (`gsap-core` / `gsap-timeline` / `gsap-scrolltrigger` / `gsap-plugins` / `gsap-react` / `gsap-frameworks` / `gsap-utils` / `gsap-performance`). Those are the **API authority** — when in doubt about a method signature, plugin registration, or React-scoped cleanup, defer to them.
> This file's job is everything they don't cover: **Lenis integration, choreography decisions, easing/duration taste, real-world combat scars, and "what to use when."** Code snippets here are recipes, not API tutorials — they show *what to do*, the official skills show *how the API actually works*.

## The motion stack — read this first

- **Lenis** drives the scroll. Replaces native scroll with a smoothed, RAF-driven version.
- **GSAP** does timelines, tweens, easings. Industry standard — accept no substitute.
- **ScrollTrigger** (GSAP plugin) reacts to scroll position. Pins, scrubs, batch-reveals.
- **GSAP `SplitText`**（随 GSAP 免费，**新项目首选**）切分文字为 span 做 stagger。CJK/emoji 支持优于第三方 split-type，resize/语言切换更稳。见 [_canonical-facts.md §5](_canonical-facts.md)。

All free, all production-ready.

## Setup

```bash
npm i gsap lenis
```

```js
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';   // 官方，随 gsap 免费
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
```

## Lenis — the smooth scroll foundation

```js
const lenis = new Lenis({
  duration: 1.2,                // 0.8–1.6 sweet spot, higher = silkier but feels laggy past 1.6
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),  // exponential ease-out
  smoothWheel: true,
  smoothTouch: false,          // touch is already smooth on mobile; smoothing it feels broken
  wheelMultiplier: 1,
  touchMultiplier: 2,
});

// drive Lenis from RAF
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// CRITICAL: sync ScrollTrigger to Lenis
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

Without that sync, ScrollTrigger fires at the wrong scroll positions.

### Disabling smooth scroll where it hurts
- **Anchor links**: use `lenis.scrollTo(target, { offset: -80, duration: 1.5 })` instead of `href="#anchor"` defaults.
- **`prefers-reduced-motion`**: `if (matchMedia('(prefers-reduced-motion)').matches) lenis.destroy();`
- **Iframes / inputs**: Lenis ignores by default. If a custom scroll container is needed, configure `wrapper`/`content` options.

## GSAP — the easings that signal premium

> *Easing **selection** is taste; easing **API** is `gsap-core`. This section is taste.*

The default `power3.out` and `power2.inOut` cover 90% of needs. Beyond that:

```js
// custom cubic-bezier — the agency favorite (smooth start, abrupt finish)
ease: 'cubic-bezier(0.7, 0, 0.3, 1)'
// or as a function:
ease: gsap.parseEase('power4.out')

// premium easings to know:
ease: 'expo.out'      // dramatic, used for reveals
ease: 'expo.inOut'    // hero-grade
ease: 'power4.out'    // slightly less dramatic expo.out
ease: 'circ.inOut'    // tactile, used for hover scales
ease: 'back.out(1.7)' // playful overshoot, use sparingly
// NEVER use:
ease: 'bounce.*'      // dated, looks gimmicky
ease: 'elastic.*'     // ditto unless very deliberate
```

### Timeline pattern — every reveal sequence
```js
const tl = gsap.timeline({
  defaults: { duration: 0.9, ease: 'power3.out' }
});

tl.from('.hero-eyebrow', { y: 20, autoAlpha: 0 })
  .from('.hero-title .word', { yPercent: 110, stagger: 0.06 }, '-=0.6')
  .from('.hero-cta', { y: 20, autoAlpha: 0 }, '-=0.4')
  .from('.hero-image', { scale: 1.1, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0);
```

The `'-=0.6'` and `0` are position parameters — they let you overlap and choreograph. This is what separates "animated" from "choreographed."

## ScrollTrigger — the workhorse

> *For ScrollTrigger config (`start` / `end` / `scrub` / `pin` / `toggleActions` / `markers`), the canonical reference is `gsap-scrolltrigger`. The recipes below show **which trigger pattern to reach for in which brief**.*

### Basic reveal on scroll into view
```js
gsap.utils.toArray('.reveal').forEach(el => {
  gsap.from(el, {
    y: 60,
    autoAlpha: 0,
    duration: 1.0,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',     // when top of element hits 80% down the viewport
      toggleActions: 'play none none reverse',
    },
  });
});
```

### Scrubbed scroll animation (the "pin and reveal as you scroll" pattern)
```js
gsap.to('.hero-image', {
  scale: 1.5,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1,            // 1 = smooth catch-up, true = 1:1, numbers = lag (1–2 sweet spot)
    pin: true,
    anticipatePin: 1,
  },
});
```

### Horizontal scroll section (the "case studies" pattern)
```js
const sections = gsap.utils.toArray('.horizontal-section .panel');

gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: '.horizontal-section',
    pin: true,
    scrub: 1,
    end: () => '+=' + document.querySelector('.horizontal-section').offsetWidth,
  },
});
```

### Batch reveal (way more performant than per-element ScrollTriggers for grids)
```js
ScrollTrigger.batch('.card', {
  start: 'top 85%',
  onEnter: batch => gsap.from(batch, {
    y: 80,
    autoAlpha: 0,
    stagger: 0.1,
    duration: 1.0,
    ease: 'power3.out',
  }),
});
```

## Text reveal patterns (the most-used technique on premium sites)

### Mask reveal — text slides up from below an invisible line
```html
<h1 class="reveal-text">Make Something <br>Extraordinary</h1>
```
```css
.reveal-text .line { overflow: hidden; }
.reveal-text .word { display: inline-block; }
```
```js
const split = new SplitType('.reveal-text', { types: 'lines, words' });

gsap.set('.reveal-text .line', { overflow: 'hidden' });

gsap.from('.reveal-text .word', {
  yPercent: 110,
  duration: 1.0,
  ease: 'power4.out',
  stagger: 0.06,
});
```

### Character stagger — "Active Theory style"
```js
const split = new SplitType('.hero h1', { types: 'chars' });

gsap.from('.hero h1 .char', {
  yPercent: 100,
  opacity: 0,
  duration: 0.8,
  ease: 'power3.out',
  stagger: { amount: 0.5, from: 'start' },  // total 0.5s spread across all chars
});
```

### Scramble (decode-into-place) — use GSAP's ScrambleTextPlugin
```js
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
gsap.registerPlugin(ScrambleTextPlugin);

gsap.to('.hero h1', {
  duration: 2,
  scrambleText: { text: 'Make Something Extraordinary', chars: 'XO!@#$%' },
});
```

## Marquee — the infinite scroll text strip

```html
<div class="marquee">
  <div class="marquee-track">
    <span>WORK · WORK · WORK · WORK · WORK · </span>
    <span>WORK · WORK · WORK · WORK · WORK · </span>
  </div>
</div>
```
```css
.marquee { overflow: hidden; white-space: nowrap; }
.marquee-track { display: inline-flex; will-change: transform; }
```
```js
// constant-velocity infinite scroll
gsap.to('.marquee-track', {
  xPercent: -50,    // -50% because we duplicated content
  duration: 20,
  ease: 'none',
  repeat: -1,
});

// scroll-velocity-reactive (premium variant)
let velocity = 0;
lenis.on('scroll', ({ velocity: v }) => velocity = v);

gsap.ticker.add(() => {
  gsap.set('.marquee-track', {
    x: `+=${-1 - Math.abs(velocity) * 0.5}`,
    skewX: velocity * 0.5,
  });
});
```

The skew-on-scroll-velocity is one of the most-recognized "I've been on awwwards" effects.

## Pinning — getting it right

ScrollTrigger pinning is where bugs live. Rules:

- **Always pin the parent**, not the element you're animating inside it.
- **Set `anticipatePin: 1`** to avoid a one-frame jump at the start of the pin.
- **Use `pinSpacing: false`** if you don't want a gap after the pinned section ends.
- **Re-init on resize**: `ScrollTrigger.refresh()` on debounced resize. Lenis handles its own resize.
- **Avoid pinning + transforming the pinned element directly** — it fights. Pin a wrapper, animate a child.

## Mouse-driven parallax (the subtle one)

```js
const hero = document.querySelector('.hero');
const xTo = gsap.quickTo(hero, 'x', { duration: 1.5, ease: 'power3' });
const yTo = gsap.quickTo(hero, 'y', { duration: 1.5, ease: 'power3' });

window.addEventListener('mousemove', e => {
  xTo((e.clientX - window.innerWidth / 2) * 0.02);
  yTo((e.clientY - window.innerHeight / 2) * 0.02);
});
```

`quickTo` is GSAP's RAF-batched fast tween — way better than calling `gsap.to` every mousemove.

## React + GSAP — the right pattern

> *The official `gsap-react` skill is the source of truth for `useGSAP`, `gsap.context`, ref scoping, and StrictMode behavior. The note below is the one-liner to internalize.*

Use `useGSAP` hook from `@gsap/react`:

```bash
npm i @gsap/react
```

```jsx
import { useGSAP } from '@gsap/react';

function Hero() {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.title', { y: 100, autoAlpha: 0, duration: 1.2 });
  }, { scope: container });  // auto-cleanup on unmount

  return <section ref={container}><h1 className="title">…</h1></section>;
}
```

`useGSAP` handles cleanup, React 18 StrictMode double-invocation, and scoping selectors. **Always** use it over raw `useEffect` for GSAP work.

## Reduced motion handling

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduce) {
  // skip Lenis entirely
  // change ScrollTrigger animations to instant set()
  gsap.from('.reveal', { autoAlpha: 0, duration: 0.3 });  // fade only, no transform
}

// or use gsap.matchMedia for declarative handling:
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.reveal', { y: 80, autoAlpha: 0, scrollTrigger: '.reveal' });
});
```

## Debugging ScrollTrigger

- **Markers**: `scrollTrigger: { markers: true, ... }` — shows start/end lines on screen
- **`.refresh()` after layout changes**: image loads, font swaps, fold-outs
- **Use `invalidateOnRefresh: true`** if dimensions in your tween depend on viewport
- **Pin issues?**: check that the pinned element's parent has no `overflow: hidden`
- **Lag/jank?**: profile with Chrome perf tab; usually you're animating a non-transform property
