#!/usr/bin/env node
/*
 * Standalone copies of the built previews, one self-contained HTML file per page.
 *
 *   dist/preview/<page>.html  ->  dist/standalone/<page>.html
 *
 * Run `npm run build` first. Each file has both stylesheets inlined, and
 * every /wp-content/ path (images, the Aeonik font files) points at the live
 * site, so the file opens from anywhere: a browser, an email, a review tool.
 * It still needs the internet for images and the Google fonts. Aeonik shows
 * only where the browser is allowed to load it from the live site, or where it
 * is installed.
 *
 * Usage: npm run standalone                 all pages
 *        npm run standalone -- <page> ...   only these (file names without .html)
 *
 * Standalone files are for review and sharing only. WordPress still takes
 * the page body from dist/wordpress/.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PREVIEW = join(ROOT, 'dist', 'preview');
const CSS = join(ROOT, 'dist', 'css');
const OUT = join(ROOT, 'dist', 'standalone');
const LIVE = 'https://new.ux.team';

if (!existsSync(PREVIEW)) {
  console.error('No dist/preview yet. Run npm run build first.');
  process.exit(1);
}

const absolute = (s) => s.replace(/(["'(])\/wp-content\//g, `$1${LIVE}/wp-content/`);
const css = (name) => absolute(readFileSync(join(CSS, name), 'utf8')).replace(/<\/style/gi, '<\\/style');

const wanted = process.argv.slice(2);
const pages = readdirSync(PREVIEW)
  .filter((f) => f.endsWith('.html'))
  .filter((f) => !wanted.length || wanted.includes(f.replace(/\.html$/, '')));

if (!pages.length) {
  console.error(`No matching pages in dist/preview: ${wanted.join(', ')}`);
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
for (const file of pages) {
  let html = readFileSync(join(PREVIEW, file), 'utf8');
  html = html
    .replace(/<link rel="stylesheet" href="\.\.\/css\/(uxteam-site(?:-additions)?\.css)">/g,
      (_, name) => `<style>/* ${name} (inlined) */\n${css(name)}\n</style>`)
    .replace(/<title>(.*?) \| UXTeam preview<\/title>/, '<title>$1 | UXTeam (standalone)</title>')
    .replace(/(<p class="preview-note">)Preview\./, '$1Standalone copy for review.');
  html = absolute(html);
  if (/href="\.\.\/css\//.test(html)) throw new Error(`${file}: a stylesheet link was not inlined`);
  writeFileSync(join(OUT, file), html);
  console.log(`dist/standalone/${file}  ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
}
