# Indexing Helpers — Runbook

## Overview
After repos are cloned to `repos/<category>/<owner_repo>`, build a unified search index that maps component names, patterns, and exports to file paths across all cloned repos AND the existing UI library rip at `/root/ui-libraries/`.

## Steps

### 1. Clone repos
```bash
bash scripts/clone-all-repos.sh docs/repos-manifest.csv
```
Creates `repos/<category>/<owner_repo>` with shallow clones (--depth 1).

### 2. Enrich metadata
```bash
node scripts/fetch-repo-metadata.js docs/repos-manifest.csv
```
Writes `docs/repos-manifest-enriched.csv` with stars, last-pushed, npm weekly downloads, bundlephobia size, license.

### 3. Build unified component index
```bash
node scripts/build-unified-index.js
```
Scans all repos in `repos/` AND the UI library rip at `/root/ui-libraries/` for:
- React component files (*.tsx, *.jsx)
- Export names (named exports, default exports)
- File paths
- Package.json metadata (name, version, dependencies)
- Component type (form, table, animation, icon, layout, etc.)

Output: `search/unified-index.json` — a flat JSON array of:
```json
{
  "source": "repo | ui-library",
  "repo": "owner/repo or library name",
  "category": "forms | animation | design | ...",
  "file": "path/to/Component.tsx",
  "exportName": "ComponentName",
  "isDefault": false,
  "componentType": "form | table | modal | hero | ...",
  "priority": "A | B",
  "stars": 12345,
  "bundleClass": "small | medium | large"
}
```

### 4. Quick search
```bash
bash search.sh "accordion"
bash search.sh "modal"
bash search.sh "pricing table"
```
Uses ripgrep across `repos/` and `/root/ui-libraries/` for instant file lookup.

## Expected outputs
- `docs/repos-manifest-enriched.csv` — enriched metadata
- `search/unified-index.json` — component-to-path mapping
- `search.sh` — ripgrep-based quick lookup script

## Integration with existing UI library rip
The 5 ripped UI libraries at `/root/ui-libraries/` (Aceternity 109, shadcn 47, Flowbite 46, HeroUI 85, daisyUI CSS) are indexed alongside the cloned repos. The master index at `/root/ui-libraries/MASTER_INDEX.md` is merged into the unified index.

During client builds, Hermes queries the unified index to find the best component for each requirement:
- Hero/animation → Aceternity (ripped) or GSAP/Framer Motion (cloned)
- Forms/dialogs/tables → shadcn (ripped) or react-hook-form/TanStack Table (cloned)
- Icons → Lucide (ripped) or Tabler/Iconify (cloned)
- Dashboard/admin → Flowbite (ripped) or Mantine/MUI (cloned)
- Consumer apps → HeroUI (ripped)
- CSS-only prototype → daisyUI (ripped)

## Performance notes
- 121 shallow clones: ~200-500MB total, 2-5 min
- Index build: ~10-30s (ripgrep + Node scan)
- Search: sub-second (ripgrep on local FS)