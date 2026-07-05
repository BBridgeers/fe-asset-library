# Canonical Facts — 单一事实源 (Single Source of Truth)

> **这是本 skill 所有「易腐事实」的唯一权威来源。** 浏览器支持度、字体黑名单、库版本、Core Web Vitals 阈值 —— 只在这里定义一次。其他 reference 文件引用某条事实时，应写「见 `_canonical-facts.md`」而不是各自重抄一份数字。这样做的唯一目的：**杜绝多文件数据飘移导致的自相矛盾**（模型加载到哪份就信哪份，结果随机）。
>
> **维护规则：**
> - 每条事实带 `last-verified` 日期。距今 **> 6 个月** 视为可疑，使用前应联网 caniuse / MDN 复核。
> - 改任何数据后，运行 `scripts/check-consistency.sh` 确认没有别的文件还留着旧值。
> - 浏览器版本一律以 **caniuse / MDN 的 Baseline 判定** 为准，不写「2026 = 全部可用」这种乐观幻觉。

**本文件最后整体核实：2026-06-05**（搜索 MDN / caniuse / W3C 规范）

---

## 1. 浏览器特性支持矩阵

判定口径：
- **Baseline（广泛可用）** = Chrome / Edge / Firefox / Safari 四引擎都已稳定支持 ≥ 2.5 年。可直接用，无需 fallback。
- **Baseline（新近可用）** = 四引擎都支持但时间 < 2.5 年。可用，但对老设备用户建议 `@supports` 兜底。
- **部分支持** = 至少一个主引擎缺失或在 flag 后。**必须** `@supports` 特性检测 + JS/CSS fallback。
- **Chromium-only** = 仅 Chrome/Edge。必须 fallback，且不能当默认方案。

| 特性 | 状态 | Chrome/Edge | Safari | Firefox | 必须 fallback? | last-verified |
|---|---|---|---|---|---|---|
| **View Transitions（同文档 same-doc）** | Baseline 新近 | 111+ | 18+ | 133+ | 否（不支持时静默降级为瞬切） | 2026-06-05 |
| **View Transitions（跨文档 cross-doc / MPA）** | 部分支持 | 126+ | 未支持（开发中） | 未支持 | 否（CSS 被静默忽略，页面照常跳转，零 fallback 成本） | 2026-06-05 |
| **CSS scroll-driven animations**（`animation-timeline: view()/scroll()`） | 部分支持 | 115+ | **26+**（2025 秋，⚠️ 不是 18+） | flag 后（`layout.css.scroll-driven-animations.enabled`，stable 默认关） | **是** — `@supports (animation-timeline: view())` + IntersectionObserver fallback | 2026-06-05 |
| **CSS Anchor Positioning** | Chromium-only | 125+ | 未稳定（TP 中 flag 后） | flag 后（`layout.css.anchor-positioning.enabled`，默认关） | **是** — `@supports (anchor-name: --x)` + Floating UI / JS fallback | 2026-06-05 |
| **Popover API**（`popover` 属性） | Baseline 新近 | 114+ | 17+ | 125+ | 否 | 2026-06-05 |
| **`popover="hint"`**（hover tooltip） | 部分支持 | 126+ | 未支持 | flag 后 | 是 — 特性检测 | 2026-06-05 |
| **OKLCH 颜色** | Baseline | 111+ | 15.4+ | 113+ | 否 | 2026-06-05 |
| **Relative Color Syntax**（`oklch(from …)`） | Baseline 新近 | 119+ | 16.4+ | 128+ | 否（但建议保留静态 fallback 值） | 2026-06-05 |
| **`color-mix()`** | Baseline | 111+ | 16.2+ | 113+ | 否 | 2026-06-05 |
| **`@starting-style` + `transition-behavior: allow-discrete`** | Baseline 新近 | 117+ | 17.5+ | 129+ | 否 | 2026-06-05 |
| **`text-wrap: balance`** | Baseline 新近 | 114+ | 17.5+ | 121+ | 否（不支持时正常换行） | 2026-06-05 |
| **`text-wrap: pretty`** | 部分支持 | 117+ | 26+ | 未支持 | 否（渐进增强） | 2026-06-05 |
| **`text-spacing-trim`** | 部分支持 | 123+ | 未稳定 | 未支持 | 否（渐进增强，CJK 专用，见 §4） | 2026-06-05 |
| **`hanging-punctuation`** | 部分支持 | 未支持 | 长期支持 | 近期加入 | 否（纯渐进增强，Chrome 无效但不报错） | 2026-06-05 |
| **Container Queries**（`@container`） | Baseline | 105+ | 16+ | 110+ | 否 | 2026-06-05 |
| **`:has()`** | Baseline | 105+ | 15.4+ | 121+ | 否 | 2026-06-05 |
| **`@scope`** | 部分支持 | 118+ | 17.4+ | 未支持 | 是 — Firefox 缺失，需 `@supports` 或退回 BEM | 2026-06-05 |
| **WebGPU** | 部分支持 | 113+ | 26+（macOS Tahoe / iOS 26） | 141+（Win）/ 145+（Apple Silicon） | **是** — 默认仍用 WebGL2，WebGPU 仅特定场景（见 §3） | 2026-06-05 |
| **`<feDisplacementMap>`**（SVG 滤镜） | Baseline | 全支持 | 全支持 | 全支持 | 否（IE9 时代就有） | 2026-06-05 |

