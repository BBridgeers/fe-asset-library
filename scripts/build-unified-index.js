#!/usr/bin/env node
// build-unified-index.js — scan cloned repos + UI library rip, build searchable component index
// Output: search/unified-index.json

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const REPOS_DIR = path.join(__dirname, '..', 'repos');
const UI_LIBS_DIR = '/root/ui-libraries';
const OUTPUT_DIR = path.join(__dirname, '..', 'search');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'unified-index.json');

// Component type classification heuristics
function classifyComponent(fileName, exportName, filePath) {
  const lower = (fileName + ' ' + exportName + ' ' + filePath).toLowerCase();
  const map = [
    ['form', ['form', 'input', 'field', 'textarea', 'select', 'checkbox', 'radio']],
    ['table', ['table', 'grid', 'datagrid', 'datatable']],
    ['modal', ['modal', 'dialog', 'drawer', 'sheet', 'popover']],
    ['navigation', ['nav', 'navbar', 'sidebar', 'menu', 'breadcrumb', 'tabs', 'pagination']],
    ['hero', ['hero', 'banner', 'jumbotron']],
    ['card', ['card', 'tile', 'panel']],
    ['button', ['button', 'btn', 'cta']],
    ['icon', ['icon', 'glyph', 'symbol']],
    ['animation', ['animation', 'motion', 'spring', 'transition', 'parallax', 'scroll']],
    ['chart', ['chart', 'graph', 'plot', 'sparkline', 'visualization']],
    ['layout', ['layout', 'container', 'grid', 'flex', 'stack', 'divider']],
    ['feedback', ['toast', 'alert', 'notification', 'snackbar', 'progress', 'spinner', 'skeleton']],
    ['media', ['image', 'video', 'avatar', 'badge', 'chip', 'tag']],
    ['accordion', ['accordion', 'collapse', 'disclosure']],
    ['carousel', ['carousel', 'slider', 'gallery', 'embla']],
    ['dropdown', ['dropdown', 'select', 'combobox', 'autocomplete', 'command']],
    ['tooltip', ['tooltip', 'hint', 'overlay']],
    ['pricing', ['pricing', 'plan', 'subscription']],
    ['footer', ['footer', 'copyright']],
    ['header', ['header', 'toolbar', 'appbar']],
    ['calendar', ['calendar', 'datepicker', 'schedule', 'timepicker']],
  ];
  for (const [type, keywords] of map) {
    if (keywords.some(kw => lower.includes(kw))) return type;
  }
  return 'unknown';
}

// Extract named exports from a TSX/JSX file
function extractExports(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const exports = [];

    // Named exports: export function X, export const X, export class X
    const namedRe = /export\s+(?:default\s+)?(?:function|const|class|let|var)\s+(\w+)/g;
    let match;
    while ((match = namedRe.exec(content)) !== null) {
      const isDefault = content.slice(Math.max(0, match.index - 20), match.index).includes('default');
      exports.push({ name: match[1], isDefault });
    }

    // export { X, Y, Z }
    const braceRe = /export\s*\{([^}]+)\}/g;
    while ((match = braceRe.exec(content)) !== null) {
      const names = match[1].split(',').map(s => s.trim().split(/\s+as\s+/)[0].trim()).filter(Boolean);
      for (const n of names) {
        exports.push({ name: n, isDefault: false });
      }
    }

    // export default function X
    const defaultRe = /export\s+default\s+(?:function\s+)?(\w+)?/g;
    while ((match = defaultRe.exec(content)) !== null) {
      if (match[1]) {
        exports.push({ name: match[1], isDefault: true });
      } else {
        // anonymous default export
        exports.push({ name: 'default', isDefault: true });
      }
    }

    return exports;
  } catch (e) {
    return [];
  }
}

function scanDirectory(dir, source, repoName, category, priority, bundleClass) {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  function walk(d) {
    const entries = fs.readdirSync(d, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist' || entry.name === '.next') continue;
      const fullPath = path.join(d, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.name.match(/\.(tsx|jsx)$/)) {
        const exports = extractExports(fullPath);
        for (const exp of exports) {
          results.push({
            source,
            repo: repoName,
            category: category || 'unknown',
            file: fullPath,
            fileName: entry.name,
            exportName: exp.name,
            isDefault: exp.isDefault,
            componentType: classifyComponent(entry.name, exp.name, fullPath),
            priority: priority || 'B',
            bundleClass: bundleClass || 'unknown',
          });
        }
      }
    }
  }
  walk(dir);
  return results;
}

function main() {
  const index = [];

  // 1. Scan cloned repos
  if (fs.existsSync(REPOS_DIR)) {
    const categories = fs.readdirSync(REPOS_DIR, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);

    for (const cat of categories) {
      const catDir = path.join(REPOS_DIR, cat);
      const repos = fs.readdirSync(catDir, { withFileTypes: true })
        .filter(d => d.isDirectory())
        .map(d => d.name);

      for (const repoDir of repos) {
        const fullPath = path.join(catDir, repoDir);
        const repoName = repoDir.replace(/_/g, '/');
        process.stdout.write(`  scanning ${repoName}... `);
        const components = scanDirectory(fullPath, 'repo', repoName, cat, 'A', 'small');
        index.push(...components);
        process.stdout.write(`${components.length} exports\n`);
      }
    }
  }

  // 2. Scan UI library rip — handle both TSX and JSON component formats
  const uiLibPaths = [
    { dir: '/root/aceternity-rip', name: 'aceternity', format: 'json' },
    { dir: '/root/shadcn-rip/components/ui', name: 'shadcn', format: 'tsx' },
    { dir: '/root/flowbite-rip/packages/ui/src/components', name: 'flowbite', format: 'tsx' },
    { dir: '/root/heroui-rip/packages/react/src/components', name: 'heroui', format: 'tsx' },
  ];

  for (const lib of uiLibPaths) {
    if (!fs.existsSync(lib.dir)) {
      process.stdout.write(`  scanning ui-lib:${lib.name}... SKIP (not found)\n`);
      continue;
    }
    process.stdout.write(`  scanning ui-lib:${lib.name}... `);

    if (lib.format === 'json') {
      // Aceternity: each .json file is a component
      const jsonFiles = fs.readdirSync(lib.dir).filter(f => f.endsWith('.json'));
      let count = 0;
      for (const jf of jsonFiles) {
        const componentName = jf.replace('.json', '').replace(/-/g, ' ');
        const componentType = classifyComponent(jf, componentName, jf);
        index.push({
          source: 'ui-library',
          repo: lib.name,
          category: 'design',
          file: path.join(lib.dir, jf),
          fileName: jf,
          exportName: jf.replace('.json', ''),
          isDefault: true,
          componentType,
          priority: 'A',
          bundleClass: 'small',
        });
        count++;
      }
      process.stdout.write(`${count} components\n`);
    } else {
      // TSX-based: walk directory
      const components = scanDirectory(lib.dir, 'ui-library', lib.name, 'design', 'A', 'small');
      index.push(...components);
      process.stdout.write(`${components.length} exports\n`);
    }
  }

  // Write output
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(index, null, 2));
  console.log(`\nIndex written: ${OUTPUT_FILE}`);
  console.log(`Total entries: ${index.length}`);

  // Summary by source
  const bySource = {};
  const byType = {};
  for (const e of index) {
    bySource[e.source] = (bySource[e.source] || 0) + 1;
    byType[e.componentType] = (byType[e.componentType] || 0) + 1;
  }
  console.log('\nBy source:', bySource);
  console.log('By type:', byType);
}

main();