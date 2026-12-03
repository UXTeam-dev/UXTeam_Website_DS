# Changelog

Newest first. One entry per change that reaches GitHub. Name the Figma node when there is one.

## 2.8.11 · 3 Dec 2026

- Previews: the stand-in header now matches the new site menu: UXTeam logo; What We Do, White Label, Success Stories, Company (dropdown: About Us, Contact Us, How We Work, Why Choose UXTeam), Insights; and the "Book a Discovery Call" pill. It is transparent over the hero (the hero paints behind it, as PART U does live), solid Ink once scrolled, hides on scroll down and returns on scroll up; burger icon below 1100px (scripts/build.mjs).

## 2.8.10 · 3 Dec 2026

- Previews: removed the yellow "Preview." note strip from the generated preview pages (scripts/build.mjs).

## 2.8.9 · 2 Dec 2026

- Why choose UXTeam comparison: the UXTeam column loses its Steel stroke (Mist fill, dark header and radius stay) and the rule under the last row is gone. Fit section: removed "You're an agency looking for low-cost white-label production rather than UX thinking and quality" (four not-a-fit points remain).

## 2.8.8 · 1 Dec 2026

- Why choose UXTeam, Experience pillar copy (from the person): "Senior-led works, held to a global standard"; "Experienced designers lead every project, and it shows in the work."; points: senior leads on every project; sharper first drafts, fewer rounds; built for users in any industry, any demography. Pillar points use round bullets instead of arrows.

## 2.8.7 · 1 Dec 2026

- Why choose UXTeam fit section: removed "You already have strong UX and strategy in-house and only need extra hands" and "You're comparing build-only quotes on price alone" from the not-a-fit list (five points remain).

## 2.8.6 · 1 Dec 2026

- Why choose UXTeam comparison: the "What matters to you" header is removed; "Traditional agencies" is set in Aeonik (uxt-h3-sm) in the heading colour, and its cells use the dark body colour, as on the ways-to-work table reference.
- Fit section: "Who we work best with" is white on the dark head; "Who we may not suit" is in the heading colour. "We're not the right fit if" adds four points after the one-off task: large engineering builds, pixel production with no room for UX input, budgets or timelines that only allow templates, and agencies looking for low-cost white-label production.

## 2.8.5 · 1 Dec 2026

- Why choose UXTeam order: hero, three reasons, how we work, how we compare, measured results, is it a fit, client voices, ways to work, FAQ, booking card.

## 2.8.4 · 30 Nov 2026

- Why choose UXTeam fit section: the "Who we work best with" label is now G4 gradient text (Aqua to Peach) on the dark head.

## 2.8.3 · 30 Nov 2026

