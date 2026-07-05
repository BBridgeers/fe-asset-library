# Tech Stack — what to use and what to avoid

The stack is opinionated for a reason: these libraries are what real high-end studios actually ship with in 2025–2026. Substitutions almost always degrade quality.

## The default stack

For a greenfield project, scaffold with:

```bash
# Vite + React + TypeScript
npm create vite@latest my-site -- --template react-ts
cd my-site

# Motion stack (REQUIRED for high-end)
npm i gsap lenis

# 3D / Shader stack (REQUIRED if any WebGL element)
npm i three @react-three/fiber @react-three/drei

# Optional but recommended
npm i @react-three/postprocessing  # bloom, chromatic aberration, etc.
npm i leva                          # dev-time GUI controls for tuning shaders
npm i split-type                    # split text by char/word/line, used with GSAP

# Styling (pick one — never use a UI kit)
npm i tailwindcss@next @tailwindcss/vite   # Tailwind v4
# OR write vanilla CSS with custom properties (preferred for editorial sites)
```

### Why each one

- **Vite** — instantaneous HMR is essential when tuning animations. Webpack/CRA reload latency makes motion work painful.
- **GSAP** — non-negotiable. The only library with the precision, easing library, and timeline API needed for choreographed motion. ScrollTrigger plugin is the reason every Awwwards site uses it. As of 2024 GSAP is **fully free including all plugins** (Webflow acquired them).
- **Lenis** — smooth scroll done right. Native `scroll-behavior: smooth` is jerky on trackpads and doesn't sync with ScrollTrigger. Locomotive Scroll is the older alternative, but Lenis is lighter and is from the same studio (Darkroom/Freight Collective).
- **Three.js + R3F + drei** — R3F (react-three-fiber) gives you React's component model for Three. drei is the utility belt (OrbitControls, Environment, useGLTF, shaderMaterial helpers). For non-React, use raw Three.js or OGL.
- **OGL** — lighter 2D-focused WebGL library when you don't need full Three. Good for image-distortion-only sites.
- **leva** — drop-in GUI for tuning shader uniforms during development. Hide before shipping.
- **split-type** — 第三方轻量 split 库（按 char/word/line 切 span 配合 GSAP stagger）。⚠️ **新项目优先官方 `gsap.SplitText`**（随 GSAP 免费、CJK/emoji 支持更好、resize 与语言切换更稳）。split-type 仅作 API 更简单的轻量备选——见本文件 §「2025–2026 变化」末条 + [_canonical-facts.md §5](_canonical-facts.md)。下面 `npm i` 清单里它标为 optional。

### Frameworks beyond Vite

| User is on | Use |
|---|---|
| **Next.js (App Router)** | Same stack. Wrap R3F in a `'use client'` component, lazy-load Lenis with `dynamic(..., { ssr: false })`. View Transitions API works well here. |
| **Astro** | Use Astro for content, hydrate islands for motion. R3F goes in a React island. Lenis in a global client script. |
| **Nuxt** | Use TresJS (Vue port of R3F) instead of R3F. GSAP and Lenis work the same. |
| **SvelteKit** | Use Threlte (Svelte port of R3F). GSAP and Lenis work the same. svelte-motion for simpler tweens. |
| **No framework (vanilla HTML)** | Three.js direct + GSAP CDN + Lenis CDN. Perfectly valid for single-page sites. See examples/ for vanilla patterns. |

## The "do not use" list

These choices instantly cap a site below "high-end":

- **Bootstrap** — tutorial aesthetic, fixed grid feels dated
- **MUI / Material UI** — Google Material is the opposite of editorial premium
- **Chakra / Mantine / Ant Design** — fine for admin tools, kill craft on a marketing site
- **Tailwind UI components** — recognizable, used in every SaaS template
- **shadcn/ui** — great library, but every dev knows it on sight. OK for form controls hidden in admin, not for hero/visual
- **jQuery** — no
- **AOS (Animate on Scroll)** — bundled fade-up animations, instantly identifiable
- **WOW.js** — same
- **tsParticles default presets** — every "tech" site in 2020–2022 used the same triangle mesh
- **Lottie on the hero** — was fresh in 2020, now a tell that motion is fake
- **Slick / Swiper default styles** — must restyle heavily if used
- **CSS-only "neumorphism"** — peaked and crashed in 2020
- **Glassmorphism on cards** — peaked in 2021–22, now reads as tired

shadcn/ui exception: form inputs inside a contact section or an admin area are fine. Anything visible above the fold should not be a shadcn primitive.

## Asset pipeline

### Fonts
- **Source**: Pangram Pangram (free + paid premium), Klim Type, Lineto, Colophon, Grilli Type, Fontshare (free).
- **Format**: `.woff2` only. Self-host. 拉丁文字体 **不要用 Google Fonts CDN**（第三方请求 + 隐私）。**中文例外**：Google Fonts 对 Noto Sans/Serif SC 做了 unicode-range 分片，中文场景可用；但**国内生产部署默认走国内 CDN**（ZeoSeven 等，Google 在大陆被墙）。详见 [typography-chinese.md](typography-chinese.md) 与 [_canonical-facts.md §6.3](_canonical-facts.md)。
- **Preload**: `<link rel="preload" as="font" type="font/woff2" crossorigin>` for the display face.
- **Use `font-display: swap`** with a tightly-matched fallback (use Modern Font Stacks or fontsource fallback metrics adjustment) to avoid layout shift.
- **Variable fonts** when available — enables hover weight animation.

