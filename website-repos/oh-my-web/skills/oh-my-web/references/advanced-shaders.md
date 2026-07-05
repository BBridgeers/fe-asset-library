# Advanced Shaders — the second-tier visual arsenal

[glsl-patterns.md](glsl-patterns.md) covers the **seven foundational recipes** (fbm hero, image distortion, displacement transitions, gradient mesh, scroll-glitch, raymarching, Liquid Glass lensing). This file is the **next tier** — eight more recipes that distinguish award winners from "competent shader sites." Each is production-tested, each ships in under ~80 lines of GLSL.

Pick **one** of these as a hero gesture per site. Stacking three reads as a portfolio of techniques, not a designed experience. The recipe ranking by "premium signal density" (top = most distinctive):

1. **Curl noise particle field** — for organic, alive, breathing motion
2. **Iridescence / oil-slick** — for luxury/cosmetic/material-forward brands
3. **Water caustics** — for water/spa/luxury/biophilic brands
4. **Aurora / plasma field** — for sci-fi/tech-futurist
5. **Halftone / dot-matrix** — for editorial/brutalist/print-aesthetic
6. **Volumetric light / god rays** — for cinematic/architectural
7. **Worley / Voronoi cells** — for organic/biological/data-art
8. **ASCII / character rendering** — for retro-futurist/lo-fi tech

---

## 1. Curl noise particle field — superior to fbm for "alive" motion

**When**: hero scene needs to feel breathing/swimming/swirling. The single best particle motion algorithm in shader work. fbm domain-warp looks like static fluid; **curl noise looks alive.** This is what the Codrops 2025 "UntilLabs particle system" uses.

### Why curl beats fbm
- **fbm**: scalar field. Particles fall toward gradient. Looks static, layered.
- **Curl of fbm**: divergence-free vector field. Particles flow along it like incompressible fluid — like real water/air. **The mathematical property = the visual quality.**

### Compute kernel (WebGPU/TSL) — best path

For 10k–100k particles, do this in a compute shader. WebGL2 path: ping-pong FBO with this as a fragment shader writing positions.

```glsl
// "potential field" — any 2D noise field. fbm here.
float potential(vec3 p) {
  return fbm(p.xy) * 1.5 + fbm(p.yz + 5.0) * 1.0;
}

// curl in 2D: rotate the gradient by 90°.
// In 3D you cross the gradient of three orthogonal potentials.
vec3 curl(vec3 p) {
  const float eps = 0.05;
  float x1 = potential(p + vec3(eps, 0, 0));
  float x2 = potential(p - vec3(eps, 0, 0));
  float y1 = potential(p + vec3(0, eps, 0));
  float y2 = potential(p - vec3(0, eps, 0));
  float z1 = potential(p + vec3(0, 0, eps));
  float z2 = potential(p - vec3(0, 0, eps));
  return vec3(
    (y1 - y2) - (z1 - z2),
    (z1 - z2) - (x1 - x2),
    (x1 - x2) - (y1 - y2)
  ) / (2.0 * eps);
}

void main() {
  vec3 pos = readParticle(gl_FragCoord.xy);  // sample previous position
  vec3 vel = curl(pos * 0.6 + u_time * 0.1);
  pos += vel * 0.003;

  // bound to a sphere, wrap if outside
  if (length(pos) > 1.5) pos = -normalize(pos) * 1.4;

  writeParticle(pos);
}
```

### Tuning
- **Scale factor (`pos * 0.6`)**: lower = larger eddies, dreamy. Higher = small swirls, frantic.
- **Time factor (`u_time * 0.1`)**: how fast the field evolves. <0.05 = "the field is fixed, particles drift"; >0.2 = "particles get yanked around."
- **Step size (`* 0.003`)**: how fast particles move along the field. Too high = jittery, too low = no motion.

### Render the particles
- Instanced point sprites with a soft alpha mask (tiny PNG: white center, gaussian alpha fall-off).
- Additive blending (`THREE.AdditiveBlending`).
- Color by velocity magnitude: slow = dim/cool, fast = bright/warm. Reads as energy.

---

## 2. Iridescence / oil-slick — the new luxury surface

**When**: luxury, cosmetic, jewelry, anything that wants to read "premium material." Replaces tired gradient text. Replaces glassmorphism.

Physics: thin-film interference. White light hits a thin film (oil on water, soap bubble, pearl coating, mother-of-pearl). Different wavelengths reflect at different angles based on the film's thickness. Result: colors shift with view angle.

