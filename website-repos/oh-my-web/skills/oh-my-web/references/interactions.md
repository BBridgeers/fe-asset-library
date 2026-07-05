# Tactile Interactions — cursors, magnetic, hover, micro

The interaction layer is what makes the site feel *alive*. Without these, even a beautifully composed page reads as static. Add at least 3 of these techniques to any premium site.

> *For the underlying GSAP API (`quickTo`, `gsap.to`, Draggable / Inertia plugin registration, `useGSAP` in React), the official `gsap-core` / `gsap-plugins` / `gsap-react` skills are the source of truth. The recipes here focus on **interaction patterns and the combat scars** (e.g. `quickTo` overwriting CSS transforms, `mouseleave` failing under Lenis) that the API docs don't tell you about.*

## Custom cursor — the signature element

Three quality tiers, pick based on brand:

### Tier 1: Single dot (minimal, editorial)
A small circle that follows the cursor and grows on hover-interactive elements.

```html
<div class="cursor"></div>
```
```css
.cursor {
  position: fixed; top: 0; left: 0;
  width: 12px; height: 12px;
  background: #fff;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;     /* the magic: dot inverts whatever is under it */
  will-change: transform;
}
body { cursor: none; }
a, button { cursor: none; }       /* you must hide native cursor on interactive too */
```
```js
const cursor = document.querySelector('.cursor');
const xTo = gsap.quickTo(cursor, 'x', { duration: 0.3, ease: 'power3' });
const yTo = gsap.quickTo(cursor, 'y', { duration: 0.3, ease: 'power3' });

window.addEventListener('mousemove', e => {
  xTo(e.clientX - 6);
  yTo(e.clientY - 6);
});

// scale on interactive hover
document.querySelectorAll('a, button, [data-cursor="hover"]').forEach(el => {
  el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 3, duration: 0.3 }));
  el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1, duration: 0.3 }));
});
```

`mix-blend-mode: difference` is the single line that takes this from "ok" to "ohh." It makes the dot legible on every background automatically.

### Tier 2: Dot + ring (Active Theory style)
A small dot at exact cursor position + a larger ring that lags behind with momentum.

Same HTML pattern but two elements, two `quickTo` with different durations (0.15 for dot, 0.5 for ring).

### Tier 3: Reactive cursor (Lusion / Resn style)
Cursor morphs into specific shapes based on what's hovered: arrow on link, "VIEW" text on project thumb, "DRAG" on slider, etc.

```js
const states = {
  default: { width: 12, height: 12, text: '' },
  view: { width: 80, height: 80, text: 'VIEW' },
  drag: { width: 80, height: 80, text: 'DRAG' },
};

function setCursor(state) {
  const s = states[state];
  gsap.to(cursor, { width: s.width, height: s.height, duration: 0.3, ease: 'power3.out' });
  cursor.textContent = s.text;
}

document.querySelectorAll('[data-cursor]').forEach(el => {
  const state = el.dataset.cursor;
  el.addEventListener('mouseenter', () => setCursor(state));
  el.addEventListener('mouseleave', () => setCursor('default'));
});
```

