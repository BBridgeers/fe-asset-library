# Chinese Typography — 中文 web 排版完整指南

This skill's default user works in **Chinese context**. Every site this skill produces with Chinese copy must respect Chinese typographic conventions — not as an afterthought, but as a first-class concern. This file is the canonical reference; read it before designing any site with Chinese content.

## 为什么单独需要一份指南

中文排版与拉丁文排版有六个根本差异，忽略任何一个都会让站点立刻露出"AI 默认中文"的破绽：

1. **没有单词空格** — 中文以字为单位密排，不能直接套用英文的 `letter-spacing` 收紧惯例（拉丁体收紧是减字间距，中文收紧会破坏字内空间）
2. **行高需求更大** — 中文字符方正、笔画密集，正文 line-height 至少 **1.7–1.9**（英文 1.5 就够）
3. **标点是全角** — 中文标点占一个汉字格，连续标点之间需要压缩（`text-spacing-trim`）
4. **避头尾** — 标点不能出现在行首（"。"等右标点）或行尾（"《"等左标点）
5. **中英混排空格** — 中文与英文/数字之间需要插入半角空格（手动或 `text-autospace` 自动）
6. **字体本身的"质感"差异** — 中文字体设计的笔画对比、文字气质比拉丁文更"重"，等量字号下中文体感更大

## Premium 中文字库 — 按 tier 分类的精选清单

### Tier 1 · 必备 · 免费可商用（生产首选）