```glsl
// fragment shader for an iridescent surface
uniform vec3  u_lightDir;
varying vec3  vNormal;
varying vec3  vViewDir;

// thin-film interference — sample hue as function of cos(viewAngle)
vec3 iridescence(float cosTheta, float thickness) {
  // wavelength-dependent phase shift — physically derived
  // simplified for shader use: map cosTheta to a hue around the color wheel
  float hue = thickness * (1.0 - cosTheta) + 0.4;
  // soft-edge rainbow palette
  return vec3(
    0.5 + 0.5 * cos(6.28318 * (hue + 0.0)),
    0.5 + 0.5 * cos(6.28318 * (hue + 0.33)),
    0.5 + 0.5 * cos(6.28318 * (hue + 0.67))
  );
}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewDir);
  float cosTheta = clamp(dot(N, V), 0.0, 1.0);

  // base color — warm dark for "oil" feel
  vec3 base = vec3(0.05, 0.04, 0.06);

  // iridescent reflection scaled by Fresnel (more at grazing angles)
  float fresnel = pow(1.0 - cosTheta, 3.0);
  vec3 irid = iridescence(cosTheta, 0.7);

  vec3 col = mix(base, irid, fresnel);

  // subtle specular highlight to seal the "wet surface" feel
  vec3 H = normalize(u_lightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 80.0);
  col += vec3(spec) * 0.8;

  gl_FragColor = vec4(col, 1.0);
}
```

### Apply to typography
The killer move: render iridescence into a **mask** shaped like display text. Bottega Veneta / Loewe / NIKE Air case studies do this — type that looks made of mother-of-pearl. Method:

1. Render a fullscreen iridescence shader pass to an FBO.
2. Render the text as a black silhouette.
3. Multiply: `vec4 final = irid * textMask;`

The text appears to be cut *out* of an iridescent surface. Premium tier.

---

## 3. Water caustics — the "luxury infinity pool" effect

**When**: spa, wellness, biophilic, water-themed brands, or simply when you need a calm-but-alive background that isn't another fbm gradient.

```glsl
// approximate water caustics via two layers of beating sine fields
uniform float u_time;
varying vec2 vUv;

// distance-to-center-of-cell — produces honeycomb pattern, base of caustics
float voronoiDist(vec2 p) {
  vec2 cell = floor(p);
  vec2 frac = fract(p);
  float minDist = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 offset = vec2(
        hash(cell + neighbor),
        hash(cell + neighbor + 17.3)
      );
      offset = 0.5 + 0.5 * sin(u_time * 0.6 + 6.28 * offset);
      float d = length(neighbor + offset - frac);
      minDist = min(minDist, d);
    }
  }
  return minDist;
}

void main() {
  vec2 uv = vUv * 4.0;

  // two layers at different scales and speeds — what makes caustics shimmer
  float c1 = voronoiDist(uv + u_time * 0.05);
  float c2 = voronoiDist(uv * 1.7 + u_time * -0.03);

  // intersection = caustic peak (bright lines)
  float caustic = 1.0 - smoothstep(0.0, 0.15, c1 + c2 * 0.7);

  // warm-cool water tint
  vec3 deep    = vec3(0.05, 0.15, 0.25);
  vec3 shallow = vec3(0.55, 0.85, 0.95);
  vec3 col = mix(deep, shallow, caustic);

  // overlay a faint "ripple shimmer" — high-frequency noise
  col += vec3(fbm(vUv * 30.0 + u_time)) * 0.04;

  gl_FragColor = vec4(col, 1.0);
}
```

### Project caustics onto 3D geometry
Render the above to an offscreen texture, then sample it in a floor/wall shader as if the caustics were projected from above (light through water). Combine with mild ambient + this caustic texture for a real-feeling "underwater"/"sun-through-window" lit scene.

---

## 4. Aurora / plasma field — energy without saccharine

**When**: tech-futurist hero, music/gaming brand, anything wanting motion-and-energy without leaning to gradient-mesh.

```glsl
uniform float u_time;
varying vec2 vUv;

// stacked sine waves — the foundation of "aurora"
float wave(vec2 p, float speed, float freq, float phase) {
  return sin(p.x * freq + u_time * speed + phase) * 0.5 + 0.5;
}

void main() {
  vec2 uv = vUv;
  float aurora = 0.0;

  // 5 stacked layers — each contributes a curtain of light
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float yCenter = 0.3 + fi * 0.1 + 0.05 * sin(u_time * 0.4 + fi);
    float w = wave(uv * vec2(8.0, 1.0), 0.5 + fi * 0.2, 4.0 + fi, fi);
    float bandWidth = 0.04 + 0.02 * w;
    float band = exp(-pow((uv.y - yCenter) / bandWidth, 2.0));
    aurora += band * (0.4 + 0.6 * w);
  }

  // palette — cool greens and pinks (the actual atmospheric aurora palette)
  vec3 col = vec3(0.02, 0.03, 0.06);
  col += aurora * mix(
    vec3(0.2, 0.9, 0.5),   // emerald
    vec3(0.7, 0.3, 0.9),   // violet
    smoothstep(0.0, 1.0, uv.y)
  );

  gl_FragColor = vec4(col, 1.0);
}
```

