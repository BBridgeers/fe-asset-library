# Complete Advanced WebGL Mini Asset Library

A complete advanced WebGL/ThreeJS/GLSL asset library extracted from a creative front-end development resource site. Contains full source code for a production WebGL engine, shader techniques, physics simulations, postprocessing effects, and interactive demos.

## Contents

### source-map-extracted/ (73 files)
Complete pre-minified source code extracted from an exposed production source map. This is the full site engine:

- **OGL WebGL Engine** — Complete library (math, core, extras, GPGPU, DracoLoader, Raycast, Polyline, Skin, GLTFAnimation)
- **Custom Components** — BlackHoleText (GPGPU text dissolve, 18KB), LineSplit (text animation), TextureDebug, MobileMenu
- **GSAP Integration** — gsap-core, CSSPlugin
- **Page System** — Home, Render, IssueList, Issue, About, EmailCourse, Quiz pages with Taxi router
- **Render Renderers** — Per-page WebGL scene initialization (render, home, issue, issueList, quiz, about, emailCourse)
- **Transitions** — Fade, renderToRender (10KB GSAP transition with word-splitting and palette morphing)
- **Plugins** — Cursor (custom cursor system), Mouse, PaletteChanger (8-palette runtime switching), ScreenShake, GlobalResize, Mailchimp, Events
- **Utils** — OGL helpers, basicProgram (shader program wrapper), frame buffer cleanup
- **Store** — Global state management (viewport, GL context, DOM refs, device detection)

### code-blocks/ (35 files)
Extracted GLSL shaders and JS snippets from tutorial articles:

| Technique | Files | What It Does |
|-----------|-------|-------------|
| ASCII Rendering | 3 | Glyph grid packing, character-based rendering pipeline |
| Dithering | 4 | 8x8 Bayer matrix dithering, redraw trail effects |
| Generative Line Shaders | 5 | Noise-based line generation, triangle UV, smoothstep compositing |
| Image Frame Transitions | 4 | Cubic bezier vertex displacement, centroid-based morphing |
| Cloth Physics | 3 | Spring/damping/friction systems, mouse interaction |
| Physics Constraints | 2 | CANNON.js DistanceConstraint chains |
| Fake Intersection | 2 | Depth-based wall fading, texture accumulation |
| Color Management | 5 | sRGB encoding, color spaces, cosine palette generators |
| Matcaps | 1 | Matcap material demo |
| Line Rendering | 1 | MeshLine automation |
| Rocks Demo | 1 | Circular noise displacement |
| Sphere Physics | 3 | CANNON.js rigid body, mouse-following spheres |

### issue-pages/ (48 files)
Full HTML of all tutorial/issue articles covering: ASCII rendering, dithering, trail effects, cloth simulation, physics constraints, rigid-body physics, image transitions, vertex buffer animations, generative shaders, color palettes, postprocessing, fake intersection, light/shadow, tone mapping, color management, color spaces, intro animations, line rendering, infinite image galleries, wireframes, matcaps, cel/toon shading, loops, fragment shader art, GLSL dithering, scrolling animations, postprocessing, galleries/sliders, glass/refraction, vertex displacement, circles/spheres, grid tiles, ripples/waves, points/lines, gradients, particle systems.

### render-pages/ (33 files)
Full HTML of all 33 live WebGL demo pages. Each contains a canvas element that initializes a WebGL scene via the bundled engine.

### github-references/all-links.txt (18 unique repos)
Referenced open-source libraries:
- nidorx/matcaps — matcap texture library
- hughsk/glsl-dither — GLSL dithering functions
- hughsk/matcap — matcap shader utilities
- kigiri/ascii-engine — ASCII rendering engine
- spite/THREE.MeshLine — mesh-based line rendering
- spite/looper — painted.js line rendering
- rreusser/glsl-solid-wireframe — wireframe shader
- rreusser/regl-gpu-lines — GPU line rendering
- zadvorsky/three.bas — vertex buffer animation system
- tobspr/GLSL-Color-Spaces — GLSL color space conversions
- glslify/glsl-gamma — gamma correction
- pmndrs/env — environment maps
- mrdoob/three.js (LineMaterial, LineGeometry)

### palettes.json (8 palettes)
Complete color palette system with runtime switching: black, pink, aquamarine, blue, darkblue, grey, white, orange. Each palette includes BG, BGLight, text, inactive, highlight, highlightHover, accentPalette.

### renderData.json (33 entries)
Mapping of all 33 render demos with index, title, description, URL, prev/next navigation.

### index.js.map (924KB)
Raw production source map. Contains all 93 source files (73 own + 20 node_modules) with full pre-minified source code.

## Extraction Method

Source map extraction via exposed `.map` endpoint — returns HTTP 200 with complete pre-minified source code for the entire production site. All custom code, OGL engine, GSAP, shaders, and component architecture extracted directly. Tutorial code blocks parsed from article HTML. Render demo pages captured as static HTML.

## Key Techniques Available

- GPGPU text dissolution (BlackHoleText — 18KB component)
- Runtime palette switching with GSAP color tweening
- Taxi router with custom page transitions (word-split reveal animations)
- Custom cursor system with multi-state interactions
- Screen shake physics on text break/restore events
- OGL-based WebGL rendering (lighter than Three.js, custom Draco loader)
- Cloth simulation with mouse interaction
- Rigid-body physics with constraint chains
- ASCII rendering pipeline (glyph packing + grid UV)
- Bayer dithering with animated redraw trails
- Generative line shaders with noise displacement
- Image transition with cubic bezier vertex morphing
- Cosine-based color palette generation in GLSL