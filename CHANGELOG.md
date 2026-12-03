# Changelog

Newest first. One entry per change that reaches GitHub. Name the Figma node when there is one.

## 2.27.1 · 3 Dec 2026

- Docs: LLM.md non-negotiable 3 and section 16.5 now list the current site navigation (What We Do, White Label, Success Stories, Company with About Us, Contact Us, How We Work and Why Choose UXTeam, Insights, Book a Discovery Call), with how the Company menu behaves. OPEN-ITEMS: the old "nav will change later" and "dropdowns not designed" notes replaced.

## 2.27.0 · 3 Dec 2026

- **Preview shell** (`scripts/build.mjs`, every preview page): the stand-in header now matches the latest live header: What We Do, White Label, Success Stories, Company (dropdown: About Us, Contact Us, How We Work, Why Choose UXTeam), Insights, and the Glass "Book a Discovery Call". The Company menu opens on hover and keyboard focus (CSS only), a white panel with Stroke Soft dividers; the label turns Sky while open. The header content sits in the 1200 container on wide screens. Preview only: the live site renders its own Salient header.

## 2.26.2 · 3 Dec 2026

- How we work, KPI reports by industry: card order is now B2B SaaS and AI, eCommerce, FinTech and insurance.

## 2.26.1 · 3 Dec 2026

