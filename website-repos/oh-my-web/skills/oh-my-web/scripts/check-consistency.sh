#!/usr/bin/env bash
# check-consistency.sh — 防止 _canonical-facts.md 裁定过的事实在其他文件回流
#
# 用法：在 skill 根目录运行  bash scripts/check-consistency.sh
# 退出码 0 = 通过；非 0 = 发现矛盾，需修正。
#
# 原理：维护一张「已知错误值」黑名单（都是被 _canonical-facts.md §6 纠正过的旧表述）。
# 在所有 reference / SKILL.md 里 grep，命中即报错。事实源文件本身豁免（它要引用这些词做对比说明）。

set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REF="$ROOT/references"
CANON="_canonical-facts.md"          # 豁免文件（basename）
FAIL=0

# 扫描范围：references/*.md + SKILL.md，排除事实源自身
mapfile -t FILES < <(find "$REF" -name '*.md' ! -name "$CANON"; echo "$ROOT/SKILL.md")

# 报错辅助：$1=正则  $2=人类可读的说明
flag() {
  local pattern="$1" msg="$2" hit
  hit=$(grep -rniE "$pattern" "${FILES[@]}" 2>/dev/null)
  if [ -n "$hit" ]; then
    echo "✗ 矛盾回流：$msg"
    echo "$hit" | sed 's/^/    /'
    echo ""
    FAIL=1
  fi
}

echo "== oh-my-web 一致性检查 =="
echo "事实源：references/$CANON"
echo ""

# —— §6.2 text-spacing-trim：space-all 语义相反，禁止用于「压缩 CJK 标点」——
# 仅当 space-all 出现在 text-spacing-trim 上下文时报错（注释里说明它的反例不算，靠下一行排除）
flag 'text-spacing-trim:\s*space-all' \
  'text-spacing-trim 应为 normal/trim-start，不是 space-all（space-all=保留空白，语义相反）见 §6.2'

# —— §1 scroll-driven animations：Safari 18 不支持，正确是 26+ ——
flag 'scroll-driven[^.]{0,40}Safari 18|animation-timeline[^.]{0,40}Safari 18|Safari 18\+ *\(`?scroll' \
  'scroll-driven animations 是 Safari 26+，不是 18+ 见 §1'

# —— §1 Anchor Positioning：是 Chromium-only，不是 Baseline ——
flag 'Anchor Positioning[^.]{0,30}Baseline 2026|Baseline 2026[^.]{0,30}Anchor' \
  'Anchor Positioning 是 Chromium-only，不能称 Baseline 2026 见 §1'

# —— §5 SplitText：不应再说 split-type「better than」官方 SplitText ——
flag 'split-type[^.]{0,40}better than|Better than the older SplitText' \
  'split-type 不再优于官方 SplitText，新项目应优先 gsap.SplitText 见 §5'

# —— §6.3 Google Fonts：拉丁文 Never 用 CDN 的旧绝对表述（已加中文例外）——
flag 'Never use Google Fonts CDN' \
  'Google Fonts CDN 规则需带中文例外，不能是无条件 Never 见 §6.3'

if [ "$FAIL" -eq 0 ]; then
  echo "✓ 通过：未发现已知矛盾回流。"
else
  echo "检查未通过：上述值与 _canonical-facts.md 裁定冲突，请修正后重跑。"
fi
exit "$FAIL"
