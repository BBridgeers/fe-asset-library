<div align="right">

[中文](README.md) · English

</div>

# oh-my-web

**Opinionated frontend craft skill for [Claude Code](https://claude.com/claude-code) — ship awwwards-tier UI, never AI-default.**

A drop-in replacement for Anthropic's official `frontend-design` skill, designed for senior-creative-developer work (Active Theory / Resn / Lusion / Studio Freight / Linear / Vercel caliber). Absorbs the official skill's design discipline and adds the deep technique libraries needed for premium tier work.

## What's inside

```
oh-my-web/                                    # GitHub repo = marketplace = plugin
├── .claude-plugin/
│   ├── plugin.json                           # plugin manifest
│   └── marketplace.json                      # marketplace index (lists this one plugin)
├── skills/
│   └── oh-my-web/                            # ← the skill itself (use this dir for plain-skill install)
│       ├── SKILL.md                          # Entry point — Claude Code loads this first
│       ├── references/                       # 21 deep-dive references, loaded on demand
│       │   ├── design-trends-2026.md
│       │   ├── design-principles.md
│       │   ├── composition-and-grid.md
│       │   ├── typography.md
│       │   ├── typography-chinese.md         # 中文排版一等公民
│       │   ├── materials-and-textures.md
│       │   ├── advanced-shaders.md
│       │   ├── glsl-patterns.md
│       │   ├── liquid-glass-implementation.md
│       │   ├── modern-css-2026.md            # scroll-driven CSS / View Transitions / Anchor Positioning / OKLCH
│       │   ├── intro-and-reveal.md
│       │   ├── scroll-and-motion.md
│       │   ├── interactions.md
│       │   ├── transitions.md
│       │   ├── webgl-threejs.md
│       │   ├── webgpu-and-tsl.md
│       │   ├── micro-details.md
│       │   ├── inspiration.md
│       │   ├── performance.md
│       │   ├── sound-and-audio.md
│       │   └── tech-stack.md
│       └── examples/                         # 8 finished portfolio-grade one-pagers
│           ├── hero-fluid-shader.html
│           ├── magnetic-cursor.html          # Atelier Nord — Berlin agency
│           ├── scroll-reveal-text.html       # The Quarterly, Issue №07 — editorial
│           ├── horizontal-scroll-section.html  # Atlas Cinema, MMXXVI
│           ├── image-distortion-hover.html   # Atelier North, Plates 001–006
│           ├── kinetic-marquee.html          # Signal / Noise, Vol. 04 — brutalist
│           ├── page-transition-overlay.html  # Maison Helix — luxury, View Transitions API
│           └── chinese-editorial-studio.html # 砚行 Yán Xíng — CJK editorial
├── README.md / README.en.md / LICENSE
└── .github/social-preview.png                # GitHub share-card preview
```

## What it adds beyond the official `frontend-design`

- **Restraint ↔ Expression axis** — pick a pole before designing; the cure for "modern + clean + bold" hedging.
- **16 named aesthetic directions** — brutalist, editorial, luxury, cinematic, agency-maximalist, tech-futurist, retro-futuristic, lo-fi zine, handcrafted… commit to one extreme.
- **20+ researched named color palettes** — Midnight Opulence, Cyber Neon, Editorial Cream + Cobalt, Agency Noir + Chartreuse, etc., with provenance.
- **Full GLSL shader cookbook** — 7 foundational + 8 advanced (curl-noise, iridescence, caustics, aurora, halftone, volumetric, Voronoi, ASCII).
- **Liquid Glass 3-tier playbook** — CSS-only / SVG `<feDisplacementMap>` / WebGL shader.
- **Modern CSS 2026 platform features** — scroll-driven animations, View Transitions API, Anchor Positioning + Popover, OKLCH + Relative Color Syntax.
- **GSAP + Lenis + ScrollTrigger** scroll choreography library, plus **Three.js r171 WebGPU + TSL** node materials.
- **CJK as first-class** — `typography-chinese.md` with premium 中文字库（思源/HarmonyOS Sans/阿里普惠/霞鹜文楷/得意黑）, 5 中英文混排 pairings, CJK-specific CSS (`text-spacing-trim`, `hanging-punctuation`, `word-break: keep-all`, line-height ≥ 1.7), `cn-font-split` subsetting, 传统色彩锚点.
- **8 portfolio-grade examples**, each a complete fictional studio with its own palette, type pairing, content, and microtype — not technique demos.
- **Core Web Vitals 2026 budgets** including **INP < 200ms**.

## Install

### Recommended: install via plugin marketplace

In a Claude Code session, run:

```
/plugin marketplace add alllyx520-bot/oh-my-web
/plugin install oh-my-web@oh-my-web
```

To upgrade later: `/plugin update oh-my-web`. To remove: `/plugin uninstall oh-my-web`.

### Alternative: install as a plain skill

If you'd rather not use the plugin system, copy the skill directory into `~/.claude/skills/`:

```bash
# macOS / Linux
git clone --depth=1 https://github.com/alllyx520-bot/oh-my-web.git /tmp/omw && \
  cp -r /tmp/omw/skills/oh-my-web ~/.claude/skills/ && rm -rf /tmp/omw

# Windows (PowerShell)
git clone --depth=1 https://github.com/alllyx520-bot/oh-my-web.git $env:TEMP\omw; `
  Copy-Item -Recurse $env:TEMP\omw\skills\oh-my-web $env:USERPROFILE\.claude\skills\; `
  Remove-Item -Recurse -Force $env:TEMP\omw
```

Claude Code auto-discovers skills in `~/.claude/skills/<skill-name>/SKILL.md` on launch.

## Triggering

The skill auto-triggers whenever you ask Claude Code to **build, design, style, redesign, or beautify any web UI** — websites, landing pages, dashboards, posters, React/Vue components, HTML/CSS layouts. No explicit invocation needed.

If you want it as your default frontend skill (over Anthropic's official `frontend-design`), add a one-liner to your `~/.claude/CLAUDE.md`:

```
前端默认调 oh-my-web。
```

## Examples

All 8 examples are single self-contained HTML files with only CDN imports — no build step. Open any one directly:

```bash
# Windows
start skills\oh-my-web\examples\magnetic-cursor.html

# macOS
open skills/oh-my-web/examples/magnetic-cursor.html
```

Each example commits to one aesthetic direction and one outsized gesture, with restrained everything else and 10+ micro-details signaling craft. They're starting points for *both* technique and taste — when adapting, preserve the design discipline (named palette, paired typefaces, real content, microtype labels) and only swap the brand.

## Relationship to Anthropic's `frontend-design`

This skill **supersedes** Anthropic's official `frontend-design` for users who choose it as default. The official skill's core directives are absorbed:

- ✓ The four-question pre-coding ritual (Purpose / Tone / Constraints / Differentiation)
- ✓ The "commit to one aesthetic extreme" mandate (now with 16 named directions + concrete palettes)
- ✓ The banned-font and banned-pattern list (Inter, Roboto, Arial, Space Grotesk, purple-on-white, bento, cookie-cutter components)
- ✓ "Match implementation complexity to aesthetic vision" as a hard rule
- ✓ "Default fonts signal default thinking" / "Pair fonts like actors in a scene" framing
- ✓ "Don't hold back" permission

If a request is genuinely outside this skill's vocabulary (a simple internal tool where speed-to-ship trumps everything), keep the official `frontend-design` installed as a fallback.

## License

MIT — see [LICENSE](LICENSE).

## Acknowledgements

Builds on Anthropic's official `frontend-design` skill (the four-question pre-coding ritual, the banned-fonts list, the "match complexity to vision" rule are theirs). Everything else — Restraint↔Expression axis, 16 named aesthetics, named palettes, shader cookbook, Liquid Glass playbook, modern-CSS-2026 module, CJK first-class, 8 examples — is added on top.
