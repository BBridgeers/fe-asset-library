# Verification Runbook — 把声明式 checklist 变成可执行验证

> **这份文件解决一个真问题**：SKILL.md 末尾的 30 项 verification 全是 `[ ]` 勾选框，靠模型**自己声称**通过——"INP < 200ms"、"Lighthouse ≥ 85"、"无 CLS" 全凭嘴说，skill 本身一行都没测。这是它最像噱头的地方。
>
> **本 runbook 的转变**：verification 的产物从「勾选框」变成「**工具输出 + 截图**」。每条 check 映射到一条可在本环境真实运行的动作（`preview_*` MCP 工具 / `npx` 命令 / 注入脚本）。**不能再口头声称达标，必须贴证据。**
>
> 适用：Step 0 的 **C 档（full track）** 全部跑；**B 档（light）** 只跑标 `[Hard Floor]` 的；A 档局部修改按改动点抽相关项。

## 前置：怎么把站点跑起来

本环境用 `preview_*` MCP 工具，**不要用 Bash 起 server**。

1. 若项目有 `.claude/launch.json` → `preview_start` 对应配置名。
2. 纯静态 HTML（如本 skill 的 examples/）→ 也可 `preview_start` 一个静态 server 指向该目录。
3. 起来后 `preview_list` 拿 serverId，后续所有工具都用它。

> 验证动画/交互**不能靠读代码**。必须真在 preview 里跑、看输出。

---

## 核心映射表 — 每条声明 → 可执行动作 → 证据

### A. 运行时正确性（最高优先，先跑这组）

| 声明式 check | 可执行动作 | 通过证据 |
|---|---|---|
| `[Hard Floor]` 无 console 错误 | `preview_console_logs level=error` | 输出为空，或贴出仅剩的可解释告警 |
| `[Hard Floor]` 无 JS 运行时异常 | `preview_console_logs level=all` 扫 `Uncaught` / `TypeError` | 无未捕获异常 |
| 无失败网络请求 | `preview_network filter=failed` | 无 4xx/5xx（字体/图/API 全 200） |
| 关键 API 数据正确 | `preview_network requestId=<id>` 看 response body | 贴关键字段值 |
| 首屏无 FOUC/FOUT | `preview_screenshot` 在 load 后立即截 + 看 `preview_logs` 有无字体 swap 闪烁 | 截图首帧即成品态 |

### B. 视觉与布局（截图 + inspect 双证据，不只靠肉眼）

| 声明式 check | 可执行动作 | 通过证据 |
|---|---|---|
| 调色板/字体真的生效 | `preview_inspect selector=<el> styles=['color','font-family','background']` | computed 值匹配设计 token，**不是** `Microsoft YaHei`/`Inter`/系统默认 |
| 间距/字号符合设计 | `preview_inspect` 读 `padding`/`font-size`/`line-height` | 数值匹配；中文正文 line-height ≥ 1.7 |
| 无布局跳动（CLS） | load 瞬间 + 1s 后各 `preview_screenshot` 对比；DevTools 思路见下方 §CLS | 两帧无位移 |
| 响应式不崩 | `preview_resize preset=mobile` / `tablet` / `desktop` 各截图 | 三档都不溢出/不重叠 |
| 暗色模式正确 | `preview_resize colorScheme=dark` + 截图 | 暗色态是设计过的，不是反色 |
| 整体成品感 | `preview_screenshot` 全页 | 贴给用户看，达到"敢发 Are.na"标准 |

### C. 交互（真点真填，不假设）

| 声明式 check | 可执行动作 | 通过证据 |
|---|---|---|
| `[Hard Floor]` 按钮/链接可点且有反应 | `preview_click selector=<btn>` → `preview_snapshot` 看状态变化 | DOM/路由按预期变化 |
| 表单校验工作 | `preview_fill` 填非法值 → `preview_click` 提交 → `preview_snapshot` | 错误态出现；填合法值→成功态 |
| 导航/菜单可用 | `preview_click` 展开移动菜单 → snapshot | 菜单打开、可关闭、焦点正确 |
| hover 效果存在 | `preview_eval` 派发 `mouseenter` 或读 `:hover` 计算样式 | 有非默认反应 |

### D. 可访问性（接 axe-core 自动化，这是 awwwards 站重灾区）

注入 axe-core 跑真实审计，而不是声称"已注意 a11y"：

```js
// preview_eval 里执行：动态加载 axe-core 并运行
await (async () => {
  if (!window.axe) {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/axe-core@4/axe.min.js';
    document.head.appendChild(s);
    await new Promise(r => s.onload = r);
  }
  const res = await axe.run();
  return {
    violations: res.violations.length,
    items: res.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length }))
  };
})();
```

