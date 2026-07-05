# Framework Integration — GSAP / Lenis / R3F 在真实框架里的失败模式手册

> **为什么需要这份**：tech-stack.md 用一行带过「Next 里 wrap R3F、lazy-load Lenis」，但真实项目最常炸的就在这些集成缝隙——SSR hydration mismatch、`'use client'` 边界、动画清理、Strict Mode 双调用。这份是**失败模式手册**：列出每个坑的症状、根因、修法。
>
> GSAP 具体 API 写法以官方 `gsap-react` / `gsap-frameworks` skill 为准（见用户 CLAUDE.md 的分工约定）；本文件管**框架集成层的陷阱**。

## React / Next.js（App Router）

### 坑 1：`window is not defined` —— SSR 阶段访问浏览器 API

**症状**：build 或 SSR 时报 `window`/`document is not defined`。
**根因**：Lenis、ScrollTrigger、Three.js 在模块顶层或组件渲染期就摸了浏览器全局，但 SSR 在 Node 里跑，没有 `window`。
**修**：
```jsx
'use client';                       // ① 这些组件必须是 client component
import { useEffect } from 'react';

export default function SmoothScroll() {
  useEffect(() => {                 // ② 浏览器 API 只在 effect 里碰（effect 不在 SSR 跑）
    let lenis;
    import('lenis').then(({ default: Lenis }) => {   // ③ 动态 import 避免 SSR 解析
      lenis = new Lenis();
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    });
    return () => lenis?.destroy();   // ④ 卸载清理
  }, []);
  return null;
}
```
R3F 的 `<Canvas>` 在 Next 里：`dynamic(() => import('./Scene'), { ssr: false })`。

### 坑 2：hydration mismatch —— 服务端和客户端首帧 DOM 不一致

**症状**：控制台 `Hydration failed because the initial UI does not match`；动画初始态闪一下。
**根因**：动画库在客户端立即改了 DOM（如 GSAP `set` 隐藏元素），但 SSR 出的 HTML 是未改的，两者对不上。
**修**：
- 初始态用 **CSS** 设（如 `opacity: 0`），别依赖 JS 在 hydration 前改 DOM。
- 或用 `useGSAP`（见坑 4）把动画绑定推迟到 mount 后。
- 别在 SSR 输出和首次 client render 之间用 `Math.random()`/`Date.now()` 产生不同内容。

### 坑 3：`'use client'` 边界画太大，整页变 client

**症状**：本可 server-render 的内容全成了 client bundle，首屏 JS 暴涨、SEO 受损。
**根因**：在页面顶层加了 `'use client'`，整棵树都被拉到客户端。
**修**：把 `'use client'` **下推到真正需要交互的叶子组件**（光标、shader、滚动容器），让静态内容留在 server component。用 `children` prop 把 server 内容透传进 client 容器：
```jsx
// SmoothScroll 是 client，但它的 children 仍可以是 server-rendered
<SmoothScroll><ServerRenderedArticle /></SmoothScroll>
```

### 坑 4：React Strict Mode 双调用导致动画重复绑定

**症状**：开发环境动画播两次、ScrollTrigger 重复、监听器泄漏（生产正常但开发诡异）。
**根因**：React 18+ Strict Mode 故意把 effect mount→unmount→mount 跑两遍，验证清理是否正确。没清理的副作用就重复了。
**修**：用官方 **`useGSAP`**（`@gsap/react`），它自动 `gsap.context()` 作用域化 + 卸载时 `revert()`，天然抗双调用：
```jsx
import { useGSAP } from '@gsap/react';
useGSAP(() => {
  gsap.to('.box', { x: 100 });      // 作用域内创建的 tween/ScrollTrigger
}, { scope: containerRef });        // 卸载自动清理，Strict Mode 安全
```
非 useGSAP 场景：effect 里手动 `return () => { tween.kill(); st.kill(); }`。

### 坑 5：ScrollTrigger 与 Lenis 不同步

**症状**：pin/scrub 位置错乱、滚动到一半跳。
**根因**：Lenis 接管了滚动，但没告诉 ScrollTrigger 用 Lenis 的滚动值。
**修**：把 Lenis 的 `scroll` 事件接到 `ScrollTrigger.update`，并用 `gsap.ticker` 驱动 Lenis 的 raf：
```js
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```
(精确 API 以官方 `gsap-scrolltrigger` skill 为准。)

## Vue / Nuxt

- **生命周期**：动画在 `onMounted` 里建，`onBeforeUnmount` 里 `kill`。SSR（Nuxt）下浏览器 API 同样只在 `onMounted` 碰。
- **作用域**：用 `gsap.context(() => {...}, scopeEl)` 圈定选择器，卸载时 `ctx.revert()`。
- **3D**：Nuxt 用 **TresJS**（Vue 版 R3F），不是 R3F。
- **Nuxt SSR**：把含浏览器 API 的组件用 `<ClientOnly>` 包，或 `.client.vue` 后缀。
- 细节以官方 `gsap-frameworks` skill 为准。

## Svelte / SvelteKit

- **生命周期**：`onMount` 建动画，return 一个清理函数（Svelte 会在卸载时调）或用 `onDestroy`。
- **3D**：用 **Threlte**（Svelte 版 R3F）。
- **SvelteKit SSR**：`onMount` 只在客户端跑，浏览器 API 放这里安全；或 `browser` 判断（`import { browser } from '$app/environment'`）。
- 别在组件顶层模块作用域 `new Lenis()`——会在 SSR 执行。

## Astro

- Astro 默认零 JS、静态优先。动画放 **island**：含 R3F 的用 React island（`client:only="react"` 跳过 SSR）。
- Lenis 放全局 client script（`<script>` 标签，Astro 默认 defer 且只客户端跑）。
- 大部分内容保持静态 server-render，只 hydrate 真需要动的岛——这与 Astro 的优势一致，也天然规避了多数 SSR 坑。

## 通用清理 checklist（任何框架，防内存泄漏与重复绑定）

组件卸载时必须清理，否则 SPA 路由切换累积泄漏、动画重复：

- [ ] GSAP tween / timeline：`.kill()`（或 `useGSAP`/`gsap.context().revert()` 自动）
- [ ] **每一个** ScrollTrigger：`.kill()`（pin 会留 DOM 痕迹，尤其要清）
- [ ] Lenis 实例：`.destroy()`
- [ ] Three.js：`renderer.dispose()` + geometry/material/texture 各自 `.dispose()` + 取消 rAF 循环
- [ ] 事件监听 / `ResizeObserver` / `IntersectionObserver`：对应 `removeEventListener` / `.disconnect()`
- [ ] `requestAnimationFrame`:存 id 并 `cancelAnimationFrame`
- [ ] 浏览器 API（`window`/`document`/WebGL）只在 mount 后的生命周期钩子里访问，不在模块顶层/渲染期
- [ ] SSR 框架：含浏览器 API 的组件正确隔离（`'use client'` 叶子 / `<ClientOnly>` / `client:only` / dynamic ssr:false）
- [ ] 验证：开发环境（Strict Mode 双调用）下动画只播一次、路由来回切换无累积、无 console 泄漏告警
