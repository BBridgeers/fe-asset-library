# OffscreenCanvas.com — Full Asset Extraction

**Source:** https://offscreencanvas.com
**Author:** Daniel Velasquez (@anemolo)
**Extracted:** 2026-07-24
**Method:** Red-team recon — source map extraction + HTML scraping + code block parsing

## What This Contains

### source-map-extracted/ (73 files)
Complete pre-minified source code extracted from the exposed `index.js.map` source map at `https://offscreencanvas.com/index.js.map`. This includes:
- **OGL engine** — full WebGL library (math, core, extras) bundled into the site
- **Custom components** — BlackHoleText (GPGPU text dissolve), LineSplit (text animation), TextureDebug, MobileMenu
- **GSAP integration** — gsap-core, CSSPlugin, all
- **Page system** — Home, Render, IssueList, Issue, About, EmailCourse, Quiz pages with Taxi router
- **Render renderers** — per-page WebGL scene initialization (render-renderer, home-renderer, issue-renderer, etc.)
- **Transitions** — fade, renderToRender (10KB GSAP transition with word-splitting)
- **Plugins** — cursor, mouse, paletteChanger (8 palette system), screenShake, GlobalResize, mailchimp, events
- **Renders/001** — TextureDebug.js (GPGPU texture inspection)
- **Utils** — ogl helpers, basicProgram (shader program wrapper)
- **Store** — global state (viewport, GL context, DOM refs, device detection)

### issue-pages/ (48 files)
Full HTML of all 46 issue/tutorial pages plus the articles index and shader-and-gradients article.

### render-pages/ (33 files)
Full HTML of all 33 live WebGL render/demo pages. Each contains a `<canvas>` element that loads the WebGL scene via the bundled index.js.

### code-blocks/ (35 files)
Extracted code snippets from issue articles — GLSL shaders and JS snippets showing technique implementations:
- ASCII rendering shaders (packASCII, glyph grids)
- Dithering shaders (8x8 dither matrices, Bayer patterns)
- Generative line shaders (noise-based, triangle UV, smoothstep compositing)
- Image frame transitions (cubicBezier, centroid-based vertex displacement)
- Cloth physics (spring/damping/friction systems)
- Physics constraints (CANNON.js DistanceConstraint)
- Fake intersection effects (depth-based fading)
- Color management (sRGB encoding, color spaces)
- Color palette generators (cosine-based palettes)
- Matcap demos
- WebGL line rendering (MeshLine, regl-gpu-lines)
- Wireframe rendering (glsl-solid-wireframe)

### github-references/all-links.txt (18 unique repos)
Referenced GitHub repositories for libraries and demos:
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
- MAKIO135 — developer profile
- voxell-tech/UnityAudioVisualizer — audio viz reference

### palettes.json (8 palettes)
Complete color palette system: black, pink, aquamarine, blue, darkblue, grey, white, orange
Each palette has: BG, BGLight, text, inactive, highlight, highlightHover, accentPalette

### renderData.json (33 entries)
Mapping of all 33 render demos with index, title, description, URL, prev/next navigation.

### brandPalettes.js
Palette system module — exports brandPalettes, paletteOrder, paletteKeys for the site's runtime palette switching.

### index.js.map (924KB)
The raw source map file. Contains all 93 source files (73 own + 20 node_modules) with full pre-minified source code.

## Red-Team Findings

| Finding | Severity | Detail |
|---------|----------|--------|
| Source map exposed | HIGH | `index.js.map` returns 200 with full source code — all custom code, OGL engine, GSAP |
| No CSP headers | MEDIUM | No Content-Security-Policy on any page |
| Hosted on Netlify | INFO | Standard Netlify deployment, no origin IP leak |
| No sensitive paths | INFO | .env, .git, admin all return 404/SPA fallback |
| No API backend | INFO | Static site, no backend API to enumerate |
| Fathom analytics | INFO | Uses usefathom.com (privacy-focused analytics) |
| Typekit fonts | INFO | Uses Adobe Typekit (chx8uvk.css) |
| Custom OGL build | INFO | Site uses custom OGL WebGL library (not Three.js) for renders |