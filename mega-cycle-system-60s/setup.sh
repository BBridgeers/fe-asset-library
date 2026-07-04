#!/usr/bin/env bash
# Mega Cycle System - macOS / Linux autonomous installer.
#
# Verifies dependencies (Node.js, Python, Claude Code), copies files into
# your project, registers cron jobs, and runs a self-test. No personal
# info, no API keys. Buyer provides their own ANTHROPIC_API_KEY via .env
# after install completes.
#
# Usage:  ./setup.sh /absolute/path/to/your-project
#         ./setup.sh --dry-run /absolute/path/to/your-project
#         ./setup.sh --skip-cron /absolute/path/to/your-project

set -e

DRY_RUN=0
SKIP_CRON=0
PROJECT_ROOT=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run) DRY_RUN=1; shift ;;
    --skip-cron) SKIP_CRON=1; shift ;;
    *) PROJECT_ROOT="$1"; shift ;;
  esac
done

if [[ -z "$PROJECT_ROOT" ]]; then
  echo "Usage: $0 [--dry-run] [--skip-cron] /absolute/path/to/your-project"
  exit 1
fi

if [[ ! -d "$PROJECT_ROOT" ]]; then
  echo "[X] Project root does not exist: $PROJECT_ROOT"
  exit 1
fi

HERE="$(cd "$(dirname "$0")" && pwd)"

echo ""
echo "======================================================="
echo "  Mega Cycle System - macOS/Linux Installer"
echo "======================================================="
echo ""
echo "-> Target project: $PROJECT_ROOT"

# -- Step 1: Dependency check -------------------------------------------
echo ""
echo "[1/5] Checking dependencies..."

check_cmd() {
  local cmd="$1"
  local required="$2"
  local hint="$3"
  if command -v "$cmd" >/dev/null 2>&1; then
    local ver=$("$cmd" --version 2>&1 | head -1)
    echo "  [OK] $cmd : $ver"
    return 0
  else
    if [[ "$required" == "1" ]]; then
      echo "  [X] $cmd : MISSING (required) - $hint"
      return 1
    else
      echo "  [-] $cmd : not found (optional) - $hint"
      return 0
    fi
  fi
}

MISSING=0
check_cmd node 1   "Install from https://nodejs.org (v18+)" || MISSING=1
check_cmd python3 0 "Optional. For embed/Chroma. Install from https://python.org (3.10+)"
check_cmd git 0    "Optional. Recommended for commit history."

if command -v claude >/dev/null 2>&1; then
  echo "  [OK] claude (Claude Code CLI) detected"
else
  echo "  [-] claude (Claude Code CLI) not on PATH"
  echo "    -> Install: https://docs.claude.com/en/docs/agents-and-tools/claude-code/overview"
fi

if [[ "$MISSING" == "1" ]]; then
  echo ""
  echo "[X] Required dependencies missing. Install + re-run setup."
  exit 1
fi

# -- Step 2: Copy files -------------------------------------------------
echo ""
echo "[2/5] Copying skills + memories to project..."

copy_one() {
  local from="$HERE/$1"
  local to="$2"
  if [[ "$DRY_RUN" == "1" ]]; then
    echo "  [DRY] Would copy: $from -> $to"
    return
  fi
  mkdir -p "$(dirname "$to")"
  if [[ -d "$from" ]]; then
    mkdir -p "$to"
    cp -R "$from/." "$to/"
  else
    cp "$from" "$to"
  fi
  echo "  [OK] $1 -> $to"
}

copy_one ".claude/commands" "$PROJECT_ROOT/.claude/commands"
copy_one "memory"           "$PROJECT_ROOT/memory"
copy_one "scripts"          "$PROJECT_ROOT/scripts"
copy_one "config.json"      "$PROJECT_ROOT/mega-cycle.config.json"

# -- Step 3: .env template ----------------------------------------------
echo ""
echo "[3/5] Creating .env.template (you fill in)..."

