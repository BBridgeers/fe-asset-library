# Design Principles — what "high-end" actually means

Read this first. Code patterns without taste produce slick-looking garbage. The single biggest reason "premium" sites feel premium is **restraint paired with one or two outsized gestures.**

## The five aesthetic axes

A site reads as high-end when it scores high on at least three of these. SOTD-level sites score high on all five.

### 1. Motion design (the loudest signal)
- **Default easing is `power3.out` or a custom cubic-bezier**, never linear, never default browser easing.
- **Durations**: micro (hover) 150–250ms, standard (reveal) 600–900ms, hero (intro) 1.2–2s. Anything snappier feels generic; anything slower feels laggy unless it's a deliberate cinematic moment.
- **Stagger is the secret weapon.** Reveal items with 50–80ms stagger, not all at once. Text revealed char-by-char or line-by-line.
- **Mask reveals beat fade-ins.** Use `clip-path` or a sliding overlay for text/image reveals. Fades alone feel dated.
- **Parallax is subtle, not obvious.** 0.1–0.3 speed differential, never 0.5+.
- **Scroll velocity drives effects.** Marquee speed, skew, particle agitation, RGB shift intensity all should respond to scroll velocity.

### 2. Typography
- **Use ONE display face + ONE body face**, no more. Premium pairings: Migra + Söhne, PP Editorial New + Inter, GT Sectra + GT America, Söhne Mono + Söhne. Avoid Google Fonts defaults (Roboto, Lato, Open Sans) — they signal "I picked the first one."
- **Display sizes are aggressive.** Hero headlines: 8vw – 18vw. They should make the user lean back.
- **Tight tracking on display, looser on body.** `letter-spacing: -0.03em` for display, `0.01em` for body.
- **Mixed case in headlines is more premium than ALL CAPS** (with the exception of small editorial eyebrow labels).
- **Line-height for display is 0.9–1.0**, body is 1.4–1.6.
- **Variable fonts** unlock weight animation (e.g. hover thickens). Use them when you can.

Good free/affordable display faces: PP Neue Montreal, PP Editorial New (Pangram Pangram), Migra, Inter Display, Söhne (paid), Authentic Sans, Cabinet Grotesk, Boska.

