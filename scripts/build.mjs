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
 * page: a stand-in header, the footer global section, the two stylesheets and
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
 * with set="custom"). The icon takes the text colour (currentColor). Without
 * label it is hidden from screen readers. Find names: npm run icon -- <word>.
 * Rules: docs/GRAPHICS.md, family 2. The class must be in the registry.
 */
export function icons(html) {
  return html.replace(/<!--\s*@icon\s+([a-z0-9-]+)((?:\s+[\w-]+="[^"]*")*)\s*-->/g, (_, name, attrs) => {
    const p = parseAttrs(attrs);
    const dir = p.set === 'custom' ? join(ROOT, 'assets', 'icons', 'custom') : join(ROOT, 'assets', 'icons', 'phosphor', 'light');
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

const LOGO_SVG = readFileSync(join(ROOT, 'assets', 'icons', 'custom', 'uxteam-logo.svg'), 'utf8')
  .replace(/<!--[\s\S]*?-->\s*/g, '').trim()
  .replace('<svg ', '<svg class="preview-logo-svg" role="img" aria-label="UXTeam" ');
const ARROW = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* Stand-in for the live Salient header (Dec 2026 menu): logo, five items with a
   Company dropdown, and the "Book a Discovery Call" pill. Transparent over the
   hero at the top (the hero paints behind it, as PART U does on the live site),
   solid Ink once you scroll, hidden on scroll down and back on scroll up. */
const STANDIN_HEADER = `<!-- PREVIEW ONLY: stand-in for Salient's native header. Not part of the page. -->
<header class="preview-header is-top">
  <div class="preview-header-inner">
    <a href="#" class="preview-logo">${LOGO_SVG}</a>
    <nav class="preview-nav" aria-label="Main">
      <a href="#">What We Do</a>
      <a href="#">White Label</a>
      <a href="#">Success Stories</a>
      <div class="preview-drop">
        <button type="button" class="preview-drop-toggle" aria-expanded="false">Company<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <div class="preview-drop-menu">
          <a href="#">About Us</a>
          <a href="#">Contact Us</a>
          <a href="#">How We Work</a>
          <a href="#">Why Choose UXTeam</a>
        </div>
      </div>
      <a href="#">Insights</a>
    </nav>
    <a href="#book-call" class="preview-cta"><span>Book a Discovery Call</span><span class="preview-cta-icon">${ARROW}</span></a>
    <button type="button" class="preview-burger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>
</header>`;

const STANDIN_CSS = `/* PREVIEW ONLY. Not part of uxteam-site.css. */
body{margin:0}
:root{--preview-hh:86px}
@media (max-width:999px){:root{--preview-hh:70px}}
.preview-header{position:fixed;top:0;left:0;right:0;z-index:100;height:var(--preview-hh);background:#0d1315;transition:background-color .3s ease,transform .35s ease}
.preview-header.is-top{background:transparent}
.preview-header.is-hidden{transform:translateY(-100%)}
.preview-header-inner{box-sizing:border-box;display:flex;align-items:center;height:100%;max-width:1440px;margin:0 auto;padding:0 120px}
.preview-logo{display:block;color:#fff;line-height:0;margin-right:auto}
.preview-logo-svg{width:124px;height:30px}
.preview-nav{display:flex;align-items:center;gap:40px;margin-right:48px}
.preview-nav a,.preview-drop-toggle{color:#fff;text-decoration:none;font:500 17px/24px 'Aeonik','Manrope',sans-serif;background:none;border:0;padding:0;cursor:pointer;transition:color .2s ease}
.preview-nav > a:hover,.preview-drop-toggle:hover,.preview-drop:hover .preview-drop-toggle,.preview-drop.is-open .preview-drop-toggle,.preview-drop:focus-within .preview-drop-toggle{color:#a9fbff}
.preview-drop{position:relative;display:flex;align-items:center;height:var(--preview-hh)}
.preview-drop-toggle{display:inline-flex;align-items:center;gap:6px}
.preview-drop-toggle svg{width:16px;height:16px}
.preview-drop-menu{position:absolute;top:calc(100% - 6px);left:-24px;width:280px;box-sizing:border-box;padding:8px 24px;background:#fff;border-radius:8px;box-shadow:0 12px 32px rgba(13,19,21,.16);opacity:0;visibility:hidden;transform:translateY(6px);transition:opacity .2s ease,transform .2s ease,visibility 0s linear .2s}
.preview-drop:hover .preview-drop-menu,.preview-drop:focus-within .preview-drop-menu,.preview-drop.is-open .preview-drop-menu{opacity:1;visibility:visible;transform:none;transition:opacity .2s ease,transform .2s ease}
.preview-drop-menu a{display:block;padding:20px 0;color:#0d1315;font-weight:600;border-bottom:1px solid #c1ccde}
.preview-drop-menu a:last-child{border-bottom:0}
.preview-drop-menu a:hover{color:#0a1b33;text-decoration:underline;text-underline-offset:4px}
.preview-cta{display:inline-flex;align-items:center;gap:12px;min-height:48px;box-sizing:border-box;padding:12px 12px 12px 20px;border-radius:200px;background:rgba(255,255,255,.1);color:#fff;text-decoration:none;font:500 17px/24px 'Aeonik','Manrope',sans-serif;white-space:nowrap;transition:background-color .35s ease}
.preview-cta:hover{background:rgba(255,255,255,.18)}
.preview-cta-icon{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:12px;background:#fff;color:#0d1315}
.preview-cta-icon svg{width:18px;height:18px}
.preview-burger{display:none;flex-direction:column;justify-content:center;gap:6px;width:40px;height:40px;margin-left:16px;padding:8px;background:none;border:0;cursor:pointer}
.preview-burger span{display:block;height:2px;background:#fff;border-radius:2px}
/* The hero paints behind the transparent menu, as PART U does on the live site */
.uxt-hero,.uxt-about-hero,.uxt-insight-hero{border-top:var(--preview-hh) solid transparent!important;background-origin:border-box!important}
html{scroll-padding-top:var(--preview-hh)}
@media (max-width:1280px){.preview-header-inner{padding:0 40px}.preview-nav{gap:28px;margin-right:28px}}
@media (max-width:1100px){.preview-nav{display:none}.preview-burger{display:flex}}
@media (max-width:767px){.preview-header-inner{padding:0 20px}.preview-cta{display:none}.preview-logo-svg{width:104px;height:26px}}`;

const STANDIN_JS = `<!-- PREVIEW ONLY: stand-in FAQ toggle and header behaviour. The live site uses its own global script. -->
<script>
(function () {
  var h = document.querySelector('.preview-header'), last = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    h.classList.toggle('is-top', y < 10);
    h.classList.toggle('is-hidden', y > last && y > 200 && !h.querySelector('.preview-drop.is-open'));
    last = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var drop = h.querySelector('.preview-drop'), t = drop.querySelector('.preview-drop-toggle');
  t.addEventListener('click', function () { var o = drop.classList.toggle('is-open'); t.setAttribute('aria-expanded', String(o)); });
  document.addEventListener('click', function (e) { if (!drop.contains(e.target)) { drop.classList.remove('is-open'); t.setAttribute('aria-expanded', 'false'); } });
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

function previewDoc(title, body, footer) {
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
${STANDIN_HEADER}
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
    writeFileSync(join(DIST, 'preview', f), previewDoc(title, body, footer));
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