> ⚠️ **三条最易被旧文档写错、且后果严重的：**
> 1. **scroll-driven animations 是 Safari 26+，不是 18+。** Safari 18（2024秋）不支持。不写 fallback 会在大量 Safari 用户处直接失效。
> 2. **Anchor Positioning 是 Chromium-only。** 不能当默认方案。「Baseline 2026 / Safari 26+」是乐观幻觉。
> 3. **跨文档 View Transitions 仅 Chrome。** 但好在零 fallback 成本（不支持就普通跳转）。

---

## 2. 库与版本

| 库 | 当前权威版本/状态 | 关键事实 | last-verified |
|---|---|---|---|
| **GSAP** | 100% 免费（含全部 plugin） | 2024 中 Webflow 收购 GreenSock 后开源全部 plugin（SplitText/MorphSVG/ScrollSmoother/DrawSVG/MotionPath/Physics2D）。`npm install gsap` 即可，无需 Club 会员/token。 | 2026-06-05 |
| **GSAP SplitText** | 官方，随 GSAP 免费 | GSAP 3.13（2025-04）重写了 SplitText，**原生支持 emoji 和 CJK 分字**，resize / 语言切换更稳。 | 2026-06-05 |
| **split-type** | 第三方，0.3.x | 轻量替代，API 更简单。**但新项目优先用官方 `gsap.SplitText`**（CJK 支持更好，技术栈统一）。见 §5 裁定。 | 2026-06-05 |
| **Lenis** | ~3KB | 平滑滚动事实标准，Studio Freight 出品。不要用原生 `scroll-behavior: smooth`（trackpad 上 jerky 且不与 ScrollTrigger 同步）。 | 2026-06-05 |
| **Three.js** | r171+（2025-09） | `WebGPURenderer` 生产可用，自动 WebGL2 fallback。 | 2026-06-05 |
| **R3F / drei** | 随 Three 生态 | React 项目的 Three 封装。非 React 用原生 Three 或 OGL。 | 2026-06-05 |

## 3. WebGPU 使用边界

- **默认仍用 WebGL2**（覆盖广、无需特性检测分支）。
- **仅在以下场景升级 WebGPU**：compute shader、粒子 > 10k、ML/物理模拟、复杂后处理。
- Three.js `WebGPURenderer` 自带 WebGL2 fallback，但仍需在不支持设备上验证降级路径。

## 4. Core Web Vitals 2026 阈值（唯一权威）

| 指标 | Desktop | Mobile | 备注 |
|---|---|---|---|
| **INP**（2024-03 起取代 FID，最常失败项） | < 100ms | < 200ms | 全站最慢交互，非首屏 |
| FCP | < 1.0s | < 1.5s | |
| LCP | < 1.8s | < 2.5s | |
| TBT | < 100ms | < 200ms | |
| CLS | < 0.05 | < 0.05 | |
| 动画帧率 | 60fps | 60fps（shader 可接受 30fps） | |
| 首屏 JS（gzip） | < 200KB | < 150KB | |
| Lighthouse Performance | ≥ 95 | ≥ 85 | 交付前必达 |

## 5. 字体黑名单 vs Fallback 链 —— 重要区别

**禁用清单**指的是「**主动选用**作为站点主字体」。这与「放在 `font-family` fallback 链末尾作系统兜底」是两回事，后者完全正当，一致性脚本不应误报。

### 拉丁文 —— 禁止主动选用
Inter（除非显式做 Linear 式克制并像它那样调校）、Roboto、Arial、Open Sans、Lato、Poppins、**Space Grotesk**（"读了一篇博客就用的高级字"破绽）、Montserrat、所有系统默认栈、Google Fonts top 20（除非深思熟虑）。

### 中文 —— 禁止主动选用
微软雅黑 / Microsoft YaHei（中文版 Inter）、宋体 / SimSun、黑体 / SimHei、楷体_GB2312 / 仿宋_GB2312、华文系列、方正仿宋 GBK。

### ✅ 允许的例外（不算违规）
- `Microsoft YaHei` / `SimSun` / `PingFang SC` 等出现在 **fallback 链末尾**（如 `font-family: 'Noto Sans SC', ..., 'Microsoft YaHei', sans-serif`）—— 系统兜底，正当。
- `Inter Display` 在显式「Linear 式克制」语境下，且按 Linear 方式调校 —— 正当。

## 6. 四处历史矛盾 —— 已统一裁定

记录修订历史，防止回流：

1. **Anchor Positioning 支持度** — 取 **Chromium-only**（见 §1）。tech-stack.md 旧称「Baseline 2026 / Firefox 132+ / Safari 26+」是错的，已改。
2. **`text-spacing-trim` 取值** — 压缩 CJK 标点应用 **`normal`（默认，trim 成对标点+行首）或 `trim-start`（仅压行首）**。`space-all` 语义是「**保留**全宽标点空白（不压缩）」，与「压缩」目的相反。typography-chinese.md 旧用 `space-all` 是错的（见 §4 表 + W3C 规范）。
3. **Google Fonts CDN** — 拉丁文项目：**自托管 woff2，不用 Google Fonts CDN**（第三方请求 + 隐私）。**中文项目例外**：Google Fonts 对 Noto SC 做了 unicode-range 分片，可用；但**国内生产部署默认走国内 CDN**（ZeoSeven 等，Google 在大陆被墙）。两条规则各管各的场景，不矛盾。
4. **SplitText vs split-type** — **新项目优先官方 `gsap.SplitText`**（CJK 支持好、技术栈统一）。split-type 仅作轻量备选提及。tech-stack.md / scroll-and-motion.md 里"优先 split-type"的旧表述已降级。

> 注：现有 example HTML 仍用 split-type@0.3.4（写于裁定前），属可用的历史代码，非错误。新写代码按本裁定走官方 SplitText。
