# GLSL Patterns — Shader Cookbook

Drop-in fragment shaders for the most common high-end effects. Every shader here is GLSL ES 3.00 compatible (works with WebGL2 / Three.js out of the box). Paste, wire uniforms, ship.

## Mental model

Fragment shaders run **once per pixel, every frame**. You output a color from inputs:
- `uv` — 0..1 coords across the quad
- `u_time` — seconds since start (drives animation)
- `u_resolution` — viewport in pixels (for aspect correction)
- `u_mouse` — mouse in 0..1 (drives interaction)
- `u_texture` — sampled image (for distortion effects)
- `u_scroll` — scroll progress or velocity (drives scroll-reactive shaders)

For a Three.js `ShaderMaterial`, declare uniforms in JS and reference in GLSL with `uniform <type> u_name;`.

## The toolbox — helper functions

Paste these at the top of any fragment shader. They're the building blocks.

```glsl
// hash / noise — the foundation of organic shaders
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// 2D simplex-style noise (cheap)
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// fractional brownian motion — layered noise, the soul of liquid/cloud effects
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

// smooth step remap
float remap(float v, float a, float b, float c, float d) {
  return c + (d - c) * smoothstep(a, b, v);
}

// rotate 2D
vec2 rot(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * p;
}

// palette — IQ's cosine palettes for instant pretty gradients
// usage: palette(t, vec3(0.5), vec3(0.5), vec3(1.0), vec3(0.0, 0.33, 0.67))
vec3 palette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return a + b * cos(6.28318 * (c * t + d));
}
```

## Recipe 1 — Liquid gradient hero

The "Stripe homepage" / "Linear hero" effect. Soft animated color blobs that shift like fluid. Single biggest "premium feel" you can add to a hero.

```glsl
// fragment shader
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
varying vec2 vUv;

// ... (paste helpers above)

void main() {
  vec2 uv = vUv;
  vec2 mouseInfluence = (u_mouse - 0.5) * 0.3;

  // domain-warp the UVs with fbm — produces flowing liquid motion
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;

  float t = u_time * 0.15;
  vec2 q = vec2(
    fbm(p + t + mouseInfluence),
    fbm(p + vec2(5.2, 1.3) - t)
  );
  vec2 r = vec2(
    fbm(p + 4.0 * q + vec2(1.7, 9.2) + t * 0.5),
    fbm(p + 4.0 * q + vec2(8.3, 2.8) - t * 0.5)
  );
  float f = fbm(p + 4.0 * r);

  // map noise to a tasteful palette — tweak these 4 vec3s to rebrand
  vec3 col = palette(
    f + length(r) * 0.5,
    vec3(0.5, 0.4, 0.5),
    vec3(0.5, 0.5, 0.5),
    vec3(1.0, 1.0, 1.0),
    vec3(0.0, 0.10, 0.20)
  );

  // film grain — critical for the "premium" feel, do not skip
  float grain = (hash(uv * u_resolution + u_time) - 0.5) * 0.08;
  col += grain;

  gl_FragColor = vec4(col, 1.0);
}
```

JS side:
```js
const material = new THREE.ShaderMaterial({
  uniforms: {
    u_time: { value: 0 },
    u_resolution: { value: new THREE.Vector2() },
    u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `,
  fragmentShader: /* paste above */,
});
```

**Tuning:**
- Change the 4 palette vec3s to rebrand. Use https://iquilezles.org/articles/palettes/ or http://dev.thi.ng/gradients/ for inspiration.
- Increase `t` multipliers (`0.15`, `0.5`) for faster motion. 0.05–0.2 is "luxurious"; >0.3 is "agitated."
- Increase fbm iteration count (5 → 7) for more detail at GPU cost.

## Recipe 2 — Image distortion on hover

Pixel-displace an image based on cursor proximity. Used on every Locomotive-style portfolio for project thumbnails.

```glsl
// fragment shader
uniform sampler2D u_texture;
uniform vec2 u_mouse;       // mouse in 0..1, relative to the image
uniform float u_hover;       // 0..1, animates in on hover
uniform float u_time;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 toMouse = uv - u_mouse;
  float dist = length(toMouse);

  // displacement falls off with distance from cursor
  float falloff = smoothstep(0.4, 0.0, dist) * u_hover;

  // ripple — sinusoidal wave outward from cursor
  float ripple = sin(dist * 25.0 - u_time * 4.0) * 0.02 * falloff;

  // RGB shift — chromatic aberration sells the "displaced" feeling
  vec2 dir = normalize(toMouse) * ripple;
  float r = texture2D(u_texture, uv + dir * 1.0).r;
  float g = texture2D(u_texture, uv + dir * 0.5).g;
  float b = texture2D(u_texture, uv).b;

  gl_FragColor = vec4(r, g, b, 1.0);
}
```

**JS pattern:**
```js
// animate u_hover with GSAP on mouseenter/leave
gsap.to(material.uniforms.u_hover, { value: 1, duration: 0.6, ease: 'power2.out' });
gsap.to(material.uniforms.u_hover, { value: 0, duration: 0.6, ease: 'power2.out' });