### Use the same trick for "plasma" / "fire"
Same structure with different palette + faster speed + higher-frequency `wave`s. Fire = palette warm (red→yellow→white), plasma = palette electric (cyan→magenta→white).

---

## 5. Halftone / dot-matrix — print → web

**When**: editorial, brutalist, archive, print-magazine vibe. Converts photos/video to halftone in real time. Brings instant "indie zine" or "vintage newsprint" energy without literal images.

```glsl
uniform sampler2D u_texture;
uniform float u_dotSize;      // ~6.0 for fine, ~14.0 for coarse
uniform vec2  u_resolution;   // canvas size in px (pass `[width, height]` from JS)
varying vec2 vUv;

void main() {
  vec2 px = vUv * u_resolution;

  // sample the source at the center of the current dot cell
  vec2 cellOrigin = floor(px / u_dotSize) * u_dotSize + u_dotSize * 0.5;
  vec2 cellUV = cellOrigin / u_resolution;
  vec3 src = texture2D(u_texture, cellUV).rgb;

  float lum = dot(src, vec3(0.299, 0.587, 0.114));

  // dot radius scales with luminance — bright = small dots, dark = big dots
  float radius = (1.0 - lum) * u_dotSize * 0.5;
  vec2 cellPx = px - cellOrigin;
  float dist = length(cellPx);

  float dot = smoothstep(radius, radius - 1.0, dist);

  // composite: ink color on paper color
  vec3 ink   = vec3(0.04);
  vec3 paper = vec3(0.95, 0.93, 0.88);

  gl_FragColor = vec4(mix(paper, ink, dot), 1.0);
}
```

### Rotate the dot grid 15°/45°/75° for CMYK
Real four-color print uses different screen angles per channel. For a more authentic effect, run this shader four times (C, M, Y, K) with different rotations and combine. Or just one channel at 15° for the modern minimal halftone look.

### Animate the dot size on hover
`u_dotSize` from 14 → 4 on hover with `power3.out` — gives a "zoom into the image" feel like a magnifying glass over print.

---

## 6. Volumetric light / god rays — cinematic atmosphere

**When**: cinematic, architectural, dramatic photography hero, fashion film.

Real volumetric lighting needs ray-marching through a participating medium. The cheap cinematic effect:

```glsl
// fragment shader applied as a post-pass over the page/hero
uniform vec2  u_lightPos;     // light source in 0..1 screen space
uniform sampler2D u_scene;    // the rendered scene
varying vec2 vUv;

#define SAMPLES 24
#define DENSITY 0.85
#define WEIGHT  0.18
#define DECAY   0.96
#define EXPOSURE 0.4

void main() {
  vec2 toLight = u_lightPos - vUv;
  vec2 step = toLight * (1.0 / float(SAMPLES)) * DENSITY;
  vec2 uv = vUv;
  float illumDecay = 1.0;
  vec3 col = texture2D(u_scene, uv).rgb;

  for (int i = 0; i < SAMPLES; i++) {
    uv += step;
    vec3 sample = texture2D(u_scene, uv).rgb;
    sample *= illumDecay * WEIGHT;
    col += sample;
    illumDecay *= DECAY;
  }

  gl_FragColor = vec4(col * EXPOSURE, 1.0);
}
```

This is the classic "radial blur from a point" / "Crepuscular rays" technique. Best applied to a **luminance-thresholded** version of the scene (only bright pixels contribute to god rays). Pair with a tone-mapping pass for grading.

---

## 7. Worley / Voronoi cells — organic geometric

**When**: biological, data-art, abstract organic, scientific aesthetic. Used by Hyperland, Resn for "cell tissue" hero scenes.

```glsl
// returns distance to nearest cell point + distance to second-nearest
// the difference is the "cell edge"
vec2 voronoi(vec2 p) {
  vec2 cell = floor(p);
  vec2 frac = fract(p);
  float d1 = 9.0, d2 = 9.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 offset = vec2(hash(cell + neighbor), hash(cell + neighbor + 17.3));
      offset = 0.5 + 0.5 * sin(u_time * 0.3 + 6.28 * offset);
      float d = length(neighbor + offset - frac);
      if (d < d1) { d2 = d1; d1 = d; }
      else if (d < d2) { d2 = d; }
    }
  }
  return vec2(d1, d2);
}

void main() {
  vec2 v = voronoi(vUv * 8.0);
  float edge = v.y - v.x;             // distance between two nearest cells = edge
  float cellInterior = 1.0 - smoothstep(0.0, 0.04, edge);
  float cellLine = smoothstep(0.0, 0.02, edge) * (1.0 - smoothstep(0.04, 0.08, edge));

  vec3 col = vec3(0.92, 0.90, 0.86);                // bone interior
  col = mix(col, vec3(0.18, 0.16, 0.14), cellLine); // ink edge

  gl_FragColor = vec4(col, 1.0);
}
```

