# Page Transitions — never let the page flash white

The single fastest way to kill the "premium" feeling is a white flash on navigation. High-end sites *choreograph* page changes. Pick one approach based on the framework.

## Option 1 — View Transitions API (modern, native, preferred)

Available in Chrome, Edge, Safari 18+, and Firefox 134+. Falls back to instant navigation when unsupported. Use this first when targeting modern browsers.

### Same-document (SPA pattern)
```js
function navigate(url) {
  if (!document.startViewTransition) {
    location.assign(url);
    return;
  }
  document.startViewTransition(async () => {
    await loadAndReplaceContent(url);
  });
}
```

```css
/* the entire snapshot crossfades by default; customize: */
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 0.8s;
  animation-timing-function: cubic-bezier(0.7, 0, 0.3, 1);
}

::view-transition-old(root) {
  animation-name: slide-out;
}
::view-transition-new(root) {
  animation-name: slide-in;
}

@keyframes slide-out {
  to { transform: translateY(-20px); opacity: 0; }
}
@keyframes slide-in {
  from { transform: translateY(20px); opacity: 0; }
}
```

### Cross-document (MPA pattern, Chrome 126+ stable)
Add to your CSS:
```css
@view-transition { navigation: auto; }
```

Boom — every link navigation now uses View Transitions. The browser snapshots both pages and crossfades. Customize with the same `::view-transition-*` pseudo-elements.

### Shared element transitions (the "hero element morphs across pages" effect)
```css
.project-card-img {
  view-transition-name: project-hero;
}
/* on the project detail page */
.project-detail-img {
  view-transition-name: project-hero;
}
```

The element morphs from card to hero across the navigation. **This is the single most impressive transition you can ship in 2025.**

Caveats:
- Only one element can claim a given `view-transition-name` at a time on the page.
- Disable transitions for `prefers-reduced-motion` — add a media query that sets `view-transition-name: none`.

## Option 2 — GSAP overlay transition (works everywhere)

The classic technique. An overlay slides up over the current page, new page loads behind, overlay slides away.

```html
<div class="page-transition">
  <div class="page-transition__overlay"></div>
</div>
```
```css
.page-transition { position: fixed; inset: 0; z-index: 9999; pointer-events: none; }
.page-transition__overlay {
  position: absolute; inset: 0;
  background: #0A0A0B;
  transform: translateY(100%);
  will-change: transform;
}
```

```js
async function transitionTo(url) {
  // 1. cover screen
  await gsap.to('.page-transition__overlay', {
    yPercent: -100,
    duration: 0.7,
    ease: 'expo.inOut',
    transformOrigin: 'bottom',
  });
  // ^ note: yPercent: -100 means it slides from below 100% to above 0% (full coverage)
  // we actually animate from 100 → 0, see the full cycle:

  gsap.set('.page-transition__overlay', { yPercent: 100 });  // reset under viewport
  gsap.to('.page-transition__overlay', { yPercent: 0, duration: 0.7, ease: 'expo.inOut' })
    .then(async () => {
      // 2. swap content
      await loadAndReplaceContent(url);
      // 3. reveal
      await gsap.to('.page-transition__overlay', {
        yPercent: -100,
        duration: 0.7,
        ease: 'expo.inOut',
      });
      gsap.set('.page-transition__overlay', { yPercent: 100 });
    });
}
```

### Stripe-style segmented overlay (more premium)
Five vertical strips that close diagonally on enter, open diagonally on exit. Each strip is a div with staggered delay.

```html
<div class="overlay">
  <div></div><div></div><div></div><div></div><div></div>
</div>
```
```css
.overlay { position: fixed; inset: 0; z-index: 9999; display: flex; }
.overlay > div { flex: 1; background: #0A0A0B; transform: scaleY(0); transform-origin: top; }
```
```js
// close
gsap.to('.overlay > div', {
  scaleY: 1,
  duration: 0.6,
  ease: 'power3.inOut',
  stagger: 0.06,
  transformOrigin: 'top',
});
// open (reverse)
gsap.to('.overlay > div', {
  scaleY: 0,
  duration: 0.6,
  ease: 'power3.inOut',
  stagger: { each: 0.06, from: 'end' },
  transformOrigin: 'bottom',
});
```