### 3. Color & material
- **Never pure black on pure white** — too clinical. Slight warmth/coolness reads as "considered."
- **Gradients should be subtle** (e.g. `linear-gradient(135deg, #0A0A0B 0%, #14151A 100%)`), OR full-bleed and shader-driven. The mid-2010s "Instagram gradient" reads dated.
- **Add film grain / noise overlay** — the single biggest "premium" tell that most amateur sites miss. **Canonical recipe (3 tiers including animated):** see [materials-and-textures.md § Film grain](materials-and-textures.md#1-film-grain--the-universal-premium-signal). The 8-line CSS Tier A snippet alone elevates almost any page.
- **Surface material discipline**: one primary + one atmosphere + one accent — never more. **Canonical guide**: [materials-and-textures.md](materials-and-textures.md) (paper, halftone, marble, mesh gradient, fabric weave, PBR materials).

### Color systems — named palettes

**Before writing any hex, copy one of these.** Each is a complete palette: background, foreground, accent, muted, rule. Each is paired with a brand archetype that uses it well. Each is used in one of the [examples/](../examples/) files — open it to see the palette in working code.

| # | Archetype | Background | Foreground | Accent | Muted | Rule line | Used in |
|---|---|---|---|---|---|---|---|
| 1 | **Editorial cream + cobalt** | `#F2EFE6` | `#0F0D0A` | `#2841D4` | `#6B6660` | `rgba(15,13,10,0.16)` | `scroll-reveal-text.html` |
| 2 | **Gallery cream + vermilion** | `#F0EBE0` | `#161412` | `#D4441E` | `#847E76` | `rgba(22,20,18,0.16)` | `image-distortion-hover.html` |
| 3 | **Agency noir + chartreuse** | `#0A0907` | `#F4EFE6` | `#D4FF00` | `rgba(244,239,230,0.42)` | `rgba(244,239,230,0.12)` | `magnetic-cursor.html` |
| 4 | **Cinema midnight + amber** | `#0B0E14` | `#EDE5D6` | `#E8985C` | `rgba(237,229,214,0.5)` | `rgba(237,229,214,0.14)` | `horizontal-scroll-section.html` |
| 5 | **Brutalist black + acid** | `#000000` | `#F2EFE6` | `#E8FF00` | `#8C8A85` | `rgba(242,239,230,0.18)` | `kinetic-marquee.html` |
| 6 | **Luxury forest + gold** | `#142019` | `#F0EAE0` | `#D4A862` | `rgba(240,234,224,0.42)` | `rgba(240,234,224,0.16)` | `page-transition-overlay.html` |

**Rules for using these:**
- **Pick one and commit.** Mixing two palettes within a project is the fastest way to look amateur.
- **The accent is for emphasis, not bulk.** Roughly: foreground 70%, background 25%, accent 5% of the visible color area. The accent should appear in 3–6 spots on a page, no more.
- **Use the accent for italic display words** (`<em>` inside `<h1>`), eyebrow rules, current-page nav indicators, footnote markers, availability indicators, primary CTA fills, and link underlines. Not for body text, not for decorative blocks, not for backgrounds (except CTA strips).
- **Muted color is for microtype only** — captions, metadata, eyebrows, footnote bodies. Body copy uses foreground at 80–88% opacity, not muted.
- **Pure-saturated accents on cream backgrounds** (palettes 1, 2) feel editorial-luxe. **Pure-saturated accents on dark backgrounds** (palettes 3, 4, 5, 6) feel agency / cinematic. Don't try to swap them.

**Extending with `::selection`** — every premium site overrides text selection to use the accent:
```css
::selection { background: var(--accent); color: var(--bg); }
```
Costs three lines, looks fully considered.

### Extended palette library — researched & sourced

Drawn from current trend reports (Pantone 2026, designworklife luxury palettes, Color Psychology 2026 trend list). Use these when the studio brief doesn't fit one of the six signature palettes above. Each is field-tested in real luxury / editorial / commerce design.

#### Heritage & luxury (dark, dramatic, exclusive)

| Name | Background | Foreground / mid | Accent | Use case |
|---|---|---|---|---|
| **Midnight Opulence** | `#1A1A2E` | `#16213E`, `#0F3460` | `#EFC07B` (champagne) | Luxury fintech, private banks, jewelry e-comm |
| **Royal Burgundy** | `#722F37` / `#F5F5DC` | `#8B1538` | `#A0522D` | Wine, hospitality, heritage labels |
| **Obsidian Elegance** | `#0C0C0C` | `#2C2C2C`, `#4A4A4A` | `#BEA98E` (warm sand) | Luxury fashion, spirits, watches |
| **Timeless Classics** | `#F5F5DC` (ivory) | `#4E342E` (chocolate), `#4A635D` (smokey jade) | `#CBB674` (muted gold) | Editorial heritage, formal fashion |

#### Warm & welcoming (cream, gold, rose — soft luxury)

| Name | Background | Foreground / mid | Accent | Use case |
|---|---|---|---|---|
| **Golden Hour Elite** | `#FEF4D5` (cream) | `#2C1810` (chocolate) | `#E6D17B`, `#F1E49A` | Jewelry, premium spirits, gourmet |
| **Rose Gold Romance** | `#FFFFFF` / `#F7E7CE` | `#B76E79` (rose-gold) | `#E8B4B8` (blush) | Beauty, boutique hotels, wedding |
| **Soft Sophistication** | `#CAB9A9` (taupe) | `#D8BFD8` (lavender-gray) | `#E6C3C3` (dusty rose), `#FFDAB9` (peach) | Wellness, lifestyle, candles, perfume |

#### Nature & wellness (botanical, calming, restorative)

| Name | Background | Foreground / mid | Accent | Use case |
|---|---|---|---|---|
| **Emerald Sophistication** | `#F4F1EB` (bone) | `#0D4C3C` (deep emerald), `#2D5A4A` | `#7BA05B` (sage) | Wellness retreats, luxury resorts |
| **Biophilic** | `#E3DAC9` (sandstone) | `#556B2F` (forest moss) | `#CC5959` (terracotta), `#E6B35A` (ochre) | Sustainable brands, eco-fashion, organic food |
| **Arctic Luxury** | `#F8F8FF` (snow) | `#2F4F4F` (slate) | `#B0C4DE` (steel blue), `#E6E6FA` (lavender mist) | High-end skincare, minimalist tech, polar/cool premium |

#### Tech & futurist (deep blue, platinum, digital)

| Name | Background | Foreground / mid | Accent | Use case |
|---|---|---|---|---|
| **Platinum Prestige** | `#ECF0F1` / `#2C3E50` | `#34495E`, `#BDC3C7` | (monochromatic) | Architecture, premium automotive, contemporary minimalism |
| **Sapphire Dreams** | `#0F1419` | `#1E3A5F` | `#4A90A4` | Luxury cruise, spa, high-end finance |
| **Technological Fusion** | `#E5E4E2` (pearl) | `#B87333` (copper) | `#B497BD` (digital lavender), `#AADBC8` (mint) | Tech-meets-wellness, contemporary digital products |
| **Cyber Neon** | `#101014` | `#3B3B3D` | `#00E8FF` (cyan) + `#8A00FF` (violet) | Gaming, music, youth tech, futurist agency |

#### Bold & expressive (saturated, energetic — Pole B)

| Name | Background | Foreground | Accent | Use case |
|---|---|---|---|---|
| **Bold Statements** | `#FFFFFF` | `#1E4CA1` (cobalt) | `#FF6347` (coral), `#FFE066` (gold) | Youth brands, music, dopamine-design e-comm |

### Choosing between palettes — quick decision tree

- **Brief says "luxury, heritage, restraint"** → Heritage & luxury group, or signature palette 6 (Luxury forest + gold)
- **Brief says "warm, hospitality, welcoming"** → Warm & welcoming, or signature palette 1 (Editorial cream + cobalt) with softer accents
- **Brief says "nature, wellness, sustainable"** → Nature & wellness group
- **Brief says "tech, modern, B2B"** → Tech & futurist group, or signature palette 4 (Cinema midnight + amber)
- **Brief says "youth, energy, bold, music, sports"** → Bold & expressive, or signature palettes 3/5 (chartreuse/acid)
- **Brief is unclear** → Start with signature palette 1 (Editorial cream + cobalt) or 4 (Cinema midnight + amber) — these are the most versatile and you can tune the accent later

### Source authority

These palettes are not invented. They come from:
- [Pantone 2026 Color of the Year analysis](https://www.colorpsychology.org/blog/color-trends-for-2026/) — annual industry standard
- [Design Work Life — 9 Luxury Color Palettes 2026](https://designworklife.com/luxury-color-palettes/) — luxury brand color research
- [Adobe Express 2026 trends](https://www.adobe.com/express/learn/blog/color-of-year-trends) — annual aggregation

Refresh quarterly. The "Cyber Neon" pair is currently rising; "Soft Sophistication" gained traction with Pantone's Cloud Dancer announcement. By Q4 2026 expect at least one of these to feel less fresh.

### 4. Layout
- **Asymmetric grids beat centered hero layouts.** Off-set headlines, ragged column edges, intentional whitespace pockets.
- **Bento boxes are 2022; they're now overdone.** Use sparingly.
- **Editorial layouts**: use real grid systems (12-col or 16-col), use number labels (`01 — Strategy`), use small italic captions next to large images.
- **Whitespace is the luxury material.** A premium site has 2–3× the whitespace of a normal one. Padding/margin in the 80–160px range on desktop, not 16–32.
- **Section transitions**: full-bleed image with a sticky caption beats a card grid every time.

### 5. Tactile interaction
- Every interactive element must react in **at least two channels** (e.g. color + scale, magnetic pull + cursor morph).
- **Custom cursor** is a near-requirement for the premium tier — at minimum a small dot that grows on hover.
- **Hover image previews on text links** (the "Locomotive trick") — when hovering a project name, a preview image floats near the cursor. See [interactions.md](interactions.md).
- **Magnetic buttons** — buttons that subtly pull toward the cursor within a 100px radius.
- **Sound feedback** is divisive — if used, must have a visible mute toggle and default to off until user gesture.

## Brand archetypes — which vocabulary applies

When the user describes the project, map it to one of these. Each implies different defaults:

### Luxury fashion / lifestyle
*Examples: Bottega Veneta, Acne Studios, Loewe.*
- Palette: monochrome with one ultra-saturated accent. Lots of off-white/cream.
- Type: serif display (Migra, Editorial New, GT Sectra) + clean sans body.
- Motion: slow, considered. 1.2s+ reveals. Hold space before action.
- Imagery: editorial photography, often cropped tight. Lots of negative space.
- Avoid: WebGL fluid shaders (too tech-y). Use restrained image transitions instead.

### Tech / futurist / web3
*Examples: Linear, Vercel, Resn, Active Theory.*
- Palette: deep dark (`#0A0A0B`), neon accent, often gradient meshes.
- Type: geometric sans (Söhne, PP Neue Montreal, Inter Display). Mono accents.
- Motion: fast, precise. 300–600ms reveals. Tech-y stutter/glitch effects allowed.
- Imagery: shader-driven, abstract 3D, particle systems.
- Lean into: GLSL, WebGL, post-processing, kinetic type.

### Editorial / publication / studio
*Examples: It's Nice That, Are.na, The Browser Company blog.*
- Palette: high contrast B&W with one editorial color.
- Type: serif display + grotesque body, OR all-typography (no images on hero).
- Motion: text-led. Scroll-driven type reveals. Less WebGL.
- Layout: real magazine grids, drop caps, footnotes, gutters.
- Lean into: kinetic typography, marquees, scroll storytelling.

### Agency / portfolio
*Examples: Lusion, Studio Freight, Locomotive, Hello Monday.*
- Palette: anything bold. Often dark with one signature color.
- Type: oversized display, sometimes paired with mono.
- Motion: maximalist. Smooth scroll, page transitions, custom cursor, shader hero.
- Imagery: case study thumbnails as primary content. Distortion on hover.
- Lean into: every technique in this skill at once. Show off.

### Artist / personal portfolio
*Examples: bruno-simon.com, Cassie Codes, Robin Noguier.*
- Often single-page. Often 3D. Often eccentric.
- Type: one strong choice, used everywhere.
- Motion: signature gimmick (Bruno Simon's drivable car, Cassie's CSS art).
- Lean into: one big creative idea executed thoroughly.

### Default if unclear
Default to **Agency / portfolio** vocabulary, then narrow after seeing the user's reference sites.

## Atmosphere & texture vocabulary — what to reach for

A premium site is rarely a clean flat surface — it has *atmosphere*. The cheapest way to add atmosphere is to layer one or two of these textural techniques onto an otherwise restrained composition. Pick from the list; do not invent. **Match technique to aesthetic direction** (see SKILL.md aesthetic library).

### Surface textures (almost always safe to add)
- **Film grain / noise overlay** — 5–8% opacity SVG turbulence, `mix-blend-mode: overlay` or `multiply`. The single biggest premium tell. See [design-trends-2026.md grain recipe](design-trends-2026.md#color--material-the-current-axis).
- **Paper grain** — `mix-blend-mode: multiply` on cream-background sites; gives the editorial "printed" feel.
- **Halftone / dot screen** — small repeating dot pattern via SVG, evokes risograph/print. Good for editorial, lo-fi zine, brutalist directions.
- **Duotone treatment on photography** — `filter: grayscale(1)` then SVG `<feColorMatrix>` to remap to two-color brand palette. Replaces stock-photo look in one line.
- **Stipple** — irregular dot-density texture, hand-set printing feel. Good for handcrafted direction.

### Lighting & depth (most premium sites use 1–2)
- **Gradient meshes** — soft animated 3–4-blob color fields. The Stripe/Linear hero. Use as `<canvas>` shader (see [glsl-patterns.md Recipe 4](glsl-patterns.md#recipe-4--animated-gradient-mesh-stripe-style)).
- **Layered transparencies / Liquid Glass** — `backdrop-filter` + edge highlight inset shadow. The Apple WWDC25 vocabulary. See [design-trends-2026.md](design-trends-2026.md#css-approximation-recipe).
- **Dramatic shadows** — long, soft, off-axis. `box-shadow: 0 40px 80px -20px rgba(0,0,0,0.4)`. Lift hero objects above the page.
- **Soft glows** — `filter: blur(60px) saturate(150%)` on a colored blob behind a card. Creates atmospheric backlighting without a real shader.
- **Parallax depth** — content layers move at differing speeds. 0.1–0.3 differential, never more. See [scroll-and-motion.md](scroll-and-motion.md).

### Typographic atmosphere
- **Knockout typography** — text cut out of a colored block via `mix-blend-mode: difference` or `background-clip: text`. Striking hero device.
- **Text-stroke / outline-only type** — `-webkit-text-stroke: 1px currentColor; color: transparent;`. Used in [kinetic-marquee.html](../examples/kinetic-marquee.html).
- **Variable font animation** — `font-variation-settings` transitioning weight/width on hover. See [typography.md](typography.md).
- **Drop caps** — see [scroll-reveal-text.html](../examples/scroll-reveal-text.html).
- **Vertical type** — `writing-mode: vertical-rl` for editorial side-labels.

### Geometric / decorative
- **Clip-path shapes** — irregular polygons, sharp diagonals, asymmetric reveals. Tip: animate `clip-path` (via Houdini or with explicit polygon points) for premium reveals.
- **Decorative borders** — diamond rules `◆`, slash rules `/`, paired ornament glyphs. See [scroll-reveal-text.html](../examples/scroll-reveal-text.html) chapter rules.
- **Geometric pattern fills** — SVG-based pinstripes, grids, dot patterns at low opacity as background fills. Reserve for editorial directions.
- **Custom cursor** — see [interactions.md § Custom cursor](interactions.md#custom-cursor--the-signature-element). One of the 3 highest-impact premium tells.

### What to AVOID (looks AI-defaulty or 2022)
- **Generic glassmorphism cards** — colored gradient blob + frosted card on top. Peaked 2021. Liquid Glass (✓) ≠ Glassmorphism (✗).
- **Purple gradient on white** — the single most overused "AI website" tell.
- **Bento boxes as hero** — peaked 2023.
- **Lottie animations as hero atmosphere** — reads "I downloaded LottieFiles."
- **`background-image: linear-gradient(red, blue)` placeholders** — always replace before shipping.

## Anti-patterns — instant amateur tells

These are the dead giveaways that a site is not high-end. Audit yourself constantly:

- Bootstrap navbar with hamburger
- Three-card "Our Services" grid with icons from Font Awesome
- Hero with a centered headline, subhead, and one CTA button (the SaaS template)
- Stock photo of a handshake or a team meeting
- "Why choose us?" section
- Testimonials carousel with circular avatars
- Cookie banner that takes 30% of the viewport
- `scroll-behavior: smooth` only
- Lottie animations on hero (overused, reads as 2021)
- Gradient text on the hero headline (overused 2022 trick)
- Glassmorphism cards (peaked 2021)
- Bento box hero (peaked 2023)
- Floating particles done with tsParticles defaults
- Generic Google Fonts (Roboto, Open Sans, Lato, Poppins)
- `border-radius: 4px` on everything (use either 0px sharp, or 999px pill, or 16–24px soft — committed choices only)

## The "one outsized gesture" principle

Premium sites have *one* moment that's clearly more ambitious than the rest. Examples:

- A 5-second cinematic intro animation
- A fully shader-driven hero that responds to mouse
- A scroll-pinned section with a complex 3D sequence
- A page transition that distorts the entire viewport
- A kinetic typography moment that takes over the screen

You pick **one** of these per site, then keep everything else clean and restrained. Trying to do all of them at once produces noise, not premium-ness. When you propose a design, name which gesture is "the moment."
