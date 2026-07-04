#!/usr/bin/env node
'use strict';
/**
 * mockup-screenshot.cjs — render a mockup HTML file to a PNG screenshot.
 *
 * Step 1 of T-062 item B (image-forward email format). You wants the
 * mockup screenshot embedded in outreach emails as the visual centerpiece;
 * this is the producer-side. The image-embed builder (next cycle) consumes
 * the PNG output.
 *
 * Usage:
 *   node scripts/mockup-screenshot.cjs <html-path> [out-png-path]
 *   node scripts/mockup-screenshot.cjs <html-path> --batch <batch-dir>
 *
 * Output PNG defaults to memory/mockup-screenshots/<slug>.png next to where
 * the HTML lives. Dimensions: 1200x800 (above-the-fold, retina-ready).
 *
 * Smoke-test:
 *   node scripts/mockup-screenshot.cjs "./mockups/examplelead-hvac.html"
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

async function screenshotMockup(htmlPath, outPath) {
  if (!fs.existsSync(htmlPath)) throw new Error(`HTML not found: ${htmlPath}`);

  const absHtml = path.resolve(htmlPath);
  const fileUrl = 'file:///' + absHtml.replace(/\\/g, '/');

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800, deviceScaleFactor: 2 });
    await page.goto(fileUrl, { waitUntil: 'networkidle2', timeout: 15000 });
    // Small settle delay so any lazy CSS/fonts render before snapshot
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({ path: outPath, type: 'png', fullPage: false });
  } finally {
    await browser.close();
  }

  const stats = fs.statSync(outPath);
  return { outPath, bytes: stats.size };
}

async function main() {
  const htmlPath = process.argv[2];
  if (!htmlPath) {
    console.error('Usage: node scripts/mockup-screenshot.cjs <html-path> [out-png-path]');
    process.exit(1);
  }

  let outPath = process.argv[3];
  if (!outPath || outPath.startsWith('--')) {
    const slug = path.basename(htmlPath, path.extname(htmlPath));
    const ROOT = path.resolve(__dirname, '..');
    const outDir = path.join(ROOT, 'memory', 'mockup-screenshots');
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
    outPath = path.join(outDir, `${slug}.png`);
  }

  const t0 = Date.now();
  const result = await screenshotMockup(htmlPath, outPath);
  const ms = Date.now() - t0;
  console.log(JSON.stringify({ ...result, ms, kb: Math.round(result.bytes / 1024) }, null, 2));
}

if (require.main === module) {
  main().catch(err => {
    console.error('FAIL:', err.message);
    process.exit(1);
  });
}

module.exports = { screenshotMockup };