- How we work, KPI cards: the baseline number is white and the result and change are a light mint green (#5EE6A8, written as rgb), outside the palette at the person's request, so they read clearly on Navy.

## 2.26.0 · 3 Dec 2026

- How we work, KPI reports by industry: the cards use the Deep Navy gradient (the Audit header's) with white text; result and change in the outcome card green #1dac78, baseline and arrow in Stroke Soft, a white 20% divider. A gradient card on the Warm Glow band, at the person's request.
- How we work, Three ways to work: the line under the last row and the Audit column's outline are removed.

## 2.25.0 · 2 Dec 2026

- How we work, KPI reports by industry: Real estate platforms replaced by eCommerce (checkout completion, 62% → 68%, +6 points, fewer checkout steps, 4-week A/B test); order is now eCommerce, FinTech and insurance, B2B SaaS and AI. Illustrative numbers, as before.

## 2.24.1 · 2 Dec 2026

- How we work, The story: step numbers larger (Besley 24, 20 on mobile) and full Navy.

## 2.24.0 · 2 Dec 2026

- How we work, The story, step cards rebuilt from Figma 3061:1125 ("The story · 08 · Numbered timeline"): the description, then We do and You give side by side with 32px Mist icon tiles (Phosphor Light 20: users-three, chats-circle) split by a Steel divider, then a full-width G6 tint "You get" strip (Aqua to Peach, white tile, package icon) built like the other two (tile, label, text under it). Left: the step number now sits above the step name (Besley 16), and the name is larger (Besley 28, 24 on mobile). The timeline keeps its small dot.

## 2.23.0 · 2 Dec 2026

- How we work: the approved success stories section (`sections/stories.html`: featured video story and three story cards, "The partnerships behind the results") added whole after Impact, so the proof sits together before Three ways to work.

## 2.22.0 · 2 Dec 2026

- How we work: back to the "KPI reports by industry" cards in How we report (as in 2.20.2), and the separate Impact section with the two approved outcome cards returns after Services. The 100px gap from 2.21.1 now sits between the four points and the KPI cards (64 at 1024 and below). Reverts 2.21.0 and 2.21.1.

## 2.20.2 · 1 Dec 2026

- How we work, How we report: "Example reports" renamed "KPI reports by industry" (the Illustrative tag stays); note shortened to "Illustrative numbers, not client data. Your report tracks your own metric."; the baseline percentage is Besley Medium (500), the result stays Bold.

## 2.20.1 · 1 Dec 2026

- How we work, The story: a light Stroke Soft (#acb5c2) line on the left of the "You get" panel (on top of it on mobile, where the parts stack).

## 2.20.0 · 1 Dec 2026

- How we work, The story: the Peach "You get" panel is undone; it is now a light Aqua tint (rgba of #A9FBFF, the cool start of G4, matching the timeline dots and Sky eyebrow lines) with a Navy label.

## 2.19.0 · 1 Dec 2026

- How we work, The story: "You get" lightened from Deep Navy to a soft Peach tint (rgba of #FEDFBA, the warm end of G4) with a Navy label, so the five cards read lighter and less repetitive.

## 2.18.0 · 1 Dec 2026

- How we work, The story: "You get" is now a full-height Deep Navy panel (the Audit column header's gradient) with white text and an Aqua label, replacing the light green tint.

## 2.17.0 · 1 Dec 2026

- How we work, The story: "You get" is its own full-height panel at the end of each card's strip, in a light tint of the result green (`color-mix`, 9% green on white), no border; We do and You give stay on Mist. On mobile it is the tinted last row.

## 2.16.0 · 1 Dec 2026

- How we work, Example reports: the note sits on the right of the "Example reports" row (under it on tablet and mobile); each card shows baseline → result at one size (Besley 44, 30 on tablet, 40 on mobile), baseline in Steel and result in green, with the change in points below; the footer under the divider is now body colour at the same weight.

## 2.15.0 · 1 Dec 2026

How we work:
- **The story strip:** no "You get" tile and no label icons. We do and You give labels are Navy; You get is the result green; more space between each label and its text.
- **Example reports:** three cards (Event platforms removed); the note sits under the "Example reports" label, above the cards; industry names are larger (Besley 20) and Navy; more space between the footer rule and its text. Rows line up across cards with CSS subgrid, so a wrapped industry name never pushes one card's numbers out of line; three across down to mobile.
- **How we report:** bottom padding matches the Services band that follows (164, 120 at 1024, 80 on mobile).
- **Three ways to work:** the Audit eyebrow is white, like the title.

## 2.14.0 · 1 Dec 2026

How we work:
- **Order:** Services now follows How we report (hero, The story, How we report, Services, Impact, Three ways to work, What to expect, FAQ). The story's 164px bottom padding (matched to Services) is removed now that How we report follows it.
- **The story cards:** the intro sits on white; We do, You give and You get sit on a Mist footer strip, each label with a 20px Phosphor icon (wrench, handshake, seal-check). "You get" is a white tile with a Stroke Soft border and a Navy label.
- **Example reports:** rebalanced to one level per line: industry (Besley 16, Steel), metric (label, Navy), the result (Besley 48, green), the change and baseline on one line, then what changed and how it was measured. The "What a report looks like" heading is now a quieter "Example reports" label with the Illustrative tag. The arrow and the separate baseline number are gone.
- **Three ways to work:** the Audit eyebrow ("Clarity before you commit") is Aqua, the palette's label colour on Navy.

## 2.13.0 · 1 Dec 2026

- How we work, The story: the process icons, G4 timeline and hover states are reverted at the person's request (back to 2.12.1).
- How we work, How we report: the landscape KPI report is replaced by **four example KPI cards, one per core industry** (B2B SaaS and AI: trial to paid; FinTech and insurance: quote form completion; real estate platforms: lead form submissions; event platforms: ticket checkout completion). All four are visible, not in tabs: the brand guide keeps answers on the page, and tabs would need a script. Each card: industry, metric, baseline (small, Steel) to result (large, green), the change in points, what changed and how it was measured. One "Illustrative" label for the set; made-up numbers, no client data.

## 2.12.1 · 30 Nov 2026

- How we work, Impact: heading back to the approved "Outcomes we've delivered"; the intro line is removed (the cards say "after launch", not how each result was measured). The eyebrow stays "Impact".

## 2.12.0 · 30 Nov 2026

- How we work, Impact: the two outcome cards are now exactly the homepage's (same titles, 4.0% to 5.4%, "after launch", images and links), at the person's request. Only the section header differs: "Impact", "What the work changed" and the intro line.

## 2.11.0 · 30 Nov 2026

- How we work: new **Impact** section after How we report, the approved homepage outcome cards (`sections/outcomes.html`) reused whole, with copy in the page's voice: eyebrow "Impact", H2 "What the work changed", intro "Every result names the metric, where it started, and how we measured it." The VORO card keeps its approved numbers (4.0% to 5.4% agent sign-ups) with "4-week A/B test" as the measure. The 3motionAI card no longer repeats VORO's headline and numbers: its title describes the work and its result is a visible `[confirm]`. Top padding set to the standard section top on this page (PART T); the homepage keeps its 40px overlap.

## 2.10.0 · 30 Nov 2026

- How we work, The story: the scroll-driven dot and focus outline are removed (back to static G4 dots and Steel card outlines). `uxt-hww-story-rail` and `uxt-hww-story-mover` are gone.
- **Preview shell** (`scripts/build.mjs`, every preview page): the stand-in header now follows the approved header design (legacy `site-header`): Ink bar that continues into the dark hero, white UXTeam logo (`assets/logos/uxteam-logo-white.svg`, inlined), the site navigation (What We Do, UXAudit, Work, About, Insights, Contact) and the Glass "Book a Discovery Call" (short "Book a Call" on mobile). The yellow preview note strip is removed. Preview only: the live site keeps Salient's own header.

## 2.9.0 · 30 Nov 2026

How we work, The story:
- Bottom padding matches the top of the Services band that follows (164 desktop, 120 at 1024, 80 on mobile).
- Step numbers are Navy, like the step names.
- "You get": only its label and the 2px rule above it are darker; the Mist background and bold answer are removed.
- **Scroll:** pure CSS scroll-driven animations (`animation-timeline: view()`, no script). As each step reaches the middle of the screen, a G4 dot travels down the line to the next marker and stays there; the card in focus gets a Navy outline, the rest stay Stroke Soft (#acb5c2). Browsers without support, and reduced motion, show the static timeline. The band uses `overflow: clip` so the page scroll drives the timeline.

## 2.8.0 · 30 Nov 2026

How we work:
- **Three ways to work:** the Audit column gets a light Stroke Soft (#acb5c2) outline; its title is now "Start with an audit" and the "Start here" tag is removed; its minimum term reads "None, one audit report as the deliverable".
- **KPI report:** the dashed outline is now an inline SVG frame (`uxt-hww-report-frame`, dashes 10 / 6) instead of CSS `dashed`, which drew very short dashes.
- **FAQ, one open at a time:** the preview's stand-in FAQ script (`scripts/build.mjs`) now closes any open question when another opens, at the person's request. The live site uses the developers' global FAQ script: the same behaviour is requested from them in `docs/OPEN-ITEMS.md`.

## 2.7.0 · 30 Nov 2026

How we work:
- **The story:** step numbers now match the step name size (Besley 24); "You get" is highlighted (Mist panel, 2px Navy rule, Navy semibold text).
- **How we report:** the four points have tint icon tiles and no top hairlines; the KPI report has a dashed outline (reads as a sample), a single plain subline instead of three facts, and the result and lift in green. The green is the outcome card's pair (#1dac78 with #063d3f) mixed with `color-mix` to pass 4.5:1 on white. The section's button is removed.
- **Three ways to work:** the Audit column follows the supplied design: a Deep Navy gradient header with white text, a Mist body, no outline.
- **How we treat every engagement:** top hairlines removed.

## 2.6.0 · 30 Nov 2026

How we work:
- **How we report**, reorganized: the four points sit side by side above the report (present tense: The metric we agree, Where it starts, How we test, What changes). The report is a landscape **KPI report** card with a Mist header strip (title, Illustrative, agreed metric, period, method), the result beside the findings, and a one-line footer.
- **Three ways to work:** the Audit column is highlighted at the person's request (Mist panel, Navy outline, radius 8; LLM.md 12.6 asks for equal treatment, overridden). The Partnership line now reads "Ongoing design by strategy". Per-column actions are replaced by one centered Primary. Pricing notes removed.

## 2.5.0 · 30 Nov 2026

How we work:
- **How we report:** the left rows use Phosphor icons (target, flag, flask, trend-up) instead of 01 to 04, so numbers stay reserved for the steps. The right card is now a generic **Results report** labeled Illustrative, with no client named: a Mist document header (agreed metric, period, method), baseline to result (the result set larger), the absolute and relative change, then what we changed, what didn't work and what's next. VORO is no longer on this page. The card is highlighted: wider column (5:7), Navy border, Mist header, larger result.
- **How we treat every engagement** (`hww-trust.html`) replaces NDA and IP, from the supplied design: four columns, each under its own hairline, with a tint icon tile (A senior person leads; One metric, in writing; Honest reports; NDA and IP, every time). Keeps the `#nda-ip` anchor.

## 2.4.0 · 30 Nov 2026

- How we work: the approved services section (`sections/services.html`, Deep Navy) added whole after The story, so readers see which services the five steps apply to. It is the page's one Deep Navy band. Its "Learn More" links stay `#` (open item).

## 2.3.0 · 30 Nov 2026

How we work, written for every B2B prospect (product, platform or website, existing or new):
- Hero eyebrow "How We Work"; sub covers improving a product or building something new.
- The story: Audit and Evidence merged into **Discover** (UX audit if the product exists, market and user research if it is new). Steps are now Discover, Define, Design, Build, Measure, with copy that no longer assumes ecommerce, web traffic or buyers only. New intro line.
- Report rows, ways to work cells ("audit or research", product and data access) and FAQ generalized; new FAQ "Can you help if we're building from scratch?".

## 2.2.0 · 30 Nov 2026

How we work, reworked from the person's two section designs:
- **New order:** hero; The story (What happens at each step); How we report; Three ways to work with us; NDA and IP; FAQ.
- **The story** (`hww-story.html`, new): five steps on a timeline, each with a card (intro, We do, You give, You get). Step numbers smaller (Besley 16, Steel), step names larger (Besley 24), headlines unchanged. Replaces the approved process section on this page.
- **Three ways to work with us** (`hww-ways.html`, new): a minimal comparison grid (label column + three equal columns lined up with subgrid, Navy rule under the headers, Steel hairlines, "Start here" as a small label instead of a pill, one Secondary action per column, pricing notes row). One card per way below 1000px. Replaces the approved ways to work section and the terms table.
- **NDA and IP** (`hww-trust.html`, new) replaces What we need from you, now covered by "You give" and the "What we need" row.
- Removed `hww-terms.html` and `hww-needs.html`. PART T rewritten; registry regenerated. FAQ and report cadence updated to the supplied terms. OPEN-ITEMS and COMPONENTS updated.

## 2.1.0 · 30 Nov 2026

**New page: How we work** (`src/pages/how-we-work.html`, wrapper `uxt-home uxt-hww`). Job: show the process and the terms so booking a call feels low-risk. Main action: Book a Discovery Call.
- Sections: display hero + logo strip; Our process (approved steps, unchanged); How we report (new, High, Warm Glow, VORO numbers as a report card); What we need from you with an NDA and IP row (new, expectations row); Ways to work (approved section, labels Audit, Project, Partnership per the brand guide); The terms (new comparison table: length, minimum term, pricing, how it starts, pricing notes); FAQ (approved heading and two groups, new answers).
- New partials: `sections/hww-report.html`, `hww-needs.html`, `hww-terms.html`. Anchors for links from other pages: `#process`, `#reporting`, `#what-we-need`, `#nda-ip`, `#ways-to-work`, `#terms`, `#faq`.
- **PART T (new, scope `.uxt-hww`):** `src/css/parts/part-t-how-we-work.css`, imported in `uxteam-site-additions.css`. Registry regenerated.
- Open items for Chintan (VORO use on this page, report cadence, partnership terms and pricing, audit fee credit) listed in `docs/OPEN-ITEMS.md`. COMPONENTS updated.

Handover: `dist/wordpress/how-we-work.html` and `dist/css/uxteam-site-additions.css` (PART S and PART T). Not for publishing until the `[confirm …]` placeholders are resolved.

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
