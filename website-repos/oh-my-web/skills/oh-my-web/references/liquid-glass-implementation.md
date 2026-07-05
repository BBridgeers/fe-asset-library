# Liquid Glass — full implementation playbook

Apple's Liquid Glass (WWDC 2025, shipped iOS/macOS 26 Sep 2025) is now the dominant native-OS visual vocabulary. Any "premium" web brief in 2026 will compare against it. This file is the **complete implementation toolkit** — from the cheap CSS-only approximation that gets 70% of the feel, to the SVG `<feDisplacementMap>` refraction recipe that closes another 20%, to the WebGL/GLSL fragment shader that nails the remaining 10%.

**Pick the tier based on the role:** a tooltip needs the CSS tier; a hero navbar or a modal that's the focal point of a page deserves the SVG refraction tier; a full-bleed hero element built around the glass *as the moment* gets the WebGL tier.

**Hard rule still applies:** one glass surface per view, no glass-on-glass. (See [design-trends-2026.md](design-trends-2026.md) for the Apple HIG vocabulary this implements.)

---

## Tier 1 — CSS only (the 70% solution)

For nav bars, popovers, badges, secondary surfaces. **No JS required, works everywhere, ~0 perf cost.**

```css
.glass {
  /* base: translucent fill with subtle diagonal sheen */
  background:
    linear-gradient(135deg,
      color-mix(in oklch, white 18%, transparent),
      color-mix(in oklch, white 6%, transparent));

  /* the critical piece: real-time blur of what's behind */
  backdrop-filter: blur(20px) saturate(180%) contrast(105%);
  -webkit-backdrop-filter: blur(20px) saturate(180%) contrast(105%);

  /* the specular edge — what separates this from 2014 frost */
  border: 1px solid color-mix(in oklch, white 18%, transparent);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.40),    /* top-edge light catch */
    inset 0 -1px 0 rgba(255,255,255,0.05),   /* bottom-edge return */
    0 14px 40px -10px rgba(0,0,0,0.35);      /* lifts surface off bg */
  border-radius: 22px;

  /* never animate filter — it triggers a paint. Animate transform/opacity. */
}

/* dark-mode variant — the same surface but absorbing instead of catching light */
@media (prefers-color-scheme: dark) {
  .glass {
    background:
      linear-gradient(135deg,
        color-mix(in oklch, white 8%, transparent),
        color-mix(in oklch, white 2%, transparent));
    border-color: color-mix(in oklch, white 10%, transparent);
    box-shadow:
      inset 0 1px 0 rgba(255,255,255,0.15),
      0 14px 40px -10px rgba(0,0,0,0.55);
  }
}
```

### Mouse-driven specular highlight (the move that sells "real glass")

Adds a soft radial follow-light that tracks the cursor. ~3 lines of JS, scales perfectly.

```html
<div class="glass" data-glass>...</div>
```
```js
document.querySelectorAll('[data-glass]').forEach(el => {
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  });
});
```
```css
.glass {
  position: relative;
  --mx: 50%; --my: 50%;
}
.glass::before {
  content: '';
  position: absolute; inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(
    240px circle at var(--mx) var(--my),
    rgba(255,255,255,0.22),
    transparent 65%);
  mix-blend-mode: overlay;     /* respects the surface beneath */
  opacity: 0;
  transition: opacity 0.4s;
}
.glass:hover::before { opacity: 1; }
```

### Three material weights (Apple HIG vocabulary)

```css
.glass--thin     { backdrop-filter: blur(12px) saturate(150%); background: rgba(255,255,255,0.08); }
.glass--regular  { backdrop-filter: blur(20px) saturate(180%); background: rgba(255,255,255,0.14); }
.glass--thick    { backdrop-filter: blur(36px) saturate(200%) brightness(115%); background: rgba(255,255,255,0.20); }
```

Use thin for overlays floating over rich content; regular for nav/cards; thick when separation from background matters more than seeing through.

