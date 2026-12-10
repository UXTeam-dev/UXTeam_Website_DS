#!/usr/bin/env node
/*
 * UXTeam website build (uxt- system).
 *
 *   src/pages/<page>.html        -> dist/wordpress/<page>.html   paste into one Salient "Raw HTML" element
 *                                -> dist/preview/<page>.html     full page for review (not for WordPress)
 *   src/global/footer-global.html-> dist/wordpress/footer-global.html (the footer global section)
 *   src/css/uxteam-site.css      -> dist/css/uxteam-site.css     copied byte for byte (the live Custom CSS)
 *   src/css/uxteam-site-additions.css + src/css/parts/*.css
 *                                -> dist/css/uxteam-site-additions.css (new PARTs, appended after PART R)
 *
 * Includes: <!-- @include partials/sections/faq.html key="value" -->
 *   Paths are relative to src/. {{key|default}} placeholders are filled from the
 *   attributes. The doc comment at the top of a partial is not copied into the output.
 *
 * The preview is the only place this build adds anything that is not in the
 * page: a stand-in for the site header (styled like the live one), the footer global section, the two stylesheets and
 * a stand-in FAQ script (the live site has its own). Nothing from the preview
 * shell goes to WordPress.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync, copyFileSync, statSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');
const LIVE = 'https://new.ux.team';

/* ---------- includes ---------- */
const INCLUDE = /<!--\s*@include\s+([^\s]+)((?:\s+[\w-]+="[^"]*")*)\s*-->/g;
const DOC_COMMENT = /^\s*<!--(?![\s\S]*?@include)[\s\S]*?-->\s*\n?/;

function parseAttrs(s) {
  const out = {};
  for (const m of s.matchAll(/([\w-]+)="([^"]*)"/g)) out[m[1]] = m[2];
  return out;
}

export function expand(html, from = 'page', depth = 0) {
  if (depth > 10) throw new Error(`Includes nested too deep near ${from}`);
  return html.replace(INCLUDE, (_, path, attrs) => {
    const file = join(SRC, path);
    if (!existsSync(file)) throw new Error(`${from}: @include ${path} not found`);
    const params = parseAttrs(attrs);
    let body = readFileSync(file, 'utf8').replace(DOC_COMMENT, '');
    body = body.replace(/\{\{([\w-]+)(?:\|([^}]*))?\}\}/g, (m, k, d) => {
      if (k in params) return params[k];
      if (d !== undefined) return d;
      throw new Error(`${from}: ${path} needs ${k}="…"`);
    });
    // empty modifier slots leave a trailing space inside class=""; tidy it
    body = body.replace(/class="([^"]*)"/g, (m, c) => `class="${c.replace(/\s+/g, ' ').trim()}"`);
    return expand(body, path, depth + 1).trimEnd();
  }).replace(/<!--\s*@icon\b[^>]*-->/g, (m) => icons(m));
}

/* ---------- icons ----------
 * <!-- @icon shield-check size="32" class="uxt-industry-icon" label="NDA" -->
 * Inlines assets/icons/phosphor/light/<name>.svg (or assets/icons/custom/<name>.svg
 * with set="custom", or the 64px step icons in assets/icons/process/ with set="process"). The icon takes the text colour (currentColor). Without
 * label it is hidden from screen readers. Find names: npm run icon -- <word>.
 * Rules: docs/GRAPHICS.md, family 2. The class must be in the registry.
 */
export function icons(html) {
  return html.replace(/<!--\s*@icon\s+([a-z0-9-]+)((?:\s+[\w-]+="[^"]*")*)\s*-->/g, (_, name, attrs) => {
    const p = parseAttrs(attrs);
    const dir = p.set === 'custom' ? join(ROOT, 'assets', 'icons', 'custom')
      : p.set === 'process' ? join(ROOT, 'assets', 'icons', 'process')
      : join(ROOT, 'assets', 'icons', 'phosphor', 'light');
    const file = join(dir, `${name}.svg`);
    if (!existsSync(file)) throw new Error(`@icon "${name}" not found in ${dir.slice(ROOT.length + 1)}. Search with: npm run icon -- ${name}`);
    const size = p.size || '24';
    const a11y = p.label ? `role="img" aria-label="${p.label}"` : 'aria-hidden="true" focusable="false"';
    const cls = p.class ? ` class="${p.class}"` : '';
    return readFileSync(file, 'utf8').trim().replace(/<\?xml[^>]*>\s*/, '').replace('<svg ', `<svg${cls} width="${size}" height="${size}" ${a11y} `);
  });
}

/* ---------- additions css ---------- */
function additions() {
  const manifest = readFileSync(join(SRC, 'css', 'uxteam-site-additions.css'), 'utf8');
  return manifest.replace(/@import\s+["']([^"']+)["'];?/g, (_, p) => {
    const f = join(SRC, 'css', p);
    if (!existsSync(f)) throw new Error(`uxteam-site-additions.css imports ${p}, which does not exist`);
    return readFileSync(f, 'utf8').trim();
  });
}

