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

## Version 2: the same five in UXTeam branding

Page "Profit First · 5 concepts v2 (UXTeam brand)" (30:2) holds a copy of each concept, reworked so the agency sets only the structure and UXTeam sets the look. The originals on 19:2 are unchanged. Each v2 has a spec card above it with a "What changed in v2" column.

| Concept | Style | Wrapper | Page frame |
| --- | --- | --- | --- |
| A v2 | Product showcase | 30:3 | 30:27 |
| B v2 | Outcome brief | 32:2 | 32:26 |
| C v2 | Editorial essay | 33:2 | 33:26 |
| D v2 | Human story | 34:2 | 34:26 |
| E v2 | Consultancy narrative | 35:2 | 35:26 |

**Brand changes, all five.**
- Fonts: Aeonik for every heading (no serif headlines), Manrope 20 for body, Besley only for eyebrows, labels, stats and quotes.
- Every section header has a Besley eyebrow with the 2px sky line. Buttons are the site's pill Arrow Glide buttons, and the header, Book a Discovery Call section and footer are copies of the site's own.
- Colors and gradients from LLM.md section 8: Hero Light (G8) or Hero Dusk (G1) heroes, one Warm Glow band and one Deep Navy band per page, aqua to peach only as an accent. No agency colors.
- Cards are white with a 1px steel border and radius 8, images radius 6, the navy stat strip radius 12. Content sits on the 1200 grid with 120 margins; the long read in C uses the 210 rail and 810 column.

**One story, all five.** Every version now tells the same arc: who Profit First serves, where 1,310 signups went (the funnel), what the audit found, the metric we chose (first income split), the plan (website, activation, habit), how we worked, the results with baselines, before and after as numbers, what's next, the client's voice, and the CTA. Results stay labeled as early direction with `[confirm …]` placeholders.

