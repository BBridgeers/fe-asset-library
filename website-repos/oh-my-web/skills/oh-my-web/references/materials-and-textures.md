# Materials & Textures — the surface vocabulary of premium

A premium site is *never* a flat surface. It has **atmosphere** — micro-texture that signals craft on second glance. This file is the recipe library for the seven material vocabularies that distinguish high-end work, from cheapest (CSS noise overlay, ~80 bytes) to most elaborate (real PBR shaders).

Pick **one or two materials max per site**. A single committed material treatment + restraint everywhere else reads premium; three or four layered materials reads "I learned CSS textures." The single most expensive amateur tell is stacking textures.

The hierarchy from least to most elaborate:
1. **Film grain / noise** — universal premium tell, ~5% of sites that need it actually have it
2. **Paper grain / printed feel** — for editorial, magazine, brand-heritage briefs
3. **Halftone / risograph print** — for editorial-bold, brutalist, indie zine briefs
4. **Marble / stone veining** — for luxury, hospitality, fashion heritage
5. **Liquid mesh gradients** — for tech-futurist, music, agency Pole B work
6. **Fabric / weave / textile** — for luxury fashion, soft brands
7. **Real PBR materials** (WebGL/Three.js) — for product-focus, e-commerce, hero showcase

---

## 1. Film grain — the universal premium signal

The single cheapest move that distinguishes "designed" from "AI default." Every awwwards site has some form of this. Most amateur sites don't. Three implementations of increasing fidelity:

### Tier A — Inline SVG turbulence (production default)

```css
body::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
  opacity: 0.06;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
}
```

Tuning:
- **`baseFrequency`**: 0.6–0.9 for fine grain (default), 0.3–0.5 for coarse paper grain. Higher = finer, lower = coarser.
- **`numOctaves`**: 2–3 for film grain, 4–5 for richer paper texture. Each octave = more compute.
- **`opacity`**: 0.04–0.08 typical. >0.10 reads as decorative, not atmospheric.
- **`mix-blend-mode`**:
  - `overlay` — neutral; works on light or dark
  - `multiply` — darkens; perfect for paper-on-paper feel
  - `soft-light` — least invasive; just adds texture
  - `difference` — high-impact "raw" look

### Tier B — Animated film grain (the cinematic upgrade)

Static grain becomes texture; animated grain becomes *film*. Animate the SVG offset (or generate it via canvas/shader):

```css
@property --grain-seed { syntax: '<number>'; inherits: false; initial-value: 0; }
body::after {
  /* ... same as above ... */
  animation: grain 0.12s steps(8) infinite;
}
@keyframes grain {
  0%   { transform: translate(0, 0); }
  20%  { transform: translate(-2%, 1%); }
  40%  { transform: translate(1%, -2%); }
  60%  { transform: translate(-1%, 2%); }
  80%  { transform: translate(2%, -1%); }
  100% { transform: translate(0, 0); }
}
```

Now the grain *moves* between frames, simulating real film. Subtle (1-3% offset) — anything more reads as glitch effect.

### Tier C — Shader grain (the hero treatment)

When the hero is a shader scene, bake grain into the shader:

```glsl
float grain = (hash(uv * u_resolution + u_time) - 0.5) * 0.08;
col += grain;
```

Higher fidelity than CSS overlay because it respects the shader's color depth (no `mix-blend-mode` compression).

---

## 2. Paper grain — for editorial / heritage

Paper isn't grain; it's grain *plus subtle directional fiber* plus *uneven absorption*. The combination is what makes a cream background feel like real paper instead of `#F2EFE6`.

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <filter id="paper">
    <!-- base turbulence: the fiber direction -->
    <feTurbulence type="fractalNoise" baseFrequency="0.04 0.6" numOctaves="3" seed="3"/>
    <!-- emboss it into "lighting" — produces the slight 3D paper feel -->
    <feDiffuseLighting in="SourceGraphic" surfaceScale="2" lighting-color="#fff">
      <feDistantLight azimuth="45" elevation="60"/>
    </feDiffuseLighting>
    <!-- multiply onto the base -->
    <feComposite in2="SourceGraphic" operator="in"/>
  </filter>
