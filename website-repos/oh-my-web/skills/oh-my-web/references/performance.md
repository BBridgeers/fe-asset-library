# Performance — premium = 60fps, no exceptions

A high-end site that stutters is not high-end. Performance is *part of* the aesthetic. Every motion, shader, and 3D scene must hold 60fps on a mid-range device (2019 MacBook Air, Pixel 6).

## The budget — Core Web Vitals 2026

INP **replaced FID as a Core Web Vital in March 2024**. Roughly 4 in 10 sites still fail the 200ms threshold (CrUX field data) — it's the most commonly failed CWV. A high-end site that drops behind 200ms INP feels heavy regardless of how pretty it is.

| Metric | Desktop target | Mobile target |
|---|---|---|
| **Interaction to Next Paint (INP)** ⚠️ critical | < 100ms | < 200ms |
| First Contentful Paint (FCP) | < 1.0s | < 1.5s |
| Largest Contentful Paint (LCP) | < 1.8s | < 2.5s |
| Total Blocking Time (TBT) | < 100ms | < 200ms |
| Cumulative Layout Shift (CLS) | < 0.05 | < 0.05 |
| Frame rate during animation | 60fps sustained | 60fps sustained (30fps acceptable for shaders) |
| Initial JS payload (gzip) | < 200KB | < 150KB |
| Hero image | < 250KB AVIF / 400KB WebP | < 150KB |
| Hero 3D model | < 2MB GLB+Draco+KTX2 | swap to fallback |

Lighthouse Performance score: ≥ 95 desktop, ≥ 85 mobile, before declaring done.

### Why INP is the hardest one to pass on premium sites

INP measures the **slowest interaction across the entire session** — not just the first paint. Premium sites tend to fail it because:
- Heavy hover handlers running on the main thread (custom cursor with `getBoundingClientRect` on `pointermove`)
- ScrollTrigger callbacks doing layout reads/writes during interaction
- `setState` on every scroll tick causing React to re-render large trees
- Synchronous WebGL uniform updates on every input event

### INP-protecting patterns

