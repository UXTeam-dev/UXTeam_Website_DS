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

| `case-study-script.html` | The script for case study pages: deposit splitter, before and after slider, funnel reveal, tabs. Include once, inside the `.uxt-cs` wrapper, at the end. Every part works without it (needs developer review) | `.uxt-cs` | `data-cs-split`, `data-cs-compare`, `data-cs-reveal`, `data-cs-tabs` |

### Case study modules (PART W, `.uxt-cs`)

Built inline in `src/pages/case-study-profit-first.html`, the first Flagship case study (docs/CASE-STUDY-PLAYBOOK.md). Copy a module from there for the next story; the classes are shared by every case study.

| Module | Classes | Notes |
|---|---|---|
| Showcase and at a glance | `uxt-cs-showcase-card`, `uxt-cs-band`, `uxt-cs-band-kpis` and `uxt-cs-band-kpi` (three headline results, `uxt-cs-band-number`), `uxt-cs-band-link` (to `#uxt-cs-results`), `uxt-cs-band-stage`, `uxt-cs-browser`, `uxt-cs-phone`, `uxt-cs-facts`, `uxt-cs-fact` (+ `uxt-cs-fact-key` for the agreed metric) | Band colors are palette blues; set a client's band only from the palette |
| Tension | `uxt-cs-tension-grid`, `uxt-cs-tension-media`, `uxt-cs-tension-note`, `uxt-cs-formula`, `uxt-cs-key` | Photo with a note card, one line pulled out |
| Interactive splitter | `uxt-cs-split` (`data-cs-split`), `uxt-cs-range`, `uxt-cs-split-row` (`data-pct`), `uxt-cs-split-fill uxt-cs-fill-N` | Shows default values without the script |
| Funnel and numbers | `uxt-cs-funnel` (`data-cs-reveal`), `uxt-cs-funnel-row` (+ `is-cliff`), `uxt-cs-heat`, `uxt-cs-stats`, `uxt-cs-stat-number`, `uxt-cs-source` | Fill widths: `uxt-cs-fill-{2,5,8,13,15,30,50,60,100}`; add one for a new value |
| KPI tree (Warm Glow) | `uxt-cs-plan`, `uxt-cs-tree-root`, `uxt-cs-tree-lines`, `uxt-cs-tree-node`, `uxt-cs-tag` | Stacks below 1000px |
| Decisions | `uxt-cs-decision` (+ `uxt-cs-decision-wide`, `is-flipped`), `uxt-cs-decision-number`, `uxt-cs-compare` (`data-cs-compare`), `uxt-cs-phones`, `uxt-cs-pair`, `uxt-cs-chip` | The slider is a range input over two figures; side by side without the script |
| Product tour (Deep Navy) | `uxt-cs-tour`, `uxt-cs-tabs` (`data-cs-tabs`), `uxt-cs-tab`, `uxt-cs-panel`, `uxt-cs-stage`, `uxt-cs-system` | ARIA tabs; all panels stacked without the script |
| Client voice | `uxt-cs-voice`, `uxt-cs-voice-card`, `uxt-cs-voice-quote` | One quote of 40 words or fewer, with name and role |
| Early results | `uxt-cs-results` (`data-cs-reveal`), `uxt-cs-result`, `uxt-cs-result-row`, `uxt-cs-result-before`, `uxt-cs-strip`, `uxt-cs-measure`, `uxt-cs-table` | Before and after cards with bars that grow on view (reuse `uxt-cs-funnel-bar` and `-fill`); a source line with sample sizes under the numbers |

A section that works only inside `.uxt-wwd` or `.uxt-about` is used on another page only after its styles move to a shared PART (CSS-GUIDE 5.4).

## Global (`src/global/`)

| File | What it is |
|---|---|
| `site-header-new.html` | The site header and navigation (PART X, PART AG on a light hero). The build adds it to every preview |
| `site-footer-new.html` | Let's talk (`#book-call`, founder card and message form) and the footer (PART X, D). The build adds it to every preview |
| `footer-global.html` | The older booking card and footer, live today. The developers' file, not shown in previews |

## Starter

`src/starters/page.html`: wrapper, hero with eyebrow, one section shell. Copy it to start a page.

## Not built as uxt- yet

Listing, article and light heroes, the detail page kit, numbers band, expectations row, topic tiles, service row with scene, mini scenes, filter chips. Their designs and the old markup are in `legacy/` (old field list: `legacy/docs/COMPONENTS.md`). Each is built as a partial with a new PART the first time a page needs it (LLM.md section 14).