ENV_PATH="$PROJECT_ROOT/.env.template"
if [[ "$DRY_RUN" == "1" ]]; then
  echo "  [DRY] Would create $ENV_PATH"
else
  cat > "$ENV_PATH" <<'ENVEOF'
# Mega Cycle System - environment variables template
# Copy this file to .env and fill in YOUR own values.

# Required for Claude Code / Anthropic API calls
ANTHROPIC_API_KEY=

# Optional - DeepSeek for tier-2 cheap reasoning
DEEPSEEK_API_KEY=

# Optional - Ollama local model endpoint (if running)
# OLLAMA_BASE_URL=http://localhost:11434

# Optional - ChromaDB for vector storage (if running)
# CHROMA_BASE_URL=http://localhost:8000

# Operator name (used in to-operator.md and recap messages)
OPERATOR_NAME=Operator

# Project-specific config goes below - examples:
# GMAIL_USER=
# GMAIL_APP_PASSWORD=
ENVEOF
  echo "  [OK] $ENV_PATH created (placeholders only - fill in before first run)"
fi

# -- Step 4: Register cron jobs -----------------------------------------
if [[ "$SKIP_CRON" != "1" ]]; then
  echo ""
  echo "[4/5] Registering crontab entries..."

  if [[ "$DRY_RUN" == "1" ]]; then
    echo "  [DRY] Would append: */30 * * * * cd $PROJECT_ROOT && node scripts/drip-health-monitor.cjs"
  else
    # Only add if not already present
    CRONTAB_LINE="*/30 * * * * cd \"$PROJECT_ROOT\" && node scripts/drip-health-monitor.cjs >> /tmp/mega-cycle-drip-health.log 2>&1 # mega-cycle-system"
    if crontab -l 2>/dev/null | grep -q "mega-cycle-system"; then
      echo "  [-] Cron entries already present (skipping)"
    else
      (crontab -l 2>/dev/null; echo "$CRONTAB_LINE") | crontab -
      echo "  [OK] Crontab entry added (every 30 min: drip-health-monitor)"
    fi
  fi
fi

# -- Step 5: Self-test --------------------------------------------------
echo ""
echo "[5/5] Self-test..."

CHECKS=(
  "$PROJECT_ROOT/.claude/commands/mega-cycle.md|/mega-cycle skill"
  "$PROJECT_ROOT/.claude/commands/depth-check.md|/depth-check skill"
  "$PROJECT_ROOT/.claude/commands/evolve.md|/evolve skill"
  "$PROJECT_ROOT/.claude/commands/schedule-task.md|/schedule-task skill"
  "$PROJECT_ROOT/memory/feedback_wakeup_cadence.md|wakeup cadence memory"
  "$PROJECT_ROOT/memory/feedback_silent_skip_pattern.md|silent-skip memory"
  "$PROJECT_ROOT/memory/feedback_self_evolve_every_cycle.md|self-evolve memory"
  "$PROJECT_ROOT/mega-cycle.config.json|config.json"
  "$PROJECT_ROOT/.env.template|.env template"
)

FAILED=0
for c in "${CHECKS[@]}"; do
  path="${c%|*}"
  label="${c#*|}"
  if [[ -f "$path" ]]; then
    echo "  [OK] $label"
  else
    echo "  [X] $label MISSING"
    FAILED=$((FAILED+1))
  fi
done

echo ""
if [[ "$FAILED" == "0" ]]; then
  echo "======================================================="
  echo "  [OK] INSTALL COMPLETE"
  echo "======================================================="
  echo ""
  echo "Next steps:"
  echo "  1. cd $PROJECT_ROOT"
  echo "  2. cp .env.template .env  (then fill in keys)"
  echo "  3. Edit mega-cycle.config.json for your domains/cadence"
  echo "  4. Add the 6 feedback memories to your MEMORY.md index"
  echo "  5. Open Claude Code in this project and run: /mega-cycle"
  echo ""
else
  echo "[X] Install incomplete - $FAILED file(s) missing. Re-run setup."
  exit 1
fi