// update u_mouse on mousemove (normalized to image rect)
img.addEventListener('mousemove', e => {
  const rect = img.getBoundingClientRect();
  material.uniforms.u_mouse.value.set(
    (e.clientX - rect.left) / rect.width,
    1.0 - (e.clientY - rect.top) / rect.height
  );
});
```

## Recipe 3 — Image transition with displacement map

Used for hero image slideshows. Transition between two images via a noise displacement (looks like dissolving liquid). Industry-standard since Coverflow.

```glsl
uniform sampler2D u_textureA;
uniform sampler2D u_textureB;
uniform sampler2D u_displacement;  // any greyscale noise texture
uniform float u_progress;          // 0 to 1
uniform float u_intensity;         // 0.5 to 2.0
varying vec2 vUv;

void main() {
  vec4 disp = texture2D(u_displacement, vUv);
  vec2 distortedUV1 = vUv + disp.rg * u_progress * u_intensity;
  vec2 distortedUV2 = vUv - disp.rg * (1.0 - u_progress) * u_intensity;

  vec4 colA = texture2D(u_textureA, distortedUV1);
  vec4 colB = texture2D(u_textureB, distortedUV2);

  gl_FragColor = mix(colA, colB, u_progress);
}
```

Drive `u_progress` with GSAP on slide change. Use any cloud/perlin texture as `u_displacement` (search "displacement map" on free PBR sites).

## Recipe 4 — Animated gradient mesh (Stripe-style)

Pure CSS won't do this; shader needed. Three or four soft color "blobs" floating across a canvas, slowly mixing.

```glsl
uniform float u_time;
uniform vec2 u_resolution;