### Images
- **Format**: AVIF (best compression) with WebP fallback. Source JPG/PNG never shipped.
- **Tooling**: `vite-imagetools` or `sharp` for build-time conversion. For Next.js, `next/image`.
- **Responsive**: `<picture>` with multiple `<source>` for art direction at breakpoints.
- **Hero image**: preload, optimize aggressively. The hero is the most important <2MB on the site.

### 3D models
- **Format**: `.glb` (binary GLTF), compressed with **Draco** (geometry) + **KTX2** (textures via basisu).
- **Tooling**: `gltf-pipeline` or `gltfjsx` (also generates R3F components).
- **Budget**: hero model under 2MB. Multiple models? Lazy-load by scroll position.

### Video
- **Format**: `.mp4` H.264 for compatibility, optionally AV1 for size. Mute + autoplay + loop + playsinline + preload="metadata".
- **For looping backgrounds**: keep under 5MB, 6–10s loop, no audio track.
- **Fallback**: poster image for slow connections.

## Build-time considerations

- **Output**: keep first-load JS under 200KB gzipped. R3F + Three is ~150KB — budget the rest tightly.
- **Code-split** the 3D scene from the rest of the page with `React.lazy()` / dynamic import.
- **Preload critical chunks**: hero font, hero image, the 3D scene chunk.
- **Compress**: brotli > gzip. Vercel/Netlify do this by default; check the host.

## Sound (optional, divisive)

If the user wants audio:
- **howler.js** for cross-browser sound
- Default to **muted**, visible toggle in top-right
- Click/hover micro-sounds at very low volume (-30dB to -20dB), short (< 100ms), with no transient pops
- Sources: freesound.org, pixabay (CC0), or commissioned

## What changes in 2025–2026 — and what to actually use

The platform has moved fast. **Stop installing libraries for things the browser now ships natively.** Detail below; see [modern-css-2026.md](modern-css-2026.md) for full recipes.

- **View Transitions API** — same-doc is Baseline (Chrome 111+ / Safari 18+ / Firefox 133+); cross-doc shipped in Chrome 126+ / Edge 126+ (Safari pending). For same-origin navigation transitions, set `@view-transition { navigation: auto; }` in CSS — zero JS, graceful fallback. **JS overlay transitions (GSAP / barba) are now reserved for non-navigation moments only.**
- **CSS scroll-driven animations** (`animation-timeline: view() / scroll()`) — Chrome 115+, **Safari 26+（不是 18+）**, Firefox behind flag. Runs on compositor thread → 0ms main-thread cost. **This replaces ScrollTrigger for simple reveal/parallax/progress bars — but only behind `@supports` + IntersectionObserver fallback**, since Safari < 26 and Firefox stable still lack it. Keep ScrollTrigger for pinned timelines, scrubbed sequences mixing scroll + mouse/audio, and reverse-on-scroll-up state machines. 权威支持数据见 [_canonical-facts.md §1](_canonical-facts.md).
- **CSS Anchor Positioning + Popover API** — **Anchor Positioning 仍是 Chromium-only**（Chrome/Edge 125+；Safari/Firefox 未稳定），**不是 Baseline**。`position-try-fallbacks` 在 Chromium 上做 Floating UI 的 auto-flip，但**必须 `@supports (anchor-name: --x)` + Floating UI/JS fallback** 覆盖非 Chromium 的一半流量。Popover API 本身已 Baseline 新近可用。⚠️ 旧文档「Baseline 2026 / Firefox 132+ / Safari 26+」是乐观幻觉，已纠正——见 [_canonical-facts.md §1](_canonical-facts.md).
- **OKLCH + `color-mix()` + Relative Color Syntax** — Baseline. Derive entire palettes from one brand color (`oklch(from var(--brand) calc(l + 0.06) c h)`). Mixing must specify `in oklch` to avoid gray dead zones. **No more hand-picking hover colors.**
- **`@starting-style` + `transition-behavior: allow-discrete`** — animate popovers, dialogs, anything that goes from `display: none` → `block`. No more JS state for entry animations.
- **`text-wrap: balance` / `pretty`** + `text-spacing-trim: trim-start` + `hanging-punctuation: first last` — Baseline-ish. Free typography upgrades, especially critical for CJK content (see [typography-chinese.md](typography-chinese.md)).
- **Container queries + `:has()` + `@scope`** — Baseline. Component-scoped responsive styles without BEM or CSS-in-JS.
- **WebGPU** — All four major engines ship WebGPU as of late 2025 (Chrome 113+, Firefox 141+ on Windows / 145+ on Apple Silicon, Safari 26+, Edge). Three.js's WebGPU renderer (`WebGPURenderer`) is stable as of r170+. **Still use WebGL2 as the default for production** (broader coverage, no feature detection complexity); reach for WebGPU when the brief needs compute shaders (particle systems with >10k entities, ML/physics simulation, complex post-processing).
- **GSAP 100% free** — As of mid-2024, Webflow acquired GreenSock and released everything (SplitText, MorphSVG, ScrollSmoother, Physics2D, DrawSVG, MotionPath, all of it) under the standard license. GSAP 3.13 (April 2025) rewrote SplitText with proper emoji and CJK support — **use the official `gsap.SplitText` over `split-type` on new projects**; better stable behavior on resize and lang switches.
