#!/usr/bin/env bash
# clone-all-repos.sh — shallow clone all repos from manifest CSV
# Usage: bash scripts/clone-all-repos.sh [manifest.csv]
# Default manifest: docs/repos-manifest.csv
# Clones into repos/<category>/<owner_repo> (--depth 1, shallow)

set -euo pipefail

MANIFEST="${1:-docs/repos-manifest.csv}"
REPOS_DIR="repos"
GH_TOKEN="${GITHUB_TOKEN:-$(grep '^GITHUB_TOKEN=' ~/.hermes/.env 2>/dev/null | cut -d'=' -f2 | tr -d '"')}"
FAILURES=()
COUNT=0
TOTAL=0

if [[ ! -f "$MANIFEST" ]]; then
  echo "ERROR: manifest not found: $MANIFEST"
  exit 1
fi

TOTAL=$(tail -n +2 "$MANIFEST" | grep -v '^$' | wc -l)
echo "Cloning $TOTAL repos from $MANIFEST to $REPOS_DIR/"

while IFS=, read -r owner_repo category lifecycle priority stars last_pushed ssr_safe bundle_class rationale; do
  [[ "$owner_repo" == "owner_repo" ]] && continue
  [[ -z "$owner_repo" ]] && continue

  COUNT=$((COUNT + 1))
  safe_name=$(echo "$owner_repo" | tr '/' '_')
  dest="$REPOS_DIR/$category/$safe_name"

  if [[ -d "$dest" && -d "$dest/.git" ]]; then
    echo "  [$COUNT/$TOTAL] SKIP (exists): $owner_repo"
    continue
  fi

  echo -n "  [$COUNT/$TOTAL] $owner_repo ... "

  mkdir -p "$(dirname "$dest")"

  # Try with auth first, fall back to public
  if [[ -n "$GH_TOKEN" ]]; then
    if git clone --depth 1 --quiet "https://oauth2:${GH_TOKEN}@github.com/${owner_repo}.git" "$dest" 2>/dev/null; then
      echo "OK"
      continue
    fi
  fi

  if git clone --depth 1 --quiet "https://github.com/${owner_repo}.git" "$dest" 2>/dev/null; then
    echo "OK (public)"
  else
    echo "FAIL"
    FAILURES+=("$owner_repo")
    rm -rf "$dest" 2>/dev/null
  fi
done < "$MANIFEST"

echo ""
echo "Done: $((COUNT - ${#FAILURES[@]}))/$TOTAL succeeded"
if [[ ${#FAILURES[@]} -gt 0 ]]; then
  echo "FAILURES (${#FAILURES[@]}):"
  for f in "${FAILURES[@]}"; do
    echo "  - $f"
  done
  exit 1
fi