# Sections and elements

Every reusable piece of markup, where it works and how to use it. All of it is the developers' markup from the live site. Copy a section and change only text, links and images; keep every class and the structure. Class rules: [CSS-GUIDE.md](CSS-GUIDE.md). Every class: [CLASS-REGISTRY.md](CLASS-REGISTRY.md).

Include a partial with `<!-- @include partials/… key="value" -->` (paths from `src/`). Fields with a default are optional. Section partials have no fields: include them to get the exact live section, or copy the file's markup into the page and edit the content.

"Works inside" is the wrapper the styles need. Every page wrapper starts with `uxt-home`, so `.uxt-home` sections work on every page.

---

## Elements (`src/partials/elements/`)

| Partial | What it is | Fields |
|---|---|---|
| `button.html` | Arrow Glide button as a link | `type` primary, secondary, subtle, glass (default primary) · `mod` `uxt-button-dark` on dark backgrounds · `label` · `href` (default `#book-call`) |
| `button-in-card.html` | The same button as a `<span>` inside a card that is a link. The card gets `uxt-button-trigger` | `type` (default secondary) · `mod` · `label` |
| `button-icon.html` | Round arrow only, inside a card that is a link | `mod` `uxt-button-dark` or `uxt-button-diagonal` |
| `heading.html` | Section heading: eyebrow + H2 | `sub` · `title` · `underline` sky-blue or white · `white` `uxt-white` on dark |
| `heading-intro.html` | Section heading with an intro line | as above + `intro` · `size` `uxt-p-sm` for 18px |
| `faq-item.html`, `faq-item-open.html` | One FAQ question (closed, or the one that starts open) | `n` unique number · `q` · `a` |
| `center-cta.html` | Centered button under a section (What we do) | `label` · `href` |
| `placeholder.html` | Labeled image box where a client image will go (PART S) | `label` · `ratio` empty (3:2), `uxt-placeholder-square`, `-wide`, `-tall` |

Icons: `<!-- @icon name size="32" class="uxt-…" -->` inlines a Phosphor Light icon (`set="custom"` for `assets/icons/custom/`). Find names with `npm run icon -- <word>`.

## Sections (`src/partials/sections/`)