### Anti-patterns for Tier 1
- **`rgba()` without `backdrop-filter`** — reads as 2014 frosted glass, not Liquid Glass. Always include the blur.
- **Glass on saturated backgrounds without contrast** — text becomes unreadable. Add a `color-mix(in oklch, var(--surface) 88%, transparent)` chip behind dense text.
- **Animating `backdrop-filter`** — performance disaster. Animate the surface's `opacity` or its `transform`, not the filter itself.

---

## Tier 2 — SVG `<feDisplacementMap>` refraction (the 20%)

The thing Tier 1 can't fake: **lensing** — the way real glass bends what's behind it. SVG filters can do this cheaply, even animated, with no canvas. The cost: one `<svg>` definition per surface and `filter: url(#liquid-lens)` on the glass element.

### How `<feDisplacementMap>` works
A grayscale image (the "displacement map") is sampled per-pixel; the red channel offsets pixels horizontally, green offsets vertically. Where the map is gray (128/128), no displacement. Where it's bright/dark on R or G, pixels shift. Drive the map with `<feTurbulence>` for organic noise, or with a radial gradient for a lens shape.

### Recipe — animated glass lens

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <filter id="liquid-lens" x="-10%" y="-10%" width="120%" height="120%">
      <!-- generate slow-evolving organic noise -->
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.012 0.018"
        numOctaves="2"
        seed="3"
        result="noise">
        <animate
          attributeName="baseFrequency"
          dur="22s"
          values="0.010 0.014; 0.014 0.020; 0.010 0.014"
          repeatCount="indefinite"/>
      </feTurbulence>

      <!-- blur the noise so the refraction is smooth, not crunchy -->
      <feGaussianBlur in="noise" stdDeviation="4" result="softNoise"/>

      <!-- displace the source by the noise -->
      <feDisplacementMap
        in="SourceGraphic"
        in2="softNoise"
        scale="14"
        xChannelSelector="R"
        yChannelSelector="G"/>
    </filter>
  </defs>
</svg>
```

```css
.glass-lens {
  filter: url(#liquid-lens);
  /* still use backdrop-filter for the blur — feDisplacementMap operates on the source pixels */
  backdrop-filter: blur(12px) saturate(160%);
}
```

### Tuning notes
- `scale=14` is "noticeable but elegant." Push to 24–32 for hero moments, drop to 6–8 for nav bars.
- `baseFrequency` controls noise scale — lower = bigger blobs of distortion (softer, more glass-like). Higher = small, crackly, looks bad.
- `numOctaves=2` is the sweet spot. 1 = too smooth, 3+ = expensive.
- **Performance**: the filter runs per frame if animated. Limit to 1–2 elements on screen. Disable on `prefers-reduced-motion` and on viewport widths <768px.

### Curved-edge lensing (the specular catch on rounded corners)

Edges of physical glass refract more sharply than the center — that's what makes glass look "thick." Compose with a radial-gradient-driven second filter that displaces more near the border:

```html
<filter id="edge-lens">
  <!-- a radial gradient as a displacement map: dark center, bright edge -->
  <feImage href="data:image/svg+xml,...radial-gradient..." result="lens"/>
  <feDisplacementMap in="SourceGraphic" in2="lens" scale="20"/>
</filter>
```

Pre-encode the radial gradient as a data-URI SVG image (Inkscape or hand-write — keep it under 1KB). The edge lens compounds with the turbulence lens to produce convincing thick-glass refraction.

### Browser support
`<feDisplacementMap>` has been Baseline since IE9 (yes). Safari, Chrome, Firefox all support it. The blur cost on filter chains varies — profile on a 2019 MacBook Air to be safe.

---

## Tier 3 — WebGL/GLSL fragment shader (the 10%)

When the glass *is the moment* of the design — a hero panel that's the focal element, a modal that needs to feel hand-blown — render it as a `<canvas>` shader that samples the page behind via `html2canvas` (or a static snapshot) and applies real refraction with chromatic aberration and per-channel offset.

### Architecture
1. Snapshot the page behind the glass (`html2canvas` or `domtoimage`, ~80KB lib). Re-snapshot on scroll/resize debounced to 120ms.
2. Upload as a `THREE.Texture` (or OGL `Texture`).
3. Render a quad at the glass element's screen rect with this fragment shader:

```glsl
// Liquid Glass fragment shader — sampled from page snapshot
uniform sampler2D uPage;        // the page behind the glass
uniform vec2  uResolution;
uniform vec2  uMouse;           // in [0..1] within the quad
uniform float uTime;
uniform float uBlur;            // amount of refraction (0..1)
varying vec2 vUv;

// classic fbm
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i),                hash(i + vec2(1,0)), f.x),
             mix(hash(i + vec2(0,1)),   hash(i + vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; }
  return v;
}