**Sections added.**
- A: About the project, What we found, the metric quote, The plan, How we worked, Before and after, What's next, FAQ, More success stories.
- B: Overview, What we did, The challenge funnel, What we found, The metric, The plan, Three takeaways, Design system, How we worked, Before and after, What's next.
- C: "The full story" as eight questions with a contents rail (funnel, audit, metric and plan, website, onboarding, home, how we worked, results table, what's next).
- D: Who it's for, The problem, Value in one sitting, Is it working, Product strip, How we worked, Results, What's next.
- E: Overview in two columns, What we found, How we worked, The product, Before and after, What's next.

## Asset library

Page "Profit First · asset library" (50:2, frame 50:3) holds 130 pieces collected from the client's Profit First files, so a concept never runs short of real images. Copy an image layer into any concept: each is named `img:lib-<slug>.webp`, and its label gives the source file and node ID.

| Group | Items | What it holds |
| --- | --- | --- |
| 01 Website sections | 24 | Every homepage, how it works and pricing section at 1x (1440 wide) |
| 02 Website elements | 27 | Single cards at 2x: formula cards, quiet tricks, why and instincts cards, calculator parts, two ways cards, pricing bento, the four step visuals |
| 03 Web app screens | 30 | Home, activation, allocation, onboarding, profit planner, debt crusher, distributor, rollout plan, owner's draw, coach portal |
| 04 Design system | 10 | Graphics, icons, glass, type, dark neutrals, score gauges, settings rail, account card states |
| 05 Mobile app screens | 17 | Full screens at 2x, long scrolls complete (the preview shows the top), plus two phone screen art pieces and the badge board |
| 06 Badges | 9 | Stage 1 to 7 and Profit First Master, transparent |
| 07 Photography and renders | 13 | Background landscapes, owner photos, the Dream First Bank building |

**Rules for use.**
- Website sections show the client's marketing claims (the stats row, testimonials, the author video). They are not verified, so never quote them in our copy.
- Photos and renders came inside the client's Figma files. Their source and license are unknown and some look AI-generated or composited (the owner in the "Northway" vest, the bank building). Confirm with the client before any public use.
- App screens use demo data (names such as Martin, Florence, Marcus Wayne).
- Left out on purpose: the hand-held "pocket" photo set duplicates, the empty design system boards (mobile cards, modal, step placeholders) and platform icons.

## Version 4: three concepts from feedback

Page "Profit First · 3 concepts v4" (56:2). Built from the review of v1 to v3:
- Kept: the v2 A hero, the v2 B hero (centered), v1 A's simple rhythm, the lady photo with the small white card from v1 D, v1 E's labels, and the chart and number styles of v3 A and v3 D.
- Dropped: every v3 layout, the v1 B and v1 D heroes, bold stat numbers, and v1 E's empty space.
- Shared rules: about 650 words, one paragraph per section, many real screens from the asset library, and numbers in Besley Regular (never Bold).

| Concept | Frame | Look | Interactions shown |
| --- | --- | --- | --- |
| 1 Light showcase | 56:3 | v2 A hero, white and mist bands, v3 A charts redrawn on light | Tabs with image swap, bar tooltip, before and after toggle |
| 2 Centered brief | 60:123 | v2 B dusk hero centered, E pill labels, v3 D charts in navy, sky and peach, Warm Glow band | Card hover with in-place expand, count-up |
| 3 Dark | 66:2 | v3 A charts on ink, navy and slate gradients, aqua and peach accents, giant G4 4x | Count-up, bar tooltip, sticky phone scrollytelling, gantt scrubber, column tooltip, cursor spotlight |

**Interaction specs.** Purple dashed frames named "Spec · interaction" sit over each interactive part, with a label saying what it does. They are hidden so the pages read as shipped; turn them on in the layers panel to review behavior. Hover and active states are drawn in place: the tooltips, the active tab, the dimmed tiles and the "Drag" and "View" cursors.

**Image galleries.** Each concept shows the client's real screens, elements and badges in "Gallery" sections, laid out the way Lazarev, Work & Co, Instrument and Fantasy show work:
- One idea per plate. A plate is a 20px rounded frame filled with mist (#F2F3F8) on light, #141C26 or #13243D on dark, a brand gradient, or one library photo.
- Plates sit on the 1200 grid with 120 side margins: full width (1200), halves (588, 24 gap) or thirds (384, 24 gap).
- The image sits centered with even padding, or starts 72 to 80px from the top and runs off the bottom edge with only its top corners rounded.
- No rotation, no overlapping images, no floating pills. At most one soft shadow per image.
- No captions, labels or callouts. Screens and elements are there for their look, not to be explained.
- Vibrant backgrounds behind every plate, card and tile, and they vary from section to section so the page never repeats one look. Each plate is a two-stop gradient with two or three large blurred glows and, at most, faint concentric rings. No dot tiles on plates. The layers are named "vibe · …". The moods are Figma paint styles (`UXTeam/Plate/<mood>`, with `· glow 1` and `· glow 2` for the blobs):
  - Light: Sky, Peach, Mint, Lilac, Blush, Lemon.
  - Dark: Midnight teal, Deep blue, Indigo, Plum.
  - Never the same mood on two plates in a row. Aqua to peach (G4) stays an accent, not a plate.
- Screens come from the client's product (web app, mobile app, badges). Website marketing sections are not used as gallery images: their copy explains Profit First and is too small to read at gallery size.
- An image keeps its own proportions. It sits centered or starts 72px from the top and runs off the bottom edge, never stretched or cropped at the side, and never wider than the plate.

| Concept | Gallery sections |
| --- | --- |
| 1 Light showcase | 74:27 habit badges (phones on Indigo, badge grid on Midnight teal), 60:4 inside the product (planner on a full plate, two phones on halves) |
| 2 Centered brief | 75:23 habit badges (badge row, two phones), 65:6 web and mobile (web home, three phone screens) |
| 3 Dark | 76:33 habit badges (phone, badges, phone), 68:56 cursor spotlight (four phones on the 1200 grid) |

**Same page only.** Nothing opens a new page, a popup, a modal or a lightbox. Interactions stay in place: tabs, toggles, sliders, carousels, hover states, show and hide, and accordions. The hero "Book a Discovery Call" scrolls to the booking section on the same page.

**Process first.** The copy talks about how UXTeam worked (the metric agreed at kickoff, the audit, story before screens, shipping in batches), not about what Profit First is or how the method works. Each concept has an "Our approach" section right after the problem (1: 100:2, 2: 100:32, 3: 100:62, 4: 100:92): four principles, each with a 64px process icon from `assets/icons/process` (proof, audit, journey, evidence; white strokes on dark), and a working-together row with 24px Phosphor Light meta icons (clock, chart-line-up, users-three, arrows-clockwise). Team roles and review cadence stay as [confirm] placeholders.

**Review against the references (8 Dec 2026).** All four concepts were compared with Lazarev (Accern, Nimble, Dynascale), Fantasy (Priceline Penny, BNY), Instrument (Oura), Work & Co (Lyft) and frog (Connected World).
- *Where they lacked.* Galleries reused website marketing sections (the allocation calculator, the quiet tricks cards, the six reasons cards, the pricing bento). Their copy explained the product, the text was too small to read, and the same calculator appeared up to three times in one concept. Concept 1's carousel showed six screens at once with a "Drag" disc over them, and screens ran off the right edge in concept 3. The references show one large screen per plate, cleanly framed.
- *Where they got overwhelming.* Concept 4 had 19 sections and said "4x" five times. Every concept had a "how the money splits" section (deposit slider, donut or sankey) that explained the method, not our work. Six gradient palettes ran through one page, and dot patterns sat on plates that already sat on dotted sections. Results tiles in concept 2 used four different fills.
- *Story.* The references run a short arc: who and what, the challenge, the approach, the work, the impact, a quote. Ours now follows it: hero, intro, problem, approach, what we did, a human moment, results, the habit, the product, the quote, the booking section.
- *What changed.* Removed 12 sections (C1: 74:2, 59:7; C2: 75:2, 64:2; C3: 76:2, 67:40, 76:17; C4: 91:2, 91:29, 91:49, 91:76, 92:48). Removed the small KPI cards on the bakery photo, since each number is shown once. Concept 4's "How we worked" columns repeated the approach section, so only the quote stays (88:202). The "Before: …" notes under the moves repeated the audit findings, so they're gone. Concept 1's carousel became a calm plate gallery (60:4). Concept 1's tab panel shows the website hero at its own proportions on a plate. Concept 3's spotlight row is four phones on the 1200 grid. Concept 2's result tiles are white with one navy focal tile. Concept 1's quote lost its grey placeholder avatar. Concepts are now 11,350 (1), 11,979 (2), 12,227 (3) and 13,642px (4) long.

**Website styles (2.2.16).** Every text and color in the four concepts uses a Figma style that matches the website (CSS PART B and LLM.md 8.2), all named `UXTeam/…`:
- Text: Heading 1, Heading 1 Inner (Aeonik Medium 64), Heading 2 (Aeonik Medium 50), Heading 3 (30), Heading 3 Small (25), Body/26, 20, 18 and 16 (Manrope), Body/16 SemiBold, Button/17, Accent/18 (Besley Medium), Subheading/14 (Besley Medium uppercase, 8% tracking, with a 2px Sky line, White on dark), Quote/28 (Besley Italic), and Stat/<size> (Besley Bold, as on the homepage, with the unit in Besley Regular).
- Color: the brand colors (`Color/…`), the support colors (`Color/Support/…`), opacity tints of them (`Color/Tints/…`), the eight website gradients (`Gradient/G1` to `G8`), a photo scrim (`Gradient/Photo scrim`) and the plate moods (`Plate/…`).
- Numbers are now Besley Bold (they were Besley Regular). Small labels and eyebrows follow LLM.md 13.11: Besley, uppercase at 14.
- "What's next" (phone verification, 28%) was removed from every concept and from the coded page.

**Story sections (2.2.17).** The concepts talked mostly about KPIs, so each now has two sections where a paragraph of our process leads into large images, modeled on Rhea, IDEO (Teal), ustwo (Dojo), Robinhood's editorial grid and a zigzag of alternating rows. Copy uses only facts already on the coded page.
- *Concept 1.* 126:2 "Inside the audit": facts column on the left, a long paragraph on the right, then the old homepage and the heatmap on Peach and Lilac plates (IDEO). 126:21 "One design system": offset heading and paragraph above one wide Blush plate (Rhea).
- *Concept 2.* 127:2: a quote on the left, a heading and three paragraphs on the right, then a collage of one large plate and two stacked, then one centered line (ustwo). 127:22 "Inside the work": three alternating rows of text and phones or cards (zigzag).
- *Concept 3.* 128:2 "The website": an asymmetric editorial grid with small paragraphs under plates, a label with a big statement, and a wide plate (Robinhood). 128:27 "Onboarding": offset heading and paragraph above a wide Plum plate with three phones (Rhea).
- *Concept 4.* 129:2 "The website first": facts column, paragraph, then the new homepage on a wide Sky plate (IDEO). 129:17 "Inside the app": three alternating rows on Plum, Deep blue and Indigo plates (zigzag).
- The café photo (pf-life-cafe) is not used: its source is unconfirmed and it shows the same person as the app's sample persona.

**Polish standards.** Side margins of 120 on every section, eyebrows at 120 from the section top, 120 bottom padding, H2 in Aeonik Light 56/62, body in Manrope 18/28.

### Concept 4: Connected (frog)

Built from frog's [Connected World](https://www.frog.co/services/connected-world) page, in UXTeam brand. Frame 85:2 on page 56:2, with its spec card (88:344) above it. About 13,600px long, 15 sections.

- **Color.** Near-black ink (#0D1315) with a soft, blurred navy glow (#132A4A at 55%) instead of frog's violet. Aqua to peach is used only for the ring arc.
- **Dotted workspace.** A tiled dot pattern (about 29px pitch) sits only where frog uses its grid: the hero, the problem, the big 4x stat and the results carousel. Every other section is plain, so the dots mark the key moments.
- **Type.** The website's type styles, like the other concepts: Aeonik headings (they were Besley before 2.2.16), Manrope body, Besley for labels, quotes and the ring text, stats in Besley Bold with a smaller Regular unit (4x).
- **Sections.**
  1. Hero.
  2. Statement and meta.
  3. Problem.
  4. Our approach, with process icons.
  5. Staggered pillars.
  6. Audit accordion: four findings (86%, 13%, #1, 334), each opening to the decision it led to.
  7. Big stat.
  8. Full-bleed bakery photo.
  9. Results carousel with ring.
  10. Staggered product tiles.
  11. Badge feature with ring text.
  12. Quote.
  13. FAQ.
  14. The global booking section and footer.
- **Kept from the brand.** Pill buttons (frog uses square outlined buttons), the global header, booking section and footer.
- **Interactions (hidden specs).**
  - Ring text and a sticky CTA.
  - A stage tooltip.
  - The audit accordion (one finding open at a time) and photo parallax.
  - The results carousel, tile and plate hover, and an accordion.
- **Placeholders.** The client quote and name, team roles, review cadence and sign-off for the figures stay as visible [confirm] notes. The related stories section was removed, because its tiles linked away from the page.

## Version 5: four concepts rebuilt from scratch

Page "Profit First · 4 concepts v5" (135:2) in the same Figma file. Version 4 stays on its page for comparison. The concepts were rebuilt after a review against the references (Rhea, IDEO Teal, ustwo Dojo, a zigzag of rows, Robinhood, plus Lazarev, Work & Co and frog).

**What was wrong in v4.**
- *Story flow.* Each concept told the story three or four times (a KPI strip, the problem stats, the approach, a story section, the three moves, "inside the work", the results). "4x" appeared up to five times, and every concept had the same "How we approached it" section.
- *Cut screens.* Phones ran off the bottom of their plates, and the hero dashboard was cropped mid-screen.
- *Radius and gaps.* 24px plates with more rounded shapes nested inside them, where the references use 0 to 12. Gaps between sections were uneven, and some hero areas were empty.
- *Breaks.* Chart labels sat outside the 120 margin, and the same stock-style photo appeared in all four concepts.

**One story, told once.** Every concept follows the same arc, with each fact shown once: hero (title, one line, client facts), the challenge (the app's promise was off by default, the funnel), the audit (old homepage, heatmap, the three findings), the metric agreed at kickoff (the discovery call quote and the plan), the three moves (website, onboarding, home), the design system, results, and the client quote. Copy comes only from the coded page `case-study-profit-first.html`, and every `[confirm …]` placeholder is kept.

**Rules for v5.**
- Screens are never cropped. Web screens sit in a simple browser frame, so the viewport edge reads as a window, and phones are sized to fit their plate with room to spare.
- A strict rhythm: 96 at the top and bottom of every section, 44 from eyebrow to heading, 24 from heading to text, 64 from text to images, and 16 to a caption.
- Corner radius per concept: 12 (concept 1), 8 (concept 2), 0 (concept 3) and 4 (concept 4). Screens inside plates use 4 to 8.
- Plates use the plate mood styles, and no two in a row share a mood.

**The four concepts.**
- *Concept 1 · Editorial light (135:3), Rhea and IDEO.* Mist page. An offset text column (from column 4) above wide plates. The audit pairs a facts column with a long paragraph (IDEO Teal), and the metric pairs a quote on the left with paragraphs on the right (ustwo). The before and after phones sit side by side, and the results are on a white band. 12,239px.
- *Concept 2 · Brief and collage (135:4), Work & Co and ustwo.* Navy and white bands. A centered hero with three outcome numbers up front, a brief with a facts column, the funnel as a strip and the bakery photo (source still to confirm, OPEN-ITEMS). "How we started" follows the ustwo layout: a quote, three paragraphs, a collage and centered stats. The three moves are zigzag rows, followed by a 2×2 tour of the product (home, income split, profit, debt) and a before and after table of the problems the audit named, instead of repeating the hero numbers. 11,921px.
- *Concept 3 · Dark editorial grid (135:5), Robinhood.* Ink page with 40 margins, 16 gutters and square corners. Each chapter is a large image or a pair of tiles, a small caption under the image and a label with a big statement. The results are a 2×2 hairline grid. 11,693px.
- *Concept 4 · Zigzag chapters (135:6), frog.* A dark hero with a full-bleed image, a big intro statement, and a five-step "how we worked" timeline (kickoff, audit, website, app, next) with the agreed metric. Six chapters alternate text and image on white (challenge, audit, website, onboarding, home, design system), followed by a dark results band. 9,220px.

The build helpers are saved on the page as shared plugin data (`uxteam.v5` / `lib`). Five more app screens from the coded page were uploaded to the asset library (133:2 to 133:6: allocate, debt and profit on web, allocate and debt on mobile).