/* ---------- preview shell ---------- */
const forPreview = (html) => html.replace(/(["'(])\/wp-content\//g, `$1${LIVE}/wp-content/`);

/* The site header as on the live site (Salient, Figma SL-01 2099:476): a
   transparent bar over the hero with the logo, the centered menu and the
   Glass "Book a Discovery Call" button. Scrolling up below the hero slides in
   a pinned Ink bar; scrolling down hides it (PART O). Pages with a light hero
   get the light version (Figma 2516:14843). */
const LIGHT_HEADER = new Set(['careers.html']);
const logoSvg = (file) => readFileSync(join(ROOT, 'assets', 'logos', file), 'utf8')
  .replace(/<\?xml[^>]*>\s*/, '').replace(/\s(role|aria-label)="[^"]*"/g, '').replace(/<svg\b/, '<svg class="preview-logo-img" aria-hidden="true" focusable="false"').trim();
const CARET = '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M14 8 9 13 4 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARROW = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const standinHeader = (light) => `<!-- PREVIEW ONLY: stand-in for Salient's native header. Not part of the page. -->
<header class="preview-header${light ? ' is-light' : ''}" data-preview-header>
  <div class="preview-bar">
    <a href="${LIVE}/" class="preview-logo" aria-label="UXTeam home"><span class="preview-logo-white">${logoSvg('uxteam-logo-white.svg')}</span><span class="preview-logo-navy">${logoSvg('uxteam-logo-navy.svg')}</span></a>
    <nav class="preview-nav" aria-label="Main"><a href="${LIVE}/what-we-do/">What We Do${CARET}</a><a href="#">UXAudit</a><a href="${LIVE}/success-stories/">Work${CARET}</a><a href="${LIVE}/about/">About${CARET}</a><a href="${LIVE}/insights/">Insights</a><a href="#book-call">Contact</a></nav>
    <div class="preview-actions">
      <a href="#book-call" class="preview-cta"><span class="preview-cta-full">Book a Discovery Call</span><span class="preview-cta-short">Book a Call</span><span class="preview-cta-circle">${ARROW}</span></a>
      <button type="button" class="preview-toggle" aria-expanded="false" aria-controls="preview-menu" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
  </div>
  <nav class="preview-menu" id="preview-menu" aria-label="Main" hidden><a href="${LIVE}/what-we-do/">What We Do</a><a href="#">UXAudit</a><a href="${LIVE}/success-stories/">Work</a><a href="${LIVE}/about/">About</a><a href="${LIVE}/insights/">Insights</a><a href="#book-call">Contact</a></nav>
</header>`;

const STANDIN_CSS = `/* PREVIEW ONLY. Not part of uxteam-site.css. */
body{margin:0}
.preview-header{position:absolute;z-index:9000;top:0;left:0;right:0;color:#fff}
.preview-bar{position:relative;display:flex;align-items:center;justify-content:space-between;box-sizing:border-box;max-width:1440px;height:92px;margin:0 auto;padding:0 120px}
.preview-header.is-pinned{position:fixed;background:#0d1315;color:#fff;box-shadow:0 8px 24px rgba(8,18,25,.18);transform:translateY(-100%);transition:transform .3s ease-out}
.preview-header.is-pinned.is-shown{transform:none}
.preview-logo{display:block;line-height:0}.preview-logo-img{width:156px;height:38px}
.preview-logo-navy{display:none}
.preview-header.is-light:not(.is-pinned):not(.is-open){color:#0a1b33}
.preview-header.is-light:not(.is-pinned):not(.is-open) .preview-logo-white{display:none}
.preview-header.is-light:not(.is-pinned):not(.is-open) .preview-logo-navy{display:block}
.preview-nav{position:absolute;left:50%;top:50%;display:flex;gap:28px;transform:translate(-50%,-50%)}
.preview-nav a{display:inline-flex;align-items:center;gap:6px;color:inherit;text-decoration:none;white-space:nowrap;font:400 16px/1.6 'Manrope',sans-serif;transition:opacity .2s}
.preview-nav a:hover{opacity:.75}.preview-nav svg{width:18px;height:18px}
.preview-actions{display:flex;align-items:center;gap:16px}
.preview-cta{display:inline-flex;align-items:center;gap:12px;min-height:50px;box-sizing:border-box;padding:12px 12px 12px 20px;border-radius:999px;background:rgba(255,255,255,.1);color:#fff;text-decoration:none;white-space:nowrap;font:500 17px/1.5 'Aeonik','Manrope',sans-serif;transition:background .2s}
.preview-cta:hover{background:rgba(255,255,255,.2)}
.preview-cta-circle{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:#fff;color:#0a1b33}.preview-cta-circle svg{width:14px;height:14px}
.preview-header.is-light:not(.is-pinned):not(.is-open) .preview-cta{background:#0a1b33}
.preview-header.is-light:not(.is-pinned):not(.is-open) .preview-cta-circle{background:rgba(255,255,255,.3);color:#fff}
.preview-cta-short{display:none}
.preview-toggle{display:none;flex-direction:column;justify-content:center;gap:5px;width:30px;height:30px;padding:0 4px;border:0;background:none;color:inherit;cursor:pointer}
.preview-toggle span{display:block;height:2px;border-radius:2px;background:currentColor}
.preview-menu{padding:8px 40px 32px;background:#0d1315}
.preview-menu[hidden]{display:none}
.preview-menu a{display:block;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.12);color:#fff;text-decoration:none;font:500 22px/1.3 'Aeonik','Manrope',sans-serif}
.preview-header.is-open{background:#0d1315}
@media (max-width:1199px){.preview-nav,.preview-cta{display:none}.preview-toggle{display:flex}.preview-bar{height:70px;padding:0 40px}.preview-logo-img{width:123px;height:30px}}
@media (max-width:767px){.preview-bar{padding:0 15px}.preview-menu{padding:8px 15px 32px}.preview-cta{display:inline-flex;min-height:44px;padding:8px 8px 8px 16px;font-size:16px}.preview-cta-full{display:none}.preview-cta-short{display:inline}}
@media (prefers-reduced-motion:reduce){.preview-header.is-pinned{transition:none}}`;

const STANDIN_JS = `<!-- PREVIEW ONLY: stand-in header behavior and FAQ toggle. The live site uses its own scripts. -->
<script>
(function () {
  var h = document.querySelector('[data-preview-header]');
  if (!h) return;
  var last = window.scrollY, t = h.querySelector('.preview-toggle'), m = document.getElementById('preview-menu');
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y <= h.offsetHeight) { h.classList.remove('is-pinned', 'is-shown'); }
    else { h.classList.add('is-pinned'); h.classList.toggle('is-shown', y < last); }
    last = y;
  }, { passive: true });
  t.addEventListener('click', function () {
    var open = t.getAttribute('aria-expanded') !== 'true';
    t.setAttribute('aria-expanded', String(open)); t.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    m.hidden = !open; h.classList.toggle('is-open', open);
  });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) t.click(); });
})();
document.querySelectorAll('.uxt-faq-question').forEach(function (b) {
  b.addEventListener('click', function () {
    var item = b.closest('.uxt-faq-item'), panel = document.getElementById(b.getAttribute('aria-controls'));
    var open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!open));
    item.classList.toggle('is-expanded', !open);
    if (panel) { if (open) panel.setAttribute('inert', ''); else panel.removeAttribute('inert'); }
  });
});
</script>`;

function previewDoc(title, body, footer, light = false) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | UXTeam preview</title>
<link rel="stylesheet" href="../css/uxteam-site.css">
<link rel="stylesheet" href="../css/uxteam-site-additions.css">
<style>${STANDIN_CSS}</style>
</head>
<body>
${standinHeader(light)}
${forPreview(body)}
${forPreview(footer)}
${STANDIN_JS}
</body>
</html>
`;
}

/* ---------- build ---------- */
export function build({ quiet = false } = {}) {
  rmSync(DIST, { recursive: true, force: true });
  for (const d of ['wordpress', 'preview', 'css']) mkdirSync(join(DIST, d), { recursive: true });

  copyFileSync(join(SRC, 'css', 'uxteam-site.css'), join(DIST, 'css', 'uxteam-site.css'));
  writeFileSync(join(DIST, 'css', 'uxteam-site-additions.css'), additions() + '\n');

  const footer = expand(readFileSync(join(SRC, 'global', 'footer-global.html'), 'utf8'), 'footer-global.html');
  writeFileSync(join(DIST, 'wordpress', 'footer-global.html'), footer.trim() + '\n');

  const pages = readdirSync(join(SRC, 'pages')).filter((f) => f.endsWith('.html'));
  for (const f of pages) {
    const body = expand(readFileSync(join(SRC, 'pages', f), 'utf8'), f).trim() + '\n';
    writeFileSync(join(DIST, 'wordpress', f), body);
    const title = basename(f, '.html').replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
    writeFileSync(join(DIST, 'preview', f), previewDoc(title, body, footer, LIGHT_HEADER.has(f)));
  }

  // starters build too, so a broken include in a starter is caught early
  const starters = join(SRC, 'starters');
  if (existsSync(starters)) {
    mkdirSync(join(DIST, 'starters'), { recursive: true });
    for (const f of readdirSync(starters).filter((x) => x.endsWith('.html'))) {
      writeFileSync(join(DIST, 'starters', f), expand(readFileSync(join(starters, f), 'utf8'), f).trim() + '\n');
    }
  }
  if (!quiet) console.log(`Built ${pages.length} pages into dist/wordpress and dist/preview, plus dist/css.`);
  return pages;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) build();
