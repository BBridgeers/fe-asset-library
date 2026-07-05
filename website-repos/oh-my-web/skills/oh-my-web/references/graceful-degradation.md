# Graceful Degradation — 统一降级矩阵与能力检测

> **为什么需要这份**：现在每个特性各说各的 fallback（modern-css-2026 说 scroll-driven 要兜底、tech-stack 说 WebGL 要降级、accessibility 说 shader 要静态图），但**没有一张全局视图**，容易漏。这份给一张「特性 × 缺失时怎么办」的总表 + 一段标准能力检测引导代码，让降级成为**默认动作**而非事后补丁。
>
> 浏览器支持的权威数据见 [_canonical-facts.md §1](_canonical-facts.md)——本文件只讲"不支持时做什么"。

## 核心原则：渐进增强，不是优雅降级

先搭一个**在最差环境也能用、能读、好看**的基线（语义 HTML + 真实调色字体 + CSS 静态态），再往上叠增强（scroll-driven、shader、anchor positioning）。每层增强都包在特性检测里。这样：

- 老 Safari / Firefox stable / 低端 GPU 拿到干净的基线，不是白屏或错位。
- 现代 Chrome 拿到全套。
- **基线本身就是 `prefers-reduced-motion` 的静态态**——一份投入，两处收益。

## 降级矩阵 —— 特性缺失时做什么

| 增强特性 | 检测方式 | 不支持时的 fallback |
|---|---|---|
| **scroll-driven animations** | `@supports (animation-timeline: view())` / JS `CSS.supports(...)` | IntersectionObserver 触发 class，或 ScrollTrigger（Safari<26 / FF stable 必备，见 _canonical-facts §1） |
| **Anchor Positioning** | `@supports (anchor-name: --x)` | Floating UI 或 JS 定位（非 Chromium 一半流量必备） |
| **View Transitions（同文档）** | `if (document.startViewTransition)` | 直接执行 DOM 改动，无过渡（功能不受损） |
| **View Transitions（跨文档）** | CSS `@view-transition` 自动 | 普通跳转，零 fallback 成本 |
| **WebGL / shader hero** | 见下方 `detectWebGL()` | 静态 AVIF/WebP 图 + CSS 渐变兜底；`<noscript>` 再兜一层 |
| **WebGPU** | `if (navigator.gpu)` | WebGL2（Three.js `WebGPURenderer` 自动回退） |
| **`@scope`** | `@supports (selector(:scope))` 近似 | BEM 命名空间（FF 缺失） |
| **`text-wrap: balance/pretty`** | 无需检测 | 不支持就普通换行，纯增强 |
| **`backdrop-filter`（玻璃）** | `@supports (backdrop-filter: blur(1px))` | 半透明纯色背景 `color-mix` |
| **variable fonts** | `@supports (font-variation-settings: normal)` | 静态字重 woff2 |
| **JS 完全禁用 / 加载失败** | `<noscript>` + CSS-only 基线 | 内容可读、导航可用、表单可提交（原生 action） |
| **慢网络 / 省流量** | `navigator.connection.saveData` | 禁自动播视频、降级到静态图、跳过重资源 |

## 标准能力检测引导

放在入口处尽早跑，给 `<html>` 打能力 class，CSS/JS 据此分流：

```js
// capability-detect.js —— 尽早执行（hero 渲染前）
const html = document.documentElement;

// WebGL 检测（shader/3D 决策用）
function detectWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext &&
      (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch { return false; }
}

const caps = {
  webgl:       detectWebGL(),
  webgpu:      'gpu' in navigator,
  scrollDriven: CSS.supports('animation-timeline: view()'),
  anchor:      CSS.supports('anchor-name: --x'),
  viewTransition: 'startViewTransition' in document,
  reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
  saveData:    navigator.connection?.saveData === true,
};

// 打 class 供 CSS 分流：.has-webgl / .no-webgl 等
for (const [k, v] of Object.entries(caps)) {
  html.classList.add((v ? 'has-' : 'no-') + k.replace(/([A-Z])/g, '-$1').toLowerCase());
}
```

CSS 据此分流示例：
```css
/* 默认（基线）：静态渐变 hero */
.hero { background: linear-gradient(135deg, var(--ink), var(--accent)); }
/* 增强：支持 WebGL 才挂 shader canvas（canvas 默认 display:none） */
.has-webgl .hero-shader { display: block; }
.has-webgl .hero { background: none; }
/* 省流量/弱设备：强制回到静态 */
.save-data .hero-shader, .no-webgl .hero-shader { display: none; }
```

## 弱设备性能降级（不只是"支持/不支持"）

支持 ≠ 跑得动。低端 GPU 上 shader 可能掉到 20fps。加运行时降级：

- **首帧测帧率**：开头几百 ms 采样 rAF 间隔，低于阈值就降级（关后处理、降 DPR、停粒子）。
- **`navigator.hardwareConcurrency`** 低（≤ 4）→ 默认保守画质。
- **`matchMedia('(hover: none)')`** → 移动/触屏，禁用 hover-only 效果和自定义光标。
- DPR 封顶 `Math.min(devicePixelRatio, 2)`（见 [performance.md](performance.md)）。

## 降级 checklist

- [ ] 无 JS 时内容可读、导航可用、表单原生可提交（`<noscript>` + 语义 HTML）
- [ ] 每个"增强特性"都有检测 + fallback（对照上方矩阵）
- [ ] WebGL/WebGPU 有静态图兜底，且 `webglcontextlost` 有处理
- [ ] scroll-driven / anchor positioning 在 Safari/Firefox 实测过 fallback 路径（不是只在 Chrome 看好了就交）
- [ ] `saveData` / `hover: none` / 低 `hardwareConcurrency` 有保守分支
- [ ] 基线静态态与 `prefers-reduced-motion` 静态态是同一份、且是设计过的
- [ ] 用 [verification-runbook.md](verification-runbook.md) 在多档 `preview_resize` + 模拟下验证降级