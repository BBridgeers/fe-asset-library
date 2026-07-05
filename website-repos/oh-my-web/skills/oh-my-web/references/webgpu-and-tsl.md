# WebGPU + TSL — when to upgrade from WebGL2

Three.js r171 (September 2025) shipped a **production-ready** `WebGPURenderer` with automatic WebGL2 fallback. WebGPU reached real cross-browser coverage in late 2025 (Chrome 113+, Edge, Firefox 141+ on Windows / 145+ on Apple Silicon, Safari 26 on macOS Tahoe / iOS 26). The honest 2026 stance:

- **WebGL2 is still the safe default** for sites that need maximum coverage and don't need WebGPU's headline features.
- **WebGPU is now the right default for shader-heavy and compute-heavy hero work** — particle systems with >10k entities, ML inference in the browser, complex post-processing chains, physics simulation, raymarching. The 2–3× perf headroom is real on benchmarks, and the WebGL2 fallback is one line.
- **TSL (Three Shading Language) — Three.js's node-based material system — is the right way to write materials in 2026**, regardless of which renderer you ship with. Same TSL graph compiles to WGSL on WebGPU and GLSL on WebGL2.

This file is the practical migration path.

---

## When WebGPU is the right call

| Use case | Renderer |
|---|---|
| Standard 3D hero scene (PBR materials, env map, a few lights) | WebGL2 — no benefit from WebGPU |
| Custom fragment shader hero (fbm noise, fluid sim, basic distortion) | WebGL2 — TSL ports both ways |
| **Particle system with 10k–100k entities** | **WebGPU** — compute shader pipeline |
| **ML in the browser** (visual style transfer, text-to-image preview, on-device LLM) | **WebGPU** required — 3–4× token throughput |
| **GPU-accelerated physics** (cloth, fluids, soft bodies, broad-phase collision) | **WebGPU** — compute |
| **Complex post-processing chain** (bloom + DoF + SSAO + chromatic aberration + film grain) | **WebGPU** — fewer texture binds, MRT support |
| **Raymarching / SDF hero scene** | **WebGPU** — comfortable register budget |
| Awwwards SOTD-style "small WebGL planet" (Messenger by abeto) | Either; WebGPU if you need physics + lighting both |

If you're not in the WebGPU column, **ship WebGL2** and skip the migration cost.

---

## The minimal WebGPU setup with WebGL2 fallback

```js
import * as THREE from 'three/webgpu';   // r171+ unified entry point
import { WebGPURenderer } from 'three/webgpu';

const renderer = new WebGPURenderer({
  canvas,
  antialias: true,
  forceWebGL: false,        // set true to test the fallback path
});
await renderer.init();      // async — must await
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
```

That's it. No feature detection, no second code path. If WebGPU isn't available, the renderer transparently uses WebGL2 with the same TSL graphs compiled to GLSL.

### React Three Fiber

R3F supports WebGPU via the `gl` prop on `<Canvas>`:

```jsx
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three/webgpu';

<Canvas
  gl={async (canvas) => {
    const renderer = new THREE.WebGPURenderer({ canvas, antialias: true });
    await renderer.init();
    return renderer;
  }}
>
  {/* scene */}
</Canvas>
```

### Vite config note

Three's WebGPU build is ESM-only. If you're on a stale Vite config (commonJS-leaning), set `optimizeDeps.exclude: ['three/webgpu']` to skip pre-bundling.

---

## TSL — write once, run on both backends

TSL is Three's node-based shader DSL. You compose materials from typed JavaScript nodes; Three compiles to **WGSL on WebGPU and GLSL on WebGL2**. The same graph runs on both.

### Simple fbm gradient — TSL version

```js
import {
  MeshBasicNodeMaterial,
  uv, time, vec3, mix, dot, sin, cos, float,
  mx_fractal_noise_float,
} from 'three/tsl';

const material = new MeshBasicNodeMaterial();

const t = time.mul(0.15);
const p = uv().mul(3).add(vec3(t, t.mul(0.7), 0));

// fbm via the built-in MaterialX noise node
const n = mx_fractal_noise_float(p, float(4), float(2.0), float(0.5));

// two-color gradient mixed by noise
const cool = vec3(0.10, 0.16, 0.32);    // midnight blue
const warm = vec3(0.93, 0.49, 0.22);    // amber
material.colorNode = mix(cool, warm, n.mul(0.5).add(0.5));
```

