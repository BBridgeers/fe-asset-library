# WebGL & Three.js Patterns

When the site needs 3D — a hero scene, a product viewer, a particle field, a scroll-driven sequence. Default to **React Three Fiber (R3F)** + **drei** unless the user is on vanilla JS.

## Project setup (R3F)

```bash
npm i three @react-three/fiber @react-three/drei @react-three/postprocessing leva
npm i -D @types/three
```

Minimal scene:

```jsx
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}                       // cap pixel ratio
    >
      <Environment preset="studio" />    {/* free PBR lighting */}
      <mesh>
        <icosahedronGeometry args={[1, 4]} />
        <meshStandardMaterial color="#fff" roughness={0.2} metalness={0.8} />
      </mesh>
      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}
```

## Lighting — the difference between "render" and "image"

The single biggest tell of an amateur Three.js scene is bad lighting (one directional light, flat). Premium scenes use:

### HDRI environments (preferred for product/object scenes)
```jsx
<Environment files="/hdr/studio.hdr" background blur={0.4} />
// or use drei's free presets:
<Environment preset="studio" />  // also: city, dawn, forest, lobby, night, park, sunset, warehouse, apartment
```

Sources for HDRIs (CC0): **Poly Haven** (https://polyhaven.com/hdris) is the standard. Download 2K equirectangular, convert to KTX2 for production.

### Three-point lighting (for stylized scenes)
```jsx
<ambientLight intensity={0.3} />
<directionalLight position={[5, 5, 5]} intensity={1.0} castShadow />
<directionalLight position={[-5, 3, -3]} intensity={0.4} color="#88aaff" /> {/* rim */}
<pointLight position={[0, 0, 5]} intensity={0.3} color="#ffcc88" />          {/* fill */}
```

### Soft shadows
```jsx
import { SoftShadows, AccumulativeShadows, RandomizedLight } from '@react-three/drei';

<SoftShadows samples={16} size={20} />
// or for static scenes, baked accumulated shadows (way better quality):
<AccumulativeShadows temporal frames={100} alphaTest={0.85}>
  <RandomizedLight amount={8} radius={5} position={[5, 8, 5]} />
</AccumulativeShadows>
```

## Materials that look expensive

### MeshPhysicalMaterial — for glass, ceramic, car paint
```jsx
<meshPhysicalMaterial
  color="#fff"
  roughness={0.1}
  metalness={0}
  transmission={0.9}      // glass-like transparency
  thickness={0.5}
  ior={1.5}
  clearcoat={1}
  clearcoatRoughness={0.1}
  envMapIntensity={1.5}
/>
```

### MeshTransmissionMaterial (drei) — for proper glass with refraction
```jsx
import { MeshTransmissionMaterial } from '@react-three/drei';

<mesh>
  <torusKnotGeometry args={[1, 0.3, 200, 32]} />
  <MeshTransmissionMaterial
    samples={6}
    thickness={0.5}
    chromaticAberration={0.04}
    distortion={0.3}
    distortionScale={0.5}
    temporalDistortion={0.1}
    background={new THREE.Color('#000')}
  />
</mesh>
```

This material alone elevates almost any scene. Use it on the hero object.

### Custom shader materials
```jsx
import { shaderMaterial } from '@react-three/drei';
import { extend, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const MyShaderMaterial = shaderMaterial(
  { uTime: 0, uColor: new THREE.Color('#ff0080') },
  /* vertex */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  /* fragment */ `
    uniform float uTime;
    uniform vec3 uColor;
    varying vec2 vUv;
    void main() {
      vec3 col = uColor * (0.5 + 0.5 * sin(vUv.x * 10.0 + uTime));
      gl_FragColor = vec4(col, 1.0);
    }
  `
);
extend({ MyShaderMaterial });

function Mesh() {
  const ref = useRef();
  useFrame((_, dt) => (ref.current.uTime += dt));
  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <myShaderMaterial ref={ref} />
    </mesh>
  );
}
```

## Post-processing — the cherry on top

```bash
npm i @react-three/postprocessing
```

```jsx
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette, DepthOfField } from '@react-three/postprocessing';

<EffectComposer>
  <Bloom intensity={0.4} luminanceThreshold={0.9} luminanceSmoothing={0.5} mipmapBlur />
  <ChromaticAberration offset={[0.0005, 0.0005]} />
  <Noise opacity={0.04} />
  <Vignette eskil={false} offset={0.1} darkness={0.6} />
</EffectComposer>
```

**Use sparingly.** Bloom + grain alone covers 80% of cases. Layering 5+ effects produces muddy renders, not premium ones.

## Asset pipeline

### GLTF / GLB models
```bash
# Convert FBX/OBJ/etc to GLB
npx @gltf-transform/cli copy in.fbx out.glb

# Compress geometry with Draco + textures with KTX2
npx @gltf-transform/cli optimize in.glb out.glb --texture-compress webp

# Generate R3F component
npx gltfjsx model.glb -t -T   # -t = TypeScript, -T = transform to baked
```

Usage:
```jsx
import { useGLTF } from '@react-three/drei';

function Model() {
  const { nodes, materials } = useGLTF('/model.glb');
  return <primitive object={nodes.Scene} />;
}
useGLTF.preload('/model.glb');
```

### Texture loading
```jsx
import { useTexture, useKTX2 } from '@react-three/drei';
const texture = useTexture('/img.jpg');
const ktx = useKTX2('/img.ktx2');  // way smaller, GPU-native
```

Always set `texture.colorSpace = THREE.SRGBColorSpace` for color textures.

## Scroll-driven 3D scenes (the Apple aesthetic)

The pattern: camera or object animates as the user scrolls. Used by Apple product pages, every car configurator.

### With drei's ScrollControls
```jsx
import { ScrollControls, Scroll, useScroll } from '@react-three/drei';

function App() {
  return (
    <Canvas>
      <ScrollControls pages={3} damping={0.3}>
        <Scene />
        <Scroll html>
          <h1 style={{ position: 'absolute', top: '50vh' }}>Section 1</h1>
          <h1 style={{ position: 'absolute', top: '150vh' }}>Section 2</h1>
        </Scroll>
      </ScrollControls>
    </Canvas>
  );
}

function Scene() {
  const scroll = useScroll();
  const ref = useRef();
  useFrame(() => {
    // scroll.offset is 0..1 across all pages
    ref.current.rotation.y = scroll.offset * Math.PI * 2;
    ref.current.position.y = -scroll.offset * 5;
  });
  return <mesh ref={ref}>{/* ... */}</mesh>;
}
```

### With Lenis + GSAP ScrollTrigger (preferred if rest of page also uses Lenis)
```jsx
useFrame((state, dt) => {
  const target = scrollProgressRef.current; // updated by ScrollTrigger
  state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 5 - target * 3, 0.1);
});
```

## Particle systems that don't look like 2015

Three's `Points` with default `PointsMaterial` looks dated. Use:

### Shader-driven particles (best quality)
- Compute positions in a vertex shader from instance attributes
- Use `THREE.InstancedBufferGeometry` for >10k particles
- Sample a texture for soft round shapes, not square pixels

### drei `Sparkles` (quick + tasteful)
```jsx
import { Sparkles } from '@react-three/drei';
<Sparkles count={100} scale={6} size={3} speed={0.4} color="#ffd" />
```

### maath / drei utilities
```jsx
import { random } from 'maath';
const positions = random.inSphere(new Float32Array(2000 * 3), { radius: 2 });
```

## Performance — non-negotiable for high-end

- **DPR cap**: `dpr={[1, 2]}` on `<Canvas>`. Retina is fine, 3x DPR phones tank performance.
- **`gl={{ antialias: true, powerPreference: 'high-performance' }}`** on `<Canvas>`.
- **Reuse geometries and materials** — define once outside the component, not per-render.
- **`frameloop="demand"`** for static scenes — only renders when state changes.
- **Use `<Suspense>` boundaries** around `useGLTF` and `useTexture` for graceful loading.
- **drei `<Preload all />`** to pre-warm GPU.
- **Drop to 30fps fallback** on lower-end devices: `useThree(state => state.gl).setAnimationLoop(...)` with frame skipping.
- **Profile with the React DevTools R3F panel** and Chrome's `?perf` query to see frame timing.

## Mobile considerations

- Test on actual phones, not Chrome devtools mobile mode (which lies about GPU).
- Drop polycount aggressively for mobile (load lower LOD models).
- Disable post-processing on mobile unless tested — bloom and DOF are GPU-expensive.
- Consider replacing 3D scenes with pre-rendered video on `(max-width: 768px)` if perf doesn't hold.

## Common rookie mistakes to avoid

1. **Default cube/sphere demo** in production — replace with something custom even if simple
2. **No environment map** — your PBR materials need one to look correct
3. **`color="white"` literal strings** — use `new THREE.Color()` or hex, and set `gl.outputColorSpace = THREE.SRGBColorSpace`
4. **Loading huge models with `useLoader`** instead of preloading and caching
5. **`scale` on a `Canvas` itself** for "responsive" — use `camera` adjustments instead
6. **Forgetting to dispose** geometries/materials/textures on unmount (memory leak)
7. **OrbitControls on a hero scene** — disable rotation; let the design dictate the framing

## When to NOT use Three.js

If the effect is purely 2D (animated gradient, fluid shader, image distortion), use **OGL** instead — 10× smaller bundle, same shader power, less ceremony.

```bash
npm i ogl
```

OGL examples: https://oframe.github.io/ogl/examples/
