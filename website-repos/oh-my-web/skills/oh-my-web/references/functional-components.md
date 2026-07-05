# Functional Components — 让站点"能用"，不只是"好看"

> **为什么需要这份**：本 skill 原本的 reference 全偏"展示性"（hero / shader / marquee / cursor），缺真实项目必需的"功能性"。一个只会做炫酷首屏却交付不了一个可用联系表单的 skill 不算完备。**这份补的是硬功能**——可访问的导航、有完整状态的表单、焦点管理正确的模态、以及 AI 最常漏的非 happy-path 状态。
>
> 美学仍按主 skill 的方向走；这里管的是**结构正确性与状态完整性**。a11y 细节见 [accessibility.md](accessibility.md)，交互验证见 [verification-runbook.md §C](verification-runbook.md)。

## 黄金法则：永远设计四种状态，不只 happy path

AI 生成 UI 最常见的缺陷是**只做了"一切正常、有数据"的那一种**。每个会加载数据或接受输入的组件，都要明确设计：

| 状态 | 何时出现 | 不做会怎样 |
|---|---|---|
| **Empty（空）** | 无数据、搜索无结果、首次使用 | 用户以为坏了 |
| **Loading（加载）** | 请求中 | 白屏/跳动，感觉卡死 |
| **Error（错误）** | 请求失败、校验不通过 | 用户卡住不知所措 |
| **Success/Ideal（理想）** | 有数据 | —— |

空态和错误态是**设计机会**，不是补丁：一句有品的文案 + 一个明确的下一步动作，比冷冰冰的 "No data" 高级得多。加载态优先用**骨架屏（skeleton）**而非转圈 spinner（见下）。

## 表单 —— 校验 / 错误 / 成功 全态

```html
<form novalidate>  <!-- novalidate 关掉浏览器原生气泡，自己控样式，但仍用原生约束做语义 -->
  <div class="field">
    <label for="email">邮箱</label>
    <input id="email" name="email" type="email" required
           aria-describedby="email-err" autocomplete="email">
    <p id="email-err" class="error" role="alert" hidden>请输入有效邮箱</p>
  </div>
  <button type="submit">提交</button>
  <p class="form-status" role="status" aria-live="polite"></p>  <!-- 成功/失败播报 -->
</form>
```

要点：
- **`<label for>` 必关联**，或 `aria-label`。占位符 `placeholder` **不能**当 label（消失后用户忘了填什么）。
- **错误信息 `role="alert"`**，出现时 AT 立即播报；用 `aria-describedby` 关联到输入框。
- **成功/全局状态 `role="status"` + `aria-live="polite"`**。
- **`autocomplete`** 属性给对（`email`/`name`/`tel`/`current-password`…），省事且可访问。
- **提交中禁用按钮**并显示 loading，防重复提交。
- 校验时机：失焦（blur）首次校验 + 提交时全量校验，别每次 keystroke 都报红。

## 导航 / 移动端菜单 —— 可访问的汉堡

```html
<nav>
  <button class="menu-toggle" aria-expanded="false" aria-controls="menu" aria-label="打开菜单">
    <span class="bar"></span><span class="bar"></span>
  </button>
  <ul id="menu" class="menu" hidden>
    <li><a href="/work">作品</a></li>
    <li><a href="/studio">工作室</a></li>
  </ul>
</nav>
```
```js
const btn = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!open));
  menu.hidden = open;
  if (!open) menu.querySelector('a').focus();   // 打开时焦点移入
});
// Esc 关闭 + 焦点还原
menu.addEventListener('keydown', e => {
  if (e.key === 'Escape') { btn.setAttribute('aria-expanded','false'); menu.hidden = true; btn.focus(); }
});
```
关键：`aria-expanded` 状态同步、打开时焦点移入、`Esc` 关闭并还原焦点。动画用 GSAP/CSS 都行，但**状态与 a11y 属性先正确**。

## 模态 / 抽屉 —— 用原生 `<dialog>`，焦点管理免费

2026 首选原生 `<dialog>`：自带焦点 trap、`Esc` 关闭、`::backdrop`、top-layer 渲染——省掉一大堆手写逻辑。

```html
<button id="open">联系我们</button>
<dialog id="modal">
  <form method="dialog">
    <h2>联系</h2>
    <!-- …表单… -->
    <button value="cancel">取消</button>
    <button value="send">发送</button>
  </form>
</dialog>
```
```js
const modal = document.getElementById('modal');
document.getElementById('open').addEventListener('click', () => modal.showModal());
// showModal() 自动：焦点 trap、Esc 关闭、惰性化背景、关闭后焦点还原到触发元素
```
```css
dialog { /* 你的 premium 样式 */ }
dialog::backdrop { background: color-mix(in oklch, var(--ink) 60%, transparent); backdrop-filter: blur(8px); }
/* 入场动画用 @starting-style（见 modern-css-2026.md），无需 JS 状态 */
dialog[open] { animation: modal-in .3s cubic-bezier(.3,1,.3,1); }
```
**为什么不手写**：手写 `<div class="modal">` 要自己实现焦点 trap、`Esc`、背景惰性化、滚动锁、还原焦点——极易漏，是 a11y 高频翻车点。`<dialog>` 全免费。仅当需求超出原生能力（多步向导、复杂嵌套）才考虑手写并补全 [accessibility.md](accessibility.md) 的模态清单。

## 骨架屏 —— 比 spinner 高级的加载态

```css
.skeleton {
  background: linear-gradient(100deg,
    var(--paper-warm) 30%, color-mix(in oklch, var(--paper-warm), white 40%) 50%, var(--paper-warm) 70%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: 4px;
}
@keyframes shimmer { to { background-position: -200% 0; } }
@media (prefers-reduced-motion: reduce) { .skeleton { animation: none; opacity: .6; } }
```
骨架屏要**贴合真实内容的形状**（标题条、缩略图块），不是一个万能转圈。它让 LCP 感知更快、避免 CLS。

## 数据表格 / 列表 / 分页

- 真表格用 `<table>` + `<th scope>`，别用 `<div>` 网格冒充（破坏 AT 的行列导航）。
- 分页/无限滚动：分页对可访问性更友好；无限滚动必须留**键盘可达的"加载更多"**兜底，且别吃掉 footer。
- 排序按钮用 `aria-sort`；当前页 `aria-current="page"`。
- 大数据量考虑虚拟滚动，但保证 Tab 和 `Ctrl+F` 仍可用（虚拟化常破坏页内搜索——权衡说明给用户）。

## 组件交付 checklist

- [ ] 每个数据/输入组件都设计了 Empty / Loading / Error / Ideal 四态
- [ ] 加载态用骨架屏（贴合内容形状），非万能 spinner
- [ ] 表单：label 关联、错误 `role="alert"`、成功 `aria-live`、提交中禁用、`autocomplete` 给对
- [ ] 模态优先原生 `<dialog>`；手写则补全焦点 trap/Esc/还原
- [ ] 移动菜单：`aria-expanded` 同步、焦点移入、Esc 关闭还原
- [ ] 表格用语义 `<table>`；分页可键盘达；排序有 `aria-sort`
- [ ] 空态/错误态有有品文案 + 明确下一步，不是冷冰冰的 "No data"
- [ ] 全部交互过 [verification-runbook.md §C](verification-runbook.md) 的真实点击/填写验证