1. **Use CSS scroll-driven animations** for parallax/reveal/progress — they run on the compositor, zero main-thread cost. See [modern-css-2026.md](modern-css-2026.md#1-scroll-driven-animations--the-biggest-platform-shift-since-flex).
2. **Throttle pointer-driven work with `quickTo`** (GSAP) — not setState. `quickTo` is a noop if the value hasn't changed and bypasses React reconciliation entirely.
3. **Move heavy work to a Web Worker** — particles, ML inference, text processing. Use Comlink to wrap the message passing.
4. **`scheduler.postTask({ priority: 'background' })`** for non-urgent work — Chrome 94+, polyfilled elsewhere. Replaces `setTimeout(..., 0)` patterns.
5. **`yieldToMain()` pattern** in long-running JS:
   ```js
   async function chunkedWork(items) {
     for (let i = 0; i < items.length; i++) {
       process(items[i]);
       if (i % 50 === 0) await new Promise(r => setTimeout(r, 0));
     }
   }
   ```
6. **Defer non-critical hydration**: dynamic imports for the 3D scene, the audio player, the chat widget. Each is a 50–150ms INP saving on slower devices.

## The render pipeline you need to understand

To debug perf, you need the rendering pipeline mental model:

```
JS  →  Style  →  Layout  →  Paint  →  Composite
```

- **JS / Style / Layout / Paint** all run on the main thread.
- **Composite** runs on GPU.
- Animating `transform` or `opacity` skips Layout and Paint entirely. **Animate these only**, never `width`, `height`, `top`, `left`, `padding`, `margin`, `background-color` in a 60fps loop.
- Force a property onto the GPU compositor with `will-change: transform, opacity` — but only on elements that animate, and remove after.

## The non-negotiable rules

1. **Animate `transform` and `opacity` only.** For everything else, use SVG or Canvas.
2. **`will-change: transform`** on animated elements — but **remove it after** the animation finishes (it has a memory cost).
3. **Use `transform: translate3d(x, y, 0)`** to force GPU layer creation in older browsers. Modern browsers handle this with `transform: translate(x, y)`.
4. **Avoid `box-shadow` and `filter: blur()` on animated elements** — they re-rasterize every frame. Pre-bake the blur into an image instead.
5. **No layout thrashing**: don't read DOM (`offsetWidth`, `getBoundingClientRect`) and write DOM (`element.style.x =`) in the same frame. Batch reads with `requestAnimationFrame`.
6. **Lazy-load below-the-fold**: images with `loading="lazy"`, components with `React.lazy()`, 3D scenes only when scrolled into view.
7. **Preload critical assets**: hero font, hero image, hero 3D scene's first model.
8. **Don't animate during scroll** unless tied to scroll position (use ScrollTrigger). Random animations colliding with scroll = jank.

## Image optimization

```html
<picture>
  <source type="image/avif" srcset="hero-mobile.avif 768w, hero-desktop.avif 1920w">
  <source type="image/webp" srcset="hero-mobile.webp 768w, hero-desktop.webp 1920w">
  <img src="hero-desktop.jpg" alt="" width="1920" height="1080" loading="eager" fetchpriority="high">
</picture>
```

Tools:
- **squoosh** (https://squoosh.app) for manual one-off
- **sharp** (npm) for build-time programmatic
- **vite-imagetools** for Vite projects (`import img?w=400;800;1600&format=avif;webp` syntax)
- **next/image** if on Next.js

Always specify `width` and `height` on `<img>` and `<video>` — prevents CLS.

## Font optimization

- Self-host as `.woff2`, never CDN
- `<link rel="preload" as="font" crossorigin>` for the display face
- `font-display: swap` with metrics-adjusted fallback (use `size-adjust`, `ascent-override`, `descent-override`)
- Subset to Latin + needed extras (`pyftsubset` or Fontaine)
- One typeface family = 2-3 weights max. Don't ship 9 weights you don't use.

## 3D / WebGL optimization

- **Cap DPR**: `<Canvas dpr={[1, 2]}>` — 3x DPR phones tank frames for invisible quality gain
- **Reuse geometries and materials** — instance them, don't recreate per render
- **`frameloop="demand"`** for static-ish scenes — only renders when needed
- **`<Preload all />`** from drei to warm GPU before scene appears
- **Compress everything**: Draco for geometry, KTX2 for textures, gzip/brotli for JSON
- **LODs**: load lower-poly models for mobile (`<Detailed distances={[0, 10, 50]}>`)
- **Disable shadows on mobile** — soft shadows are GPU-expensive
- **Disable post-processing on mobile** unless explicitly verified to hold 60fps

## Shader optimization

- **`if` branches** cost — replace with `mix()` and `step()` math
- **`for` loops** must be unrollable (constant iteration count)
- **Texture lookups are expensive** — minimize per-pixel taps
- **fbm with 5 octaves** is the practical limit for full-screen 60fps
- **Render expensive shaders to half-resolution offscreen targets**, then upsample
- **Use `mediump` precision** on mobile in fragment shaders unless full precision needed

## Lenis perf

- Lenis itself is ~3KB and very fast. Issues come from work *during* the scroll callback.
- Don't do heavy work in `lenis.on('scroll', ...)`. Use ScrollTrigger or batch state updates.
- For React, wrap Lenis-driven state updates with `requestAnimationFrame` to align with the next paint.

## GSAP perf

- Use `gsap.quickTo()` over repeated `gsap.to()` for high-frequency tweens (mouse, scroll)
- Use `gsap.set()` for instant changes, not `gsap.to({ duration: 0 })`
- Batch ScrollTriggers with `ScrollTrigger.batch()` for grids — way faster than per-element
- Kill timelines on unmount (`useGSAP` handles this automatically)
- Avoid `force3D: true` on every tween — it's now default for transforms

## Layout shift hunters

CLS is the silent killer of "premium feel" — a single jump tells users the site is amateur.

Common causes and fixes:
- **Web fonts**: set fallback metrics (see Font optimization)
- **Images**: always specify `width`/`height` attributes
- **Embed iframes (YouTube, Twitter)**: wrap in an aspect-ratio container
- **Ads / banners injected late**: reserve space with `min-height`
- **Cookie banner**: render in a portal that doesn't shift content
- **Late-loading webfonts**: use `font-display: swap` with metric-matched fallback

Verify with the Layout Shift overlay in Chrome DevTools (Rendering tab).

## Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) {
  lenis.destroy();
  // skip intros, skip parallax, skip cursors
}

// listen for runtime changes:
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => location.reload());
```

The site **must remain functional and beautiful** in reduced-motion mode. It's a different aesthetic (more editorial, less cinematic), not a degraded one.

## Mobile-specific

- **Test on real device, not just devtools mobile mode**. Chrome's mobile emulation lies about GPU.
- **Touch events**: use `touchstart` / `pointerdown` for hover-only effects' fallback (or just disable them on `(hover: none)`)
- **Battery / data**: respect `navigator.connection.saveData` — disable autoplay video, drop to fallback images
- **iOS Safari quirks**:
  - `100vh` includes the URL bar (use `100dvh` or `100svh`)
  - Position: fixed jitters during momentum scroll — apply `transform: translateZ(0)` to the fixed element
  - WebGL contexts can be lost on backgrounding — listen to `webglcontextlost` and recover

## Audit checklist before shipping

Run all of these. Fail any → don't ship.

- [ ] Lighthouse Performance: 95+ desktop, 85+ mobile (in incognito with cache disabled)
- [ ] **INP measured via Chrome DevTools Performance > Interactions panel: < 200ms p75**
- [ ] No layout shifts during full page load (CLS < 0.05)
- [ ] No FOUC (flash of unstyled content) on first load
- [ ] No FOUT (flash of unstyled text) — fallback font metrics match
- [ ] All animations sustain 60fps in Chrome DevTools Performance recording
- [ ] No errors / warnings in console
- [ ] Reduced motion mode tested and beautiful, not just functional
- [ ] Real mobile device test (not Chrome devtools mode)
- [ ] Real trackpad scroll test (jank exposes itself here)
- [ ] Network throttled to Fast 3G — hero usable in < 2s
- [ ] Memory profile in DevTools — no leaks over 60s of interaction
- [ ] Bundle analyzer reviewed — no surprise 200KB libraries

## Tools

- **Lighthouse** (built into Chrome DevTools)
- **WebPageTest** (https://webpagetest.org) — real-device, real-network tests
- **Performance tab** in DevTools — frame timeline
- **`?perf`** query param in R3F for Three.js stats overlay
- **Chrome's `Rendering` tab** — paint flashing, layer borders, FPS meter, CLS visualizer
- **bundlephobia** for npm package size before adding
- **Statoscope** or **`rollup-plugin-visualizer`** for bundle analysis