### When to skip custom cursor
- Editorial / publication sites where reading is primary (cursor interferes)
- Sites with heavy form-filling (text I-beam is needed)
- Touch-first audiences (mobile doesn't have cursor; provide alternative interactions)

Always feature-detect: `if (window.matchMedia('(hover: hover)').matches) initCursor();`

## Magnetic elements

Buttons / icons that subtly pull toward the cursor within a radius. Used by every agency portfolio.

```js
function makeMagnetic(el, strength = 0.4) {
  const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.3)' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.3)' });

  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    xTo((e.clientX - cx) * strength);
    yTo((e.clientY - cy) * strength);
  });

  el.addEventListener('mouseleave', () => {
    xTo(0); yTo(0);
  });
}

document.querySelectorAll('[data-magnetic]').forEach(el => makeMagnetic(el));
```

**Tuning:**
- `strength` 0.2–0.5. Higher feels gimmicky.
- `elastic.out(1, 0.3)` adds the satisfying "snap back" when leaving. `power3.out` is cleaner if you want subtler.
- For the *text* inside the button to also move (the layered magnetic effect), apply `data-magnetic` to wrapper AND a smaller strength to inner text.

## Hover image preview on links

The "Locomotive" effect. Hovering a project name in a list reveals a preview image floating near the cursor.

```html
<ul class="projects">
  <li>
    <a href="#" data-img="/preview-1.jpg">Acme Studio</a>
  </li>
  <li>
    <a href="#" data-img="/preview-2.jpg">Brutalist Type</a>
  </li>
</ul>
<div class="hover-preview"><img alt=""></div>
```
```css
/* 关键：CSS 不预设 transform — GSAP 完全控制 transform，
   否则 quickTo(el, 'x') 会把 CSS 的 translate(-50%, -50%) 抹掉，
   导致预览图卡在 (0,0) 左上角而不是定位在光标附近。 */
.hover-preview {
  position: fixed; top: 0; left: 0;
  width: 280px; height: 360px;
  pointer-events: none;
  opacity: 0;
  z-index: 100;
  overflow: hidden;
  will-change: transform, opacity;
}
.hover-preview img { width: 100%; height: 100%; object-fit: cover; }
```
```js
const preview = document.querySelector('.hover-preview');
const img = preview.querySelector('img');

/* 初始化：让 GSAP 接管 transform；x/y 定位左上角 */
gsap.set(preview, { x: -9999, y: -9999, scale: 0.85, opacity: 0 });

const xTo = gsap.quickTo(preview, 'x', { duration: 0.7, ease: 'power3' });
const yTo = gsap.quickTo(preview, 'y', { duration: 0.7, ease: 'power3' });

document.addEventListener('mousemove', e => {
  /* 直接用左上角偏移（见下方"位置策略"章节做边缘处理） */
  xTo(e.clientX + 30);
  yTo(e.clientY - 60);
});

document.querySelectorAll('[data-img]').forEach(link => {
  link.addEventListener('mouseenter', () => {
    img.src = link.dataset.img;
    /* overwrite: 'auto' 只覆盖同名 prop —— 不要用 overwrite:true，
       它会把 x/y 的 quickTo tween 一并杀掉，导致预览图卡死 */
    gsap.to(preview, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
  });
  link.addEventListener('mouseleave', () => {
    gsap.to(preview, { opacity: 0, scale: 0.85, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
  });
});
```

**⚠️ 两个 GSAP + CSS 同时控制 transform 的坑（都踩过）：**
1. **CSS 写了 `transform: translate(-50%, -50%)` 想居中** → 被 GSAP 的 `quickTo('x')` 抹掉，预览图定位错乱
2. **`gsap.to(..., { overwrite: true })`** → 会杀掉同一元素上所有 tween，包括 x/y 的 `quickTo`，导致位置卡死
   修复：CSS 不写 transform；初始用 `gsap.set` 统一设置；showPreview/hidePreview 用 `overwrite: 'auto'` 而不是 `true`

**Premium variant**: animate the image with a slight scale or RGB shift on enter; rotate slightly based on cursor velocity.

### 📍 Position the preview deliberately — never directly on the cursor

If you write `xTo(e.clientX); yTo(e.clientY)` with no offset, the preview lands *on top of the cursor itself*. In practice this fails badly:
- The cursor disappears inside the preview (user loses orientation)
- The preview covers the *very item* you're hovering, so you can't read its title
- It feels reactive/twitchy rather than considered

**Premium pattern**: place the preview **to the side of the cursor with a clear gap**, and flip to the opposite side when near a viewport edge. With GSAP managing transform (no CSS `translate(-50%, -50%)`), `x` and `y` are the preview's *top-left* corner — math is straightforward:

```js
const PREV_W = 260, PREV_H = 340;
const GAP = 50;        // 光标与预览图最近边缘之间的留白
const MARGIN = 24;     // 视口边缘安全距离
const Y_LIFT = -60;    // 预览图左上角相对光标的垂直偏移（负=上移）

document.addEventListener('pointermove', e => {
  // 默认：预览图左上角 = 光标右下方
  let tx = e.clientX + GAP;
  // 如果右侧放不下，整体翻到左侧（预览图右边贴近光标）
  if (tx + PREV_W > window.innerWidth - MARGIN) {
    tx = e.clientX - GAP - PREV_W;
  }
  // 双向 clamp
  tx = Math.max(MARGIN, Math.min(window.innerWidth - PREV_W - MARGIN, tx));

  let ty = e.clientY + Y_LIFT;
  ty = Math.max(MARGIN, Math.min(window.innerHeight - PREV_H - MARGIN, ty));

  xTo(tx); yTo(ty);
});
```

This gives a deliberate "companion" position — preview lives consistently beside the cursor with breathing room, never blocks the content being read, never escapes the viewport. The lag from `gsap.quickTo(duration: 0.7-0.85)` keeps it feeling alive without being twitchy.

For an even more *editorial* feel: anchor the preview to a fixed zone (e.g., right column at 75% width / 45% height) and apply only **slight parallax** (0.05–0.15× cursor delta from screen center). That reads as "considered installation" rather than "follow-the-mouse toy." Use when the work list itself takes only the left half of the viewport — the right half becomes a dedicated preview stage.

### ⚠️ Critical bug with Lenis smooth scroll — read this

The naive `mouseenter/mouseleave` pattern above **breaks** when Lenis (or any RAF-driven smooth scroll) is active. Symptom: you hover a project, the preview appears, you scroll away — the preview stays on screen, "stuck" floating beside your cursor in the middle of nowhere.

**Why**: Lenis scrolls by transforming page content, not by firing native scroll events that update pointer position. When the hovered element scrolls out from under the cursor, the browser does *not* fire `mouseleave` because the cursor's screen position never changed — only the page did.

**Fix**: don't rely on `mouseleave` alone. Use `document.elementFromPoint(lastX, lastY)` as the single source of truth, and re-check on both `pointermove` AND on every Lenis `scroll` event:

```js
let lastX = -1, lastY = -1;
let currentHoverItem = null;

function showPreview(item) {
  if (currentHoverItem === item) return;
  currentHoverItem = item;
  img.src = item.dataset.img;
  gsap.to(preview, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out', overwrite: true });
}
function hidePreview() {
  if (!currentHoverItem) return;
  currentHoverItem = null;
  gsap.to(preview, { opacity: 0, scale: 0.85, duration: 0.4, ease: 'power3.out', overwrite: true });
}

function syncHoverAtCursor() {
  if (lastX < 0) return;
  const el = document.elementFromPoint(lastX, lastY);
  const item = el && el.closest && el.closest('[data-img]');
  if (item) showPreview(item); else hidePreview();
}

document.addEventListener('pointermove', e => {
  lastX = e.clientX; lastY = e.clientY;
  xTo(e.clientX); yTo(e.clientY);
  syncHoverAtCursor();
});
lenis.on('scroll', syncHoverAtCursor);              // ← the key line
window.addEventListener('scroll', syncHoverAtCursor, { passive: true });  // fallback
document.addEventListener('mouseleave', hidePreview);
```

This pattern (cursor-position + `elementFromPoint` + scroll sync) is the right way to do *any* hover-driven UI behind smooth scroll: image previews, custom cursor state changes, magnetic regions, hover-driven shaders. **Treat `mouseleave` as advisory under Lenis; the cursor's screen position is the only truth.**

See [chinese-editorial-studio.html](../examples/chinese-editorial-studio.html) for the full working pattern.

## Link underline animations

Default `text-decoration: underline` is dead-on-arrival. Premium underlines draw on/off:

```css
.link {
  position: relative;
  text-decoration: none;
}
.link::after {
  content: '';
  position: absolute;
  left: 0; bottom: -2px;
  width: 100%; height: 1px;
  background: currentColor;
  transform-origin: right;
  transform: scaleX(0);
  transition: transform 0.5s cubic-bezier(0.7, 0, 0.3, 1);
}
.link:hover::after {
  transform-origin: left;
  transform: scaleX(1);
}
```

The flip from `right` to `left` origin is what makes it feel deliberate — line goes from full on hover, retracts opposite direction on leave.

### Variant: split-flip underline (text replaces itself on hover)
```css
.link {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
}
.link span {
  display: inline-block;
  transition: transform 0.5s cubic-bezier(0.7, 0, 0.3, 1);
}
.link::before {
  content: attr(data-text);
  position: absolute;
  top: 100%;
  transition: transform 0.5s cubic-bezier(0.7, 0, 0.3, 1);
}
.link:hover span { transform: translateY(-100%); }
.link:hover::before { transform: translateY(-100%); }
```

## Button micro-interactions

### Fill from cursor position
```jsx
const btn = useRef();
function onMove(e) {
  const r = btn.current.getBoundingClientRect();
  btn.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
  btn.current.style.setProperty('--my', `${e.clientY - r.top}px`);
}
```
```css
.btn {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.btn::before {
  content: '';
  position: absolute;
  left: var(--mx); top: var(--my);
  width: 0; height: 0;
  background: #fff;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.6s ease, height 0.6s ease;
  z-index: -1;
}
.btn:hover::before { width: 400px; height: 400px; }
```

## Drag interactions

For sliders, drag-to-rearrange, "throw" interactions — use **Draggable** (GSAP plugin, free):

```js
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
gsap.registerPlugin(Draggable, InertiaPlugin);

Draggable.create('.slide', {
  type: 'x',
  inertia: true,
  edgeResistance: 0.8,
  bounds: '.slider-container',
});
```

## Hover-revealed image grids (the "stacked stack" trick)

When you hover a thumbnail, sibling thumbnails subtly shift away and the hovered one scales/highlights. The Awwwards-grid-feel.

```js
const items = gsap.utils.toArray('.grid-item');

items.forEach((item, i) => {
  item.addEventListener('mouseenter', () => {
    items.forEach((other, j) => {
      if (j === i) return;
      const offset = j < i ? -8 : 8;
      gsap.to(other, { x: offset, opacity: 0.6, duration: 0.6, ease: 'power3.out' });
    });
    gsap.to(item, { scale: 1.03, duration: 0.6, ease: 'power3.out' });
  });
  item.addEventListener('mouseleave', () => {
    gsap.to(items, { x: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' });
  });
});
```

## Sound feedback (optional)

```js
import { Howl } from 'howler';

const sounds = {
  hover: new Howl({ src: ['/sfx/hover.mp3'], volume: 0.15 }),
  click: new Howl({ src: ['/sfx/click.mp3'], volume: 0.3 }),
};

let muted = true;  // default OFF until user toggles
document.querySelector('#sound-toggle').addEventListener('click', () => {
  muted = !muted;
  Howler.mute(muted);
});

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => !muted && sounds.hover.play());
  el.addEventListener('click', () => !muted && sounds.click.play());
});
```

Mandatory: visible mute toggle, default off, very low volume, sub-100ms sounds.

## Accessibility — non-negotiable

Every interaction must:

- **Respect `prefers-reduced-motion`** — wrap magnetic/cursor/parallax effects in a media query check
- **Provide keyboard equivalents** — magnetic effect doesn't apply on focus, but focus state must be clearly visible
- **Preserve focus-visible** — never `outline: none` without replacing with a clearly visible ring
- **Not depend on hover for content** — hover image previews must have a default visible state for touch users

```css
@media (prefers-reduced-motion: reduce) {
  .cursor { display: none; }
  body { cursor: auto; }
}
@media (hover: none) {
  /* drop magnetic, custom cursor, hover-only reveals */
}
```