</svg>
```

```css
.paper-bg {
  background: #F2EFE6;
  position: relative;
}
.paper-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  filter: url(#paper);
  opacity: 0.5;
  mix-blend-mode: multiply;
  pointer-events: none;
}
```

The trick: `baseFrequency="0.04 0.6"` — different X vs Y frequencies create *directional* grain that reads as paper fiber rather than uniform speckle.

### Two paper variants

| Style | baseFrequency | Octaves | Opacity | Look |
|---|---|---|---|---|
| **Smooth letterpress** | `0.04 0.6` | 3 | 0.4 | Premium stock, fine fiber |
| **Rough kraft** | `0.8 0.4` | 5 | 0.65 | Recycled, visible pulp |
| **Tracing paper** | `0.6 0.6` | 4 | 0.25 | Translucent vellum feel |

### Pair with subtle micro-shadow
Real paper sits on something. Add a barely-visible inset shadow:
```css
.paper-page { box-shadow: inset 0 0 80px rgba(0, 0, 0, 0.06); }
```

The eye registers "this rests on a surface."

---

## 3. Halftone / risograph — print → web

Beyond the shader recipe in [advanced-shaders.md](advanced-shaders.md#5-halftone--dot-matrix--print--web), a CSS-only halftone for static elements:

```css
.halftone {
  background-color: var(--bg);
  background-image:
    radial-gradient(circle at center, var(--ink) 25%, transparent 26%);
  background-size: 8px 8px;
  background-position: 0 0, 4px 4px;  /* offset for staggered grid */
}
```

For **animated halftone** (size morphs on hover), use the shader version.

### Risograph emulation
Risograph print has slight color separation between layers (registration is imperfect). Emulate with two slightly-offset color halftone layers:

```css
.riso {
  position: relative;
}
.riso::before, .riso::after {
  content: ''; position: absolute; inset: 0;
  mix-blend-mode: multiply;
  background-image: radial-gradient(circle at center, currentColor 30%, transparent 31%);
  background-size: 6px 6px;
}
.riso::before { color: #F4441E; transform: translate(1px, 0); }   /* vermilion layer */
.riso::after  { color: #2841D4; transform: translate(0, 1px); }   /* cobalt layer */
```

The 1px stagger sells it. Use sparingly — works for hero blocks, not for body content.

---

## 4. Marble / stone — for luxury

Marble is two things: **veining** (long meandering high-contrast streaks) plus **base mottling** (subtle variation in the base color). Both via fractal noise with different frequencies.

```html
<svg width="0" height="0" style="position:absolute">
  <filter id="marble">
    <!-- veining: low-frequency, high-contrast noise -->
    <feTurbulence type="fractalNoise" baseFrequency="0.012 0.012" numOctaves="4" seed="7"/>
    <feColorMatrix values="
      0 0 0 0 0.88
      0 0 0 0 0.85
      0 0 0 0 0.80
      0 0 0 9 -4"/>     <!-- ramp up alpha for high contrast -->
  </filter>
</svg>
```

```css
.marble {
  background: #F0EBE0;
  position: relative;
  overflow: hidden;
}
.marble::before {
  content: '';
  position: absolute;
  inset: -10%;
  filter: url(#marble) blur(1px);
  mix-blend-mode: multiply;
  opacity: 0.6;
}
```

### Variants
- **Carrara white**: base `#F4F2EE`, vein `#A09890`, low-freq `0.008 0.008`
- **Nero Marquina**: base `#1A1816`, vein `#E6E0D4`, low-freq `0.012 0.012`
- **Verde Alpi**: base `#2F4434`, vein `#9BAC8A`, low-freq `0.015 0.015`
- **Travertine**: base `#E8DCC2`, mottling `#C0AE94`, **high**-freq `0.6 0.6` (no veining, just texture)

### When to use
Hospitality, luxury fashion, beauty, perfume, jewelry. **Never on long-form text**. The texture interferes with readability. Use marble on hero blocks, on standalone card surfaces, on architectural section dividers.

---

## 5. Liquid mesh gradient — for tech / agency Pole B

The Stripe / Linear hero. Three approaches by fidelity:

### Tier A — Multi-radial-gradient CSS (no JS, works everywhere)

```css
.mesh-bg {
  background-color: #0B0E14;
  background-image:
    radial-gradient(at 20% 30%, #2841D4 0px, transparent 50%),
    radial-gradient(at 80% 20%, #D4441E 0px, transparent 50%),
    radial-gradient(at 70% 70%, #D4A862 0px, transparent 50%),
    radial-gradient(at 30% 80%, #E8985C 0px, transparent 50%);
}
```

Static but immediately polished. **Use when the brief doesn't justify shader work.**

### Tier B — Animated CSS (custom properties + animation)

```css
@property --mesh-x1 { syntax: '<percentage>'; inherits: false; initial-value: 20%; }
@property --mesh-y1 { syntax: '<percentage>'; inherits: false; initial-value: 30%; }

.mesh-bg {
  background-image:
    radial-gradient(at var(--mesh-x1) var(--mesh-y1), #2841D4 0px, transparent 50%),
    /* ... */;
  animation: mesh-flow 28s ease-in-out infinite alternate;
}
@keyframes mesh-flow {
  to { --mesh-x1: 35%; --mesh-y1: 60%; }
}
```

The `@property` declarations let CSS interpolate gradient *positions*, which it normally can't. **Now you have animated mesh with no JS.**

### Tier C — Shader mesh
See [glsl-patterns.md Recipe 4](glsl-patterns.md#recipe-4--animated-gradient-mesh-stripe-style). Full control, GPU-accelerated, mouse-reactive.

### Conic gradient — the alternative shape
Conic gradients are underused but distinctive. The radial mesh feels like blobs; the conic feels like an **iris** or **a slow color rotation**.

```css
.conic-mesh {
  background:
    conic-gradient(from 45deg at 50% 50%,
      #2841D4 0deg, #D4441E 120deg, #D4A862 240deg, #2841D4 360deg);
  filter: blur(60px);          /* soft the hard edges */
  transform: scale(1.2);       /* compensate for blur edge bleed */
}
```

Cinematic when paired with a heavy blur. Works as a behind-hero atmosphere.

---

## 6. Fabric / weave — for luxury fashion

Weave is *directional repeating texture* — warp + weft running orthogonally. SVG turbulence does it cheaply:

```html
<svg width="0" height="0">
  <filter id="weave">
    <feTurbulence type="turbulence" baseFrequency="3 0.4" numOctaves="2" seed="2"/>
    <feColorMatrix values="
      0 0 0 0 0.15
      0 0 0 0 0.12
      0 0 0 0 0.10
      0 0 0 -2 1.5"/>
  </filter>
</svg>
```

```css
.linen { background: #ECE3D2; }
.linen::before {
  content: '';
  position: absolute;
  inset: 0;
  filter: url(#weave);
  mix-blend-mode: multiply;
  opacity: 0.35;
}
```

Tuning: `baseFrequency="3 0.4"` is high-X + low-Y, producing predominantly *horizontal* weave. Swap for `"0.4 3"` to get vertical weave. Use one orientation for "raw linen," combine both layers for "canvas."

### Other fabric vocabularies
- **Velvet**: very low frequency (`0.5 0.5`) + high `surfaceScale` lighting. Sheen effect.
- **Silk**: directional `feTurbulence` + `mix-blend-mode: screen` on a dark base. Almost imperceptible texture but the surface "moves" in light.
- **Cashmere**: soft noise (frequency 1.2) with mild blur. Very fine, very even.

---

## 7. PBR materials in 3D (Three.js)

When the brief is product-focused (jewelry, watches, fashion, cosmetics, automotive), real PBR materials in WebGL produce results CSS can't approach.

```js
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

// HDR environment map — the soul of PBR
const env = await new RGBELoader().loadAsync('/hdr/studio.hdr');
env.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = env;
scene.background = env;

// Material: gold (jewelry)
const gold = new THREE.MeshPhysicalMaterial({
  color: 0xD4A862,
  metalness: 1.0,
  roughness: 0.15,
  reflectivity: 1.0,
  envMapIntensity: 1.4,
});

// Material: brushed aluminum (consumer tech)
const brushedAl = new THREE.MeshPhysicalMaterial({
  color: 0xC8C8CC,
  metalness: 0.9,
  roughness: 0.4,
  anisotropy: 1.0,            // directional reflection
  anisotropyRotation: Math.PI * 0.25,
});

// Material: leather (luxury fashion)
const leather = new THREE.MeshPhysicalMaterial({
  color: 0x4A2C20,
  roughness: 0.85,
  clearcoat: 0.6,
  clearcoatRoughness: 0.4,
  // normal map for grain — load a leather grain normal map texture
  normalMap: leatherNormalTexture,
});

// Material: pearl (cosmetics/perfume)
const pearl = new THREE.MeshPhysicalMaterial({
  color: 0xF5F0EA,
  roughness: 0.2,
  iridescence: 1.0,
  iridescenceIOR: 1.3,
  iridescenceThicknessRange: [100, 400],
});
```

### The HDR environment is the most important variable
A perfect PBR material with a default ambient env looks plastic. The same material with a real studio HDR looks alive. Sources:
- **Poly Haven** (polyhaven.com) — CC0, professional-grade
- **HDRI Skies** — free studio HDRs
- **Greg Zaal's HDRI Haven** — original source for many premium HDRs

Always include an HDR. Always preload it (it's 1–4MB).

---

## Combining materials — the discipline

The temptation is to layer everything. Resist. The rule:

- **One primary material** (the brand surface — paper / marble / mesh / metal)
- **One atmospheric texture** (the film grain / dust / sheen — always)
- **One accent material** (used on 1–2 specific elements only — the CTA, the logo, the section divider)

That's three texture layers maximum. More than three = noise.

### Example combinations that work
- **Editorial luxury**: paper grain (base) + film grain (atmosphere) + gold leaf on accent type
- **Tech-futurist**: mesh gradient (base) + film grain (atmosphere) + brushed metal on CTA
- **Spa / wellness**: marble (base) + water caustics on hero (atmosphere) + bronze on logo
- **Fashion heritage**: linen weave (base) + film grain (atmosphere) + leather on case-study covers

### What doesn't work
- **Marble + linen + paper grain + mesh gradient**: too many surfaces compete. The eye can't rest.
- **Halftone everywhere**: halftone is so distinctive it has to be the *only* gesture. Pair with one neutral surface, not other textures.
- **Glass over textured background**: the texture interferes with the glass reading. Glass needs solid colors or photography behind it, not other textures.

---

## A quick lookup table — which material for which brief

| Brief | Primary surface | Atmosphere | Accent material |
|---|---|---|---|
| Editorial / publication | Paper grain | Film grain animated | Ink (color overlay) |
| Luxury fashion | Linen weave | Film grain | Leather (PBR) or gold leaf |
| Hospitality / spa | Marble (Carrara) | Caustic shader | Brushed brass |
| Tech / dev tools | Mesh gradient | Film grain | Glass (Tier 1) on CTAs |
| Agency portfolio | Solid + film grain | (none — keep clean) | Iridescence on key type |
| Jewelry e-commerce | (none — let HDR speak) | (none) | Real PBR gold/pearl |
| Sports / motion | Halftone or mesh | Animated grain | Glow / iridescence |
| Editorial-brutalist | Halftone | Risograph offset | Single saturated ink color |

---

## Performance budget

| Material | Cost | Mobile? |
|---|---|---|
| Film grain (CSS) | Negligible | Yes |
| Film grain (animated CSS) | Low | Yes |
| Paper grain (SVG filter) | Low | Yes |
| Halftone (CSS gradient pattern) | Negligible | Yes |
| Marble (SVG filter) | Medium | DPR 1 only |
| Mesh gradient (Tier A multi-radial) | Negligible | Yes |
| Mesh gradient (Tier C shader) | Medium | DPR 1.5 |
| PBR materials in Three.js | High (depends on env map size) | Test per device |
| Fabric weave (SVG filter) | Medium (animated more) | DPR 1 |

**Static SVG filters cost nothing once rendered.** The expensive ones are *animated* filters and *blurred* filters (which retrigger the filter chain). When in doubt: ship static, animate only if you've verified perf.

---

## Anti-pattern reminders

1. **Gradient-on-gradient** — a soft gradient *behind* a glass panel feels considered. A gradient on top of a textured background feels like a mistake.
2. **`filter: blur()` on animated elements** — re-rasterizes every frame. Pre-bake the blur with an SVG filter or shader.
3. **Loading 4 HDR environments** when one would do — common in agency portfolio builds. Audit env map sizes.
4. **Texture-then-blur-then-overlay** at high opacity — the texture stops reading; you're paying compute for nothing.
5. **Stock "fabric texture" images from Shutterstock** — they have a recognizable tone. Use SVG filters or PBR instead.
