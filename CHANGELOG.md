# Changelog

Newest first. One entry per change that reaches GitHub. Name the Figma node when there is one.

## 2.1.27 · 16 Dec 2026

Figma stand-in images shown inside device mockups (FinTech and insurance, node 3548:7104; Real Estate Platforms, node 3586:19720):
- Every hero tile and case-study image is now a mockup built from shapes: a phone, a browser window or a laptop holding the screen, on an opaque gradient or wave background. Screens are cropped from the top, so the page header always shows.
- Real estate hero: three browser windows and three laptops with VORO pages and the agent dashboard. Success stories: VORO in a browser, the agent dashboard in a laptop (replace with AgentSelect).
- FinTech hero: two phones (InsuranceMarket and Dream First Bank), two browsers (finance website, UX audit slide) and two laptops (UX audit slide, payments website). Case studies: the InsuranceMarket app in a phone (Alfred Holdings), a UX audit slide in a laptop (FWD).
- The agent dashboard image has a thin transparent edge; it sits on a white screen inside the laptop, so nothing shows through. Layers stay named "temp mockup: …". Founder cut-outs and logo placeholders are unchanged.

## 2.1.26 · 16 Dec 2026

Figma stand-in images, opaque only (FinTech and insurance, node 3548:7104; Real Estate Platforms, node 3586:19720):
- Every image was tested at pixel level (rendered over black and over white; identical renders mean no transparency). Only opaque images are used.
- Real estate: the exported homepage industry cards (transparent rounded corners) and the VORO laptop cut-outs are replaced with VORO page captures, a VORO laptop shot on black, agent and client photos, a home furniture site audit and a building facade.
- FinTech: hero placeholders filled with a finance website, two UX audit slides, a team photo, the Dream First Bank app and a payments website; case studies with the InsuranceMarket app screen and a workshop wall. Hussain Fakhruddin's empty circle shows initials (HF).
- Every layer is named "temp: …" with the screen it should become. The Chintan founder cut-out on both pages is left as designed. The Alfred Holdings and AgentSelect logo placeholders are unchanged.

## 2.1.25 · 16 Dec 2026

Real estate platforms, merged Figma page (Test Pages, node 3586:19720, "Real Estate Platforms"):
- Image placeholders replaced with images already in the file, as stand-ins until real estate screens are ready. Hero: the homepage FinTech, SaaS and AI, eCommerce and B2B events industry cards, the UX audit screen and the VORO laptop. AgentSelect card: the laptop-on-a-desk UX audit image. Each layer is named "temp: …" with the screen it should become.
- The client quote shows initials (DS, Daniel Shamooil) instead of an empty circle; there is no photo of him in the file. "[Logo: AgentSelect]" stays: no logo in the file.

## 2.1.24 · 15 Dec 2026

Real estate platforms, version 4 (Figma only, Test Pages, node 3593:7698, "Real Estate Platforms · Full page · v4 (v1 + v2 mix, new sections)"):
- Mix of versions 1 and 2: split hero with the v2 headline "Make every visit you pay for count", v2 who we design for, v1 journey strip, results at a glance, services, success stories, platform check, how we work, v2 why UXTeam with the VORO quote, v2 ways to work, FAQ, global booking card.
- Two new sections: "What we measure" (five metrics on hairlines, for searchers, listers and growth) after the journey, and "What your UX audit report looks like" (an example finding card on a Mist panel, with the audit button) after the platform check.
- Content strategy: `docs/content/industry-real-estate-v4.md`. No HTML change.

## 2.1.23 · 15 Dec 2026