| 声明式 check | 可执行动作 | 通过证据 |
|---|---|---|
| `[Hard Floor]` 无严重 a11y 违规 | 上面 axe.run() | `violations: 0`，或贴出仅剩的 minor 项并说明 |
| `[Hard Floor]` focus 可见 | `preview_eval` 模拟 Tab：`document.activeElement` 逐个走 | 每个可交互元素有可见 focus ring |
| 键盘不被困住 | Tab 走一圈能回到起点，自定义光标/滚动劫持不拦截键盘 | 焦点环完整 |
| 对比度达标 | axe 的 `color-contrast` 规则已覆盖 | 无 color-contrast violation |

### E. 性能（跑真分数，不背阈值）

阈值唯一权威见 [_canonical-facts.md §4](_canonical-facts.md)。

| 声明式 check | 可执行动作 | 通过证据 |
|---|---|---|
| Lighthouse Perf ≥ 95桌面/85移动 | `npx unlighthouse --site <url>` 或 `npx lighthouse <url> --output=json --quiet --chrome-flags="--headless"` | 贴真实分数（**注意**：preview 起的 dev server 是未压缩未优化的，dev 分数偏低属正常；要测得跑 production build） |
| 无 CLS | DevTools Rendering 面板的 Layout Shift 叠加；自动化用 web-vitals 库（见下） | CLS < 0.05 |
| INP < 200ms | ⚠️ **半自动**：注入 web-vitals 自测，但真实 p75 仍需手动 DevTools > Performance > Interactions 面板录制 | 贴 onINP 读数 + 标注"dev 环境参考值" |
| 60fps 动画 | ⚠️ **手动**：DevTools Performance 录制看帧线 | 录屏/帧线无掉帧 |

web-vitals 自测注入（INP/CLS/LCP 实时读数）：
```js
// preview_eval：
await (async () => {
  const { onINP, onCLS, onLCP } = await import('https://unpkg.com/web-vitals@4?module');
  const out = {};
  onCLS(m => out.CLS = m.value);
  onLCP(m => out.LCP = m.value);
  onINP(m => out.INP = m.value);   // 需先与页面交互才有值
  return new Promise(r => setTimeout(() => r(out), 3000));
})();
```

### F. Reduced-motion（必须是设计过的静态态，不是退化态）

| 声明式 check | 可执行动作 | 通过证据 |
|---|---|---|
| `[Hard Floor]` 尊重 prefers-reduced-motion | `preview_eval` 模拟：`matchMedia('(prefers-reduced-motion: reduce)')` 下重载 + 截图 | 动画收敛、Lenis 关闭、intro 跳过 |
| 静态态仍美观 | 上述截图 | 是另一种编辑感美学，不是残缺 |

---

## 只能手动的项（诚实标注，不假装测了）

以下本环境无法完全自动化，**必须明确告诉用户"需你手动验证"**，不要勾选后当已完成：

- **真机移动端测试** — Chrome 移动模拟会谎报 GPU；真实掉帧只在真机暴露。
- **真实 trackpad 动量滚动** — 惯性滚动的 jank 读代码看不出。
- **INP p75 真值** — 需 DevTools Interactions 面板对真实交互录制（自测注入只给参考值）。
- **WeChat in-app webview** — 微信内是另一套 webview，中文字体/WebGL 行为可能不同。
- **生产环境 Lighthouse** — dev server 未压缩，分数不代表 production；要 build 后测。

## 输出格式 — verification 报告该长什么样

跑完后给用户一段**带证据**的报告，而不是空勾选框：

```
## Verification（C 档 full track）
✅ 运行时：console 0 error / network 0 failed（preview_console_logs + preview_network 已跑）
✅ a11y：axe violations = 0（已注入 axe-core 运行，贴结果）
✅ 视觉：调色 token computed 值已 inspect 确认；mobile/tablet/desktop 三档截图见上
✅ reduced-motion：静态态截图见上，Lenis 已关
⚠️ 性能：dev 环境 web-vitals 参考 CLS=0.02 / LCP=1.1s；Lighthouse 生产分数 + INP p75 **需你 build 后手动测**
⚠️ 真机/trackpad/微信 webview：**需你手动验证**（本环境测不了）
```

关键原则：**自动能测的贴真实输出；测不了的明说测不了**——这才是"先定验证标准再动手"的闭环，而不是纸面承诺。
