# Accessibility — premium 不是跳过 a11y 的借口

> **为什么单列一份**：awwwards 级站点的翻车重灾区就是可访问性——自定义光标抢焦点、滚动劫持困住键盘用户、为审美牺牲对比度、WebGL 无降级、split-text 把句子拆成单字让屏幕阅读器读成乱码。**炫酷和可访问不是二选一**，下面是如何两者兼得。
>
> 自动化审计接 [verification-runbook.md §D](verification-runbook.md)（axe-core）。本文件讲**怎么写才不违规**。

## 高端站点特有的 5 个 a11y 杀手（按出现频率）

### 1. 自定义光标 / 磁性按钮抢走焦点与点击

自定义光标常用 `pointer-events: none` 的浮层跟随鼠标——没问题。但**磁性按钮**若用 JS 包了一层 `<div onclick>` 而非真 `<button>`，键盘用户完全够不到。

```html
<!-- ✗ 错：div 不可聚焦、不响应 Enter/Space -->
<div class="magnetic-btn" onclick="submit()">发送</div>

<!-- ✓ 对：真 button，磁性效果只加在视觉变换上 -->
<button class="magnetic-btn" type="submit">发送</button>
```
```css
/* 自定义光标隐藏系统光标时，键盘用户仍需 focus ring */
@media (any-pointer: fine) { body { cursor: none; } }  /* 仅精细指针隐藏 */
.magnetic-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
```

### 2. 滚动劫持（Lenis / 横向滚动 / pin）困住键盘和辅助技术

平滑滚动和 pinned section 常吃掉键盘的 `Space`/`PageDown`/方向键滚动，或让 Tab 聚焦到屏幕外元素却不滚动到它。

- Lenis 默认**不**拦截键盘滚动，但要确认没手动 `preventDefault` 键盘事件。
- 横向滚动区：保证 Tab 到区内元素时它会**滚入视口**（`scroll-margin` + 元素可聚焦）。
- 提供「跳到主内容」skip link，pinned 长叙事尤其需要。

```html
<a href="#main" class="skip-link">跳到主内容</a>
<style>
.skip-link { position:absolute; left:-9999px; }
.skip-link:focus { left:1rem; top:1rem; z-index:9999; }
</style>
```

### 3. split-text 揭示动画破坏屏幕阅读器语义

把 `<h1>我们做老派好东西</h1>` 按字拆成 `<span>我</span><span>们</span>…` 后，屏幕阅读器会逐字顿读（中文尤其灾难）。

```html
<!-- ✓ 对：原文放 aria-label，拆出的字对 AT 隐藏 -->
<h1 aria-label="我们做老派好东西">
  <span aria-hidden="true">我</span><span aria-hidden="true">们</span>…
</h1>
```
GSAP 官方 `SplitText` 有 `aria` 配置项自动处理（见 [_canonical-facts.md §5](_canonical-facts.md)，新项目用它而非 split-type，正是原因之一）。

### 4. 对比度为「高级感」让路

奶油底 + 浅金文字、深色 + 低饱和灰字，常跌破 WCAG。用 OKLCH 时可在代码里推算对比，但**最终以 axe 的 `color-contrast` 实测为准**。

- 正文/小字：对比度 ≥ **4.5:1**（WCAG AA）
- 大字（≥ 24px 或 ≥ 18.66px bold）：≥ **3:1**
- OKLCH 速算：两色 L 差 ≈ 0.5 大致够 AA 大字；但**不要只靠速算**，跑 axe。

### 5. WebGL / canvas / shader 无文本替代与降级

shader hero、3D 场景对屏幕阅读器是空洞；WebGL 失败（旧 GPU / 上下文丢失）时不能白屏。

```html
<canvas id="hero" role="img" aria-label="流动的品牌色背景动画"></canvas>
<noscript><img src="hero-fallback.avif" alt="品牌主视觉"></noscript>
```
- 检测 WebGL 不可用 → 换静态 `<img>` 兜底（见 [graceful-degradation.md](graceful-degradation.md)）。
- 监听 `webglcontextlost` 恢复或降级。

## 超越 prefers-reduced-motion 的用户偏好媒体查询

`prefers-reduced-motion` 大家都知道（见 [performance.md](performance.md)）。高端站还应处理另外两个，成本极低：

### `prefers-contrast: more` — 高对比需求用户

```css
@media (prefers-contrast: more) {
  :root {
    --ink: #000;            /* 墨色 → 纯黑 */
    --muted: var(--ink);    /* 取消低对比的次要文字 */
    --rule: rgba(0,0,0,.6); /* 描边加重 */
  }
  * { text-shadow: none !important; }  /* 去掉削弱可读性的柔化 */
}
```

### `forced-colors: active` — Windows 高对比模式 / 强制颜色

强制颜色模式下，系统会覆盖你的颜色。**关键是别让背景图/shader 把文字吃掉**：

```css
@media (forced-colors: active) {
  .glass, .shader-hero { background: Canvas; }   /* 用系统颜色关键字 */
  button { border: 1px solid ButtonText; }        /* 确保边界可见 */
  .icon { forced-color-adjust: auto; }
}
```

## 键盘与 ARIA 基线（每个站都要过）

- **所有交互元素是原生语义标签**：`<button>` / `<a href>` / `<input>`，不是 `<div onclick>`。
- **焦点顺序符合视觉顺序**：CSS `order` / 绝对定位错位时，DOM 顺序仍要合理。
- **`:focus-visible` 全覆盖**：每个可聚焦元素有可见 focus ring（premium 可定制样式，但不能 `outline: none` 了事）。
- **模态/抽屉做焦点管理**：打开时焦点移入、`Esc` 关闭、关闭后焦点还原、焦点 trap 在内部（详见 [functional-components.md](functional-components.md)）。
- **图标按钮有可读名**：`aria-label`；纯装饰图标 `aria-hidden="true"`。
- **动态内容用 live region**：表单提交结果、加载完成等用 `aria-live="polite"`。
- **`<html lang>` 必设**：中文 `zh-Hans`/`zh-Hant`，否则 AT 用错语音、浏览器选错字形。

## 落地 checklist（接 verification-runbook §D 跑 axe 验证）

- [ ] axe-core `violations: 0`（[verification-runbook.md §D](verification-runbook.md)）
- [ ] 全站 Tab 走一圈：焦点可见、顺序合理、能回到起点、不被困
- [ ] 自定义光标/磁性元素底层是原生 `<button>`/`<a>`
- [ ] split-text 标题有 `aria-label`，碎片 `aria-hidden`
- [ ] 对比度 AA：正文 ≥ 4.5:1、大字 ≥ 3:1（axe color-contrast 无违规）
- [ ] WebGL/canvas 有 `aria-label` + 静态 fallback + `<noscript>`
- [ ] skip link 存在（长页/pinned 叙事必备）
- [ ] `prefers-reduced-motion` / `prefers-contrast` / `forced-colors` 三个媒体查询都处理
- [ ] 模态焦点管理完整（移入/Esc/还原/trap）
- [ ] `<html lang>` 正确

> 注：自动化工具（axe）只能抓 ~30–50% 的 WCAG 问题。键盘走查和真实屏幕阅读器（NVDA/VoiceOver）测试**需手动**——在交付报告里诚实标注（见 [verification-runbook.md](verification-runbook.md) 末"只能手动的项"）。完整 WCAG 合规需人工 + 辅助技术专家评审，工具不能替代。