| 字体 | 类型 | 风格 | 来源 / CDN |
|---|---|---|---|
| **思源宋体 SC / Noto Serif SC** | 衬线 / 宋体 | 编辑级权威，Adobe + Google 联合开发，Apple/Google 都用 | Google Fonts（已分片）; [github.com/adobe-fonts/source-han-serif](https://github.com/adobe-fonts/source-han-serif) |
| **思源黑体 SC / Noto Sans SC** | 黑体 / 无衬线 | 正文工作马，最通用 | Google Fonts; [github.com/adobe-fonts/source-han-sans](https://github.com/adobe-fonts/source-han-sans) |
| **HarmonyOS Sans SC** | 黑体 | 华为定制 + 汉仪联合，"二八原则"（80% 黑体 + 20% 楷书笔意），小字号极清晰 | [github.com/huawei-fonts/HarmonyOS-Sans](https://github.com/huawei-fonts/HarmonyOS-Sans) |
| **阿里巴巴普惠体 3.0** | 黑体 | 阿里巴巴公益开放，5 个字重，屏显优化 | [fonts.alibabagroup.com](https://fonts.alibabagroup.com/) |
| **OPPO Sans** | 黑体 | 几何现代风，OPPO 公益开放 | OPPO 官方下载 |
| **霞鹜文楷 / LXGW WenKai** | 楷书 | 教科书宋楷感，温雅有书卷气，开源现象级作品 | [github.com/lxgw/LxgwWenKai](https://github.com/lxgw/LxgwWenKai) |
| **霞鹜新晰黑 / LXGW Neo XiHei** | 黑体 | 兼容微软雅黑度量但视觉更精致，可无缝替换 | [github.com/lxgw/LxgwNeoXiHei](https://github.com/lxgw/LxgwNeoXiHei) |
| **得意黑 / Smiley Sans** | 显示体 / 斜黑 | 字身窄而斜，几何 × 手绘平衡，CCTV 世界杯转播在用 | [github.com/atelier-anchor/smiley-sans](https://github.com/atelier-anchor/smiley-sans) |
| **江城正方头字体** | 显示体 | 方正硬朗，海报/标题用 | 江城字体系列 |
| **猫啃珩雅体** | 显示体 | 现代修长，国潮调 | 猫啃网 |

### Tier 2 · 付费（值得为品牌识别投入）

- **汉仪雅酷黑 / 汉仪行楷 / 汉仪润圆** — 汉仪字库，国内商业设计常用
- **方正悠黑 / 方正兰亭黑** — 方正字库，企业品牌常选
- **蒙纳全真粗黑** — 蒙纳，台港繁体强项
- **文鼎 / 华康** — 繁体字优秀
- **造字工房系列** — 中文 display 字库

### Tier 3 · 禁用清单（"AI 默认中文"的破绽）

| 字体 | 为什么不用 |
|---|---|
| **微软雅黑 / Microsoft YaHei** | 是中文 web 的 Inter——到处都是，一眼看出"系统默认" |
| **宋体 / SimSun** | 屏显烂，是 Windows 老网站标志 |
| **黑体 / SimHei** | 同上，缺细节 |
| **楷体_GB2312 / 仿宋_GB2312** | 没有 hinting，渲染粗糙 |
| **华文系列**（华文楷体、华文黑体等） | macOS 系统默认，泛用且单调 |
| **方正仿宋 GBK** | 政府/学校公文气，与"高端"无缘 |

## 五套 Premium 中文 / 中英混排字体配对

对应 SKILL.md 的 16 个 aesthetic 方向：

### 配对 1 · Editorial luxury（杂志/出版/编辑站）
```
中文 display:  思源宋体 SC Heavy 900
中文 body:     思源宋体 SC Regular 400
英文 display:  Boska Italic
英文 body:     Cabinet Grotesk Regular
```
*适用：[editorial / magazine](../SKILL.md#aesthetic-directions-vocabulary--16-named-extremes) 方向、文化出版机构、editorial cream + cobalt 调色板。*

### 配对 2 · Modern tech brand（科技品牌/产品站）
```
中文 display:  HarmonyOS Sans SC Bold 700
中文 body:     HarmonyOS Sans SC Regular 400
英文 display:  Cabinet Grotesk Bold
英文 body:     Cabinet Grotesk Regular
英文 mono:     JetBrains Mono
```
*适用：[tech-futurist](../SKILL.md#aesthetic-directions-vocabulary--16-named-extremes)、SaaS、产品文档、Cinema midnight + amber 或 Cyber Neon 调色板。*

### 配对 3 · Editorial heritage（人文/书卷气）
```
中文 display:  霞鹜文楷 SemiBold
中文 body:     思源宋体 SC Regular
英文 display:  Erode
英文 body:     Cabinet Grotesk
```
*适用：[handcrafted / artisanal](../SKILL.md#aesthetic-directions-vocabulary--16-named-extremes)、文学/艺术机构、Timeless Classics 调色板。*

### 配对 4 · Avant-garde / 国潮（设计/潮流/年轻品牌）
```
中文 display:  得意黑 Smiley Sans
中文 body:     阿里巴巴普惠体 3.0 Regular
英文 display:  Tanker
英文 body:     Satoshi
```
*适用：[playful / whimsical](../SKILL.md#aesthetic-directions-vocabulary--16-named-extremes)、潮流品牌、年轻文化品牌、Bold Statements 或 Royal Burgundy 调色板。*

### 配对 5 · Refined minimal（高端极简/luxury）
```
中文 display:  思源宋体 SC ExtraLight 200（或思源黑体 SC Light 300）
中文 body:     思源黑体 SC Regular 400
英文 display:  Boska Light
英文 body:     Satoshi Regular
```
*适用：[brutally minimal](../SKILL.md#aesthetic-directions-vocabulary--16-named-extremes) / [luxury refined](../SKILL.md#aesthetic-directions-vocabulary--16-named-extremes)、奢侈品 / 极简品牌、Midnight Opulence 或 Obsidian Elegance 调色板。*

## 中文 web 排版 CSS — 直接抄

### 完整变量声明
```css
:root {
  /* 中文字体栈 — 远→近的回退顺序 */
  --font-cn-serif: 'Noto Serif SC', 'Source Han Serif SC',
                   'Songti SC', 'STSong', 'SimSun', serif;
  --font-cn-sans:  'Noto Sans SC', 'Source Han Sans SC',
                   'PingFang SC', 'Hiragino Sans GB',
                   'Microsoft YaHei', sans-serif;
  --font-cn-display: 'Smiley Sans', 'HarmonyOS Sans SC',
                     var(--font-cn-sans);
  --font-cn-kai:   'LXGW WenKai', 'KaiTi', 'STKaiti', serif;

  /* 中英混排栈 — 英文在前，中文兜底 */
  --font-mixed:    'Cabinet Grotesk', var(--font-cn-sans);
  --font-mixed-serif: 'Boska', var(--font-cn-serif);
}
```

### 全局基线
```css
html {
  font-family: var(--font-mixed);
  font-size: 16px;
  line-height: 1.75;                  /* 中文正文必须 ≥1.7 */
  letter-spacing: 0;                  /* 中文不要负 tracking */
  color-scheme: light dark;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  /* CJK 排版三宝 */
  word-break: keep-all;               /* 不在汉字中间断行 */
  line-break: strict;                 /* 避头尾严格模式 */
  hanging-punctuation: first allow-end; /* 行首悬挂标点 */

  /* 新规范，浏览器逐步支持中（仅 Chrome 123+，Safari/Firefox 未支持，渐进增强）*/
  text-spacing-trim: normal;          /* CJK 标点压缩：normal=trim 成对标点+行首（默认值即正确）。
                                         ⚠️ 不要用 space-all——它的语义是"保留"全宽空白，恰好相反。
                                         若只想压行首缩进用 trim-start。见 _canonical-facts.md §6.2 */
  text-autospace: ideograph-alpha ideograph-numeric;  /* 中英/中数自动留白 */
}
```

### 标题与段落

```css
/* 中文 display 标题：负 tracking 是错的，应该正 tracking 或零 */
h1, h2, h3 {
  font-family: var(--font-cn-display);
  font-weight: 700;
  line-height: 1.18;                  /* 中文 display 不能压到 0.9 */
  letter-spacing: 0.02em;             /* 微微展开提气 */
  font-feature-settings: 'palt' on;   /* proportional alternate, 修标点 */
}
h1 { font-size: clamp(2.4rem, 7vw, 6rem); }
h2 { font-size: clamp(1.8rem, 4.5vw, 3.6rem); }

/* 中文正文 */
p, li {
  font-size: 16px;                     /* 中文 body 不要小于 16px */
  line-height: 1.8;
  max-width: 36em;                     /* 中文 36em ≈ 英文 60–70ch */
}

/* 中文小字（caption、metadata）下限 13px，再小看不清 */
.caption { font-size: 13px; line-height: 1.6; }
```

### 中英文混排的关键 rule

中英文之间应有半角空格——这是中文排版的"空格在哪都对"的硬规则。两种实现：

**方法 1 · 手写（最稳）**：写内容时主动加空格："这个项目用 GSAP 和 Lenis 实现"，注意 GSAP 前后各一个空格。

**方法 2 · 自动（浏览器支持中）**：依赖 `text-autospace`（Chrome 已支持），自动在 CJK 与 Latin/Numeric 间加 1/4 em 空格：
```css
body { text-autospace: ideograph-alpha ideograph-numeric; }
```

**方法 3 · JS 兜底（旧浏览器）**：用 [pangu.js](https://github.com/vinta/pangu.js)，进入 DOM 自动加空格：
```html
<script src="https://cdn.jsdelivr.net/npm/pangu@4.0.7/dist/browser/pangu.min.js"></script>
<script>pangu.spacingPage();</script>
```

### 英文嵌入中文时的字号校正

中文字号 16px 时，英文字符的 cap-height 会显得偏小。补一点字号让视觉平衡：

```css
.en-inline, code, kbd {
  font-family: var(--font-en-sans, 'Cabinet Grotesk', sans-serif);
  font-size: 0.94em;                   /* 中文环境下英文略提一点 */
  letter-spacing: 0.005em;
}
```

如果用 `<span class="en">` 包裹英文：
```html
<p>这套系统使用 <span class="en">GSAP</span> 与 <span class="en">Lenis</span> 配合。</p>
```

### 标点处理

```css
/* 中文标点：使用全角 */
/* 逗号「，」句号「。」冒号「：」破折号「——」省略号「……」引号「""」 */

/* 但混排英文 + 中文时，英文部分用半角标点 + 空格 */
/* 「他说: "I'll be there."，然后笑了。」← OK */

/* 行首悬挂标点（"减字号"效果）*/
p { hanging-punctuation: first allow-end; }

/* CJK 标点之间压缩（防止双标点出现 1.5 个字宽的空隙）*/
/* normal = 默认值即可正确压缩成对标点 + 行首；仅压行首用 trim-start。
   ⚠️ 勿用 space-all（语义相反，是"保留"空白）。见 _canonical-facts.md §6.2 */
p { text-spacing-trim: normal; }
```

### 数字 / 时间 / 度量衡的细节

数字始终使用半角，混入中文时前后留空格：

```html
正确：上线于 2026 年 5 月，迭代 7 次，团队 6 人。
错误：上线于2026年5月，迭代7次，团队6人。
错误：上线于２０２６年５月（全角数字，老气）
```

CSS 上可以专门给数字一个 mono 字体：
```css
.num {
  font-family: 'JetBrains Mono', var(--font-cn-sans);
  font-variant-numeric: tabular-nums;
}
```

## Web 字体加载策略

中文字体完整字库巨大（思源宋体一个字重 ~5MB），不能像英文那样直接 `@font-face` 全字重塞下来。三种策略：

### 策略 A · Google Fonts（最省事，国外服务器优先）

Google Fonts 已经对 Noto Sans/Serif SC 做了基于 unicode-range 的动态分片，只下载页面实际用到的字符：

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&family=Noto+Serif+SC:wght@400;700&display=swap" rel="stylesheet">
```

**注意**：国内访问 Google Fonts 慢/被墙，需要替代 CDN（如 ZeoSeven、Cloudflare、字体魂等镜像）。如果用户在大陆部署生产，**默认走国内 CDN**：

```html
<!-- ZeoSeven Fonts CDN（国内可用，开源字体齐全） -->
<link rel="stylesheet" href="https://chinese-fonts-cdn.deno.dev/packages/lxgwwenkai/dist/LXGWWenKai-Regular/result.css">
```

或 Cloudflare workers + Bunny Fonts（无审查）。

### 策略 B · 字体子集化（生产首选，体积可控）

把整套字库压到 ~200KB：用 [cn-font-split](https://github.com/KonghaYao/cn-font-split) 或 [fontmin](https://github.com/ecomfe/fontmin) 工具，按页面实际字符切片：

```bash
npx cn-font-split --input ./思源宋体.ttf --out-dir ./fonts/songti
# 输出多个 .woff2 分片 + 自动生成 @font-face CSS
```

这是真正商业级中文字体加载方案。

### 策略 C · 系统字体回退（无需加载）

某些场景下，**完全跳过 web 字体**，只用系统字体兜底也能很好看：

```css
:root {
  --font-cn-sans: 'PingFang SC',          /* macOS / iOS 自带，极佳 */
                  'HarmonyOS Sans SC',     /* HarmonyOS 自带 */
                  'Hiragino Sans GB',      /* macOS 备选 */
                  'Microsoft YaHei',       /* Windows */
                  sans-serif;
}
```

苹方（PingFang SC）是中文 web 的"免费 PingFang"——iPhone 用户访问时直接命中，是事实标准。建议把它放在 fallback 链的第一位。

### 字体加载性能 checklist

- [ ] Preload 至少 1 个关键字重（display 用的那个）
- [ ] `font-display: swap` 防 FOIT（不可见文字闪烁）
- [ ] 子集化到只含页面会用到的字符
- [ ] HarmonyOS Sans / 阿里巴巴普惠体 自托管（不指望 CDN）
- [ ] 系统字体（PingFang SC、Microsoft YaHei）放 fallback 链前部
- [ ] 验证 WeChat in-app browser 显示效果（微信内是另一套 webview）

## 中文专属 CSS 工具箱

### 中文专用 selection 高亮

英文站 `::selection` 也能用，但中文背景下选中色要更深以保证对比：
```css
::selection { background: var(--accent); color: var(--bg); }
::-moz-selection { background: var(--accent); color: var(--bg); }
```

### 简繁切换（多语言站点）

```html
<html lang="zh-Hans">  <!-- 简体 -->
<html lang="zh-Hant">  <!-- 繁体 -->
```
浏览器会根据 `lang` 自动挑选字体（Noto Sans SC vs Noto Sans TC）。**永远要设置 `<html lang>`**——否则浏览器把中文当日文渲染（日文字形微差）。

### 文字纵排（编辑站可用）

```css
.vertical {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  letter-spacing: 0.08em;
}
```

### 印章 / 钤印效果（国潮）

```css
.seal {
  display: inline-block;
  padding: 0.5em 0.3em;
  background: #C8102E;        /* 中国红 / 故宫红 */
  color: #F5F2EB;
  font-family: var(--font-cn-display);
  letter-spacing: 0.05em;
  border: 2px solid #C8102E;
  box-shadow: inset 0 0 0 1px #F5F2EB;
  font-feature-settings: 'palt';
}
```

## 中文 brief 常见的"破绽"清单 — 上线前必查

- [ ] 是否还有 Microsoft YaHei / 宋体 在生效（开 devtools 看 computed font）
- [ ] 标点是否全角（"。""，""："不是 "." "," ":"）
- [ ] 中英文之间是否有空格
- [ ] 中文正文 line-height 是否 ≥ 1.7
- [ ] 行高足够，但 max-width 不过宽（中文每行 28–36 字最佳，超过 40 字阅读吃力）
- [ ] H1 / display 字号没有用负 letter-spacing
- [ ] `<html lang="zh-Hans">` 设了
- [ ] 在 iOS Safari / WeChat in-app browser 实测过
- [ ] 数字使用半角，且周边有空格
- [ ] 标题与段落字号差异够大（中文层级感不如英文明显，需要更大字号差）
- [ ] 没有用全角英文标点（。 / , 写出来是 "。" / "，"，对应英文要切回 "." / ","）

## 中文 brand 调色 — 文化锚点参考

20 套调色板（[design-principles.md](design-principles.md#color-systems--named-palettes)）通用，但中国语境下额外有几个传统色锚：

- **故宫红 / 中国红**：`#C8102E`、`#A52A2A`（节庆品牌、文化机构、文创）
- **黛色 / 茶色**：`#45656A`、`#3D4E4E`（雅致品牌、东方美学）
- **米白 / 宣纸白**：`#F2EEDC`、`#EDE6CC`（书卷背景，比纯白柔和）
- **墨色**：`#1A1A1A`、`#0F0E0D`（替代纯黑 #000，呼应"墨分五色"）
- **赭石 / 朱砂**：`#9E3A20`（替代过度饱和的橙红，文化感更强）
- **松烟绿**：`#2C3D34`、`#1F2F26`（中式深绿，比纯青绿温润）
- **真金**：`#D4A862`（已在 Luxury forest + gold 调色板中）

**何时用 vs 不用中国传统色**：仅当 brief 明确指向中国本土品牌 / 文化 / 国潮时使用。给一个海外/全球品牌生硬塞"故宫红"，反而显得做作。

## 参考与延伸

- W3C 中文排版需求文档（CLREQ）：https://www.w3.org/TR/clreq/
- Bobby Tung《Best Practice in Chinese Layout》：https://bobtung.medium.com/best-practice-in-chinese-layout-f933aff1728f
- ZeoSeven Fonts 国内开源中文字体 CDN：https://fonts.zeoseven.com
- cn-font-split 中文字体子集化：https://github.com/KonghaYao/cn-font-split
- pangu.js 中英文自动间距：https://github.com/vinta/pangu.js
- 霞鹜系列开源字体：https://github.com/lxgw