Reads as honeycomb, tissue, foam, or stone, depending on palette and frequency. **Critical move**: animate the inner offsets (already done via `sin(u_time)`) — static voronoi looks like a 1995 CG demo.

---

## 8. ASCII / character rendering — retro-futurist tech

**When**: dev tools, hackathon brand, lo-fi-tech, terminal aesthetic, anything where "post-LinkedIn web" vibes work.

Convert any image/video/scene to ASCII characters in real time. The trick: a small atlas texture containing characters sorted by visual density (` `, `.`, `:`, `+`, `*`, `#`, `@`).

```glsl
uniform sampler2D u_texture;       // the source image
uniform sampler2D u_charAtlas;     // 1-row atlas of characters
uniform float u_charCount;         // e.g., 10 chars in the atlas
uniform float u_cellSize;          // e.g., 12.0 pixels per character cell
uniform vec2  u_resolution;        // canvas size in px
varying vec2 vUv;

void main() {
  vec2 px = vUv * u_resolution;
  vec2 cellOrigin = floor(px / u_cellSize) * u_cellSize;
  vec2 cellUV = cellOrigin / u_resolution;
  vec2 inCell = (px - cellOrigin) / u_cellSize;

  // luminance of the source at the cell
  vec3 src = texture2D(u_texture, cellUV + 0.5 / u_resolution * u_cellSize).rgb;
  float lum = dot(src, vec3(0.299, 0.587, 0.114));

  // map luminance to a character index in the atlas
  float charIdx = floor(lum * u_charCount);
  // sample the character glyph at this cell
  vec2 atlasUV = vec2((charIdx + inCell.x) / u_charCount, 1.0 - inCell.y);
  float glyph = texture2D(u_charAtlas, atlasUV).r;

  vec3 ink  = vec3(0.8, 1.0, 0.6);   // terminal phosphor green
  vec3 base = vec3(0.04, 0.05, 0.04);

  gl_FragColor = vec4(mix(base, ink, glyph), 1.0);
}
```

### The character atlas
Render once at startup with `<canvas>` and 2D context:
```js
const c = document.createElement('canvas');
c.width = 12 * 10; c.height = 12;
const ctx = c.getContext('2d');
ctx.fillStyle = 'white';
ctx.font = '12px "JetBrains Mono"';
const chars = ' .:+*=#@%&';   // sorted ascending by visual density
chars.split('').forEach((ch, i) => ctx.fillText(ch, i * 12 + 2, 10));
const tex = new THREE.CanvasTexture(c);
```

---

## When to use which (quick lookup)

| Brief mood | Recipe |
|---|---|
| Luxury / cosmetic / jewelry | 2 Iridescence |
| Spa / wellness / biophilic | 3 Caustics |
| Tech-futurist / music / gaming | 4 Aurora |
| Editorial / brutalist / zine | 5 Halftone |
| Cinematic / architectural | 6 Volumetric |
| Organic / scientific / data | 1 Curl noise particles, 7 Voronoi |
| Retro-tech / hackathon | 8 ASCII |
| Agency portfolio (Pole B) | 1 Curl particles or 2 Iridescence |
| Editorial (Pole A) | 5 Halftone (subtle), or skip shaders entirely |

**Discipline reminder**: one of these per site as the gesture, never two. If your hero is iridescence, your background is solid + grain — not a second shader.

---

## Performance budgets specific to these recipes

| Recipe | Cost | Mobile? |
|---|---|---|
| 1 Curl noise particles (50k) | High — WebGPU compute or FBO ping-pong | Yes with 10k |
| 2 Iridescence (mesh-applied) | Cheap (per-vertex normals + 1 trig) | Yes |
| 3 Caustics | Medium (Voronoi = 9 hash calls) | Yes with DPR 1 |
| 4 Aurora | Cheap (5-iter loop) | Yes |
| 5 Halftone | Cheap (1 texture sample/pixel) | Yes |
| 6 Volumetric (post-pass) | Medium (24 samples × scene fetch) | DPR 1 only |
| 7 Voronoi | Medium (9 hash calls/pixel) | Yes with DPR 1.5 |
| 8 ASCII | Cheap (2 texture samples/pixel) | Yes |

**Always test on a 2019 Mac mini or mid-range Windows laptop**, never on a Pro/M-series Mac. The flattering perf will hide problems users will hit.
