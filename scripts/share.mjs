#!/usr/bin/env node
/**
 * Make a page preview into one self-contained HTML file you can share:
 * email it, upload it, or open it on any computer, even offline.
 *
 *   npm run build
 *   npm run share -- industry-b2b-saas-ai      -> dist/share/industry-b2b-saas-ai.html
 *   npm run share                              -> every page in dist/preview
 *
 * What it does to dist/preview/<page>.html:
 *   - inlines the two stylesheets
 *   - embeds Manrope and Besley from assets/fonts (open font licence)
 *   - downloads every image the page uses from the live site and embeds it
 *   - leaves Aeonik out: it is a licensed font and is not in the repo, so the
 *     file uses Aeonik where it is installed and Manrope everywhere else
 * The file is a snapshot. Build and share again after any change.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const LIVE = 'https://new.ux.team';
const CACHE = join(tmpdir(), 'uxteam-share-cache');
mkdirSync(CACHE, { recursive: true });

const MIME = {
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif', '.woff2': 'font/woff2',
};
const toUri = (buf, ext) => `data:${MIME[ext] || 'application/octet-stream'};base64,${buf.toString('base64')}`;

// Download through curl, which uses the machine's proxy settings
const remote = new Map();
let failed = 0;
function remoteUri(url) {
  if (remote.has(url)) return remote.get(url);
  const ext = extname(new URL(url).pathname).toLowerCase();
  const file = join(CACHE, createHash('sha1').update(url).digest('hex') + ext);
  let uri = null;
  try {
    if (!existsSync(file)) execFileSync('curl', ['-sfL', '--max-time', '60', '-o', file, url]);
    uri = toUri(readFileSync(file), ext);
  } catch {
    console.warn(`  could not download, left as a link: ${url}`);
    failed += 1;
  }
  remote.set(url, uri);
  return uri;
}

// Manrope and Besley, the weights the stylesheet uses
function localFonts() {
  const faces = [
    ['Manrope', 'manrope/manrope-latin-400-normal.woff2', 400, 'normal'],
    ['Manrope', 'manrope/manrope-latin-500-normal.woff2', 500, 'normal'],
    ['Manrope', 'manrope/manrope-latin-600-normal.woff2', 600, 'normal'],
    ['Besley', 'besley/besley-latin-400-normal.woff2', 400, 'normal'],
    ['Besley', 'besley/besley-latin-400-italic.woff2', 400, 'italic'],
    ['Besley', 'besley/besley-latin-500-normal.woff2', 500, 'normal'],
    ['Besley', 'besley/besley-latin-700-normal.woff2', 700, 'normal'],
  ];
  return faces.map(([family, file, weight, style]) =>
    `@font-face{font-family:'${family}';src:url("${toUri(readFileSync(join(ROOT, 'assets/fonts', file)), '.woff2')}") format('woff2');font-weight:${weight};font-style:${style};font-display:swap}`
  ).join('\n');
}

function shareCss(css) {
  // Google Fonts imports are replaced by the embedded fonts
  css = css.replace(/@import\s+url\([^)]*fonts\.googleapis[^)]*\)\s*;?/g, '');
  // Aeonik: no file to embed, so only a copy installed on the computer is used
  css = css.replace(/src:\s*url\((['"]?)\/wp-content\/[^'")]*\/fonts\/[^'")]*?\/([^/'")]+)\.woff2\1\)[^;]*;/g,
    (m, q, stem) => `src: local('${stem.replace(/[-_]/g, ' ')}'), local('${stem}');`);
  // Images the stylesheet loads from the media library
  css = css.replace(/url\((['"]?)(\/wp-content\/[^'")]+)\1\)/g, (m, q, path) => {
    const uri = remoteUri(LIVE + path);
    return uri ? `url("${uri}")` : `url("${LIVE}${path}")`;
  });
  return css;
}

function share(page) {
  const src = join(DIST, 'preview', `${page}.html`);
  if (!existsSync(src)) {
    console.error(`${src.replace(ROOT + '/', '')} not found. Run npm run build first.`);
    process.exit(1);
  }
  let html = readFileSync(src, 'utf8');
  let fontsAdded = false;

  html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*href="\.\.\/css\/([^"]+)"[^>]*>/g, (tag, file) => {
    const css = shareCss(readFileSync(join(DIST, 'css', file), 'utf8'));
    const fonts = fontsAdded ? '' : localFonts() + '\n';
    fontsAdded = true;
    return `<style>\n${fonts}${css}\n</style>`;
  });

  // Images in the markup (src and inline style url())
  html = html.replace(/(\ssrc=")(https:\/\/new\.ux\.team\/[^"]+)"/g, (m, pre, url) => {
    const uri = remoteUri(url);
    return uri ? `${pre}${uri}"` : m;
  });
  html = html.replace(/url\((['"]?|&quot;)(https:\/\/new\.ux\.team\/[^'")&]+)\1\)/g, (m, q, url) => {
    const uri = remoteUri(url);
    return uri ? `url(${q}${uri}${q})` : m;
  });

  html = html.replace(/<p class="preview-note">[^<]*<\/p>/,
    '<p class="preview-note">Shareable preview of the page. The header is a stand-in for the site header. Headings use Aeonik where it is installed, otherwise Manrope.</p>');

  const out = join(DIST, 'share', `${page}.html`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  const kb = Math.round(Buffer.byteLength(html) / 1024);
  console.log(`Shared ${page} -> ${out.replace(ROOT + '/', '')} (${kb} KB)`);
}

const arg = process.argv[2];
const pages = arg
  ? [basename(arg, '.html')]
  : readdirSync(join(DIST, 'preview')).filter((f) => f.endsWith('.html')).map((f) => basename(f, '.html'));
pages.forEach(share);
if (failed) console.log(`${failed} file(s) could not be downloaded and stay as links to ${LIVE}.`);
