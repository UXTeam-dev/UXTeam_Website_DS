# Changelog

Newest first. One entry per change that reaches GitHub. Name the Figma node when there is one.

## 2.14.0 · 3 Dec 2026

- Preview header (`scripts/preview-shell.mjs`, preview and shared files only, not WordPress) updated to the new site navigation: What We Do, White Label, Success Stories, Company (dropdown: About Us, Contact Us, How We Work, Why Choose UXTeam), Insights, plus the Book a Discovery Call button. Dropdown styled like the live one: white card, 5px corners, hairline dividers, Aeonik 18 navy items; Company turns sky blue when open. The mobile menu lists every link. LLM.md non-negotiable 3 and row 57 updated. No change to `uxteam-site.css` or any page HTML.

## 2.13.0 · 3 Dec 2026

- Universal CSS updated to the file sent on 3 Dec: the only change is the developers' PART Y (How we work page, now from Figma 3061:1125, about 220 lines more, scoped to `.uxt-hww`). Every other PART, including our T (Shared helpers) and U (White label), is identical to the repo. Checked: White label, homepage and What we do pixel-identical before and after at 1440, 768 and 375. The White label HTML is unchanged.

## 2.12.0 · 3 Dec 2026

**Universal CSS updated from the developers' "Global CSS 3", with the current White label CSS.**
- Took their whole file as it is: small edits in their PARTs A, B, C, E and S (for example the booking card's space above it 70 to 20px, the ways to work section 26px shorter, a counter style), and their new PARTs T Global sections, U Transparent header on every page and post, V Our work, W Book a Discovery Call page and popup, X Contact, Y How we work, Z Why choose UXTeam, X2 Contact booking section, X3 Site updates 2 Dec.
- Their file carried an old copy of our PART U (White label, before all the 2 Dec changes). Replaced it with the current one; everything else is theirs, unchanged. Our PART T (Shared helpers) was already identical.
- Checked: the White label page, homepage and What we do with the old and new CSS at 1440, 768 and 375. The only differences are the developers' two global edits above, on every page.
- `npm run check`: reads PART labels written `PART T  |  …` and `PART X2 | …`, so each PART is linted on its own (only ours, with a `Scope:` line). Next new PART label: AA (CLAUDE.md, LLM.md, CSS-GUIDE, HOW-TO-ADD, README, parts README).

## 2.11.0 · 3 Dec 2026

- White label hero: the trust line "The design team behind 50+ agencies." removed, as asked (50+ stays in the Why section and the stats). Its CSS (`uxt-wl-hero-trust`) removed.
- White label comparison: "What matters" removed; the top-left corner is an empty cell that stays pinned with the row titles on small screens. HTML and CSS changed.

## 2.10.0 · 2 Dec 2026

- Why section closing row: the line beside 50+ in Aeonik Regular 20 (18 on phones), new class `uxt-wl-why-label`; the numeral stays Besley. HTML and CSS changed.
- Why section closing row: the 50+ line on one line at the left, the button at the right end (wraps below on narrow tablets, stacks on phones). HTML and CSS changed.
- "Why agencies choose UXTeam": the 50+ agency partners stat added back as quiet proof in the closing row (Besley numeral 48, peach, beside a Besley line and the button), so the section reads reasons, proof, action. HTML and CSS changed.
- "Why agencies choose UXTeam" eyebrow: sky-blue underline with white text (as the homepage's dark band), was a white underline. HTML only.
- "Why agencies choose UXTeam" made calmer, as asked: the large 50+ numeral and the stroked cards removed; centered heading with one intro line, six reasons on a 3 x 2 grid split by soft white hairlines (small white line icons, no boxes or tiles), one dark Primary button. Still the page's Deep Navy band. The dark icon tile variant removed. HTML and CSS changed.
- Start time without a number, as decided: comparison cell "Once the NDA and scope are agreed"; Why card "A senior team, ready when you are" / "Work starts once the NDA and scope are agreed: no months of recruiting first."; FAQ "As soon as the NDA is signed and the scope is agreed. We confirm a start date on the discovery call." HTML only; the CSS is unchanged.
- White label service cards: the "Under your brand" label and line removed from all seven cards, as asked; its CSS (`uxt-wl-fit`) removed from PART U. HTML and CSS changed.
White label page, as asked:
- "Why agencies choose UXTeam" redesigned: Deep Navy band with a number-led statement (50+ agency partners, Besley numeral in peach, one line, the dark Primary button) beside six reason cards with the homepage service card stroke and glass icon tiles. New partial `wl-why`.
- "Agencies that scaled with us" is the approved success story section (featured E2M video story and three story cards) with one closing button "Read Partnership Stories". The anonymized story rows and `wl-stories` were removed.
- Confidentiality: the scene removed (`wl-scene-brand` deleted); the four commitments sit side by side in the What we do icon columns.
- Comparison: no line under the last row, the highlighted UXTeam column included.
- FAQ title: "Questions agencies ask before partnering".
- Order: hero, services, why (Deep Navy), stories, process, ways to partner, who you'll work with (Warm Glow), comparison, confidentiality, FAQ.
- PART U and the page HTML both changed.

## 2.9.0 · 2 Dec 2026

**White label page reworked to follow the do's and don'ts, with stronger sections.**
- "Why agencies choose UXTeam" was paired rows whose two sides did not match (LLM.md 13.4) and six rows of text in one block (12.7). It is now the approved homepage services band on Deep Navy, grouped by the agency's question (three questions, two gradient stroke cards each), after the services (never straight under the dark hero, 13.1).
- "Who you'll work with" is now the approved homepage approach and stats section on Warm Glow.
- Ways to partner: the approved engage section whole again, with its buttons (12.5).
- Partnership stories: quote-led rows split by hairlines (need, what we did, quote) instead of plain cards.
- Confidentiality: a new drawn scene (`wl-scene-brand`: NDA signed, your brand on every deliverable, what the client sees) beside four commitments, on white.
- Service cards rewritten for agencies: what you can sell, "What your client gets", "Under your brand".
- Order: hero, services, why (Deep Navy), stories, process, who (Warm Glow), confidentiality, ways to partner, comparison, FAQ. No two neighbouring sections share a layout.
- PART U rewritten (fix rows, story cards, team columns and the navy confidentiality columns removed; story rows and confidentiality split added; spacing now recognises the Deep Navy band). Partials `wl-fixes` and `wl-team` removed. Page HTML and CSS both changed.

## 2.8.0 · 2 Dec 2026

**White label page rebuilt from the new brief.** Order: hero ("Your design team, under your name") and logo strip; why agencies choose us (six problem and fix rows, pre-sales folded in); seven white label services (index bar and stacking cards, What we do style); partnership stories (anonymized); how the partnership works (process); ways to partner (per project, retainer, embedded team); who you'll work with (roles and stats); confidentiality (NDA, IP, your branding) on the page's Deep Navy band; comparison (UXTeam, hiring in-house, freelancers); agency FAQ. The booking card is the global one.
- Removed: the pre-sales Warm Glow band (now a row in "why"), the confidentiality note in the process (now its own section), the four-way partner grid, the generalist agency column.
- Four new drawn scenes: research and usability testing, CRO, design systems, AI and agent UX (`partials/graphics/wl-scene-*.html`).
- PART U rewritten: index bar and sticky stacking cards (CSS only), story cards, team columns, Deep Navy band, spacing kept (more between white sections, standard next to the hero, the Deep Navy band and the booking card). New partials `wl-stories`, `wl-team`, `wl-trust`; `wl-win` removed. Page HTML and CSS both changed.
- OPEN-ITEMS: new items to confirm (research offer, design lead, anonymized stories, script request).

## 2.7.0 · 30 Nov 2026

- White label page: more space between its white sections, as asked (desktop 280 instead of 220, 1024 and below 220 instead of 180, phones 180 instead of 144, small phones 160 instead of 120). The space under the dark hero and above the booking card and footer keeps the site standard. PART U section 9 of `uxteam-site.css`; CSS only, the page HTML is unchanged. Homepage and What we do unaffected.
- White label comparison table back to the approved demo look, as asked with a screenshot: row titles in Manrope SemiBold 16 Navy (`uxt-label`, was Besley), no border around the UXTeam column (Navy head, Mist column, radius 8). "What matters" stays in Besley. PART U of `uxteam-site.css` and the page markup (`th` class) changed: hand over both files.

## 2.6.0 · 26 Nov 2026

**New CSS goes straight into `uxteam-site.css`.** Changes to a page's styles are made in that page's own PART (PART U for White label); a new page adds a new PART at the end (next V). No separate part files to approve and merge later. The developers' PARTs A to S and their page files are still never changed.
- `npm run check` now lints our PARTs inside `uxteam-site.css` (those with a `Scope:` line): naming, scope, page key prefix, colours (against the rest of the file), fonts, breakpoints. Tested by planting a bad class, an unscoped rule and an unknown colour.
- New `npm run css:accept` (records the CSS fingerprint after a change). The fingerprint error now says what to do.
- Rules updated: CLAUDE.md, AGENTS.md, LLM.md (non-negotiable 1, 0A.3, 1, 16.1 to 16.3), CSS-GUIDE (1, 2, 5.2, 5.7, 7, 8), HOW-TO-ADD, README, parts README, starter.
- Handover rule: every change says whether it needs the CSS, the HTML, or both.

## 2.5.0 · 26 Nov 2026

- White label comparison table: the UXTeam column now has a 1px Steel border all round (navy on the navy head), radius 8 top and bottom, so it reads as one unit. PART U of `uxteam-site.css`, fingerprint accepted.
- White label comparison table matches the approved demo: hairline rows, column heads in Aeonik Medium 20 Navy, cells Manrope 16, the UXTeam column with a Navy head (white text, top radius 8) and a Mist column (Navy medium text, bottom radius 8), first column pinned and flush left, table scrolls inside its box below 1000px. Row titles in Besley (18, 16 on mobile), as asked. Eyebrow "Comparison". Changed in PART U of `uxteam-site.css` (fingerprint accepted) and in `src/pages/white-label.html` and `partials/sections/wl-compare.html`; new classes `uxt-wl-th`, `uxt-wl-col-label`.

## 2.4.0 · 26 Nov 2026

**CSS sync from WordPress to GitHub.**
- New WordPress plugin `tools/wordpress/uxteam-css-sync/` (zip: `tools/wordpress/uxteam-css-sync.zip`): when Salient > Custom CSS is saved, it writes the CSS to `src/css/uxteam-site.css` on the `wordpress-live` branch and opens a "CSS changed in WordPress" pull request. Settings > UXTeam CSS Sync: key, test, send now, last result. Dry-run tested with stand-ins for WordPress and GitHub (first save, later saves into the same pull request, unrelated option saves ignored, no-change skip, fresh branch after merge, bad key).
- New GitHub Action `.github/workflows/wordpress-css-sync.yml` and `scripts/accept-live-css.mjs`: on that branch, accept the new fingerprint, regenerate the registry and built files, commit, and run `npm run check`.
- New guide `docs/WORDPRESS-CSS-SYNC.md` (step by step, no coding). LLM.md Step 0 (check for that pull request before building), AGENTS.md, CLAUDE.md, CSS-GUIDE section 8, OPEN-ITEMS.

## 2.3.0 · 26 Nov 2026

**Universal CSS updated, White label CSS merged into it.**
- `src/css/uxteam-site.css` replaced with the developers' new version (adds their **PART S | Insights**: listing, cards, filter chips, post hero, article, TOC, author box; everything before it unchanged).
- Our two parts appended to it so the developers get one file: **PART T | Shared helpers** (`uxt-placeholder`, `uxt-nowrap`, was our PART S) and **PART U | White label page** (`.uxt-wl`, was our PART T). The file header lists S, T and U. `src/css/parts/` is empty; `uxteam-site-additions.css` imports nothing.
- Fingerprint updated in `src/css/source.lock.json` (received 26 Nov 2026). Registry regenerated. Next new part letter is V.
- Checked: homepage, What we do and White label render pixel-identical before and after the merge at 1440, 768 and 375.
- Docs: CSS-GUIDE (letters, handover), parts README, README, WORDPRESS, COMPONENTS, GRAPHICS, OPEN-ITEMS, partial and page comments.

Handover: `dist/css/uxteam-site.css` (replace the whole Salient Custom CSS) and `dist/wordpress/white-label.html`.

## 2.2.0 · 25 Nov 2026

Previews and shared files now look like the live page (fixes found on the shared White label file):
- **New `scripts/preview-shell.mjs`** (used by `npm run build` for `dist/preview/`): the real site header (UXTeam logo, What We Do, UXAudit, Work, About, Insights, Contact, Glass "Book a Discovery Call", hamburger and "Book a Call" on small screens, Ink bar on scroll up) instead of the stand-in text header; the booking card version by page type (inner pages: "Let's talk about what you're building."); the card overlapping the footer by 40px. The yellow preview note is gone.
- **New `npm run share -- <page>`** (`scripts/share.mjs`): one self-contained file in `dist/share/`, with the repo's images embedded (small copies in `assets/share/`), every trusted-by logo at its approved size, only the CSS the page uses, fonts at the end. `dist/share/white-label.html` is the first.
- `npm run build` no longer deletes `dist/share/`; it rebuilds only `dist/wordpress`, `preview`, `css` and `starters`.
- Booking card founder photo in shared files: `assets/share/chintan-bhatt.webp` is now cropped to the Figma frame (425 x 466, head to waist) like the live image, instead of the full-length photo.
- LLM.md 16.6 (previews and shared files), Step 4, commands, failures 57 to 61; AGENTS.md rule 23; CLAUDE.md; OPEN-ITEMS (booking version and overlap on the live site).

## 2.1.0 · 25 Nov 2026

**New page: White label** (`src/pages/white-label.html`, wrapper `uxt-home uxt-wl`, URL /white-label), built from "UX.team White Label Page Copy v1.1". No Figma frame yet.

- Sections: display hero + trusted-by marquee (one CTA, trust line), what gets in the way (new problem and fix rows), white label services (new service cards with 518 square placeholders + CTA band), how the partnership works (process section with five new steps and curated 64px icons, confidentiality row), we help you win the work (Warm Glow band, three icon columns), ways to partner (engage section as four columns, one closing button), partnership stories (approved stories section, heading from the copy, one closing button), comparison table (new, UXTeam column highlighted), agency FAQ (approved FAQ, two groups).
- **PART T (new, scope `.uxt-wl`):** `src/css/parts/part-t-white-label.css`, imported in `uxteam-site-additions.css`. New partials `sections/wl-fixes.html`, `wl-services.html`, `wl-win.html`, `wl-compare.html`. Curated process icons `assets/icons/custom/wl-scope.svg`, `wl-design.svg`, `wl-review.svg`, `wl-handoff.svg`, `wl-support.svg`.
- Copy changes from the document: headings in sentence case without full stops, "UX.team" written UXTeam, hero secondary CTA dropped, [75]+ agencies written as the approved 50+, [X] placeholders shown as `[confirm …]`, footer CTA and footer left to the global section. Open questions in `docs/OPEN-ITEMS.md`.
- Three drawn service scenes (GRAPHICS.md family 4, invented brand, labeled Illustrative) in `src/partials/graphics/wl-scene-web.html`, `wl-scene-ux.html`, `wl-scene-audit.html`, replacing the image placeholders; class `uxt-wl-scene`.
- Docs: COMPONENTS, OPEN-ITEMS; registry regenerated.

Handover: `dist/wordpress/white-label.html`, `dist/css/uxteam-site-additions.css` (PART S and PART T), the five `wl-*.svg` icons if the developers prefer files.

## 2.0.0 · 25 Nov 2026

**The repo now uses the developers' class system (`uxt-`), the same CSS that runs on new.ux.team.** Pages built here paste into a Salient Raw HTML element as they are, with no `<style>` block to remove.

- **Developers' files in, byte for byte:** `src/css/uxteam-site.css` (Salient Custom CSS, PART A to R), `src/pages/homepage.html`, `src/pages/what-we-do.html`, `src/global/footer-global.html`. Fingerprinted in `src/css/source.lock.json`; the check fails if any is edited.
- **Partials from their markup:** every homepage and What we do section in `src/partials/sections/`, and button, heading, FAQ item and centered CTA in `src/partials/elements/`. Verified: the homepage rebuilt from the section partials, and the button and FAQ partials, match the developers' markup exactly.
- **Starter:** `src/starters/page.html` (wrapper, hero with eyebrow, section shell).
- **New build:** `dist/wordpress/` (paste-ready bodies and the footer global section), `dist/preview/` (full pages for review), `dist/css/` (the live CSS and the additions). `@include` and `@icon` work as before.
- **Class registry:** `npm run classes` writes `docs/CLASS-REGISTRY.md` and `docs/classes.json` from the stylesheet: 241 `uxt-` classes with where each one works, the developers' unprefixed names, hooks (`src/css/hooks.json`), Salient element classes and 317 old PART A classes that are not allowed.
- **Mandatory guideline:** new `docs/CSS-GUIDE.md`: one stylesheet, page structure, every existing element and its classes, the developers' naming and PART conventions for new classes, handover and sync.
- **New `npm run check`:** fails on `<style>`, inline styles, linked stylesheets, unapproved scripts, classes outside the registry (with the reason: old ux-, PART A, Salient, unknown), scoped classes outside their wrapper, a missing or wrong wrapper, header, footer or booking card in a page, buttons without a type or the two arrows, headings without a text class, a missing eyebrow above an H1 or H2, eyebrows without an underline class, a changed logo strip, images without alt, duplicate ids, banned CTAs and dashes. For new PARTs: file name, letter, header (Figma, HTML, Scope), scope on every selector, naming (no BEM), page key prefix, palette colours, fonts and breakpoints. For the repo: developers' files unchanged, registry and build current, no ux- classes outside `legacy/`.
- **PART S (new, global, for the developers to agree):** `uxt-placeholder` image boxes (`partials/elements/placeholder.html`) and `uxt-nowrap`.
- **Old ux- system moved to `legacy/`** (src, dist, bundles, build, check and bundle scripts, COMPONENTS field list). It still builds with `npm run legacy:build` and stays a visual reference until its designs are converted.
- **Docs rewritten for the new system:** LLM.md (non-negotiables 1, 2, 4, 5, 13, 18, 22; sections 0, 1, 8.2, 9, 11, 12.4, 14, 15.4, 15.5, 16, 18, 19; failure 56), AGENTS.md, CLAUDE.md, README, COMPONENTS, HOW-TO-ADD, WORDPRESS, GRAPHICS (code note), FIGMA-MAP, OPEN-ITEMS (items needed from the developers), both skills.

Handover: `dist/css/uxteam-site-additions.css` holds PART S.

## 1.13.0 · 25 Nov 2026

UX Audit demo page, with one graphic family per section:
- New demo page `src/demos/ux-audit.html` (built to `dist/demos/`, checked like the approved pages; `src/demos/` is new and is not a source of truth). Sections: hero with the trusted strip (logos), what we audit (curated spot illustrations), at a glance (numerals on Deep Navy), inside the report (service row with the UX audit scene), sample findings (mini scenes), how we work (approved process, process icons), what we need (Phosphor icon tiles), FAQ, page end.
- New sections: `sections/service-row`, `sections/numbers-band`, `sections/expectations`; `.ux-scene-row` in `components/graphic`; `.ux-hero-listing--trusted` and `__trusted` for a trusted strip in a listing hero.
- New graphics: `_scene-ux-audit.html` (from Figma 2638:17184, photos redrawn as simple shapes) and four sample finding mini scenes.
- Fix: new grid lists use zero specificity resets, so the section head spacing (`.ux-section__head + *`) applies above them. Three topic tiles stay in one row on tablet.
- Aeonik `@font-face` now tries `local()` first, so headings use Aeonik where it is installed until the licensed files are added.
- New `npm run bundle -- <dist path>`: one self-contained HTML file in `bundles/` (CSS, JS, fonts and images inlined). `bundles/ux-audit.html` is committed for sharing.
- LLM.md (commands, section 14 rows), GRAPHICS.md, COMPONENTS.md and OPEN-ITEMS updated.

## 1.12.0 · 25 Nov 2026

From reviewing the two B2B SaaS and AI demo pages:
- **Header:** no bottom line on any page (`ux-header--bordered` and the `bordered` param removed). New scroll behavior: the bar scrolls away; scrolling up pins an Ink bar that slides in (white logo and nav, Glass CTA, soft shadow); scrolling down hides it; at the top the transparent bar returns. Works on light pages too.
- **Page end:** new global `sections/page-end/page-end.html` (booking card plus footer, fixed copy), placed after `</main>`. The card now overlaps the footer by 42px as in Figma; before, the card sat inside `<main>` and the footer outside it, so the overlap rule never applied on any page. All pages and starters switched. `:has()` fallback for older markup.
- **Card hover:** a global rule in `button.css` plays the Arrow Glide (and the Secondary underline) when a card that is a link, or a `.ux-hover-host`, is hovered or focused. The topic tile and the blog card now use the real Arrow Glide icon instead of their own arrows.
- **Hero eyebrow:** always above the H1. Added to Insights ("From the UXTeam studio") and the success story detail ("Success story"), and to the hub and detail starters.
- **Copy wrapping:** new LLM.md 5.4 (read copy in place, break at phrase boundaries, no lone last word, how to fix). Body text gets `text-wrap: pretty`; new `.ux-nowrap` helper.
- **Any AI tool:** LLM.md and AGENTS.md now say "you" and "use your judgment" mean whichever AI tool is building the page.
- LLM.md: non-negotiables 2 and 20 to 22, sections 5.4, 8.4, 11, 16.5, Step 4, quality bar, do's and don'ts, failures 51 to 55. AGENTS.md, both skills, COMPONENTS and HOW-TO-ADD updated.
- `npm run check` now flags: a hero without an eyebrow, arrows drawn outside the Arrow Glide component, a header line, the booking card included directly or inside `<main>`, and a booking card not directly followed by the footer. It also fixes the swapped home/inner booking messages.

## 1.11.0 · 25 Nov 2026

- Phosphor is the base icon set, not the only option. Utility icons (trust points, benefits, meta facts, lists, controls) use stock Phosphor Light; when a section needs icons with more character (the main visual of a tile or card), curate custom ones in the same line style with one G4 accent. One approach per section. New docs/GRAPHICS.md 4.5 (when and how to curate); LLM.md (non-negotiable 17, 8.6), AGENTS.md, both skills, the Phosphor readme and the line icon template updated.
- Four curated spot illustrations from the B2B SaaS and AI page ("What we design"): `ux-audit`, `product-app`, `website`, `ai-product` in `assets/graphics/spot/`. Reference: `reference/graphics/curated-spots-what-we-design.webp`. New folder `assets/icons/custom/` for curated 32px icons.

## 1.10.0 · 25 Nov 2026

- Phosphor icons (Light weight, `@phosphor-icons/core` 2.1.1, MIT) are now the UI icon set: 1,512 icons in `assets/icons/phosphor/light/`, with `catalog.json` (names, tags, categories), license and readme.
- `npm run icon -- <word>` finds an icon by name or tag (brand logos hidden unless `--brands`).
- New build directive `<!-- @icon name size="32" class="…" label="…" -->` inlines the icon so it takes its container's color. `.ux-icon-tile` sets Navy, `.ux-icon-tile--navy` white, `.ux-meta-icon` Steel. The build stops on an unknown icon name.
- Rule in LLM.md (non-negotiable 17, sections 1 and 8.6), AGENTS.md, docs/GRAPHICS.md (family 2), both skills and COMPONENTS: UI icons are Phosphor Light only; draw one only when Phosphor has nothing. The approved icons from Figma stay.
- `npm run check` flags Phosphor icons used as `<img>`; the asset check now flags raster files in `assets/icons` and `assets/graphics` (so the license, readme and catalog can live beside the icons).
- Library: Phosphor examples in the three icon containers.

## 1.9.1 · 24 Nov 2026

- New rule: never add real client mockups or screenshots to a page. Wherever one is needed, put a labeled image box placeholder; the team adds the image later. Approved sections reused whole keep their images. In LLM.md (non-negotiable 17, 8.6), AGENTS.md, docs/GRAPHICS.md (sections 1, 6, 8, 10), both skills and OPEN-ITEMS. The check's placeholder message now says this is expected.

## 1.9.0 · 24 Nov 2026

Graphics guide and kit, from the Figma Graphics board (`2638:6786`):
- New `docs/GRAPHICS.md`: six graphic families (process icons, line icons on tiles and meta icons, spot illustrations, product scenes, mini scenes, image boxes for real images), which section gets which, the shared visual language, a recipe and step by step guide for drawing new ones, and a checklist.
- New assets: six spot illustrations and a template (`assets/graphics/spot/`), four 32px line icons and a template (`assets/icons/line/`).
- New component `components/graphic`: icon tiles (tint and Navy), meta list, spot panel and topic tile (with `.ux-topic-grid`), scene frame and mini scene, image box placeholders in the standard ratios. Coded examples: the Conversion Optimization product scene and the Trust and Transparency mini scene, both inline SVG. Shown in the library under Graphics.
- Tokens for graphics only: `color.graphic` (signal and UI drawing colors), `shadow.scene-frame`, `shadow.scene-card`, `gradient.g6-icon-tile`, `gradient.scene-mini`.
- `reference/graphics/`: screenshots of every graphic on the board.
- LLM.md (non-negotiable 17, Step 2, sections 1, 8.6, 13.6, 14), AGENTS.md and both skills point to the guide. `npm run check` now also requires SVG in `assets/graphics`, flags scenes inside a band, scenes in process sections, and image box placeholders left on a page.

## 1.8.0 · 24 Nov 2026

From reviewing an AI built B2B SaaS and AI page:
- Process icons are now SVG (`assets/icons/process/*.svg`, from Figma node 1968:7685) and the Facebook share icon is SVG. The PNG versions are removed.
- New hard rules in LLM.md (non-negotiables 15 to 19, sections 8.3 to 8.6, 12.5, 12.7, 13.6 to 13.10, 18, 19): no gradient fills on content cards and never a gradient on a gradient; an eyebrow on every section header; icons and graphics are SVG only; the trusted-by strip is always the logo marquee include; process and approach sections show the process, never a mockup; content heavy sections are brainstormed before they are built (new 12.7, required in the Step 3 plan).
- AGENTS.md, the page strategy skill (new step 4A, section brainstorm) and the creative review skill carry the same rules. LLM.md 19.3 failures 44 to 50.
- `npm run check` now flags: "Trusted by" without the marquee and static logo rows; section headers without an eyebrow; G6 cards off the detail page; gradient surfaces inside a gradient band; non-SVG icons in pages and in `assets/icons`; gradient backgrounds on cards in new CSS; mockups in process or approach sections; the process combined with other content; sections over 150 words.

## 1.7.0 · 24 Nov 2026

From reviewing a second AI built What we do page and the steps its tool recorded:
- LLM.md Step 0: work from the latest `main` and confirm LLM.md, AGENTS.md, skills and the check exist (the tool had worked from an old copy without them). AGENTS.md, CLAUDE.md and the page strategy skill say the same.
- LLM.md Step 1: ask when inputs disagree; "start fresh" means a fresh page in the same system.
- LLM.md 8.6: no AI generated imagery; Mist is never a full section background.
- LLM.md 16.4 "Stay inside the scope of the task": no edits to shared files, no new mechanisms, no filling open items, no outside publishing, no button classes on cards.
- LLM.md 19.3: failures 31 to 43. Quality bar and creative review skill check scope too.
- `npm run check` now flags left aligned section intros outside detail pages, button classes on cards or tiles, rewritten approved labels (logo strip, FAQ heading, process copy) and full Mist sections.

## 1.6.0 · 24 Nov 2026

Repo review and refinement:
- Every page and starter declares its type (`<!-- ux-page-type: ... -->`). `npm run check` now checks that the hero and booking card match the type (LLM.md 15.5).
- New starter `src/starters/hub-page.html` for pages that present the whole offer (display hero, logo strip, homepage booking card).
- LLM.md: non-negotiables now include reusing approved sections whole, equal treatment for equal items, and page type; display H1 rule, hero sub length, typical weights, band guidance, CTA band tint and the High section checklist aligned with the What we do blueprint; section 12 reordered; reference file names corrected to WebP; Do and Don't numbered 19.1 and 19.2; live What we do page added to the order of truth.
- `reference/README.md` and `docs/FIGMA-MAP.md` list approved live references. README, HOW-TO-ADD, COMPONENTS, AGENTS and the page strategy skill updated to match.

## 1.5.0 · 24 Nov 2026

From comparing an AI built What we do page with the live approved one (new.ux.team/what-we-do):
- LLM.md 12.5 "Reuse approved sections exactly" and 12.6 "Items of equal weight get equal treatment".
- LLM.md 15.4 blueprint for the What we do hub page and 15.5 table of which hero and booking card each page type uses. Page rules moved to 15.6.
- LLM.md section 11: one Primary pill per section close; at most one Primary and one link per card.
- LLM.md 19.3: failures 17 to 30 from the comparison. House style: short label titles have no full stop.
- Section library: capability stack and why grid with icons listed as to build.
- `npm run check` now warns about section level Secondary links or action pairs, and story cards in two or four column grids; band counting only reads class attributes.
- Both skills check page type, reuse of approved sections and parity of equal items.

## 1.4.1 · 24 Nov 2026

- Moved the skills to a tool-neutral `skills/` folder at the repo root, with `skills/README.md`, so Codex, Cursor and other tools use them too. `.claude/skills/` now only holds pointer files for Claude Code.

## 1.4.0 · 24 Nov 2026

- Added two skills in `.claude/skills/`: `uxteam-page-strategy` (business framing, story, section weights, content brief) and `uxteam-creative-review` (creative direction for High weight sections, scored review with ranked fixes). LLM.md, AGENTS.md and CLAUDE.md point to them.
- Added web quality standards to LLM.md (13.12): accessibility, tap targets, readability, performance, motion, forms, navigation. Outside design skills may only be used for these checks, never for style choices.
- Added a "Skip to content" link to the header; every page's `<main>` now has `id="main"`, and `npm run check` checks it.
- Removed `docs/DESIGN-RULES.md`. LLM.md is now the only rulebook; links point to its sections 8 to 13.

## 1.3.0 · 24 Nov 2026

- Added `LLM.md`, the full brief for AI tools: business, voice, claims, process (approach, read the repo, plan, review), business value weighting, design rules, fixed spacing, craft rules, section library, page blueprints, quality bar and failures seen before.
- Added `AGENTS.md` and updated `CLAUDE.md` so AI tools find LLM.md automatically.
- Added `npm run check` (`scripts/check.mjs`): flags custom styles, hex colors, missing or rewritten header, footer and booking card, buttons without the Arrow Glide arrow, more than one hero CTA, too many bands, wrong section padding, missing alt text and copy rule breaks.
- Added starter files for new pages in `src/starters/`.
- Added screenshots of every approved page in `reference/pages/`, and reference folders with notes for the outcomes, featured story, services and industry sections.
- Replaced inline styles in pages with named classes so every page passes the check. Removed an em dash from the Insights article.
- Brand guide note now says hyphens are fine and em dashes are never used.

## 1.2.0 · 23 Nov 2026

- Added `knowledge/uxteam-website-knowledge.txt`, one text file with everything the live site (ux.team) says, organized by topic: company facts and contact, site structure, positioning, process, the four capability pages, all 16 success stories, portfolio projects, testimonials, numbers with their approval status, FAQs, and issues found on the live site.
- Added `CLAUDE.md` pointing to the brand guide and the knowledge file for page copy.

## 1.1.0 · 23 Nov 2026

- Added `docs/BRAND-GUIDE.md`, a text version of the Positioning and Brand Guide for Page Designers (Chintan, 28 Oct 2026), with a short guide for planning pages that have no content file.

## 1.0.0 · 23 Nov 2026

First release of the coded design system.

- Tokens from Figma variables and the Design System Guideline, generated into CSS variables with tablet and mobile values (`src/tokens/tokens.json`).
- Base: fonts (Manrope and Besley included, Aeonik pending), reset, typography, grid and section spacing.
- Components: button (Arrow Glide), eyebrow, section header, chips, form field, stats, logo tile, social link, person, story card, blog card, outcome card, video card, service card, industry card, FAQ, table of contents, detail page blocks.
- Sections: header (dark and light), footer, booking card (homepage and inner versions), home hero with logo marquee, listing hero, case study hero, article hero, light hero, outcomes, featured story, approach, services, process, engagement, filter bar, detail layout, article body, related row, logo grid, story split, team, beliefs.
- Pages: Homepage, Success Stories listing, Success Story detail (Squaircle) with tablet and mobile; Insights listing, Insights detail and About Us on desktop.
- Interactions from the Figma prototypes: CTA arrow glide, card hovers, FAQ accordion, industry card expand, sticky TOC with scroll spy, logo marquee, video play, filter chips, booking form check.
- Component library page, build script, local server and docs.