The equivalent GLSL would be ~30 lines including uniforms boilerplate. TSL nodes are typed (catch type errors at JS time, not GPU compile time), composable, and ship to both backends.

### Recommended TSL patterns

**1. Noise / displacement** — use `mx_fractal_noise_float`, `mx_worley_noise_float`, `mx_perlin_noise_*`. MaterialX-derived, high-quality, free.

**2. Custom vertex displacement:**
```js
import { positionLocal, time, vec3 } from 'three/tsl';
material.positionNode = positionLocal.add(
  vec3(0, mx_fractal_noise_float(positionLocal.add(time.mul(0.3)), 3).mul(0.4), 0)
);
```

**3. Glass refraction via TSL** (the Liquid Glass Tier 3 — see [liquid-glass-implementation.md](liquid-glass-implementation.md)):
```js
import { texture, uv, vec2, vec3, dot, length } from 'three/tsl';
const fromCenter = uv().sub(vec2(0.5));
const edge = length(fromCenter);
const ca = float(0.004);  // chromatic aberration
const r = texture(pageSnapshotMap, uv().add(vec2(ca, 0))).r;
const g = texture(pageSnapshotMap, uv()).g;
const b = texture(pageSnapshotMap, uv().sub(vec2(ca, 0))).b;
material.colorNode = vec3(r, g, b);
```

---

## Compute shaders — the WebGPU exclusive

This is the headline feature. WebGL has *no* compute shader access; WebGPU does. The pattern:

```js
import { Fn, instanceIndex, instancedArray, vec3, float } from 'three/tsl';

// allocate GPU-side storage for 50,000 particles
// (instancedArray is the canonical TSL API as of r171; the older `attributeArray` name
// no longer resolves on current Three.js builds.)
const positions  = instancedArray(50_000, 'vec3');
const velocities = instancedArray(50_000, 'vec3');

// compute kernel — runs once per particle per frame, on the GPU, in parallel
const updateParticles = Fn(() => {
  const i = instanceIndex;
  const p = positions.element(i);
  const v = velocities.element(i);

  // simple field: orbit + drag
  v.assign(v.add(vec3(0, -0.001, 0)));         // gravity
  p.assign(p.add(v));

  // wrap to box
  // ... clamp / reflect logic
});

// run the kernel
renderer.computeAsync(updateParticles().compute(50_000));
```

Each frame the GPU updates all 50k particles in parallel, then the render pass draws them. The same load on WebGL2 would require ping-pong textures and orders-of-magnitude more JS.

**Practical use cases for compute on the web:**
- Particle hero (snow, embers, dust, fluid simulation) at 30–100k entities
- Cloth or soft-body for a hero garment / drape
- ML inference (TensorFlow.js, Transformers.js with WebGPU backend) — 3–4× faster than CPU
- Sorting / spatial hashing for crowd or collision systems

---

## Migration checklist (from WebGL2 to WebGPU)

Steps when porting an existing site:

1. **Upgrade Three to r171+** and switch the import from `'three'` to `'three/webgpu'` (note: existing `'three'` import keeps the WebGL renderer; the WebGPU build is sibling).
2. **Switch renderer** from `WebGLRenderer` → `WebGPURenderer` + `await renderer.init()`.
3. **Replace custom `ShaderMaterial` with TSL `*NodeMaterial`** for any custom shader. Hand-written GLSL still works (auto-translated) but TSL is more maintainable.
4. **Test on Firefox + Safari** — WebGPU is younger; bugs are still being found. Always ship with `forceWebGL` available as a query param so users can fall back.
5. **Profile.** WebGPU isn't faster for every workload; it's faster for shader-heavy and compute. Verify the case before declaring the migration worth it.

---

## When not to upgrade

- The site uses **R3F + drei** with only standard PBR materials → no benefit, stick with WebGL2.
- You're shipping to **older mobile (>2 years)** where WebGPU may not be available → fallback means you maintain both anyway.
- The brief is **a single shader hero**, not a system → write GLSL or simple TSL, ship WebGL2.
- The site needs **OffscreenCanvas with WebGL** in a Worker → WebGPU on workers is supported but less battle-tested.

**The honest take:** WebGPU is the future, but for 95% of "high-end web" briefs in 2026, WebGL2 still ships faster, is more battle-tested, and looks identical. Use WebGPU when the brief demands compute or extreme shader complexity. Don't migrate for migration's sake.
