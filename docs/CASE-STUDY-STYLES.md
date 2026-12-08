# Case study styles: five ways to write and lay out a case study

Five directions for UXTeam case studies, each taken from an agency that does it well, measured at 1440px wide and redrawn with UXTeam's fonts, colors and our own Profit First designs. Use this with [CASE-STUDY-PLAYBOOK.md](CASE-STUDY-PLAYBOOK.md): the playbook says what a case study must prove, this file says how each style shows it.

The designs are in Figma: Case Studies file `d1Heup6oaDl6XPhdkZYQQg`, page "Profit First · 5 case study concepts" (19:2). Each concept has a spec card above it (why it works, how to imitate it, measured specs).

| Concept | Style | Reference | Figma node |
| --- | --- | --- | --- |
| A | Product showcase | Lazarev | 20:2 |
| B | Outcome brief | Work & Co | 22:2 |
| C | Editorial essay | Clearleft | 24:2 |
| D | Human story | ustwo | 25:2 |
| E | Consultancy narrative | frog | 26:2 |

They are design explorations, not built pages. Once one is chosen, build it in the repo the normal way (CSS-GUIDE, registry classes, a new PART for new CSS).

## Rules for every style

- **Lead with KPIs.** The headline or the first screen carries the result, with what it measures, the baseline and the period. Profit First: 4x activation rate for new web accounts, 7.7% to 30%, three weeks after launch.
- **Show only great work.** No old "before" screenshots, heatmaps or low-resolution captures. Show a before state as a number, a sentence or a chart we designed (the funnel in C and E).
- **Our designs do the proving.** Real screens in device frames: phones at about 250px wide, browsers at 940 to 1160px wide, on brand-colored stages.
- **People make it real.** Use licensed lifestyle photos of owners at work (Profit First: `pf-life-cafe`, `pf-life-bakery`). No AI-generated imagery.
- **Claims stay honest.** Small samples are labeled as direction, not proof. Keep `[confirm …]` placeholders until the client signs off.

## A. Product showcase (Lazarev)

**Why it works.** The product is the hero. More than half the page is media, so the work proves the claim before anyone reads. Chapter titles are outcomes, so a skim reads as a list of wins. KPI cards sit right under the hero.

**Structure.** Centered outcome H1. A four-field meta strip: industry, services, result, stage. A large hero composition of real screens. An "About the project" card with context and two large KPI cards. Three chapters, each an eyebrow, outcome H2, one short paragraph and a two-column media grid. Results, quote, FAQ, more cases, CTA.

**Measured specs.** H1 80 to 88px, 1.0 leading. Chapter H2 56px. KPI numbers 80px. Body 16 to 18px in a 672px column. Section padding 200px. Media grid gap 8px, radius 8 to 12px. Light grey canvas with white cards. 18,000 to 21,000px long, 1,200 to 1,700 words, media about 53%.

**Best for.** Product and app work with strong visuals.

## B. Outcome brief (Work & Co)

**Why it works.** It reads like a brief for a busy executive. Outcomes come before the story in huge numbers with small captions. A fixed label column gives every section the same entry point, and a serif body makes it feel considered.

**Structure.** Client-color hero band with the client name and a serif tagline, the hero image overlapping the band's edge. "Outcomes" as a 2x2 grid. Overview, What we did, one full-width photo, one quote, "3 big takeaways" as numbered chapters (title, paragraph, full-width visual), a before and after table, what's next, CTA.

**Measured specs.** Label column at x80, up to 470px; content column at x550, 700px wide. Client name 56px, serif tagline 60px. Outcome numbers 112px with 56px units. Serif body 22 to 24px. Hairline dividers, 120 to 160px between sections. 650 to 1,000 words.

**Best for.** Senior buyers, short reads, strong numbers.

## C. Editorial essay (Clearleft)

**Why it works.** It respects the reader. A plain headline and summary say what happened, the results band answers "did it work?" before the long read, and question headings mirror what a buyer is wondering. Few images, each one earns its place.

**Structure.** Heavy left-aligned H1, 28px intro, meta row (client, sector, duration, what we did), one big photo of people, a colored pull quote, a grey results band with three named outcomes, then "The full story" in one reading column with question headings. Charts and screens break out wider.

**Measured specs.** H1 90 to 93px, heavy. Intro 28 to 29px. Named results 39px bold. Question H2 40px. Serif body 21 to 22px, 1.6 leading, 788px column. Media about 14%. 800 to 1,100 words.

**Best for.** Research, strategy and audit work where the thinking is the product.

## D. Human story (ustwo)

**Why it works.** It sells the feeling and the numbers. A loud client-color hero with the product in hand and a KPI strip, then full-bleed photos of real people. Alternating color chapters pace the scroll, and side quotes and stat clusters let skimmers collect proof.

**Structure.** Full-bleed client-color hero: oversized KPI headline, one line of context, phones fanned on the right. KPI strip. A large light intro statement. Full-bleed lifestyle photos between chapters. Chapters as color bands: 47px heading, 629px body column, side quote or stat cluster, then product. A dark strip of screens. Results grid, CTA.

**Measured specs.** Hero headline 105 to 120px. Intro statements 28 to 47px, light. Body 21px light, 629px column. Stats 64 to 72px. Section padding about 108px. Media 43 to 65%. 1,000 to 1,200 words.

**Best for.** Consumer and small business products where the end user is the story.

## E. Consultancy narrative (frog)

**Why it works.** Quiet confidence. A refined serif headline, white space and almost no color read as a consultancy. Facts are tags, the story is Challenge, Solution, Outcome, full-bleed media carries the emotion, and two-column text keeps long copy from looking long.

**Structure.** Client eyebrow, two-line serif H1, one-line subtitle, then a KPI row (our addition, so results lead). Full-bleed hero of the product. Tag table for services, sector and engagement. Two-column intro. Challenge, Solution and Outcome staggered left and right, each opposite a visual. Full-bleed image, an edge-to-edge three-image mosaic, related work, dark CTA with a soft glow.

**Measured specs.** Serif H1 96px, 1.05 leading, 1140px wide at x150. Eyebrow 24 to 28px. Body 20px sans in two 585px columns, 30px gutter. Challenge, Solution, Outcome headings 48px serif over 365px columns. Mosaic tiles 705px with 30px gaps. CTA serif italic 60px. 5,600 to 9,900px long, 450 to 1,200 words, media about 30%.

**Best for.** Strategy-led engagements and enterprise buyers.