Real estate platforms, version 3 (Figma only, Test Pages, node 3590:7567, "Real Estate Platforms · Full page · v3 (FinTech approach)"):
- Built on the FinTech and insurance page (3548:7104), section for section: split hero with six real estate screen placeholders, "Where property journeys lose people" journey strip, results at a glance (Karim Belcaid's full quote and the gradient stats strip: VORO onboarding 21% to 30.7%, 450+, 3 days), why UXTeam (six reasons), success stories (VORO, AgentSelect), platform check on Warm Glow (six checks and Start with an Audit), services on Deep Navy, how we work, FAQ (nine real estate answers), let's talk, footer.
- Copy follows `docs/content/industry-real-estate.md` (version 1), which already mapped each FinTech section; local text styles, color variables and components only. No HTML change.

## 2.1.22 · 15 Dec 2026

Real estate platforms, version 2:
- The tags in Who we design for take the soft Aqua to Peach fill of the FinTech page's stats strip (the G4 colors as a tint, about 55% and 75% on white), with no border. Still pill shaped; LLM.md 13.5 keeps pills for clickable things, so radius 8 is the fallback if that rule wins.

## 2.1.21 · 15 Dec 2026

Real estate platforms, version 2:
- Who we design for moves to the open hairline layout of the FinTech page's Why section: the three platform types in one row, no cards, each with an icon, a title, one line and three outlined tags at the foot. Tablet: one per row, title left, line and tags right. Mobile: one column.
- The bento styles (`uxt-realty-for-tile`, `is-feature`, `is-wide`, `is-mist`, the house mark and proof line) are removed; new `uxt-realty-for-item`.
- Partial renamed: `who-for-bento-realty.html` is now `who-for-realty.html`.

## 2.1.20 · 15 Dec 2026

Real estate platforms, version 2:
- Who we design for now has three tiles: a tall Deep Navy tile (brokerages and agent platforms, with VORO and AgentSelect) and two wide tiles stacked beside it (property portals and marketplaces on Mist; rental and property management on white), each with three outlined tags. Grid 5 to 7; on tablet the navy tile runs across the top.
- Added the approved ways to work section (UX Audit, Fixed-Cost Project, Retainership) before the FAQ, so the page answers "how do we start?".
- Standalone file regenerated.

## 2.1.19 · 15 Dec 2026

Real estate platforms, version 2 rebuilt: more sections, less in each, following the FinTech and insurance page's section types one for one with a different treatment.
- Order: centered hero; who we design for (bento: six platform types, one line each, a tall Deep Navy tile with VORO and AgentSelect); "Five questions decide every deal" (the journey as the questions people ask, on a line); results at a glance (three results between hairlines, one client sentence); services; success stories (the outcome cards); platform check (five yes-or-no questions beside the audit button, Warm Glow); process; why UXTeam (six reasons and the VORO quote); FAQ.
- Removed the hero results row, success stories in depth, AI on property platforms and the comparison table, with their partials and styles. The AI point of view stays in the FAQ and the services.
- New partials: `hero-center-realty.html`, `who-for-bento-realty.html`, `questions-line.html`, `results-wins.html`, `platform-ready.html`.
- Standalone files regenerated.

## 2.1.18 · 15 Dec 2026

Real estate platforms: a second version of the page, and standalone files for review.
- New page `src/pages/industry-real-estate-v2.html`, more commercial than version 1: a centered hero ("Make every visit you pay for count") with two results under the CTA; success stories in depth (VORO and AgentSelect as the problem, what we changed, how we measured, what it moved, and one client sentence); AI on property platforms (four features, each with the line that keeps a person in control); the services band; Why UXTeam as a comparison table on the Warm Glow band; the approved ways to work section; FAQ. Strategy: `docs/content/industry-real-estate-v2.md`.
- New partials: `hero-proof-realty.html`, `case-depth.html`, `ai-control.html`, `compare-table.html`. Styles added to PART AA as its "Version 2" sections; the Warm Glow rule is shared with the platform check.
- New `npm run standalone`: writes one self-contained HTML file per built page to `dist/standalone/`, with both stylesheets inlined and `/wp-content/` paths pointing at the live site. For review and sharing only.

## 2.1.17 · 15 Dec 2026

Real estate platforms page: sections modeled on the FinTech and insurance page, each with a real estate twist instead of a copy.
- Split hero: copy on the left, two columns of six labeled screen placeholders that fade out on the right (a mask, so it fades on any part of Hero Dusk), the logo strip below. Partial: `hero-split-realty.html`.
- "Where deals stall": five stages (search, compare, tour, apply, close) on a dashed path that ends at the page's one G4 node, a key: "Keys in hand". Vertical at 1024 and below. Partial: `journey-goal.html`.
- "Results at a glance": Karim Belcaid's quote, then 21% to 30.7% VORO onboarding, 450+ projects and 3 days to an audit report on a Mist panel (no gradient strip). Partial: `results-glance-realty.html`.
- "Platform check" on the page's Warm Glow band (the FinTech trust check sits on navy; here navy is already the services band): a white scorecard of six checks tagged "For searchers" or "For listers", with the audit in a Mist closing row. No shadows. Partial: `platform-check.html`.
- Why UXTeam now on white, closing with Daniel Shamooil's quote beside the VORO logo. Partial: `reasons-grid.html`.
- FAQ: new "How is real estate platform design different?".
- Removed the real estate UX audit and client voices sections, their partials and their styles. The global booking card stays in place of a page-level "Let's talk".
- Order now: hero, where deals stall, results at a glance, services, success stories, platform check, process, why UXTeam, FAQ.

## 2.1.16 · 15 Dec 2026

Real estate platforms page: sections 2 and 3 replaced with two that do more for the reader.
- New "Real estate UX audit" ("See where your platform loses people, in about 3 days"): an image box for a sample report page, the six things we check on a property platform (search and filters, listing pages, inquiries and tour booking, lister onboarding, lead routing, mobile), what you get (a prioritized report, in about 3 days, a clear first step) and Start with an Audit. Partial: `industry-audit.html`.
- New "Client voices": three published quotes (Karim Belcaid of AgentSelect twice, Daniel Shamooil of VORO) as equal white cards, then 450+ projects, 8+ years and the founder's 20+ years in design. It replaces the single quote section lower down. Partial: `client-voices.html`.
- Removed "Who we design for" and "Where platforms leak", their partials and their styles.
- Order now: hero, audit, client voices, services, success stories, process, why UXTeam, FAQ.

## 2.1.15 · 15 Dec 2026

Real estate platforms page, reframed around the industry instead of our two clients (as the FinTech and insurance page is):
- Hero: "Design that turns property searches into deals", for portals, brokerages, rental platforms and PropTech teams.
- New section after the hero, "Who we design for": six kinds of platform (portals and marketplaces, brokerage and agent platforms, rental and property management, commercial real estate, investment, home buying and mortgage tools) as white cards with Navy icon tiles. Partial: `platform-types.html`.
- Where platforms leak: the lanes are now the listing side (agents, landlords, property managers: Join, List, Respond) and the search side (buyers, renters, investors), not agents and customers.
- VORO and AgentSelect moved below the services as "Success stories" ("How we've helped real estate platforms"), tagged by platform type, closing with Read All Success Stories.
- Services, why UXTeam and FAQ copy rewritten for all real estate platforms.
- PART AA: tile styles added; lane modifiers renamed `is-listing` and `is-search`.

## 2.1.14 · 15 Dec 2026

New page: Real estate platforms industry page (`src/pages/industry-real-estate.html`), built in code from the system with the FinTech and insurance frame (Figma 3548:7104) as a reference only. Strategy, structure and copy: `docs/content/industry-real-estate.md`.
- Story: answer (hero) → tension (two sides of the deal) → proof (VORO, AgentSelect, the client quote) → how (services, process) → why us → objections (FAQ) → the global booking card.
- Reused as they are: hero and logo strip, outcome cards, services band (copy for real estate), process, FAQ (approved heading and groups).
- New sections, each a partial: `two-sided-journey.html` (agents and customers as two lanes that meet at the deal, with the metric each stop moves, and a Mist CTA band), `client-quote-numbers.html` and `reasons-grid.html` (the page's Warm Glow band).
- New CSS: PART AA (`src/css/parts/part-aa-realty.css`), scoped to `.uxt-realty`, imported in `uxteam-site-additions.css`. AA because S to Z are taken on main or on other branches.
- Handover for the developers: add PART AA to the stylesheet and paste the page body into one Raw HTML element. Placeholders and links to fill are in `docs/OPEN-ITEMS.md`.

## 2.2.0 · 30 Dec 2026

The real site header and footer now show on every page by default.
- `src/global/site-header-new.html` (navigation, Figma 4156:4311) and `src/global/site-footer-new.html` (Let's talk and footer, Figma 4156:5426), with PART X and two images, come from the B2B SaaS page branch. They were only on page branches, so new pages started with a stand-in.
- `npm run build` adds both to every preview, in place of the stand-in menu and the older booking card footer, and writes `dist/wordpress/site-header.html` and `site-footer.html`. `npm run check` fails if a preview does not show them.
- New PART AG: navy logo, menu and button on a light hero, switched on with `Site header: light` in the page's opening comment (used by Careers).
- The rule is in CLAUDE.md, AGENTS.md, LLM.md (non-negotiables 2 and 3, 16.5), CSS-GUIDE.md 3.2 and the hand-over docs.

Handover: PART X and PART AG in `dist/css/uxteam-site-additions.css`, the two WordPress files above, and the two images in `assets/images/site-footer/`.

## 2.1.13 · 7 Dec 2026

Careers hero photo strip: the photos no longer use `loading="lazy"` (now `decoding="async"`). In the moving strip the browser did not always notice a lazy photo coming into view, so the last photo showed as a blank grey box. The strip is in the hero, so loading it straight away is also right for speed.

## 2.1.12 · 7 Dec 2026

Careers hero photo strip (Figma: Test Pages, "Careers · Hero photo strip", component 3233:3705):
- Nine new team photos replace the ten from the old career page. Order: industry session, festival evening, day out, studio, a stack of pickleball and Ganesh Chaturthi, team dinner, game break, event booth. Narrow and wide photos alternate, and none is cropped except the 4:3 stacked pair.
- The photos are color graded as a set with a light touch so the strip reads evenly: white balance moved 40% toward neutral with a slight warmth, exposure, contrast and saturation moved halfway toward the set's middle. The two mirrored selfies (pickleball, event booth) are flipped so text and logos read the right way.
- The stack is now 243px wide (203 on tablet, 165 on mobile) to fit two 4:3 photos.

## 2.1.11 · 7 Dec 2026

Careers hero: the intro's second sentence is now "Do work that gets used, measured and improved, with people who make you better."

## 2.1.10 · 7 Dec 2026

Careers hero:
- The H1 keeps "B2B teams grow" together, so "B2B" starts the second line (balanced lines on mobile).
- The intro no longer lists India, the UAE and the USA (those are office locations; UXTeam works with clients worldwide). It now reads "a UX-led design studio for B2B teams around the world".
- 120px of space between the photo strip and the Why UXTeam band (88px on tablet, 64px on mobile).

## 2.1.9 · 7 Dec 2026

Careers page:
- Removed the Insights (blog) section; the page now ends with Open roles, then the global booking card and footer.
- Merged Life at UXTeam into Why build your career here. The six points are now Experienced people beside you, AI in the workflow, Real B2B products, From research to launch, Industry sessions and Recreation sessions. Dropped: Design and build together, Work that gets measured, Training sessions. The intro line now reads "Real B2B products, experienced people and a team that learns together." The Life grid and tint tile rules are gone from PART V.

## 2.1.8 · 7 Dec 2026

Careers page: new "Our oath" section after Our culture ("What we hold ourselves to"). The concrete wall photo and the UXTeam Oath board are the images from the current site's "How we approach every engagement" section (`/wp-content/uploads/2026/04/`). Text on the left, board on the right, stacked on tablet and mobile. The board image carries the full oath as its alt text. New rules in PART V (`uxt-careers-oath*`).

## 2.1.7 · 7 Dec 2026

Careers page: shortened the UX/UI Design Intern points so each one in "What you'll do" and "What we look for" fits in two lines at most. Below 1280px the two lists stack, so the narrower card keeps every point within two lines.

## 2.1.6 · 7 Dec 2026

Careers page: How we hire now uses the homepage How we work steps (Part C markup: `uxt-steps`, `uxt-step`, `uxt-step-icon`, black hairline connectors) in four columns, with four new 64px step icons drawn in the process icon style (Navy 1.5 outline, one G4 fill): `assets/icons/process/hire-apply.svg`, `hire-call.svg`, `hire-walkthrough.svg`, `hire-team.svg`. Step text follows the homepage pattern (number and label, one-line heading, one sentence). `scripts/build.mjs`: `@icon … set="process"` inlines the 64px step icons. Logged in `docs/GRAPHICS.md` section 3.

## 2.1.5 · 7 Dec 2026

Careers page: removed the last visible placeholder ("[confirm steps with HR]" under How we hire). The page now has no [confirm] notes; the open questions stay in `docs/OPEN-ITEMS.md`.

## 2.1.4 · 7 Dec 2026

Careers page: the careers email is `career@ux.team` (shown in Open roles and used by Apply Now and Email Your Portfolio), and the UX/UI Design Intern job description is confirmed, so both placeholders are gone.

## 2.1.3 · 7 Dec 2026

Careers page, round 5:
- Life at UXTeam: the soft tint icon tiles are back.
- Our culture: the values are now a light list (line icon, name, Steel hairlines) beside the two quote cards, instead of seven boxed tiles, so the left side no longer outweighs the reviews.
- How we hire: now the page's one Warm Glow band. The hairline is drawn per step between the icons, so it needs no white mask on the gradient.
- Open roles: only the UX/UI Design Intern, as one card with a brief job description (summary, what you'll do, what we look for), marked [confirm JD with HR].

## 2.1.2 · 7 Dec 2026

Careers page, round 4:
- Hero: more space between the button and the photo strip (120px). The strip now alternates narrow and wide items, and each photo shows at its own shape with no cropping: portraits and panoramas stand alone, and four landscape photos sit in stacked pairs as the narrow items.
- Icons: no tint tiles any more, line icons only (Navy on light, Peach on the Deep Navy band), at 40px.
- Our culture: title and intro centered on top. Left, seven value tiles with icons and a Mist "What we value" tile, matched to the height of the two quote cards on the right. Names and roles in Besley.
- Removed the "What we believe" principles section.
- Open roles: no department groups or divider lines, just the three role cards. How we hire now comes before Open roles.
- Why UXTeam numbers: removed "3 Countries"; the strip is now 8+, 450+ and 50+ in three columns (stacked on mobile).

## 2.1.1 · 7 Dec 2026

Careers page, round 3:
- Why build your career here: icon tiles now use the soft tint gradient tile, the numbers row moved below the six points, and "One team, three countries" became "From research to launch".
- Our culture: back to the old career page layout. Statement as the H2 with the value tags on the left (radius 8 tags, not pills, as pills are kept for clickable things), two team quote cards with headshots on the right. The bento and its photo are gone.
- Principles kept as they were.

Handover: two more images, `careers-vishal-kumar.webp` and `careers-sanjana-muley.webp`, in `/wp-content/uploads/2026/12/`.

## 2.1.0 · 7 Dec 2026

Careers page, redesigned from the old career page in the uxt- system:
- New page `src/pages/careers.html` (wrapper `uxt-home uxt-careers`): light hero (as the About hero, so the Salient header stays in its light mode) with an auto scrolling team photo strip, Life at UXTeam (three icon columns), Why build your career here (Deep Navy band: the safe company numbers and six reasons with Peach stroke icon tiles), Our culture (bento of two team quotes, the values and a team photo), Principles we work by (Warm Glow, white cards), Open roles (split: intro left, role groups in `<details>` right, Apply Now per role, then a Mist CTA band), How we hire (four steps), Insights (homepage section as it is).
- New PART V `src/css/parts/part-v-careers.css`, scoped to `.uxt-careers`. Letter V because T, U and X are used by pages on other branches. The photo strip reuses the logo strip's `uxt-marquee` animation; no script.
- Preview stand-in header (`scripts/build.mjs`) now shows the site navigation: What We Do, UXAudit, Work, About, Insights, Contact.

Handover: `dist/wordpress/careers.html`, PART V in `dist/css/uxteam-site-additions.css`, and ten team photos to upload as `/wp-content/uploads/2026/12/careers-life-01.webp` to `-10.webp`. In WordPress, set this page's Salient header to the same light mode as About. Placeholders are listed in `docs/OPEN-ITEMS.md`.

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
