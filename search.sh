#!/usr/bin/env bash
# search.sh — quick ripgrep-based component lookup across repos + UI libraries
# Usage: bash search.sh "query" [category]
# Example: bash search.sh "accordion"
#          bash search.sh "pricing table" design

set -euo pipefail

QUERY="${1:-}"
CATEGORY="${2:-}"

REPOS_DIR="repos"
UI_LIBS_DIR="/root/ui-libraries"

if [[ -z "$QUERY" ]]; then
  echo "Usage: bash search.sh \"query\" [category]"
  echo "Examples:"
  echo "  bash search.sh \"accordion\""
  echo "  bash search.sh \"modal\" forms"
  echo "  bash search.sh \"hero animation\" animation"
  exit 1
fi

echo "Searching for: $QUERY"
echo "=========================================="

# Search cloned repos
if [[ -n "$CATEGORY" && -d "$REPOS_DIR/$CATEGORY" ]]; then
  SEARCH_DIRS="$REPOS_DIR/$CATEGORY"
else
  SEARCH_DIRS="$REPOS_DIR"
fi

echo ""
echo "--- Cloned Repos ---"
rg -l --type ts --type tsx -i "$QUERY" "$SEARCH_DIRS" 2>/dev/null | head -30 || echo "  (no results)"

# Search UI library rip
echo ""
echo "--- UI Library Rip (/root/ui-libraries) ---"
if [[ -d "$UI_LIBS_DIR" ]]; then
  rg -l --type ts --type tsx -i "$QUERY" "$UI_LIBS_DIR" 2>/dev/null | head -30 || echo "  (no results)"
else
  echo "  (ui-libraries dir not found)"
fi

# Also search the unified index if it exists
if [[ -f "search/unified-index.json" ]]; then
  echo ""
  echo "--- Unified Index (component type matches) ---"
  jq -r ".[] | select(.componentType == \"$QUERY\") | \"  [\(.source)] \(.repo) → \(.fileName) (export: \(.exportName))\"" search/unified-index.json 2>/dev/null | head -20 || echo "  (no type matches)"
fi

echo ""
echo "Done."