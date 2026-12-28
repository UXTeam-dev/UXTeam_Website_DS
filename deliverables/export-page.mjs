#!/usr/bin/env node
/*
 * Writes the three hand-over files of a page, one folder per version:
 *
 *   node deliverables/export-page.mjs industry-b2b-saas saas 1.0
 *
 *   deliverables/<page>/v<version>/<page>.html            HTML only
 *   deliverables/<page>/v<version>/<page>.css             CSS only, for the HTML only file
 *   deliverables/<page>/v<version>/<page>-with-css.html   HTML + CSS, opens on its own
 *
 * All have the new header and footer (src/global/site-header-new.html, site-footer-new.html).
 * Run "npm run build" first. A version that exists is never overwritten: use the
 * next number and add a line to deliverables/<page>/VERSION-HISTORY.md.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expand } from '../scripts/build.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const [page, key, version] = process.argv.slice(2);
if (!page || !key || !version) throw new Error('Usage: node deliverables/export-page.mjs <page> <key> <version>');
const out = join(ROOT, 'deliverables', page, `v${version}`);
if (existsSync(out)) throw new Error(`v${version} exists already. Use the next version number.`);

const read = (...p) => readFileSync(join(ROOT, ...p), 'utf8');
const globalPart = (f) => expand(read('src', 'global', f), f).trim();
const html = [globalPart('site-header-new.html'), read('dist', 'wordpress', `${page}.html`).trim(), globalPart('site-footer-new.html')].join('\n\n') + '\n';

/* Images and fonts go inside the second file, so it shows everything before the upload to WordPress. */
const TYPES = { '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const dataUri = (...p) => `data:${TYPES[extname(p.at(-1))]};base64,${readFileSync(join(ROOT, ...p)).toString('base64')}`;
const LOGO = { 'UX-Team-Gray-logo.svg': ['assets', 'logos', 'uxteam-logo-footer.svg'] };
const local = (f) => LOGO[f] || [['assets', 'images', page, f], ['assets', 'images', 'site-footer', f]].find((p) => existsSync(join(ROOT, ...p)));
const inlined = html.replace(/(src|srcset)="\/wp-content\/uploads\/\d+\/\d+\/([\w.-]+)"/g, (_, attr, f) => `${attr}="${dataUri(...local(f))}"`);
const fonts = [['Manrope', 'manrope', 400], ['Manrope', 'manrope', 500], ['Manrope', 'manrope', 600], ['Besley', 'besley', 500]]
  .map(([name, dir, w]) => `@font-face { font-family: '${name}'; font-weight: ${w}; src: url(${dataUri('assets', 'fonts', dir, `${dir}-latin-${w}-normal.woff2`)}) format('woff2'); }`).join('\n');

/* The developers' design system from PART B on, plus the Aeonik faces from the live site. */
const site = read('src', 'css', 'uxteam-site.css');
const partB = site.lastIndexOf('/* ====', site.indexOf('PART B  UXTEAM DESIGN SYSTEM'));
const system = site.slice(partB).trim();
const live = 'https://new.ux.team/wp-content/themes/salient/fonts/Aeonik';
const aeonik = [[400, 'Regular'], [500, 'Medium']]
  .map(([w, n]) => `@font-face { font-family: 'Aeonik'; font-weight: ${w}; src: local('Aeonik ${n}'), url(${live}/Aeonik-${n}.woff2) format('woff2'); }`).join('\n');
const parts = read('dist', 'css', 'uxteam-site-additions.css');
const partCss = (scope) => {
  const start = parts.search(new RegExp(`/\\* =+\\s+PART [A-Z]+ \\| [^\\n]+\\n(?:(?!\\*/)[\\s\\S])*Scope: \\.uxt-${scope}\\b`));
  if (start < 0) throw new Error(`No PART with "Scope: .uxt-${scope}" in dist/css/uxteam-site-additions.css`);
  const next = parts.slice(start + 10).search(/\/\* =+\s+PART [A-Z]+ \|/);
  return (next < 0 ? parts.slice(start) : parts.slice(start, start + 10 + next)).trim();
};
const pageCss = [partCss(key), partCss('site')].join('\n\n');
const faq = read('dist', 'preview', `${page}.html`).match(/<!-- PREVIEW ONLY: stand-in FAQ[\s\S]*?<\/script>/)[0];

const title = html.match(/UXTEAM: ([^\n(]+)/)[1].trim();
const doc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} v${version}</title>
<!--
  ${title}, v${version}. HTML + CSS in one file. Opens in any browser.
  For WordPress paste the HTML only file (${page}.html) and add
  style block 2 below to Salient > Custom CSS. Block 1 is already live there.
  Both files have the new header and footer. On WordPress, turn off the theme's own
  header and the footer global section for this page, or they show twice.
  Aeonik is a licensed font, so it is not inside this file: it shows on the UXTeam
  site and on computers that have it installed. Elsewhere headings use Manrope.
-->
<style>
/* Block 1: design system, a copy of uxteam-site.css from PART B on, with the fonts */
body { margin: 0; }
${fonts}
${aeonik}

${system}
</style>
<style>
/* Block 2: the styles of this page, and of the new header and footer */
${pageCss}
</style>
</head>
<body>
${inlined.trim()}
${faq}
</body>
</html>
`;
const cssOnly = `@import url('https://fonts.googleapis.com/css2?family=Besley:wght@400;500&family=Manrope:wght@400;500;600;700&display=swap');

/* =====================================================================
   ${title}, v${version}: all the CSS, no HTML.
   Goes with ${page}.html.

   BLOCK 1  Design system (uxteam-site.css from PART B on) and fonts.
            Already live on the UXTeam site.
   BLOCK 2  This page, and the new header and footer.
            On WordPress add only this block to Salient > Custom CSS.
   ===================================================================== */

/* =====================================================================
   BLOCK 1 | DESIGN SYSTEM
   ===================================================================== */
body { margin: 0; }
${aeonik}

${system}

/* =====================================================================
   BLOCK 2 | THIS PAGE, NEW HEADER AND FOOTER
   ===================================================================== */
${pageCss}
`;
mkdirSync(out, { recursive: true });
writeFileSync(join(out, `${page}.css`), cssOnly);
writeFileSync(join(out, `${page}.html`), html);
writeFileSync(join(out, `${page}-with-css.html`), doc);
console.log(`Wrote v${version}: ${page}.html (${Math.round(html.length / 1024)} KB), ${page}.css (${Math.round(cssOnly.length / 1024)} KB), ${page}-with-css.html (${Math.round(doc.length / 1024)} KB)`);