float blob(vec2 uv, vec2 center, float radius) {
  return smoothstep(radius, 0.0, length(uv - center));
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  uv.x *= u_resolution.x / u_resolution.y;

  float t = u_time * 0.3;

  // 4 blobs orbiting on Lissajous-ish paths
  vec2 c1 = vec2(0.5 + sin(t) * 0.3, 0.5 + cos(t * 0.7) * 0.3);
  vec2 c2 = vec2(0.5 + cos(t * 1.3) * 0.4, 0.5 + sin(t * 0.5) * 0.3);
  vec2 c3 = vec2(0.5 + sin(t * 0.9) * 0.3, 0.5 + cos(t * 1.1) * 0.4);
  vec2 c4 = vec2(0.5 + cos(t * 0.6) * 0.35, 0.5 + sin(t * 1.4) * 0.35);

  vec3 col = vec3(0.04, 0.04, 0.06); // dark base
  col += blob(uv, c1, 0.5) * vec3(0.4, 0.2, 0.9); // purple
  col += blob(uv, c2, 0.4) * vec3(0.9, 0.3, 0.5); // pink
  col += blob(uv, c3, 0.45) * vec3(0.2, 0.5, 0.9); // blue
  col += blob(uv, c4, 0.4) * vec3(0.9, 0.5, 0.2);  // orange

  // grain
  col += (fract(sin(dot(uv * u_resolution, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.05;

  gl_FragColor = vec4(col, 1.0);
}
```

## Recipe 5 — Scroll-reactive RGB shift / glitch

Triggers chromatic aberration when scroll velocity is high. Sells the "fast" / "raw" aesthetic.

```glsl
uniform sampler2D u_texture;
uniform float u_scrollVelocity;  // pass from Lenis: lenis.velocity / 50.0
varying vec2 vUv;

void main() {
  float v = clamp(u_scrollVelocity, -1.0, 1.0);
  float shift = v * 0.02;

  float r = texture2D(u_texture, vUv + vec2(shift, 0.0)).r;
  float g = texture2D(u_texture, vUv).g;
  float b = texture2D(u_texture, vUv - vec2(shift, 0.0)).b;

  gl_FragColor = vec4(r, g, b, 1.0);
}
```

JS: `material.uniforms.u_scrollVelocity.value = lenis.velocity / 50;` inside the RAF loop.

## Recipe 6 — Raymarched abstract scene (advanced)

For when you need a fully 3D shader background (no mesh, all math). This is what makes shadertoy demos look like art.

```glsl
uniform float u_time;
uniform vec2 u_resolution;

// signed distance functions
float sdSphere(vec3 p, float r) { return length(p) - r; }
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

// smooth union — blends two SDFs like metaballs
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float map(vec3 p) {
  float t = u_time * 0.5;
  float s1 = sdSphere(p - vec3(sin(t), cos(t), 0.0), 0.6);
  float s2 = sdSphere(p - vec3(-sin(t * 1.3), 0.0, cos(t)), 0.5);
  float s3 = sdSphere(p - vec3(0.0, sin(t * 0.7) * 1.2, 0.0), 0.4);
  return smin(smin(s1, s2, 0.5), s3, 0.5);
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.001, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution) / u_resolution.y;

  vec3 ro = vec3(0.0, 0.0, 3.0);          // ray origin (camera)
  vec3 rd = normalize(vec3(uv, -1.5));    // ray direction

  // march
  float t = 0.0;
  for (int i = 0; i < 64; i++) {
    vec3 p = ro + rd * t;
    float d = map(p);
    if (d < 0.001 || t > 20.0) break;
    t += d;
  }

  vec3 col = vec3(0.05);
  if (t < 20.0) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 lightDir = normalize(vec3(1.0, 1.0, 1.0));
    float diff = max(dot(n, lightDir), 0.0);
    float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 2.0);

    col = palette(
      diff + fresnel * 0.5,
      vec3(0.5, 0.4, 0.6),
      vec3(0.5, 0.5, 0.5),
      vec3(1.0),
      vec3(0.0, 0.33, 0.67)
    );
  }

  gl_FragColor = vec4(col, 1.0);
}
```

## Recipe 7 — Liquid Glass lensing (Apple-WWDC25 vocabulary)

Apple's Liquid Glass UI uses real-time refraction through a translucent surface. The CSS approximation in [design-trends-2026.md](design-trends-2026.md#css-approximation-recipe) covers 80% of needs. For the **true lensing effect** — where the panel actually warps content behind it — you need a fragment shader sampling a backdrop texture.

The architecture:
1. Capture what's behind the glass panel to a `<canvas>` texture (via `html2canvas`, or by rendering the page itself in WebGL)
2. Render the glass quad with a fragment shader that samples the backdrop with a curvature-driven displacement
3. Add specular highlights driven by mouse position

```glsl
#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_backdrop;     // page content behind the glass
uniform vec2 u_resolution;        // panel size
uniform vec2 u_mouse;             // 0..1 within the panel
uniform float u_radius;           // corner radius in pixels
uniform float u_thickness;        // 0..1 — how "thick" the glass reads
uniform float u_tint;             // 0..1 — frosted (0) → clear (1)

// signed distance to a rounded rect — for edge detection & curvature
float sdRoundedBox(vec2 p, vec2 size, float r) {
  vec2 q = abs(p) - size + vec2(r);
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

void main() {
  vec2 uv = v_uv;
  vec2 px = uv * u_resolution;
  vec2 center = u_resolution * 0.5;

  // distance to nearest edge in normalized terms
  float d = sdRoundedBox(px - center, u_resolution * 0.5, u_radius);

  // curvature factor: peaks near the edge, zero in the center.
  // This is what creates "lensing" — light bends most where glass curves.
  float curveDist = abs(d) / max(u_resolution.x, u_resolution.y);
  float curvature = smoothstep(0.0, 0.06, 0.06 - curveDist);

  // gradient of d gives the inward normal — direction we displace toward
  vec2 e = vec2(1.0, 0.0) / u_resolution;
  float dx = sdRoundedBox(px + e.xy * 2.0 - center, u_resolution * 0.5, u_radius)
           - sdRoundedBox(px - e.xy * 2.0 - center, u_resolution * 0.5, u_radius);
  float dy = sdRoundedBox(px + e.yx * 2.0 - center, u_resolution * 0.5, u_radius)
           - sdRoundedBox(px - e.yx * 2.0 - center, u_resolution * 0.5, u_radius);
  vec2 normal = normalize(vec2(dx, dy) + 1e-5);

  // displace UV sampling — magnitude scales with thickness and curvature
  vec2 dispUV = uv + normal * curvature * u_thickness * 0.06;

  // sample backdrop with chromatic dispersion (each channel slightly offset)
  // this is what gives glass its "real glass" cue vs flat translucency
  float r = texture(u_backdrop, dispUV + normal * 0.003).r;
  float g = texture(u_backdrop, dispUV).g;
  float b = texture(u_backdrop, dispUV - normal * 0.003).b;
  vec3 refr = vec3(r, g, b);

  // base tint: clear (sample more) → frosted (blur via mip + neutral white)
  vec3 base = mix(vec3(1.0), refr, u_tint);

  // specular highlight from mouse position — the "lit edge" effect
  vec2 mPx = u_mouse * u_resolution;
  float mDist = length(px - mPx);
  float spec = exp(-mDist / 80.0) * 0.35;

  // edge brightening — the white rim Apple uses to define glass borders
  float edge = smoothstep(2.0, 0.5, abs(d));

  vec3 col = base + vec3(spec) + edge * vec3(1.0) * 0.5;

  // mask outside the rounded rect
  float alpha = smoothstep(0.5, -0.5, d);
  outColor = vec4(col, alpha);
}
```

**Wiring it up** (R3F sketch):
```jsx
function GlassPanel({ children }) {
  const backdrop = useFBO();             // render scene below into texture
  useFrame(({ gl, scene, camera }) => {
    gl.setRenderTarget(backdrop);
    gl.render(scene, camera);
    gl.setRenderTarget(null);
  });
  return (
    <mesh>
      <planeGeometry args={[panelW, panelH]} />
      <shaderMaterial
        uniforms={{
          u_backdrop: { value: backdrop.texture },
          u_resolution: { value: [panelW, panelH] },
          u_mouse: { value: mouseUV },
          u_radius: { value: 20 },
          u_thickness: { value: 0.6 },
          u_tint: { value: 0.85 },
        }}
        fragmentShader={liquidGlassFS}
        transparent
      />
    </mesh>
  );
}
```

**For non-WebGL contexts** — the html2canvas approach:
```js
// snapshot the section behind the glass to a real img/canvas, then
// run the shader on a fullscreen <canvas> overlay positioned over the panel.
// Refresh the snapshot on scroll / resize / content change.
import html2canvas from 'html2canvas';
const snap = await html2canvas(document.querySelector('.behind-glass'));
// use snap as the u_backdrop texture
```

**Performance**: One full lensing shader at 600×400px is cheap (~250K pixels). Multiple panels: each needs its own backdrop snapshot — gets expensive fast. Apple-native handles this via compositor magic the browser doesn't expose; on the web, **limit to one or two glass panels per viewport.**

**The cheap escape hatch.** If real lensing is too expensive for the brief, the [CSS recipe in design-trends-2026.md](design-trends-2026.md#css-approximation-recipe) (backdrop-filter + inset highlight + mouse-driven radial gradient) reads as ~85% as premium at ~5% of the cost. Use the CSS version unless lensing is the hero gesture.

---

## Performance budget for shaders

- **Fragment cost** is per-pixel. At 1920×1080 = ~2M pixels @ 60fps = 124M shader invocations/sec. Every `for` loop iteration multiplies.
- **fbm with 5 octaves** is the practical ceiling for full-screen shaders at 60fps on mid-range GPUs. Drop to 4 octaves for one of the cheapest 20% speedups; the missing high frequency is invisible after domain warp.
- **DPR is the single biggest perf knob.** A heavily-warped liquid shader has no sharp edges or text, so DPR=1 looks indistinguishable from DPR=2 but runs 4× faster. Cap aggressively: `gl: { dpr: [1, 1.5] }` in R3F or `Math.min(devicePixelRatio, 1.5)` in raw WebGL. Only bump higher when profiling confirms headroom.
- **Skip sqrt where possible.** Distance falloff comparisons can use squared distance: `dot(v, v)` instead of `length(v)`. Adjust the smoothstep bounds accordingly (`smoothstep(r*r, 0.0, d2)` instead of `smoothstep(r, 0.0, d)`). Saves one sqrt per iteration per pixel; matters in loops.
- **Raymarching with 64 steps** at full-screen will tank on integrated GPUs. Render at 0.5× resolution and upsample, or limit to part of the screen.
- **Render to half-res offscreen buffer**, then upsample with `THREE.WebGLRenderTarget` for any expensive shader on backgrounds.
- **`#define`** scene complexity at compile time when possible — branch prediction in shaders is weak.
- **Always test on a real mid-range Windows laptop** (Intel UHD or similar). Mac GPUs flatter you.

## Anti-pattern: time-accumulation in stateless fragment shaders

**The footgun.** It's tempting to write `streamP = p - flowVec * u_time * k;` to make a noise pattern translate over time, simulating "advection." This **looks** like the math for accumulated displacement, but it isn't — a fragment shader has no memory between frames.

What actually happens: at frame N, the sample point is offset by `flowVec_N × u_time_N × k`. At frame N+1, flowVec changes by ΔflowVec (because a trail aged out, a new one deposited, a velocity damped). The sample point now jumps by `ΔflowVec × u_time × k` — *amplified by the elapsed runtime*. After 30 seconds of runtime, even a 0.01 fluctuation in flowVec produces a 0.3-unit sample-point jump per frame. Visible jitter that gets worse the longer the user stays on the page.

**The fix:** never multiply a per-frame-varying quantity by `u_time`. Use **bounded directional phase** instead:
```glsl
// BAD — sample point shift grows with elapsed time, jitters when flowVec changes
vec2 streamP = p - advect * u_time * 0.35;

// GOOD — directional gradient of "time" across the field, bounded by dot product
float flowLean = dot(p, advect) * 2.0;
float localBoost = localStir * 0.7;  // also bounded — proportional to influence, not time
float t = u_time * 0.14 + flowLean + localBoost;
```
The `flowLean` term creates a *gradient* of time across the screen: pixels in the flow direction see noise sampled at a slightly later moment, pixels opposite see earlier. The visual effect reads as "pattern streaming along the flow" — without any accumulation, no jitter.

**When you truly need accumulated advection** (Lagrangian flow, fluid sims, persistent paint trails), you must do it with a **ping-pong FBO**: render the displacement field to one texture, sample from the other, swap each frame. This is a different architecture — see Three.js's `THREE.WebGLRenderTarget` + `useFBO` (drei) for the React pattern. Don't attempt it in a single-pass `ShaderMaterial`.

## Going deeper

Resources for when this cookbook isn't enough:
- **The Book of Shaders** — https://thebookofshaders.com (foundations)
- **Inigo Quilez articles** — https://iquilezles.org/articles/ (SDF, palettes, raymarching — the bible)
- **Shadertoy** — https://shadertoy.com (search "fbm", "raymarch", "fluid" for examples to adapt)
- **GLSL Sandbox** — https://glslsandbox.com (older, simpler examples)
- **The Art of Code** YouTube channel — best video tutorials for shader fundamentals

Always credit when porting Shadertoy shaders. Most are MIT/CC-BY.
