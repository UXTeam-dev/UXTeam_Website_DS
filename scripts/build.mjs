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

const LOGO_WHITE = readFileSync(join(ROOT, 'assets', 'logos', 'uxteam-logo-white.svg'), 'utf8').trim();

/* Stand-in for Salient's header, drawn from the approved design (legacy site-header:
   Ink bar that continues into the dark hero, white logo, the site navigation, Glass CTA).
   PREVIEW ONLY: the live site renders its own header. */
/* Stand-in for Salient's header, matching the live header (Dec 2026): white
   logo, What We Do, White Label, Success Stories, Company (About Us, Contact Us,
   How We Work, Why Choose UXTeam), Insights, Glass CTA. The Company menu opens on
   hover and keyboard focus. PREVIEW ONLY: the live site renders its own header. */
const STANDIN_HEADER = `<!-- PREVIEW ONLY: stand-in for Salient's native header. Not part of the page. -->
<header class="preview-header">
  <a href="#" class="preview-logo" aria-label="UXTeam home">${LOGO_WHITE}</a>
  <nav class="preview-nav" aria-label="Main">
    <a href="#">What We Do</a>
    <a href="#">White Label</a>
    <a href="#">Success Stories</a>
    <div class="preview-menu">
      <button type="button" class="preview-menu-toggle" aria-haspopup="true">Company<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M14 7 9 12 4 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <ul class="preview-menu-list">
        <li><a href="#">About Us</a></li>
        <li><a href="#">Contact Us</a></li>
        <li><a href="#" aria-current="page">How We Work</a></li>
        <li><a href="#">Why Choose UXTeam</a></li>
      </ul>
    </div>
    <a href="#">Insights</a>
  </nav>
  <div class="uxt-home preview-cta">
    <a href="#book-call" class="uxt-button uxt-button-glass"><span class="uxt-button-label"><span class="preview-cta-full">Book a Discovery Call</span><span class="preview-cta-short">Book a Call</span></span><span class="uxt-button-circle"><svg class="uxt-button-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="uxt-button-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>
  </div>
</header>`;

const STANDIN_CSS = `/* PREVIEW ONLY. Not part of uxteam-site.css. */
body{margin:0}
.preview-header{position:relative;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:32px;height:92px;padding:0 max(120px, calc((100% - 1200px) / 2));box-sizing:border-box;background:#0d1315}
.preview-logo{display:flex;flex:0 0 auto}.preview-logo svg{display:block;width:124px;height:auto}
.preview-nav{display:flex;align-items:center;gap:40px;margin-left:auto;margin-right:48px}
.preview-nav a,.preview-menu-toggle{display:inline-flex;align-items:center;gap:6px;padding:0;border:0;background:none;color:#fff;text-decoration:none;cursor:pointer;font:500 17px/1.2 var(--uxt-font-aeonik,'Manrope'),sans-serif;letter-spacing:-0.01em}
.preview-nav > a:hover,.preview-menu:hover .preview-menu-toggle,.preview-menu:focus-within .preview-menu-toggle{color:#a5ecff}
.preview-menu-toggle svg{width:15px;height:15px;transition:transform 200ms ease-out}
.preview-menu:hover .preview-menu-toggle svg,.preview-menu:focus-within .preview-menu-toggle svg{transform:rotate(180deg)}
.preview-menu{position:relative}
.preview-menu::after{content:"";position:absolute;left:0;right:0;top:100%;height:28px}
.preview-menu-list{position:absolute;top:calc(100% + 28px);left:-20px;min-width:280px;margin:0;padding:0 24px;list-style:none;background:#fff;border-radius:6px;opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity 200ms ease-out,transform 200ms ease-out,visibility 0s 200ms}
.preview-menu:hover .preview-menu-list,.preview-menu:focus-within .preview-menu-list{opacity:1;visibility:visible;transform:none;transition:opacity 200ms ease-out,transform 200ms ease-out}
.preview-menu-list li + li{border-top:1px solid #acb5c2}
.preview-menu-list a{display:block;padding:24px 0;color:#0a1b33;font:600 18px/1.3 var(--uxt-font-aeonik,'Manrope'),sans-serif}
.preview-menu-list a:hover{color:#5c6d85}
.preview-cta{flex:0 0 auto}.preview-cta-short{display:none}
@media (prefers-reduced-motion:reduce){.preview-menu-list,.preview-menu-toggle svg{transition:none}}
@media (max-width:1280px){.preview-header{padding:0 40px}.preview-nav{gap:24px;margin-right:24px}}
@media (max-width:1024px){.preview-nav{display:none}}
@media (max-width:767px){.preview-header{height:70px;padding:0 15px}.preview-logo svg{width:110px}.preview-cta-full{display:none}.preview-cta-short{display:inline}}`;

const STANDIN_JS = `<!-- PREVIEW ONLY: stand-in FAQ toggle. The live site uses its own global script. -->
<script>
document.querySelectorAll('.uxt-faq-question').forEach(function (b) {
  b.addEventListener('click', function () {
    var item = b.closest('.uxt-faq-item'), panel = document.getElementById(b.getAttribute('aria-controls'));
    var open = b.getAttribute('aria-expanded') === 'true';
    /* One open at a time: opening a question closes any other open one */
    if (!open) document.querySelectorAll('.uxt-faq-question[aria-expanded="true"]').forEach(function (o) {
      if (o === b) return;
      o.setAttribute('aria-expanded', 'false');
      o.closest('.uxt-faq-item').classList.remove('is-expanded');
      var op = document.getElementById(o.getAttribute('aria-controls'));
      if (op) op.setAttribute('inert', '');
    });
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
