# Changelog

Newest first. One entry per change that reaches GitHub. Name the Figma node when there is one.

## 3.7.2 · 3 Dec 2026

Previews: the stand-in header uses the new site navigation: What We Do, White Label, Success Stories, Company (About Us, Contact Us, How We Work, Why Choose UXTeam), Insights, and the Book a Discovery Call button (Glass). The shareable Contact preview shows Company in Sky as the current section, with its dropdown on hover. The live header is Salient's and is not part of this repo.

## 3.7.1 · 3 Dec 2026 (check open)

Contact page: the booking section (#contact-form) and its script are now the developers' live versions, copied from the live Contact page as they are (footer CTA markup, uxt-cta-*, styled by their PART X2), so pasting the page body does not change the live booking section. The footer booking card stays hidden on Contact (PART X2), so the page ends with the FAQ and the footer. Open: `npm run check` reports one error, because rule 1.3 does not allow the booking card classes in a page; waiting for a decision on an exception for this one section.

## 3.7.0 · 3 Dec 2026

Synced the developers' new CSS (`uxteam-site.css`, received 3 Dec 2026). It now carries the Contact page as PART X, plus their PART Y (How we work), PART Z (Why choose UXTeam), X2 (Contact booking section built from the footer CTA markup, footer CTA hidden on Contact) and X3 (site updates of 2 Dec). Their PART X was the 3.5.0 version, so it is replaced with the current one (dark Follow us on panel with the tuned team photo, office addresses, FAQ link); every other line of their file is unchanged. As PART X is now in `uxteam-site.css`, `src/css/parts/part-x-contact.css` is removed (CSS-GUIDE section 8). Handover: the updated `uxteam-site.css`.

## 3.6.2 · 3 Dec 2026

Contact page, Follow us on: team photo as fine tuned in Figma "Contact desk" (3069:25720). New file `assets/images/contact/team-photo-contact.webp` (1132 x 726), cropped and darkened as in Figma (crop of the About team photo, exposure -0.23 matched to Figma's render). Photo 566 x 363, 33px past the panel on the left and 23px below it; the top fade is 135px; a new 10% Ink layer covers the lower 256px.

## 3.6.1 · 2 Dec 2026

Contact page, Where to find us: addresses written line by line as supplied, without line end commas: "B-1304, Sankalp Iconic Tower / Ambli Road, Sanidhya / Ahmedabad, Gujarat 380054, India", "3206, The One Tower / Barsha Heights, Sheikh Zayed Road / Dubai, UAE", "101 Edison Glen Terrace / Edison, NJ 08837 / USA".

## 3.6.0 · 2 Dec 2026

Contact page, contact desk: built as Figma "Contact desk" (2984:19365). No Aqua to Peach line on top; both columns start 48px down (were 60). Follow us on is an Ink panel (#0D1315, Steel line on its left) with white title and intro, and the team photo at its foot fading up into the panel. LinkedIn and Instagram rows show only the handle (white, H3 Small) with a 36px Aqua to Peach icon tile (Navy logo) and the dark icon button with the diagonal arrow; one Steel hairline between them, no line above. Tablet and mobile: the photo sits under the channels, edge to edge. The photo needs uploading to WordPress (docs/OPEN-ITEMS.md).

## 3.5.0 · 1 Dec 2026

Synced the developers' new CSS ("UX_Team_Global_CSS_2", received 1 Dec 2026) into `src/css/uxteam-site.css` and updated its fingerprint. It adds their PART W (Book a Discovery Call page and popup, `.uxt-bdc`) and small fixes (Success Story spacing and hero gradient, Secondary Subtle circle, booking card top padding, homepage counters on mobile). None of it changes the Contact page. Because PART W is now theirs, the Contact page part is renamed PART X (`src/css/parts/part-x-contact.css`). Handover: their file with PART X added at the end.

## 3.4.7 · 1 Dec 2026

Contact page FAQ: the "book a discovery call" link is Medium weight (500), still Navy with no underline.

## 3.4.6 · 1 Dec 2026

Contact page FAQ: the "book a discovery call" link is Navy #0A1B33 at the text's own weight, no underline (was Slate); Slate on hover.

## 3.4.5 · 1 Dec 2026

Contact page hero cards: the email links read "Email at connect@ux.team" and "Email at careers@ux.team" (were "Email …").

## 3.4.4 · 1 Dec 2026

Contact page, Follow us on: the channel names "LinkedIn" and "Instagram" are darker, in the body colour Charcoal #081219 (were Steel #6F7680).

## 3.4.3 · 1 Dec 2026

Contact page: the reply time line ("We usually reply within one business day.") is removed from beside Send Message. FAQ, How fast will you reply?: "book a discovery call" links to the booking form (#contact-form), in Slate #5C6D85 at the text's own weight with no underline, Navy on hover. Where to find us: office clocks a bit smaller (desktop 160px, was 200; tablet 140, was 160; mobile 150, was 180).

## 3.4.2 · 1 Dec 2026

Contact page, contact desk, built as Figma "02 Connect · G1 · Warm Glow band" with the glow off (2925:18181): the Email row is removed from Follow us on (LinkedIn and Instagram only), intro "Insights, updates and a look inside the studio.", columns 686 and 512 as in Figma. connect@ux.team stays on the Press, speaking, partnerships card in the hero.

## 3.4.1 · 1 Dec 2026

Contact page, contact desk: the channel panel is titled "Follow us on" (was "Reach us directly"), intro "Insights, updates and a look inside the studio, or write to us directly." Five design variations of this section are in Figma for the client to choose from: "Contact Us · Connect · Follow us on · 5 variations (1 Dec 2026)" (2924:836) on the Contact Us page.

## 3.4.0 · 1 Dec 2026

Contact page, Other ways to talk to us: redesigned as one "contact desk" for clearer choices (replaces the two columns of separate cards from 3.3.0).
- One white card (Steel line, radius 8) with the section's one accent, a 4px Aqua to Peach rule along its top (G4).
- Write to us (wider side): short intro, Full name and Work email side by side, then Message; the reply time ("We usually reply within one business day.", clock icon) sits beside Send Message.
- Reach us directly (Mist #F2F3F8 soft panel): Email, LinkedIn and Instagram as hairline rows, each labelled with the channel name in Steel over the address. Footer style circle icons fill Navy on hover; LinkedIn and Instagram use the diagonal arrow as they open a new tab. Instagram shows as @uxteam_studio.
- Tablet and mobile: the panel stacks under the form; on mobile the two fields stack.

## 3.3.0 · 1 Dec 2026

Contact page, Other ways to talk to us: visual polish within the brand rules (docs/GRAPHICS.md: no shadows, no gradient filled cards, one G4 accent).
- Write to us: the form card carries the section's one accent, a 4px Aqua to Peach line along its top edge (G4, as over the homepage FAQ list).
- Reach us on social: LinkedIn and Instagram now share one card, split by a hairline (was two cards with a doubled line). The footer style circle fills Navy with a white logo while its row is hovered.
- New "Prefer email?" card under the social card (connect@ux.team, "Write to us directly. We usually reply within one business day."), same row style; it fills the column so both columns end level.

## 3.2.6 · 30 Nov 2026

Contact page hero: eyebrow reads "Contact Us" (was "Contact"). The check (`scripts/check.mjs`) and BRAND-GUIDE now allow "Contact Us" as an eyebrow label only; it is still an error on buttons and in running copy.

## 3.2.5 · 30 Nov 2026

Contact page hero: taller dark gradient at the same hero height. The homepage stops move down (navy at 38%, slate at 68%, cream at 96%, white at 100%), so the dark reaches further behind the route cards.

## 3.2.4 · 30 Nov 2026

Contact page, Where to find us: the local time now shows when hovering anywhere on an office (clock, zone, city, address, link), not only the city name, and when its View on Map link has keyboard focus.

## 3.2.3 · 30 Nov 2026

Contact page, Where to find us: hovering a city name swaps the time zone line (for example "IST · UTC+5:30") for the office's local time with AM or PM ("10:42 AM"). The clock script writes the time every 5 seconds; without the script the time zone stays.

## 3.2.2 · 30 Nov 2026

Contact page, Where to find us: "View on Map" uses the diagonal arrow (`uxt-button-diagonal`), as it opens Google Maps in a new tab; the "Locations" eyebrow line is sky blue on the dark band.

## 3.2.1 · 30 Nov 2026

Contact page, Other ways to talk to us: 24px (was 32px) between "Write to us" and the form card, and between "Reach us on social" and the social cards.

## 3.2.0 · 30 Nov 2026

Contact page built from Figma "Contact Us · v3 · Review (as built + changes)" (2866:1138), with its section spacing:
- Hero and routes: the four cards now have a 64px Sky to Peach icon tile (Phosphor Light magnifying glass, handshake, microphone stage, briefcase) beside the title (H3 Small), line and link; no numbers. "Careers" is now "Work with us"; the email links read "Email connect@ux.team" and "Email careers@ux.team". Cards sit 80px under the hero text and 120px above the next section.
- Connect (2867:1186): white band, 80px top and bottom. Eyebrow "Reach out", title "Other ways to talk to us" (64px above the columns). Left, "Write to us" over the message form card; right, "Reach us on social" over two stacked cards (/company/uxteam, /uxteam_studio) with the footer style circle icons. Replaces Follow UXTeam and the Warm Glow.
- Where to find us (2873:9930): no card lines, each office centred; addresses on three lines.
- FAQ (2868:1328): 60px under the title, 22px above and below each item, no line under the last one.

## 3.1.2 · 30 Nov 2026

Contact page, Send us a message: placeholders as in the booking form ("John Anderson", "johna@agencywebsite.com"), and "Tell us a little about your product and what you'd like to improve." in the message box.

## 3.1.1 · 30 Nov 2026

Contact page FAQ, "How fast will you reply?": "Usually within one business day. If you book a discovery call, you pick a time straight away, so there's no wait at all." (replaces the wireframe's pending note; in line with the live site's 24 hours).

## 3.1.0 · 30 Nov 2026

Contact page, on request:
- **"Send us a message"** heading at the H3 size (30) instead of H2 (50).
- **Book a discovery call card as the person's image:** the eyebrow (white line) and "Let's talk about what you're building." now sit inside the gradient card, then the founder photo, name and role, a line, the note "Tell us about your product, your website, or the experience you want to improve, and we'll recommend the right place to start." (16), the line and the form. The booking card's measurements (Part E and L): 188px text column, 59px gaps, 1204 x about 610. Facts and "30 minutes, no obligation" removed.
- Fix: the message box is 140px tall again (the shared field height was overriding it).

## 3.0.0 · 30 Nov 2026

**Contact page rebuilt from the person's wireframe "Contact UXTeam"** with the repo design system (`src/pages/contact.html`, wrapper `uxt-home uxt-contact`). Sections:
1. **Hero:** the homepage dark hero; eyebrow "Contact", H1 "What's holding your growth back?", intro line.
2. **Routes:** four white cards (radius 8, Steel line, no shadow) rising 130px into the hero fade, each a link with the Arrow Glide hover: New project or UX audit and Agency or white label partner (to the booking form), Press, speaking, partnerships (`connect@ux.team`), Careers (`careers@ux.team`).
3. **Connect (Warm Glow band):** Follow UXTeam (LinkedIn and Instagram rows with the round arrow) beside a "Send us a message" card (full name, work email, message, Send Message).
4. **Book a discovery call:** "Skip the layers, talk to the founder" with the founder panel (booking card look), facts from the wireframe (8+ years, 3 locations, clients in 5 regions), the booking form and "30 minutes, no obligation".
5. **Locations (Deep Navy band):** "Where to find us", three cards with a peach line (as the service cards on that band): live analogue clock, zone and UTC offset, city, address, View on Map.
6. **FAQ:** "Before you write to us", four questions, one column, open.
- The wireframe's grey and black bands became the system's Warm Glow and Deep Navy bands (one each); shadows became Steel lines; its buttons and arrows became Arrow Glide buttons.
- Removed from the page: What happens next, Contact details, Our clients and the closing card (not in the wireframe). PART W rewritten. The step icons `assets/icons/process/review|call|proposal.svg` stay in the repo, unused.
- New script `src/partials/contact-message-script.html` (message form, WordPress action `uxt_contact_message`).
- To confirm: the first FAQ answer is still "[Pending: …]" as in the wireframe; `careers@ux.team` is new.

Handover: `dist/wordpress/contact.html`, `dist/css/uxteam-site-additions.css` (PART W).

## 2.7.1 · 27 Nov 2026

Contact page: Success stories section removed, with its PART W styles (card logos, card sizes, the Warm Glow on that section). Order now: hero, What happens next, Contact details, Our clients, Where to find us, FAQ, closing card. The DX Factor logo and link open items are gone with it.

## 2.7.0 · 27 Nov 2026

Contact page (`src/pages/contact.html`), on request:
- **Where to find us is back, below Success stories,** as a clock row (the person's reference): for each office an analogue clock with the live local time, a Mist pill with the time zone and UTC offset, the city as an H3 and the address in two lines, centred. Eyebrow "Contact information". Three columns on desktop and tablet, stacked on mobile; address phrases never split. PART W section 6.
- New script `src/partials/contact-clock-script.html`: turns the hands every 15 seconds and keeps the UTC offset right through daylight saving (Intl, no outside service). Hook `uxt-contact-zone-offset`. For the developers to confirm.
- **Our clients:** "Our global presence" and the India, UAE, USA names removed (and their CSS).

## 2.6.3 · 27 Nov 2026

Contact page: Contact details moved above Our clients (order: hero, What happens next, Contact details, Our clients, Success stories, FAQ, closing card).

## 2.6.2 · 27 Nov 2026

Contact page, Contact details: now uses the homepage approach columns (`uxt-approach-grid`, `uxt-approach-item`: top and bottom hairlines, lines between columns, Besley label, H3, body), on white without the Warm Glow, as requested. Each column keeps its link, lined up at the bottom. Responsive behaviour comes from Part C.

## 2.6.1 · 27 Nov 2026

Contact page, Contact details: email `connect@ux.team` and phone `+91 8200578710` (supplied by the person), with working `mailto:` and `tel:` links. Placeholders removed from the page and OPEN-ITEMS.

## 2.6.0 · 27 Nov 2026

Contact page (`src/pages/contact.html`), on request:
- **Where to find us removed** (the office addresses stay in the footer).
- **New Contact details section** in its place, "Prefer to reach us directly?": three columns, Email, Phone and Book a call (Calendly), each with a Besley label, the value as an H3 over a Steel hairline, one line and a Secondary link (Send an Email, Call Now, Book a Discovery Call). Stacks on mobile. PART W section 6.
- ux.team publishes no phone number or email (checked the homepage, privacy policy and thank you pages; /contact and /contact-us do not exist), so both are `[confirm …]` placeholders with empty `mailto:` and `tel:` links. Listed in docs/OPEN-ITEMS.md.

## 2.5.0 · 27 Nov 2026

Contact page (`src/pages/contact.html`), new section from Figma 2802:19872 ("07 Contact information", 2810:1108), between the FAQ and the closing card:
- **Where to find us:** eyebrow "Contact information", three office columns (India, UAE, USA) with an H3, a Steel hairline, the address and a Secondary "Get directions" link; the links line up at the bottom. Stacks on mobile. PART W section 6.
- "Get directions" opens a Google Maps search for each address in a new tab (Figma gives no link). Swap in exact map links if preferred.

## 2.4.0 · 27 Nov 2026

Contact page (`src/pages/contact.html`) matched to Figma "Contact Us · Design v2 (as built)" (2802:19872):
- **New hero:** the dark homepage hero with eyebrow "Book a discovery call" and the display H1 "Skip the layers, talk to the founder.", then a 1204px panel in the booking card look (G5 gradient): founder cutout with a soft light copy, name, three facts, a line, and the form (same fields, script and success message). Tablet and mobile follow the booking card (Part L): the large photo gives way to a small one beside the name.
- **Our clients** is now white; the Warm Glow moved to **Success stories** (100px top and bottom). **FAQ** top spacing 120px.
- PART W rewritten for the hero; the old split hero classes are gone.
- To confirm: "partnerships, US, UAE, UK" (UK is not an approved client region in the brand guide); the hero card has a gradient surface on the hero gradient (allowed for the booking card look, as in Figma).

## 2.3.0 · 27 Nov 2026

Contact page (`src/pages/contact.html`), on request:
- **What happens next** now shows three steps instead of the How we work process: Review and qualification, Strategy alignment call, Structured proposal (copy from the live Thank You page, in sentence case with "and" for "&"). Heading "How we'll move forward together". Same layout as How we work; three columns down to tablet, the icon rail on mobile (PART W).
- Three new 64px process icons in the house style, one G4 shape each: `assets/icons/process/review.svg`, `call.svg`, `proposal.svg` (inline on the page).
- Direct contact details section: not added (email and phone are not published).

## 2.2.0 · 27 Nov 2026

**New developer CSS synced** (`src/css/uxteam-site.css`, received 27 Nov 2026, fingerprint updated). It adds PART S (Insights), T (shared helpers, global sections), U (White label, transparent header) and V (Our work). Our PART S (`uxt-placeholder`, `uxt-nowrap`) is now inside their PART T, so `src/css/parts/part-s-shared.css` is removed. New parts continue at W.

**Contact page rebuilt from Figma "Contact Us · Design v1" (2771:18393)**, replacing the earlier coded draft (its PART T, offices partial and three step icons are removed). `src/pages/contact.html`, wrapper `uxt-home uxt-contact`:
- Light hero (About hero gradient, keeps `uxt-hero` for the transparent header): eyebrow, title, founder with three points, and the three-field form card.
- How we work: the approved process section, as it is.
- Our clients: logo grid (2 rows of 6) and global presence, About values.
- Success stories: DX Factor, RBBi, E2M cards with logos, About values; Read All Success Stories.
- FAQ: one column, seven questions, all open as in Figma.
- Closing card "Ready when you are" (G5), button to the hero form.
- **PART W (new, scoped to `.uxt-contact`)** and `src/partials/contact-form-script.html` (the booking card script with its selectors changed). Hooks `uxt-contact-form-wrap`, `uxt-contact-form-again`.
- For the developers: switch off the footer booking card on this page, add the form script, point the header button to `#contact-form`, upload the DX Factor and VORO logos (docs/OPEN-ITEMS.md).

Handover: `dist/wordpress/contact.html`, `dist/css/uxteam-site-additions.css` (PART W).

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