## Option 3 — Shader-based page transition (the cinematic one)

Render the current page to a texture, render the next page to a texture, blend between them via a fragment shader. See [glsl-patterns.md](glsl-patterns.md#recipe-3--image-transition-with-displacement-map).

Implementation outline:
1. Snapshot the current viewport to a canvas (`html2canvas` or render Three scene to texture)
2. Show a full-viewport `<canvas>` with the WebGL transition shader
3. Snapshot the next page similarly
4. Tween `u_progress` 0→1 with GSAP
5. Remove the overlay canvas

Heavy. Reserve for hero brand sites where the transition itself is content.

## Option 4 — Framework-specific

### Next.js App Router
- View Transitions API (best) — set the meta `view-transition` and use the `<ViewTransition>` from `next/view-transition` (canary as of 2026)
- `framer-motion`'s `AnimatePresence` for component-level transitions
- For full-page choreography: GSAP overlay in a root layout

### Astro
- Built-in `ClientRouter` (formerly View Transitions) — `<ClientRouter />` in `<head>`. Customizes via standard `::view-transition-*` pseudos. **Astro's the easiest framework to get premium page transitions in.**

### SvelteKit
- `<svelte:body>` with View Transitions API
- Or `svelte-motion` `AnimatePresence`

### Nuxt
- `<NuxtPage>` `transition` prop + View Transitions
- Built-in `useViewTransition` composable

## Loading sequences (the intro)

The first page load is a transition too. The cinematic intro pattern:

```js
const tl = gsap.timeline({ delay: 0.3 });

tl.set('body', { overflow: 'hidden' })                       // lock scroll
  .from('.loader-text', { autoAlpha: 0, y: 20, duration: 0.8 })
  .to('.loader-progress', { width: '100%', duration: 1.4, ease: 'power2.inOut' })
  .to('.loader', { yPercent: -100, duration: 1.0, ease: 'expo.inOut' }, '+=0.3')
  .from('.hero-eyebrow', { autoAlpha: 0, y: 20, duration: 0.8 }, '-=0.5')
  .from('.hero-title .word', { yPercent: 110, stagger: 0.06, duration: 1.0, ease: 'power4.out' }, '-=0.6')
  .set('body', { overflow: '' });                            // unlock scroll
```

### Wait for actual load (don't fake it)
```js
await Promise.all([
  document.fonts.ready,
  ...Array.from(document.images).map(img => img.complete ? Promise.resolve() : new Promise(r => img.onload = r)),
  // wait for any preloaded 3D models or videos
]);
playIntroTimeline();
```

A fake loader that's 1.5s of arbitrary delay reads as gimmick. A real loader that briefly waits for assets reads as polish.

### Loader visual styles (pick one to match brand)
- **Counter**: 000 → 100 with monospace digits
- **Progress bar**: thin horizontal line scaling X
- **Type reveal**: brand name typing letter by letter
- **Logo morph**: SVG path morph from monogram to wordmark
- **Skeleton with grain**: blurred version of hero fades to clear

## Anti-patterns

- **Spinner gif** — never
- **"Loading…" text with bouncing dots** — dated
- **5+ second forced intro** — annoys returning visitors. Either skip on repeat, or cap at 2s with a skip button.
- **White flash on internal nav** — see all of above; pick one
- **Lottie pre-loader animations** — overused, reads as "I downloaded LottieFiles"

## Reduced motion fallback

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation-duration: 0.01s !important;
  }
}
```

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) {
  // skip overlay transition, just crossfade
  gsap.to(oldContent, { opacity: 0, duration: 0.2 }).then(swap);
}
```
