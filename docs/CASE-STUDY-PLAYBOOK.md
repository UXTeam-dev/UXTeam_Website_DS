# Case study playbook

How UXTeam case studies should think, read, look and behave. Written 8 Dec 2026 from three inputs: the 49 projects on the Shortlist tab of the *UXTeam Case Study Pipeline* sheet, a review of 20 case studies from world-leading and closely aligned agencies, and our own approved pages (`reference/pages/`).

**Research board (Figma):** [Case Studies, page "Case study research"](https://www.figma.com/design/d1Heup6oaDl6XPhdkZYQQg/Case-Studies?node-id=0-1). Every reference below has an annotated, full-page screenshot there, grouped by project type, with what to borrow and what to avoid.

**Reference example:** [CASE-STUDY-REFERENCE.md](CASE-STUDY-REFERENCE.md) is the approved Profit First case study (Figma page "Final", 298:1690), measured, with the rules for storytelling, visual and copy balance, content load and copy. Follow it when executing any case study.

**Status:** strategy and direction. The current success story detail template is retired; this replaces it. Copy rules still come from [BRAND-GUIDE.md](BRAND-GUIDE.md) and [LLM.md](../LLM.md). When a case study page is built, it follows the build rules in LLM.md (classes, partials, placeholders for client imagery).

---

## 1. The idea in one line

> **Every case study shows the decision trail: what was really wrong, the calls we made, and what changed.**

### Why this, and where it comes from

The homepage headline is *We design decisions, not just screens.* A case study is where that sentence gets proven or exposed. A buyer who reads one of our stories should leave thinking "these people would make good calls on my product", not just "nice screens".

The tension we're solving:

- **The buyer** is a B2B product, growth or marketing leader with real revenue at stake. They have seen hundreds of agency portfolios. Pretty screens don't move them; evidence of judgment does. They skim first and read only if the skim earns it.
- **Our reality** is that we have international-grade UI on many projects, deep strategy on some, and very few approved business numbers today. Most headline KPIs in the sheet are grade E (not measured yet).

So the case study can't be a pure showcase (it hides our consulting value) and it can't be a metrics report (we don't have the metrics yet). It has to make **judgment visible**: the diagnosis, the trade-offs, the decisions, each tied to the screen it produced and to the metric it was meant to move. Numbers come in when they're approved; until then, the decision trail carries the proof.

### Alternatives considered and rejected

| Direction | Who does it well | Why not for us |
|---|---|---|
| **Pure showcase.** Big visuals, a few lines of copy, no problem or metric. | Metalab (Robinhood), Clay (Tipalti) | Matches our UI quality but says "pixel studio". That is the exact thing the brand guide says we are not. We borrow its visual pacing only. |
| **Consulting report.** Long chapters of prose, research photos, qualitative results. | Clearleft, ustwo (UN OCHA, iShares) | Right voice, wrong weight. 1,100 to 1,500 words per story. Our brief says not text heavy. We borrow the "results first" summary and the reader-question headings. |
| **Interactive microsite per project.** Custom scroll experiences, video, bespoke builds. | Fantasy, Work & Co | Beautiful but it doesn't scale to 49 projects, doesn't fit the WordPress build, and hides answers from search and AI engines. We borrow one interactive module per story, not a custom site. |

The chosen direction is a **modular, decision-led template in three lengths** (section 5). It takes the KPI-first hero from Huge and Work & Co, the "results first" summary from Clearleft, the decision-named chapters from Clay and Lazarev, the lifestyle and process photography from ustwo and IDEO, and the anonymization pattern from Clearleft, then runs all of it through our voice and claims rules.

---

## 2. What we learned from the agencies

Twenty case studies reviewed on 8 Dec 2026. Word counts are body copy measured on the live pages.

| Agency | Tier | Case study | Words | What it does best |
|---|---|---|---|---|
| Huge | World leader | CoinTracker | ≈200 | "Overview" then "The key": one insight before any work. Outcomes strip of three giant numbers. |
| Work & Co | World leader | Hippo | ≈650 | Outcomes before the overview (2x, 60, 75, $1B). Chapters named by customer benefit. Awards and press as proof. |
| Metalab | World leader | Robinhood | ≈570 | UI as the hero. One feature per chapter, one big motion visual each. |
| ustwo | World leader | The Body Coach, Peloton, iShares, Dojo, UN OCHA | 1,050 to 1,500 | Lifestyle photography beside UI. KPI tiles near the top. Internal metrics when business ones are private. |
| IDEO | World leader | Teal Health | ≈1,250 | A stat column ($22M, 97%, 87%, 94%) running beside the story. Press coverage closes it. |
| Clearleft | World leader (consultancy) | UAL design system, SaaS partnership, University of Manchester research, a large financial institution | 850 to 1,300 | "The results" first as three named outcomes, then "The full story" in reader questions. Anonymized client stories that still convince. |
| Clay | Aligned specialist | Tipalti | ≈480 | Each section title is a design decision with one big visual. Almost no copy. |
| Eleken | Aligned specialist | Zaplify | ≈1,400 | The KPI is the headline ("double activation rates"). Problem, findings, redesign, results. |
| Lazarev | Aligned specialist | Accern Rhea | ≈1,400 | Business outcome in the H1. Chapters named after interaction patterns. FAQ at the end. |
| Speero | Aligned specialist (CRO) | Dr. Squatch | ≈800 | Challenge, solution, results, takeaways. Process KPIs (2 to 5 tests a month) when revenue is private. |
| frog, Fantasy, Instrument | World leader | Bupa, Art Basel, Harrods, Priceline, Mercury | n/a | Studied but their images were blocked in capture. Worth viewing live: frog (Bupa app engagement up 320%, rating 1.6 to 4.6), Fantasy Harrods (40% checkout conversion, 33% lower bounce) and Art Basel (event app, 75,000+ attendees, 4.5 stars). |

### Seven patterns that separate the best from the rest

1. **The result or the insight comes before the work.** Huge, Work & Co, Clearleft and IDEO all put the outcome above the fold. Nobody worth copying makes you scroll for the point.
2. **Headings carry the story on their own.** Clay's titles are decisions ("Clear navigation for a complex ecosystem"); Clearleft's are the reader's questions. Read only the headings and you get the case. Ours today are labels ("The challenges", "What UXTeam did").
3. **One visual per idea, shown large.** The best pages have 10 to 15 visuals for 500 to 900 words. Text never runs more than about 120 words without a visual.
4. **Real people, real context.** ustwo and IDEO use lifestyle photography (people using the product, workshops, playtests) to make the story human and the process believable.
5. **Proof from outside.** Awards, press, app ratings, client quotes. They do the bragging so the copy doesn't have to.
6. **Short beats complete.** The strongest stories are 450 to 900 words. The 1,400-word ones (Eleken, Lazarev, our current template) lose readers halfway.
7. **Interactivity is rare and purposeful.** Motion and video show product behavior; nobody adds interaction for decoration.

### What the best still get wrong (and we must not)

- **Numbers with no baseline or period** (Huge's +37%, ustwo's +60%). Our claims rules require what it measures, the baseline and the period.
- **Client scale presented as design impact** (Hippo's $1B valuation, Lazarev's $40M, IDEO's funding rounds). For us that is "the scale we designed for", always shown apart from our results.
- **Pure showcase with no problem** (Metalab, Clay). Beautiful, but it proves craft, not judgment.

---

## 3. Where we are today

From the approved pages in `reference/pages/` and the live site.

**Keep:**
- The homepage **outcome cards** (number large, client band, device mockup, test length beneath). This is our strongest proof pattern and becomes the case study hero.
- The calm, senior visual language: hairlines, Besley numerals, one Aqua-to-Peach accent, generous whitespace.

**Replace (the current success story detail):**
- About 1,400 words, text first. No product screens, no process, no before and after.
- Outcomes are adjectives in navy bars ("Improved delivery predictability"). No numbers, no baseline.
- "About UXTeam" and "About the client" repeat what the reader already knows.
- A six-question client Q&A nearly doubles the length.
- Section titles are labels, so the skim says nothing.

**Fix in the listing:**
- Cards show a logo and a title, not an outcome. Lead each card with its number or decision.
- Add filters by service, industry and project type, so a buyer finds "work like mine" in one click. Outcome case studies first (brand guide, page rules).

**Flag now:** the homepage shows a 3motionAI outcome card with "4.0% to 5.4%", the same figure as VORO's. The brand guide says 3motionAI is not approved, and the Exec Review tab says the duplicate must not be published. Fix this before any case study goes live.

---

## 4. Principles

Every principle descends from the idea in section 1.

1. **Open with the point.** The hero states the outcome, or the decision if there is no approved outcome yet. A buyer gets the whole story in 60 seconds from the hero, the at-a-glance strip and the results.
2. **Name the metric we agreed.** Every story shows "The metric we agreed" up front, even when the result is still pending. This is the Outcomes pillar made visible, and no other agency in the review does it.
3. **Show the decision, then the screen.** Each chapter is one decision: what we chose, what we gave up, why. Then the UI that came from it.
4. **Two speeds of reading.** Headings, numbers and captions alone must tell the story (the skim). Body text adds depth for the reader who stays.
5. **Visual every scroll.** No more than about 120 words between visuals. One idea per visual.
6. **Separate our impact from their scale.** Client scale numbers are context, styled differently and labeled "The scale we designed for".
7. **Interact only to explain.** An interactive element must show something a static image can't: a before and after, a flow, a prototype, a system.
8. **Honest about what's pending.** If a number isn't approved, say what we're measuring and when, never invent or imply.

---

## 5. Three formats, one structure

One structure, three lengths, so 49 projects can be published without 49 bespoke pages.

| Format | Use for | Body words | Visuals | Read time | Modules |
|---|---|---|---|---|---|
| **Flagship** | The six strongest stories (strategy depth plus Strongest UI plus a real or obtainable KPI) | 800 to 1,000 | 12 to 16 | 5 to 6 min | All 10 |
| **Standard** | Most High and Medium projects | 500 to 700 | 8 to 12 | 3 to 4 min | 1, 2, 3, 4, 6, 7, 8, 10 |
| **Snapshot** | Lower priority, single deliverable, partner work or concept sets | 150 to 250 | 4 to 6 | 1 min | 1, 2, 4 (one decision), 7, 10 |

**The sweet spot is about 600 to 900 words with a visual every scroll.** That's roughly 10 desktop screens for a Flagship and 6 to 8 for a Standard. It sits between Clay (≈480, too thin for a consulting story) and Eleken, Lazarev and our current template (≈1,400, too heavy).

Snapshots also work as the one-page "problem, decision, metric" card the Exec Review asked for, and they can live inside a group story (for example, the six FWD concepts inside the FWD innovation lab Flagship).

### The modules

| # | Module | Job | Content | Visual | Interactive (optional) |
|---|---|---|---|---|---|
| 1 | **Hero** | Earn the next scroll | Eyebrow (industry · service), H1 of 12 words or fewer stating the outcome or the decision, one-line subhead, up to 3 KPI chips with what they measure | Device mockup on the client's brand band (the homepage outcome card, grown up) | None. Must load fast. |
| 2 | **At a glance** | Answer "is this like us?" in five seconds | Client, industry, region, way of working (Audit, Project or Partnership), services, span, **the metric we agreed** | A hairline fact strip with 24px meta icons | None |
| 3 | **The tension** | Make the problem felt | 2 to 3 sentences, then one pull line: **"The key"** insight in Besley italic | Before-state screenshot, a funnel or a journey diagram | Hotspots on the before screen (module 4 can share them) |
| 4 | **What we found** | Prove the diagnosis | 3 to 5 findings, each a short title and one line, with severity or impact | The audit artifact: annotated screens, heatmap, journey map, issue counts | Numbered hotspots on the old UI; tap to read each finding |
| 5 | **Strategy** (Flagship) | Show the plan before the pixels | The roadmap or principles we set, the KPI tree from the business metric to the design levers | A simple diagram: KPI tree, priority matrix or roadmap | None, or a toggle between "now, next, later" |
| 6 | **Decisions** | The heart of the story | 3 chapters, each titled as a decision ("We moved bank linking to after the first win"), 40 to 80 words on the trade-off | The UI that came from it, large; before and after where it exists | Before and after slider; web and app tabs; short loop video of the flow |
| 7 | **How we worked** | Make the process tangible | Timeline of the engagement with phases and durations, team shape, what was delivered | Hairline timeline with process icons, thumbnails of real artifacts, one workshop or team photo | Scrubbable timeline (each step reveals its artifact) |
| 8 | **The craft** | Let the UI quality speak | Two or three craft notes in captions (type, system, accessibility, states) | Full-bleed gallery: device mockups, a design system specimen, lifestyle images of the product in use | Design system explorer (components and tokens); swipeable gallery |
| 9 | **Results** | Prove the outcome honestly | Up to 4 numbers, each with what it measures, the baseline, the period and the method. Then "The scale we designed for" in a quieter style | Large Besley numerals on a navy stat strip; context numbers in Steel outline | Count-up on scroll (respects reduced motion) |
| 10 | **Voice and next** | Close with trust and a path | One client quote of 40 words or fewer with name, role and photo; awards or ratings; two related stories; Book a Discovery Call | Quote block, related story cards, the global booking card | None |

**Hard rules for every module:** sentence case, an eyebrow on every section header, every number and answer in HTML text (never baked into an image or hidden behind a tab), one main call to action per screen, and the footer booking card from the global section.

---

## 6. KPIs: what to show when the number isn't in yet

The sheet grades every number A to E. Case studies use a **proof ladder**: always show the highest rung you have, and never skip the labels.

| Rung | What it is | Examples from the shortlist | How to show it |
|---|---|---|---|
| 1. **Business outcome** (client approved) | The metric we agreed, moved | VORO agent sign-ups 4.0% to 5.4% (4-week homepage A/B test, about 600K visitors per variant); AgentSelect +20 to 30% lead generation after launch | Hero chip and Results. Always "what, baseline, period, method". Say the VORO number comes from the homepage test. |
| 2. **Product behavior** (client data) | Completion, activation, time on task | Profit First onboarding and bank-link rate; HighMatch assessment completion; InsuranceMarket quote-start rate | Results, before and after bars with absolute rates beside any lift |
| 3. **Delivery proof** (our records, grade B) | What we shipped, how fast, how much | Profit First 25+ iOS releases; FWD 15 prototypes, ≈665 screens, 8 markets; audits to a prioritized roadmap in about 3 days; Fortes 3 school sites on one design system; Express Scripts Canada 4 MVPs in 3 years; Qwary 4 years, 3 website generations, 1 design system | Hero chips when rung 1 and 2 are pending. Countable and ours, so no client approval is needed (double-check the count). |
| 4. **Client scale** (public, grade A, context only) | How big the thing is we designed for | Burn Boot Camp 375+ locations; Dubai FinTech Summit 9,000+ participants from 120 countries; FWD 40M customers; Xenia 15,000 locations | "The scale we designed for": smaller, Steel outline, never in the Results block, never "we drove". |
| 5. **Third-party proof** | Quotes, awards, press, ratings with real samples | Qwary "UXTeam has been our design team from day one"; ARInspect acquired by Tyler Technologies (context, not our result) | Voice module. Ratings only with a meaningful sample (no 2-rating or 6-rating app scores). |

**Do not publish** (from the sheet's Exec Review): the 4.0% to 5.4% card on 3motionAI, the FWD 19 versus 17 count until reconciled, placeholder numbers inside our designs, tiny-sample store ratings, conflicting revenue estimates and any "save up to X%" claim.

**The KPI call.** For every Flagship and Standard, run the 20-minute KPI and approval call the sheet lists as the first step. Ask:

1. What did you want this work to change, in one metric?
2. What was it before we started, and over what period?
3. What is it now, over a comparable period? How was it measured, and how big was the sample?
4. What else changed at the same time (pricing, ads, team)? We will say so.
5. Can we name you, show the screens and use the number? Any wording you need?
6. Would you give us one sentence on what it was like to work with us? (Quote, then ask for a short video if they're keen.)

Ask while the engagement is warm (Profit First, Qwary, Burn Boot Camp are ongoing).

---

## 7. Interactive modules: when and how

Interactivity is a tool for explaining, used once or twice per story. Choose from this set so they can be built once and reused.

| Module | Use it when | Best for | Static fallback |
|---|---|---|---|
| **Before and after slider** | There's a clear old and new state of the same screen | InsuranceMarket landing page, MeStores homepage, Nafis portal, HighMatch assessment, Qwary site generations | Side-by-side pair with captions |
| **Finding hotspots** | The diagnosis is the story | UX Audit portfolio, Urban Arts, InsuranceMarket, Cupshe | Numbered list beside the annotated image |
| **Device tabs** (web, app, tablet) | One product spans surfaces | Profit First, VORO, HemNxt, Southwest Funding, ARInspect | Stacked images |
| **Flow loop** (short muted video or prototype embed) | The value is in motion or a flow | FWD Next Gen-er digital human, Burn Boot Camp booking, ScopeGenX image compare, 3motionAI motion analysis | Poster frame plus 3 key frames |
| **Process timeline scrubber** | Multi-phase or multi-year engagement | Qwary (4 years), VORO (3 years), Express Scripts Canada (4 MVPs), Profit First (audit to QA) | Hairline timeline, all steps visible |
| **Design system explorer** | The system is a deliverable | Fortes, Qwary, HemNxt, DialShree, Health-e UI kit | Specimen image |
| **Concept carousel** | A set of parallel concepts | FWD innovation lab (7 concepts), Trescon event portfolio | Grid of equal cards |
| **Count-up numbers** | The Results module | Every story with numbers | Static numbers (always under reduced motion) |

**Rules:** keyboard and tap equivalents for every hover; `prefers-reduced-motion` respected; text answers stay in the HTML and are never only inside a tab or slider; video is muted, captioned, under 15 seconds and never autoplays with sound; each module has a static fallback that still tells the story. On mobile, sliders become a tap toggle and tabs become a stack.

---

## 8. Visuals, graphics and lifestyle images

**The visual mix for a Flagship:** about 40% product UI (mockups and full screens), 20% process artifacts (audit pages, journey maps, wireframes, workshop photos), 20% lifestyle and context photography, 20% data graphics (KPI strip, KPI tree, timeline).

**Product UI**
- Real screens, shown large: at least half the content width, full width for hero moments.
- One device and mockup set across all stories (same phone, laptop and browser frames, same angle family, soft shadows only on device mockups).
- Each client gets a **brand band** (their gradient or color, as in the homepage outcome card). It's the only place client brand color appears.
- Annotate with numbered markers in the G4 accent, captions in Manrope, never arrows drawn by hand.

**Lifestyle and context photography**
- Show the product's real world: a small-business owner doing their numbers (Profit First), a class in full swing (Burn Boot Camp, Chuze), delegates in the hall (Trescon, Dubai FinTech Summit), students and campus life (Fortes), a pharmacist at the counter (CompareMedsRx, Express Scripts Canada), an inspector in the field (ARInspect).
- Source in this order: client press kits and event photography (ask on the KPI call), our own workshop and team photos, then licensed stock graded to match. Never AI-generated imagery (LLM.md 8.6).
- One crop, one radius, one color grade per story. People should look like customers, not models.
- Start photographing our own process from today: workshops, whiteboards, reviews. It's the proof Clearleft and ustwo use best.

**Data graphics**
- Built from the house families in [GRAPHICS.md](GRAPHICS.md): hairlines, Navy 1.5 strokes, one G4 accent. SVG only.
- KPI tree (business metric to design levers), timeline, before and after bars, funnel. Anything illustrative is labeled "Illustrative".

**Confidential work (NDA, white label, partner-sourced)**
- Anonymize by sector and scale ("a national pharmacy-benefit provider in Canada"), as Clearleft does with "a large financial institution".
- Show the method, artifacts and blurred or redrawn UI, not real screens. Partner-sourced work needs the partner's approval too (Atomic North, Squaircle, DXFactor, SLAPS, Trescon, NeuraMonks, Aakash Informatics, Copilot Innovation).

---

## 9. Writing the story

**Headline formulas** (pick one, 12 words or fewer, sentence case):
- Outcome: "Agent sign-ups up from 4.0% to 5.4% after a homepage rebuild"
- Decision: "One app, one method: turning Profit First into a daily habit"
- Scale: "Fifteen insurance concepts across eight Asian markets in [confirm period]"

**Chapter titles are decisions, not labels.**

| Not this | This |
|---|---|
| The challenges | Traffic grew, quotes didn't |
| What UXTeam did | We cut the quote form from [confirm] fields to [confirm] |
| The outcome | Quote starts rose, and here's how we measured it |
| Design system | One system so three school sites could ship together |

**Voice** (BRAND-GUIDE section 7): a senior colleague telling the truth plainly. Short sentences, "we" for the team, "you" for the reader. Numbers and names over adjectives. No hype words (unlock, leverage, seamless, world-class, cutting-edge). No em dashes. American spelling. Main CTA "Book a Discovery Call".

**The skim test.** Before publishing, read only the H1, the at-a-glance strip, the chapter titles, the captions and the numbers. If that doesn't tell the story, rewrite the titles.

**Word budget for a Standard (≈600):** hero 30, tension 60, findings 100, three decisions 3 × 70, process 60, craft captions 40, results 60, quote 40.

---

## 10. Story types by project

Each project type gets a default angle, proof and interactive module. Use these as the starting point, then adjust per project.

| Story type | Shortlist projects | Lead with | Proof to chase | Hero visual | Interactive | Lifestyle subject | Reference on the board |
|---|---|---|---|---|---|---|---|
| **A. Product transformation** (website plus app, end to end) | Profit First App, VORO, Qwary, 3motionAI, AgentSelect, InvestmentMarket.ae, HemNxt, Southwest Funding, Chuze Fitness | The business metric, or the decision that reframed the product | Activation, onboarding, sign-up or lead rate; releases shipped | Website and app together on the brand band | Device tabs; process timeline | Real customers using it at work or home | Metalab Robinhood, Work & Co Hippo, Huge CoinTracker, ustwo iShares |
| **B. Workflow redesign** (B2B SaaS and web apps) | HighMatch, Xenia, DialShree, Express Scripts Canada, SageGlass, ARInspect, EZ Cards, My Traffic Tickets, Fastfrate | The workflow pain, then the decision | Completion rate, time on task, training time, error rate | The core screen, large, annotated | Before and after slider; flow loop | Frontline users (agents, inspectors, admins) | Eleken Zaplify, Lazarev Accern Rhea, ustwo Dojo |
| **C. Consumer app experience** | Burn Boot Camp, CompareMedsRx, Health-e, ScopeGenX, Rezlive, Nobel Biocare | The moment that matters to the user | Booking or task completion, rating trend with real sample, retention | Phone in hand, in context | Flow loop | People in the moment (class, pharmacy, lab) | ustwo Peloton, ustwo The Body Coach, IDEO Teal Health |
| **D. Audit to roadmap** (UX audit and CRO) | UX Audit portfolio (Napco, Ibersol, HealthNote, Asianxt, Muscat Duty Free), InsuranceMarket.ae, MeStores, Nafis, Urban Arts | What was costing them, found fast | Issues found, prioritized and fixed; about 3 days to a roadmap; quote-start or conversion after fixes | An annotated page of the audit report | Finding hotspots; before and after | Our team in review, the client's customers | Clearleft University of Manchester, Speero Dr. Squatch |
| **E. Innovation lab** (concept prototypes) | FWD innovation lab plus Next Gen-er, #IYKYK, Life Coach, Pocket Pal, Financially Broke, claims dashboard, WithU | The question each concept answered | Prototypes, screens and markets; which reached pilot | A grid of the concepts on one band | Concept carousel; prototype loop | Customers in each market | IDEO Teal Health, Clearleft (anonymized) |
| **F. Launch and system** (websites, multi-site systems, ecommerce) | Fortes Education, Cupshe, JK Cement, KGK Group, Amnex, BlueGenAI, CampFFF | The launch, and the system behind it | Sites shipped on one system, templates, leads or enquiries, conversion | Full-page site on desktop and phone | Design system explorer; scroll preview | The audience (students, shoppers, buyers) | Clay Tipalti, Clearleft UAL design system |
| **G. Event brand and launch** | Trescon event portfolio, Dubai FinTech Summit 2026, DFFW, Reg3 Forum, CampFFF | The scale of the event and the speed of the launch | Sites shipped per year, turnaround per launch (ours); attendance as context only | Brand and site together, with event photography | Concept carousel across events | Delegates, stages, the city | Fantasy Art Basel (view live) |
| **H. Partnership** (long-term, white label) | RBBi partner, Qwary (4 years), Atomic North group, Express Scripts Canada via Atomic North | What the partner could do that they couldn't before | Capacity, turnaround, review rounds, years together | The body of work as a wall of projects | Process timeline | The two teams working together | Clearleft SaaS partnership, ustwo Dojo |

---

## 11. Every shortlisted project, mapped

Format follows section 5. "Lead proof now" is the best number we can show today (grade A or B from the sheet); anything else is pending the KPI call. Group stories bundle related projects into one Flagship with Snapshot cards inside.

| # | Project | Story type | Format | Lead proof now | Interactive | Approval to clear |
|---|---|---|---|---|---|---|
| 1 | Profit First App | A | Flagship | 25+ iOS releases (after sign-off); audit to QA, website plus app in one team | Device tabs; timeline | Approved; book KPI call, ask for testimonial |
| 2 | Burn Boot Camp | C | Standard | Redesign for a 375+ location franchise (context) | Flow loop of booking | Via DXFactor: verify |
| 3 | UX Audit portfolio | D | Standard (group) | Prioritized roadmap in about 3 days; 152 screens across 4 waves | Finding hotspots | Per client; anonymize if needed |
| 4 | Qwary (+ Qwary Station, Vimbeat) | A / H | Flagship | 4 years, 3 website generations, 1 product, 1 design system; published quote | Timeline; before and after across site generations | KPI call for demo or trial rate |
| 5 | InsuranceMarket.ae | D | Flagship (Alfred Holdings group) | Audit to redesigned car-insurance journey; 30,000+ reviews (context) | Before and after; hotspots | Quote-start rate |
| 6 | VORO | A | Flagship | Agent sign-ups 4.0% to 5.4% (homepage A/B test); brand to product in one engagement | Device tabs; timeline | Approved per brand guide; confirm attribution wording |
| 7 | Cupshe | F | Standard | Full ecommerce redesign: audit, IA, design system | Before and after | Via SLAPS |
| 8 | Health-e | C | Snapshot | 322 mobile screens; ABHA linking flow | Flow loop | Client approval |
| 9 | InvestmentMarket.ae | A | Standard (inside Alfred Holdings group) | App and website designed before launch | Device tabs | Client approval |
| 10 | FWD Singapore 'Next Gen-er' | E | Standard (inside FWD group) | 99 desktop screens | Prototype loop | FWD written approval or anonymize |
| 11 | Trescon event portfolio | G | Flagship (group) | Event sites shipped per year (count it); 10,000+ delegates (context) | Concept carousel | Client approval |
| 12 | HighMatch (COMPASS) | B | Standard | Assessment redesigned for any device; 19 component variants | Before and after | Completion rate before and after |
| 13 | Express Scripts Canada portal | B / H | Standard (anonymized by default) | 4 MVP releases in 3 years | Timeline | Atomic North and client in writing; keep to UX facts |
| 14 | 3motionAI | A | Standard (on hold) | 210 data points tracked in real time (public) | Flow loop | Not approved: no name, screens or figures until written approval |
| 15 | AgentSelect | A / D | Standard | +20 to 30% lead generation after launch | Before and after | Add timeframe |
| 16 | FWD innovation lab (umbrella) | E | Flagship (group) | 15 prototypes, ≈665 screens, 8 markets plus group office | Concept carousel | Written approval or "a pan-Asian insurer" |
| 17 | Dubai FinTech Summit 2026 | G | Standard (inside Trescon group) | Brand and site for the 2026 edition; 9,000+ participants (context) | Concept carousel | Via Trescon |
| 18 | SageGlass (Saint-Gobain) | B | Standard | 43 screens, 93-component library, 3 admin roles | Device tabs | Source to verify |
| 19 | ARInspect | B | Standard | 47 feature-flow pages; acquired by Tyler Technologies (context) | Device tabs | Client approval |
| 20 | CompareMedsRx | C | Standard | 59 screens, discovery to launch | Flow loop | Via DXFactor; then-vs-now users to confirm |
| 21 | Urban Arts | D | Snapshot (inside audit portfolio) | Count the issues in our audit deck | Finding hotspots | Via Copilot Innovation |
| 22 | HemNxt | A | Standard | 91+ screens, web plus mobile plus design system; v1.0.0 to v1.0.8 in about 3 months | Device tabs; system explorer | Squaircle approval |
| 23 | ScopeGenX | C | Standard | 349 screens, 78 templates | Flow loop | Client approval |
| 24 | CampFFF 2026 | G / F | Snapshot | Design and build, 3 visual rounds | Scroll preview | Via SLAPS |
| 25 | Fortes Education | F | Standard | 3 school sites on one design system; 53 templates | System explorer | Client approval |
| 26 | FWD Singapore '#IYKYK' | E | Snapshot (inside FWD) | 45 landscape screens | Prototype loop | As FWD |
| 27 | Xenia | B | Standard | Core workflow redesign for a platform in 15,000 locations (context) | Before and after | Client approval |
| 28 | Nafis (UAE gov) | D | Standard | Audit and redesign on the federal design system; 52 help templates | Before and after | Via NeuraMonks |
| 29 | Amnex | F | Snapshot | 27-page corporate site | Scroll preview | Client approval |
| 30 | FWD Japan 'Life Coach' | E | Snapshot (inside FWD) | 40 screens | Prototype loop | As FWD |
| 31 | RBBi partner work | H | Standard (white label, confidential) | Number of end-client projects delivered (count it) | Concept carousel | White label stays confidential by default |
| 32 | JK Cement / JK Foundry | F | Snapshot | Design plus Webflow build | Scroll preview | Via Atomic North |
| 33 | Fastfrate / Atomic North group | H / F | Standard (group) | 3 company sites plus 1 freight web app for one group | Device tabs | Atomic North |
| 34 | FWD 'Pocket Pal' | E | Snapshot (inside FWD) | 56 screens | Prototype loop | As FWD |
| 35 | My Traffic Tickets | B | Snapshot | 2 versions, driver and company apps | Device tabs | Client approval |
| 36 | FWD Cambodia 'Financially Broke' | E | Snapshot (inside FWD) | 64 screens | Prototype loop | As FWD |
| 37 | Southwest Funding | A | Snapshot | 3 surfaces on one system (borrower, loan officer, branch) | Device tabs | Via Aakash Informatics; polish UI first |
| 38 | MeStores | D | Snapshot (inside audit portfolio) | 19-slide homepage redesign report | Before and after | Partner to verify; polish UI first |
| 39 | FWD Indonesia claims dashboard | E | Snapshot (inside FWD) | 18 desktop screens | Prototype loop | As FWD |
| 40 | FWD Malaysia 'WithU' | E | Snapshot (inside FWD) | 37 desktop screens | Prototype loop | As FWD |
| 41 | DFFW | G | Snapshot (inside Trescon) | Brand and site for the first edition | Concept carousel | Fix the 1,000 versus 850 speakers mismatch first |
| 42 | Rezlive | C | Snapshot | 105 screens, 3 login methods | Flow loop | Partner to verify |
| 43 | KGK Group | F | Snapshot | 113 screens, design plus build | Scroll preview | Partner to verify |
| 44 | BlueGenAI | F | Snapshot | Launch website, 3 homepage iterations | Scroll preview | Client approval (domain now veylo.com) |
| 45 | Reg3 Forum | G | Snapshot (inside Trescon) | Brand and website | Concept carousel | Domain now redirects: check before showing |
| 46 | Chuze Fitness | C / A | Standard | 242 screens, 4 membership tiers, cancel flow | Flow loop | Via DXFactor |
| 47 | DialShree (Elision) | B | Standard | Agent and admin consoles on one design system | Before and after | Existing success story: rebuild in the new format |
| 48 | EZ Cards | B | Snapshot | 66 frames, 60 components | Device tabs | Client approval |
| 49 | Nobel Biocare | C | Snapshot | 56 mobile frames | Flow loop | Squaircle approval |

**The six Flagships, in order:** Profit First App, VORO, Qwary, FWD innovation lab, InsuranceMarket.ae (with InvestmentMarket.ae), Trescon events (with Dubai FinTech Summit, DFFW, Reg3). Together they cover fintech, proptech, SaaS, insurtech and events across the USA, UAE and Asia.

---

## 12. Dos and don'ts

**Do**
- Put the outcome or the decision in the H1, and the metric we agreed in the first screen.
- Title every chapter as a decision or a reader's question.
- Show the before state. Judgment is only visible against what was there.
- Keep a visual every 120 words, and make one of them a real person.
- Label every number: what, baseline, period, method.
- Keep client scale in its own quiet block called "The scale we designed for".
- Use one interactive module where it explains something, with a static fallback.
- End with one short quote, two related stories and Book a Discovery Call.
- Anonymize by sector and scale when approval is uncertain. A good anonymous story beats a risky named one.
- Run the skim test and the creative review (`skills/uxteam-creative-review`) before publishing.

**Don't**
- Don't open with "About UXTeam" or "About the client". The at-a-glance strip covers it.
- Don't write outcome bullets with no numbers ("Improved consistency").
- Don't credit a client's funding, valuation, acquisition or attendance to our design.
- Don't show 20 screens in a row. Group them in tabs, a slider or a carousel.
- Don't use a six-question Q&A. One quote, 40 words or fewer.
- Don't hide answers in tabs or images. Text stays in the HTML.
- Don't publish anything marked [confirm], a duplicated number, or a rating with a tiny sample.
- Don't use stock photos that pretend to be the client, or AI-generated imagery.
- Don't add motion or interaction for decoration.
- Don't publish partner-sourced or white label work without written approval.

---

## 13. Production workflow

1. **Pick and group.** Take the next project from section 11. Check its approval column first.
2. **KPI and approval call** (20 minutes, questions in section 6). Get the quote and any client photography in the same call.
3. **Find the decision trail.** From the Figma files and the team, write the tension, three to five findings and three decisions in one page. If you can't name three decisions, it's a Snapshot.
4. **Choose modules and the interactive.** Use the story type defaults in section 10.
5. **Collect assets:** before screens, final UI, process artifacts, one team or workshop photo, lifestyle images, the client's brand color for the band.
6. **Write to the word budget** (section 9), then the skim test.
7. **Design and build.** Build pages from the repo: new case study sections become partials and a new CSS PART, written the developers' way (CSS-GUIDE section 5, LLM.md non-negotiables). Client screenshots go in as labeled placeholders until the team adds the approved images.
8. **Review.** Creative review skill, claims check against BRAND-GUIDE section 10, client sign-off on names, screens and numbers.
9. **Publish and connect.** Add to the listing with its outcome on the card, link it from the matching service and industry pages, and use the hero numbers on LinkedIn and in decks with identical wording.
10. **Measure the case study itself.** Scroll depth to Results, clicks on Book a Discovery Call, case study to booking rate, and which hero framing (outcome or decision) earns more scroll. Review quarterly.

---

## 14. Sources

Agency case studies reviewed (8 Dec 2026):

- Huge, [CoinTracker](https://www.hugeinc.com/case-study/cointracker)
- Work & Co, [Hippo](https://www.work.co/clients/hippo/)
- Metalab, [Robinhood](https://www.metalab.com/work/robinhood)
- ustwo, [The Body Coach](https://ustwo.com/work/the-body-coach/), [Peloton](https://ustwo.com/work/peloton/), [iShares](https://ustwo.com/work/ishares/), [Dojo](https://ustwo.com/work/dojo/), [UN OCHA](https://ustwo.com/work/un-ocha/)
- IDEO, [Teal Health](https://www.ideo.com/case-study/teal-health)
- Clearleft, [UAL design system](https://clearleft.com/work/ual-design-system), [SaaS partnership](https://clearleft.com/work/forming-a-strategic-design-partnership-for-an-saas-product), [University of Manchester research](https://clearleft.com/work/university-of-manchester-open-day-research), [A large financial institution](https://clearleft.com/work/large-financial-institution)
- Clay, [Tipalti](https://clay.global/work/tipalti)
- Eleken, [Zaplify](https://www.eleken.co/cases/zaplify)
- Lazarev, [Accern Rhea](https://www.lazarev.agency/cases/accern-rhea)
- Speero, [Dr. Squatch](https://speero.com/case-studies/from-2-to-5-tests-a-month-and-outsourced-validation)
- View live (images were blocked in capture): frog, [Bupa health insurance](https://www.frog.co/work/designing-the-future-of-health-insurance); Fantasy, [Art Basel](https://fantasy.co/work/art-basel), [Harrods](https://fantasy.co/work/harrods), [Priceline Penny](https://fantasy.co/work/priceline-penny); Instrument, [Mercury](https://www.instrument.com/work/mercury)

Internal: *UXTeam Case Study Pipeline* sheet (Shortlist, KPI Bank and Exec Review tabs, updated 7 Dec 2026), [BRAND-GUIDE.md](BRAND-GUIDE.md), [LLM.md](../LLM.md), `reference/pages/`.