void main() {
  // 1. build a slow-moving displacement field
  vec2 q = vUv * 3.0 + uTime * 0.05;
  vec2 disp = vec2(fbm(q), fbm(q + 7.3)) * 2.0 - 1.0;

  // 2. amplify displacement at edges (the "thick glass" effect)
  vec2 fromCenter = vUv - 0.5;
  float edge = smoothstep(0.0, 0.5, length(fromCenter));
  disp *= mix(0.6, 1.4, edge);

  // 3. chromatic aberration: sample R/G/B at slightly offset positions
  float ca = 0.004 * uBlur;
  vec2 baseUV = vUv + disp * 0.02 * uBlur;
  float r = texture2D(uPage, baseUV + vec2( ca, 0)).r;
  float g = texture2D(uPage, baseUV).g;
  float b = texture2D(uPage, baseUV - vec2( ca, 0)).b;

  // 4. mouse-driven specular highlight
  float spec = smoothstep(0.25, 0.0, distance(vUv, uMouse));
  vec3 col = vec3(r, g, b) + vec3(spec * 0.18);

  // 5. soft saturation lift to mimic backdrop-filter saturate(180%)
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, 1.2);

  gl_FragColor = vec4(col, 1.0);
}
```

### Performance
- One quad per glass surface. Don't go above 3 surfaces.
- Snapshot cost dominates. Cache aggressively; only re-snapshot when something behind changes.
- Mobile: skip Tier 3 entirely. Fall back to Tier 2 or Tier 1.

### Libraries that do this for you
- **liquidGL** (naughtyduk/liquidGL on GitHub) — minimal, no dependencies, WebGL-only.
- **LiquidGlass.js** — also WebGL, includes chromatic aberration and multi-light specular.
- **liquid-glass-react** (rdev/liquid-glass-react) — React component, also includes the displacement physics calculation.

**Recommendation**: hand-roll for portfolio/hero work (you control the shader). Use a library only if you need fast time-to-ship.

---

## When to use which tier — decision table

| Use case | Tier |
|---|---|
| Nav bar / sticky header | 1 (CSS) |
| Tooltips, popovers, dropdowns | 1 (CSS) |
| Modal scrim / dialog backdrop | 1 (CSS) + mouse-spec |
| Hero glass card / featured CTA | 2 (SVG `<feDisplacementMap>`) |
| App store-style spotlight panel | 2 (SVG) |
| Hero full-bleed glass *as the moment* | 3 (WebGL) |
| Drag-to-reveal glass lens widget | 3 (WebGL) |

If you find yourself reaching for Tier 3 on a static card, drop one tier. **The point isn't to use the heaviest tool; it's to match the gesture's importance.**

---

## Five hard rules

1. **One glass surface per view.** Stacking glass-over-glass collapses the depth metaphor.
2. **Glass needs something behind it.** Never use glass over a solid color — it reads as a static `rgba()`. Always over a photo, a gradient, or a shader.
3. **Respect `prefers-reduced-motion`.** Disable the SVG turbulence animation, freeze the WebGL displacement, keep only the static lensing.
4. **Test contrast on dense text.** If a paragraph sits on a glass surface, add a solid-fill `inline-block` chip behind it: `background: color-mix(in oklch, var(--surface) 92%, transparent)`. The chip costs no perf and saves readability.
5. **Glassmorphism ≠ Liquid Glass.** A purple gradient blob behind a glass card is 2021 glassmorphism. Liquid Glass is **clear**, content-driven, with refraction and specular response. If you can replace your "glass" with `rgba(255,255,255,0.6)` and lose nothing, you have glassmorphism, not glass. Cut it or upgrade to Tier 2.