- Why choose UXTeam fit section: the "Who we work best with" label on the dark head uses Peach (`--uxt-color-peach`, the system's highlight on Navy) instead of Aqua, at full opacity (Part C dims every `uxt-accent` to 0.7, which muddied it on the dark head).

## 2.8.2 · 30 Nov 2026

- Why choose UXTeam: the "VORO · 4-week homepage A/B test" line is removed from the Outcomes pillar graphic (and its style).

## 2.8.1 · 30 Nov 2026

- Why choose UXTeam order: hero, three reasons, how we work, measured results, how we compare, is it a fit, client voices (success stories), ways to work, FAQ, then the booking card.

## 2.8.0 · 30 Nov 2026

Why choose UXTeam, written for the buyer of a project or a partnership (not only the audit):
- Hero sub opens with "Whether it's one project or an ongoing partnership". Pillars intro: "Three things you get on every project and every partnership"; the team card is "Your team".
- Comparison rewritten from the buyer's questions, six rows: how the work starts, who you work with, when you see progress, design and build, when your needs grow (continue as a partnership without starting over), how you know it worked. Intro speaks to both projects and partnerships.
- Good fit adds "You want one team for a project now and ongoing support later"; intro shortened.
- FAQ: new "Can we start with a project and continue as a partnership?"; "How long does it take?" now covers projects, partnerships and the audit.
- Order for rhythm: hero, pillars, outcomes, how we work, comparison, good fit, success stories, ways to work, FAQ, so no more than two high-emphasis sections sit together after the outcomes.

## 2.7.0 · 30 Nov 2026

- Why choose UXTeam pillars: the drawn diagrams are replaced by the Round 3 graphics from Figma (working page "Why Choose UXTeam · Pillar graphics (working)", node 2898:718), built as HTML cards in PART T: AI first pass to a senior review with three ranked fixes; the agreed metric card with the approved VORO result (4.0% to 5.4%, 4-week homepage A/B test); the project team card (founder, senior designer, senior strategist, junior designer struck through). Each panel has one aria-label; the text inside is decorative. Old SVG diagram styles removed.
- Note: these are simplified UI-style cards in an approach section (LLM.md 13.6 prefers no mockups there). Used at the person's request; agree with Chintan.

## 2.6.5 · 30 Nov 2026

- Why choose UXTeam comparison: one plain line per UXTeam answer (the second Besley value line is removed, and its style).

## 2.6.4 · 30 Nov 2026

- Why choose UXTeam fit section: two equal cards with the same structure (label, title, hairline list). The good fit is highlighted like the UXTeam column in the comparison table (dark Ink to Navy head, white title, Mist body, Navy points); the poor fit stays white with Steel icons. The button in the card is removed so both cards match.

## 2.6.3 · 30 Nov 2026

- Why choose UXTeam comparison: the UXTeam column header shows the UXTeam logo (white, inlined from the new `assets/icons/custom/uxteam-logo.svg`, made from `assets/logos/uxteam-logo-white.svg` with currentColor) instead of text; the Book a Discovery Call button under the column is removed.

## 2.6.2 · 30 Nov 2026

- Why choose UXTeam comparison: UXTeam column restyled to the approved reference, a dark Ink to Navy header with the title in white and Mist body cells inside the Steel outline. No copy changes.

## 2.6.1 · 30 Nov 2026

- Why choose UXTeam fit section polished: heading "Is UXTeam right for you?"; the good fit leads as a tinted card (same tint as the UXTeam column) with larger points, hairlines and a Book a Discovery Call button; the poor fit is a quieter note beside it in Steel. The section is on white now (no Warm Glow).

## 2.6.0 · 30 Nov 2026

- Why choose UXTeam comparison leans on UXTeam's value: heading "What changes with UXTeam"; five rows (where the work starts, who does the work, time to first findings, what you walk away with, how you know it worked); each UXTeam answer has a Besley "what it means for you" line; the UXTeam column is wider and ends with a Book a Discovery Call button; the agency column is set quieter in Steel.
- Order: three pillars now come before the outcomes.

## 2.5.1 · 30 Nov 2026

- Why choose UXTeam hero: facts line under the CTA removed (and its PART T style).

## 2.5.0 · 30 Nov 2026

Why choose UXTeam, storytelling review applied (approved sections from other pages reused whole and unchanged):
- **New order:** hero, outcomes, three pillars, side by side, how we work, success stories, good fit, ways to work, FAQ. Proof now comes right after the hero.
- **Hero:** facts become a trust line under the CTA (8+ years in business · 450+ projects designed · offices in India, the UAE and the USA), replacing the At a glance section. Sub rewritten so it no longer repeats "strategy".
- **Comparison table** cut to four rows (where the work starts, who does the work, time to first findings, how you know it worked) so it no longer repeats the pillars and process.
- **New section "Who we work best with" (Warm Glow):** a good fit and not the right fit, as two matching white cards; the principles are folded into the good fit points. Replaces the Our principles section.
- **Ways to work** (approved engagement section) added before the FAQ.
- **FAQ** trimmed to questions the page does not already answer, plus in-house teams, regions and project length.
- PART T: facts row and principles styles removed; hero facts line and good fit cards added.

## 2.4.8 · 30 Nov 2026

- Why choose UXTeam comparison: eyebrow "UXTeam vs traditional agencies" replaced by "How we compare" (every section keeps an eyebrow); check icons removed from the UXTeam column, with their styles.

## 2.4.7 · 30 Nov 2026

- Why choose UXTeam hero: H1 "Clear strategy. Solid design. On time." so strategy, quality and timeline all sit in the title.

## 2.4.6 · 30 Nov 2026

- Why choose UXTeam hero: H1 "Design done right, delivered on time" (no "B2B design").

## 2.4.5 · 30 Nov 2026

- Why choose UXTeam hero: clearer H1 "B2B design, done right and on time" (strategy, quality, timelines and process stay in the sub).

## 2.4.4 · 30 Nov 2026

- Why choose UXTeam pillars: the labels under each diagram are now a short arrow list in the text column (three or four points per pillar); the diagrams carry no text. The 01, 02, 03 numbers are removed from the card labels.

## 2.4.3 · 30 Nov 2026

- Why choose UXTeam pillars made minimal: proof rows removed, one clear line per pillar at body size, intro "Three things you get on every project, big or small." Proof styles removed from PART T.

## 2.4.2 · 30 Nov 2026

- Why choose UXTeam hero: H1 "Thought through. Built well. On time." with a sub that names strategy, quality, timelines and how the work runs.

## 2.4.1 · 30 Nov 2026

- Why choose UXTeam: less generic titles. Hero H1 "Design you can defend" (eyebrow "Why choose UXTeam", sub about evidence, a senior person and a metric). Section headings: "We've been doing this a while" (at a glance), "What you're really hiring" (pillars), "Your project, treated like ours" (principles), "Where we work differently" with eyebrow "UXTeam vs traditional agencies" (comparison). Approved section headings unchanged.

## 2.4.0 · 30 Nov 2026

Why choose UXTeam, from review:
- **Three pillars simplified:** one short line each and a short proof; the point lists are gone. Pillar 3 proof is now the approved Qwary quote.
- **New section "Our principles" (Warm Glow):** six icon points on how we treat every project (we treat it as our own, business-focused decisions, we tell you the truth, no surprises, we respect your time, your work stays yours).
- **Success stories added:** the approved featured video story and three story cards, reused whole, after the outcomes.
- **Removed:** the comparison table footnote, the audit CTA band, the client quotes section and the Reasons to choose UXTeam section (and their PART T styles).
- New order: hero, at a glance, three pillars, our principles, side by side, how we work, outcomes, success stories, FAQ.

## 2.3.1 · 30 Nov 2026

- Why choose UXTeam hero: H1 is now "Why B2B teams choose UXTeam" with the eyebrow "Judgment you can measure" (the old line could read as a price argument; "Measured results" left a lone word on phones). The sub now gives the reasons to choose UXTeam instead of describing the studio. The pillars heading becomes "Three things that set us apart" so it does not repeat the H1.

## 2.3.0 · 30 Nov 2026

- Why choose UXTeam: new section "Reasons to choose UXTeam" before the FAQ. Five numbered reasons with hairlines (built for B2B buying, clarity before you commit, one team from audit to launch, honest about results, a partner not a vendor) beside a sticky proof panel with the approved AgentSelect result (+20 to 30% lead generation, measured after launch) and the page's closing Book a Discovery Call. Stacks on tablet and mobile. PART T updated.

## 2.2.1 · 30 Nov 2026

- Why choose UXTeam comparison table now has two columns: UXTeam and Traditional agencies (freelancers column removed). On phones each row stacks: label on top, the two answers side by side. Heading "UXTeam and traditional agencies"; intro, note and table label updated.

## 2.2.0 · 30 Nov 2026

Why choose UXTeam, second pass (section ideas taken from a competitor comparison page, rewritten for UXTeam in our own words and system):
- **New High section "Side by side":** a comparison table (LLM.md 13.8) of UXTeam, a typical agency and freelancers on seven criteria, with the UXTeam column highlighted as one unit and a neutral footnote. On tablet and mobile it scrolls inside its own container with the first column pinned.
- **New CTA band** (LLM.md 13.9) closing that section: "Not sure what's holding growth back?" with "Start with an audit".
- **How we work** (approved process section) added, reused whole.
- The three commitments row is folded into the table rows (who does the work, design and build, how you know it worked), so the same points are not said twice. The Warm Glow band moves to "What our clients say".
- New order: hero, at a glance, three pillars, how we work, side by side, client quotes, outcomes, FAQ.
- PART T updated (comparison table, CTA band; commitment styles removed). Bundle rebuilt.

## 2.1.0 · 30 Nov 2026

**New page: Why choose UXTeam** (`src/pages/why-choose-uxteam.html`, wrapper `uxt-home uxt-choose`). Built in code from the system; no Figma frame yet. Copy written from LLM.md 2.5 to 2.7, the brand guide and the knowledge file; needs Chintan's sign off.

- Sections: display hero + logo strip (reused), At a glance (four facts, new), three pillars as white cards with drawn SVG diagrams on Mist panels and a proof row each (new, High), On every engagement on Warm Glow (three commitments with Phosphor icons, new), Outcomes we've delivered (reused whole), What our clients say (one featured quote and two quotes, new), FAQ with written answers (reused component).
- **PART T (new, scoped to `.uxt-choose`):** `src/css/parts/part-t-choose.css`, imported in `uxteam-site-additions.css`. Handover: `dist/css/uxteam-site-additions.css` (PART S and T).
- `bundles/why-choose-uxteam.html`: one self-contained file (both stylesheets inlined) to open in a browser. Images still load from new.ux.team.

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