| Partial | Section | Works inside | Classes to know |
|---|---|---|---|
| `hero.html` | Dark display hero: H1, sub, one CTA, logo strip | `.uxt-home` | `uxt-hero`, `uxt-hero-content` |
| `logos.html` | Trusted by logo strip, auto scrolling. **Never edit** | `.uxt-home` | `uxt-logos`, `uxt-logos-track` |
| `outcomes.html` | Two outcome cards with metrics | `.uxt-home` | `uxt-case-card` + `uxt-case-green` or `uxt-case-purple` |
| `stories.html` | Featured video story + three story cards | `.uxt-home` | `uxt-story-feature`, `uxt-story-card` (a link, with `uxt-button-trigger`) |
| `approach-stats.html` | Three approach columns + stats row | `.uxt-home` | `uxt-approach-item`, `uxt-stat-item` |
| `services.html` | Grouped service list on the dark band | `.uxt-home` | `uxt-service-row`, `uxt-service-card`, `uxt-service-featured` |
| `process.html` | Process steps with icons | `.uxt-home` | `uxt-step`, `uxt-step-icon` |
| `industries.html` | Expanding industry rows | `.uxt-home` | `uxt-industry`, `uxt-industry-img` |
| `engage.html` | Three ways to work | `.uxt-home` | `uxt-engage-item` |
| `insights.html` | Three insight cards | `.uxt-home` | `uxt-insight-card` |
| `faq.html` | FAQ, two columns | `.uxt-home` | `uxt-faq-col`, `uxt-faq-item` (use `elements/faq-item.html`) |
| `capabilities.html` | Sticky tabs + stacked capability cards | `.uxt-wwd` only | `uxt-cap-tab`, `uxt-cap-card`. Needs `capabilities-script.html` once at the end of the page |
| `why.html` | Why choose UXTeam, four icon columns | `.uxt-wwd` only | `uxt-why-item`, `uxt-why-icon` |
| `hero-split-realty.html` | Industry split hero: eyebrow, inner page H1, one line and the main CTA on the left; two columns of six labeled screen placeholders that fade out on the right; the logo strip below | `.uxt-realty` only (PART AA) | `uxt-realty-hero`, `uxt-realty-hero-grid`, `uxt-realty-hero-media`, `uxt-realty-hero-thumb` |
| `journey-goal.html` | Five stages on a dashed path that ends at one G4 node with an icon and the goal; vertical at 1024 and below | `.uxt-realty` only (PART AA) | `uxt-realty-journey`, `uxt-realty-stage`, `uxt-realty-goal-node` |
| `results-glance-realty.html` | Results at a glance: one client quote in Besley Italic with name and role, then three numbers on a Mist panel split by hairlines | `.uxt-realty` only (PART AA) | `uxt-realty-quote`, `uxt-realty-person`, `uxt-realty-stats`, `uxt-realty-stat-num` |
| `platform-check.html` | Platform check on the Warm Glow band: a white scorecard with a head row, six checks in two columns tagged by who they are for, and a Mist closing row with Start with an Audit | `.uxt-realty` only (PART AA) | `uxt-realty-check-section`, `uxt-realty-scorecard`, `uxt-realty-check`, `uxt-realty-check-mark` |
| `reasons-grid.html` | Why UXTeam on white: six reasons with icons, 3 by 2 on hairlines, then one client quote beside the client's logo | `.uxt-realty` only (PART AA) | `uxt-realty-reasons`, `uxt-realty-reason`, `uxt-realty-why-quote` |
| `hero-center-realty.html` | Centered industry hero: inner page H1, one line, the main CTA and the logo strip (real estate version 2) | `.uxt-realty` only (PART AA) | `uxt-realty-hero-center` |
| `who-for-realty.html` | Who we design for: three kinds of platform in one row on hairlines, no cards; icon, title, one line and three tags each. Tablet: one per row, title left, line and tags right | `.uxt-realty` only (PART AA) | `uxt-realty-for`, `uxt-realty-for-item`, `uxt-realty-for-icon`, `uxt-realty-for-tags` |
| `questions-line.html` | Five journey moments as the question people ask (Besley Italic) on a line with nodes; vertical at 1024 and below | `.uxt-realty` only (PART AA) | `uxt-realty-asks`, `uxt-realty-ask`, `uxt-realty-ask-text` |
| `results-wins.html` | Results at a glance: three results with client names between hairlines, then one client sentence | `.uxt-realty` only (PART AA) | `uxt-realty-wins`, `uxt-realty-win`, `uxt-realty-stat-num` |
| `platform-ready.html` | Platform check on the Warm Glow band: heading and the audit button beside a white card of five yes-or-no questions | `.uxt-realty` only (PART AA) | `uxt-realty-ready`, `uxt-realty-ready-card`, `uxt-realty-ready-item` |

A section that works only inside `.uxt-wwd`, `.uxt-about` or `.uxt-realty` is used on another page only after its styles move to a shared PART (CSS-GUIDE 5.4).

## Global (`src/global/`)

| File | What it is |
|---|---|
| `site-header-new.html` | The site header and navigation (PART X, PART AG on a light hero). The build adds it to every preview |
| `site-footer-new.html` | Let's talk (`#book-call`, founder card and message form) and the footer (PART X, D). The build adds it to every preview |
| `footer-global.html` | The older booking card and footer, live today. The developers' file, not shown in previews |

## Starter

`src/starters/page.html`: wrapper, hero with eyebrow, one section shell. Copy it to start a page.

## Not built as uxt- yet

Listing, case study, article and light heroes, the detail page kit, numbers band, expectations row, topic tiles, service row with scene, mini scenes, filter chips. Their designs and the old markup are in `legacy/` (old field list: `legacy/docs/COMPONENTS.md`). Each is built as a partial with a new PART the first time a page needs it (LLM.md section 14).
