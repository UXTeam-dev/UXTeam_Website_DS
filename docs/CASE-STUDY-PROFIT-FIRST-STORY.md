# Profit First case study: story and content wireframe (v6)

> **Dec 22, 2026:** the Final frame (298:1690) now explains the product before the problem, in a new section "How Profit First works" (537:2): the formula, the five accounts and their split, three steps, where the app comes in and what activation means. Every chart also carries a title and a how-to-read line. See rules 11 and 12 in [CASE-STUDY-REFERENCE.md](CASE-STUDY-REFERENCE.md).

Written 9 Dec 2026 with the `uxteam-page-strategy` skill, before any design. The Figma wireframe of this plan is on page "Profit First · content wireframe v6" in the Case Studies file. Facts come from the project source `knowledge/profit-first-case-study-source.md` (compiled 9 Dec 2026 from the project files, the discovery call and the working sessions) and the coded page `src/pages/case-study-profit-first.html` (early results from the PostHog check in the client's Figma, App Audit 353:2). Lines the source marks **[Internal]** are never published. `[confirm …]` placeholders stay visible.

**Why a new story.** Versions 4 and 5 opened on the bank connection drop-off. That is one finding from the audit, so leading with it made the story feel narrow and jumped into detail before the reader knew who the client was or what they wanted. The new arc starts wide and narrows: the result, the client and their goal, what we found, what we decided, how it looks, what changed.

```
Page: Profit First App case study     Reader: a product or growth leader at a B2B SaaS or fintech company whose signups don't turn into active customers
Job: prove UXTeam diagnoses an activation problem, designs the fix across website and app, and measures it honestly
Main action: Book a Discovery Call
Pillars: Outcomes (the metric agreed first), Experience (senior judgment, shown as decisions)
Proof: 4x activation (7.7% to 30%), 2.4x core task completion, −71% onboarding time, −68% bank connection failures, the audit findings, the discovery call quote. All early, about eight weeks after the 16 Oct 2026 app launch, small samples, [confirm client sign-off to publish these figures]
```

**Beliefs to earn**
1. They started from our business goal, not from screens.
2. Their calls came from evidence about real behavior.
3. They can carry one idea across a website, a web app and a mobile app, at a high level of craft.
4. They report results honestly, including what is early or small.

**Objections to answer**
1. "These are early numbers." Answered in the results: eight weeks, small samples, read as direction.
2. "Did they just make it look better?" Answered by the decision trail: each chapter is a call with its reason.
3. "Is this like my product?" Answered in the project overview's tag row (industry, services, result, stage).

## The story in one line per section (the skim test)

1. Profit First App's activation rate went up 4x after we rebuilt the website and the app around one moment.
2. Who they are, what they wanted, what we did, and the two outcomes that matter most.
3. (Photo) The small business owners this is for.
4. Every week the book sent readers to the website; few ever reached the key feature. 86% of cancellations were free trials that ended before owners connected a bank.
5. What we delivered: an audit, a new website, about 400 app screens and one design system, in the order a reader meets the product.
6. Three decisions that moved activation: sell the method, design for one goal, activation, answer "Is the Profit First method working?" on the home screen.
7. What owners see now: income split, profit and debt.
8. A design system that scales without breaking: one system for the whole product, consistent, scalable, and safe for AI to work on.
9. Early results, eight weeks after launch, with every baseline.
10. In their words.

## Plan

| # | Section | Weight (score) | Treatment | Repo file or new | Belief or objection it serves |
|---|---|---|---|---|---|
| 1 | Hero: the result | High (hero) | Title and sub, ending on a large image or video of the website and app together. No number chips | `case-study-profit-first.html` hero + showcase (PART W) | Opens with the point |
| 2 | Project overview | Medium (5: 1, 1, 2, 1) | Tag row on a grey band, then a white card: About the project (heading left, three paragraphs right, the brief quote bottom left) and two large outcome cards. Modeled on the user's reference (9 Dec) | Replaces the `uxt-cs-fact` strip and the tension section; new markup needs a PART W addition | Belief 1, objection 3 |
| 3 | Owners at work | Low (2: 0, 1, 0, 1) | One full-bleed licensed lifestyle photo, no text | New, PART W addition (image band) | Belief 3, people |
| 4 | What we found | High (6: 2, 2, 1, 1) | Minimal: three numbers along the journey (the book, the website, the app), then one sentence for the turn | Existing found section, rewritten as a journey | Belief 2 |
| 5 | What we delivered | Medium (5: 1, 1, 2, 1) | 2×2 grid of four deliverables, each with a large screenshot (576×420) and one line: audit, website, web and mobile apps, design system. Deliverables only, no decision language | `src/partials/sections/process.html` (PART C), with screenshots at the user's request | Belief 3, objection 2 |
| 6 | Three decisions | High (7: 2, 1, 2, 2) | Each decision: a title, then Before → After → Measured by in three columns, then one wide, short strip (1200×400) of the screen it produced | Existing decisions section, reworked | Beliefs 2 and 3, objection 2 |
| 7 | Inside the product | Medium (4: 2, 1, 0, 1) | Three screens as tabs (income split, profit, debt), one line each | Existing tour section (tabs) | Belief 3 |
| 8 | Design system | Medium (5: 1, 1, 2, 1) | Screenshots, no numbers: one big shot of the system across all three surfaces, two half-width shots (components, tokens), three shots for consistent, scalable and safe with AI, then one line on the AI rules | New section, PART W addition | Belief 3 |
| 9 | Results | High (7: 1, 2, 2, 2) | Caveat beside the heading, four numbers with baselines, one source line. No table | Existing status and results section | Belief 4, objection 1 |
| 10 | In their words | Low (3: 0, 1, 1, 1) | Quote block with the client's photo | Existing voice section | Belief 4 |
| 11 | Book a Discovery Call | n/a | Global booking card, right after the results and the quote | `footer-global.html` | Main action |

Three High sections after the hero (4, 6, 9): what we found, the decisions, results. The photo band (3) breaks the two text sections at the top; the deliverables (5) sit before the decisions; the product tour and the design system (7, 8) sit before the results. Bands alternate: What we found and the decisions on Mist, the rest on White.

### Reference check (9 Dec 2026)

Measured on the wireframe against the playbook (sections 2 and 5) and CASE-STUDY-STYLES.md.

| Measure | References | Before this pass | Now |
|---|---|---|---|
| Body words | Best 450 to 900; Flagship 800 to 1,000 | ≈926 | ≈872 |
| Visuals | 10 to 15 for 500 to 900 words; Flagship 12 to 16 | 12 (plus booking) | 17 (plus booking) |
| Media share of the page | Lazarev ≈53%, ustwo 43 to 65%, frog ≈30%, Clearleft ≈14% | ≈32% | ≈43% |
| Longest run of text with no visual | About 120 words | ≈253 (overview and What we found), 175 (decisions), 184 (results and quote) | ≈155 (the overview card, which has two outcome cards) |
| Number treatments | One or two per page (Huge, Work & Co outcome strips) | Four: outcome cards, journey numbers, results numbers, results table | Three: outcome cards, journey numbers, results numbers |
| Real people | ustwo, IDEO: people beside the product | None | Owners photo band, client photo on the quote |

What changed and why:
- **Too much formatting:** yes, in two places. Results stacked four numbers, a before and after table, live and fixed rows, a caveat and a source (30 text items, seven text styles), so the table and the live and fixed rows are cut. The decisions had two arrows per row; the second (After → Measured by) wasn't a sequence, so it's gone.
- **More images:** yes. The decisions were 175 words with no screen (Clay and Metalab pair every decision with one large visual), so each now ends on one wide, short strip of the screen it produced; it's a close-up, unlike the deliverables' 2×2 overview shots. The top of the page ran about 250 words with no visual, so a full-bleed owners photo now sits between the overview and What we found. The quote gets the client's photo (playbook section 6).
- **Kept as is:** the overview (the user's reference), What we found (minimal on request), the deliverables and the design system (just reworked on request).
- **Still worth watching in design:** the design system section (≈2,150px) is close in size to the decisions (≈2,580px), which are the heart of the story. If it reads too long, cut the two half-width shots first.

## Visual designs (v7, 9 Dec 2026)

Two designs of this exact flow and copy, on Figma page "Profit First · 2 designs v7" (180:2). Both use the file's `UXTeam/…` text and paint styles, the real Profit First screens, the licensed bakery photo, and the global booking card and footer.

- **Design A · Light showcase (180:3).** Calm and product first. White and grey bands, screens on soft pastel plates, white cards for the overview and the results, left aligned on one grid. About 15,300px. Risk: eight pastel plates in a row can feel samey; vary the plate moods or drop one if it does.
- **Design B · Bold contrast (183:197).** Dark bands for the hero, What we found, Inside the product and Results; huge Besley numbers; a centered hero with screens bleeding off the fold; the deliverables as a bento of deep plates with text inside; full-bleed strips under each decision. About 15,800px. Risk: decision 03's indigo strip runs straight into the dark product section; add a white gap or make that strip light.
- **Shared placeholders:** the client photo and quote, company stage, and client sign-off on every figure.
- **The user's working copy, 181:125** (Design A, edited by the user: staggered decisions, "A brand that scales without breaking"). What we found there has a two-panel funnel under the three numbers: website as a share of sessions (100%, 55.4%, 5.5%, 0.3%) and app as a share of new accounts (100%, about 13%, 8%, about 2%). Source: the audit section of `knowledge/profit-first-case-study-source.md` (GA4 and product analytics, February to May 2026).
- **v8, 190:2** (copy of 181:125, the user's edits kept). The horizontal funnel was rejected ("looks bad"), so What we found uses vertical bars like the user's reference: where 1,310 new accounts went (100, 60, 13, 8, 2%), grey bars with the bank step in navy and a callout "13% · 170 of 1,310". What we delivered is four chapters in reading order, each a rule, label, title, paragraph and facts on the right, then a plate:
  - 01 Audit: 66 issues (34 universal, 17 web, 15 mobile), 875 tickets, 15 book mechanics; heatmap, issue register, the book vs the app.
  - 02 Website: before and after plates, then four new homepage sections (method, formula, calculator, free plan up front).
  - 03 App: about 400 screens, 20 modules, 15 to 4 onboarding steps; web home and three phones, module chips.
  - 04 Gamification: the 8 segment score ring, momentum and overall score, seven stage medals (wood to diamond), the Master seal that can be lost; stages, badge vault and badge earned screens. Medals are labeled Stage 1 to 7 until the image to material mapping is confirmed.
  - Design system follows directly. Results adds a slope chart (task completion 27 to 65%, activation 7.7 to 30%, mobile bank connection 2.4 to 15%, activation in navy) and a 30% activation ring (16 of 53).
- **v9, 195:2** ("Keep it simple. Not too much stuff together."). Rule: one visual and at most two facts per block. Audit: heatmap and issue register, 66 issues and 875 tickets. Website: before and after only. App: one plate of web and mobile screens, 20 modules and 15 to 4 steps. Gamification: the medal row only, 7 medals and 1 Master seal. Results: the slope chart beside two numbers (−71% onboarding time, −68% failed bank connections); the 4x and 2.4x cards and the ring are cut as repeats. Then, per the user: What we found is one funnel from the book to activation (book 2,000 a week; website 100% to 0.3% of sessions; app 100% to 8% of new accounts, each stage on its own base). The audit chapter holds the detailed website and app charts. The website chapter shows activation 7.7% to 30% as a dumbbell; the app chapter shows the slope chart and the two time and error numbers. Results is the four cards again, as a summary. After review the found funnel became a plain tapered funnel of four labeled bands (2,000 books a week, about 2,500 visits, 7 reached the app, 8% of new accounts used the key feature), with the turn line as plain text and nothing else; the band widths tell the drop-off story and are not to scale. That was rejected ("keep the numbers at one scale"), so the funnel is now three to-scale bars on one base, the 1,310 new accounts (100%, 13%, 8%). The book is in the lead line because the source says almost all growth was organic from the book; the website numbers live in the audit card. Audit chapter: slide cards (website heatmap, homepage review), then the two chart cards, then slide cards (book vs app gap, onboarding heuristics). Avoid slides with internal numbers (for example Key Numbers at a Glance) or competitor traffic. What we found, final framing from the user: lead generation was not the problem (the book sends people to the website); the website failed to convert them, the app failed to onboard most, and those who onboarded dropped off early. Headline "Getting people in was never the problem. Keeping them was." Four cards, no funnel: 2,000 books a week (working), 5.5% of homepage visits clicked through to sign up, 87% of new accounts never connected a bank, 2% still active at 90 days. Then shown as a chart: the book line as a lead-in tagged "Lead generation worked", and a 100% stacked bar per break (made it through in navy, lost in peach) on one 0 to 100% scale, each row naming its base.
- **v9 as a story, 195:2.** Per the user, the What we delivered section is gone and the work runs as its own minimal sections in order: website audit, app audit, Three decisions (what we changed), the website, web and mobile apps, gamification. The audit sections show big visuals only (scroll heatmap, positioning, top clicks, user paths; company stages, old mobile dashboard, cohort retention, old onboarding), with no slide images and no explanation. The design sections keep a title, one or two facts and one visual, with paragraphs cut. What we found is now a horizontal funnel: the book (2,000 a week), then the website on its own base (100% of visits to 5.5% who signed up), then the app on new accounts (100% to 13% who connected a bank to 2% still active at 90 days), drawn to scale within each group. Section backgrounds alternate white and grey.

## Content brief

### 1. Hero
- **Eyebrow:** Success story · Fintech
- **H1:** How UXTeam helped Profit First App 4x activation rates
- **Sub:** A website and platform UX overhaul, built on an audit of real behavior and designed around one moment: a new owner's first income split.
- **Visual:** a large image or video of the new website and the app home together, whole screens, nothing cropped. The hero ends here; the numbers move to the overview.

### 2. Project overview (after the hero image or video)
Modeled on the user's reference of 9 Dec 2026: a tag row, then one card with About the project and two large outcome cards.
- **Tag row (four columns, small caps label, tags below):**
  - Industry: Fintech · Small business
  - Services: UX audit · Web and marketing design · Product and app design · Design systems · Conversion optimization (service names from the brand guide)
  - Result: Activation · Onboarding
  - Stage: [confirm company stage]
  - Each tag links to its service or industry page with an arrow, once those pages exist. Until then, tags without arrows.
- **Card, left:** heading "About the project". The brief quote was removed by the user (9 Dec); the card keeps the heading only.
- Removed: the brief quote that sat bottom left ("We need the signups and the cancellations to diverge.", Jason Petro, co-founder). No awards either: this project has none to claim.
- **Card, right (two short paragraphs):**
  1. Profit First App is the official app of Mike Michalowicz's bestselling book Profit First, a cash management method for small business owners. The app was meant to be the next step after the book. For most readers who signed up, it wasn't.
  2. Over six months, we audited the website and the app, redesigned and built the website, designed about 400 screens across the web and mobile apps for Profit First's developers to build, and created the design system behind them.
- **Size:** compact, about 870px at 1440 wide. Heading at Heading 2, body at 18, numbers at Stat/84, card padding 40. The brief quote sits right under the heading.
- **Two outcome cards (number, then a label that credits our work, then where it went from and to):** "4x", Activation rate for new web accounts, after our redesign, Accounts that ran a first income split: from 7.7% to 30%, eight weeks after launch · "−71%", Onboarding time, after we cut setup from 15 steps to four, Median, from 21 minutes to 6 minutes.
- Cut: the at a glance strip and the brief section (folded in here), the photo, the deposit split demo and the formula.

### 3. Owners at work (photo band)
- One full-bleed licensed lifestyle photo of a small business owner at work with the app (for example `pf-life-bakery` or `pf-life-cafe`). No text. No AI-generated imagery.

### 4. What we found (minimal: three numbers, then the turn)
- **Eyebrow:** What we found
- **Heading (two lines):** Every week, the book sent readers to the website. / Few ever reached the key feature.
- **Three steps, left to right with arrows, a number and one line each:**
  1. *The book.* **2,000** copies of the book sold each week, with a QR code to the website.
  2. *The website.* **7 in 2,500** website sessions reached the app.
  3. *The app.* **8%** of app users used the key feature. (User's wording, 9 Dec. The key feature is the income split; the source counts 8% of signups reaching a first allocation.)
- **The turn (one sentence):** 86% of cancellations were free trials that ended before owners connected a bank. That became the moment we designed for.
- **Source line:** website and product analytics (February to May 2026), 875 support tickets. [confirm client sign-off to publish these figures]
- No images and no intro here. The audit artifacts (old homepage, heatmap, funnel) appear in the decisions as the "before". The fuller detail (85% saw only the homepage, the 15 step onboarding with the bank at step 12) is in the decisions and the source.

### 5. What we delivered (four deliverables, big screenshots)
- **Eyebrow:** What we delivered
- **Heading:** Four deliverables, one metric: activation
- **Intro:** We worked in the order a reader meets the product: website first, then the app in batches so Profit First's developers could build as we went.
- **Layout:** a 2×2 grid. Each deliverable has a large screenshot (half the content width, about 576×420) with its label, title and one line below. The user asked for screenshots here (9 Dec), an exception to LLM.md 13.6.
  1. *01 · Discovery and audit · An audit of the book, website and app.* Website and product analytics, 875 support tickets, competitors, and the book read in full. (The audit boards: heatmaps, the issue register and the funnel.)
  2. *02 · Website · A new website, designed and built.* Designed, built and live, with the free plan up front. (The new website, full homepage.)
  3. *03 · Web and mobile apps · About 400 app screens.* Designed in batches, onboarding first, for Profit First's developers to build. (The app on phone and desktop: onboarding, home and income split.)
  4. *04 · Design system · One system for all three surfaces.* The tokens and components behind the website, web app and mobile app. (Tokens and components shared by all three.) Section 7 shows the system in depth.
- Rule: this section says what we made, never why. The why is section 5.

### 6. Three decisions
- **Eyebrow:** Key decisions
- **Heading:** Three decisions that moved activation
- **Layout:** three rows split by rules. Each row: label, decision title, then three columns, Before → After → Measured by (one arrow, between Before and After), then one wide, short strip (1200×400) of the screen it produced. The strip is a close-up of one moment, unlike the deliverables' 2×2 overview shots, so the two sections still read differently (user, 9 Dec: "show decisions in a different way").
- **Strips:** 01 the new homepage story as a strip: the problem, proof, the product, the price. 02 the new onboarding on four phones, from the revenue question to the first income split. 03 the new home on phone and desktop: income to split, the next split date and the score.
  1. *01 · Website · We sold the method, not the author.* We built the homepage on belief before software: prove the method first, then show the product. The page answers a reader's questions in order, the problem, proof, the product, then the price, with the free plan in the hero and one clear way to start. Measured by: visit-to-signup rate.
  2. *02 · App onboarding · We designed for one goal: activation.* Onboarding and every flow after it guide the owner toward one moment, their first allocation. One question shows a personal plan in real dollars, then four steps lead to connecting a bank and running a first income split. Measured by: bank connection rate and activation rate.
  3. *03 · App home · We answered what matters: "Is the Profit First method working?"* Home opens on the income waiting to be split, the date of the next split and the owner's score, all in plain words. At a glance, owners see whether the method is working and what to do next. Measured by: 90-day retention and trial-to-paid rate.

### 7. Inside the product
- **Eyebrow:** Inside the product
- **Heading:** What owners see now
- **Three screens, one line each:** Income split: one screen to split income, with current and target percentages explained where they appear. Profit: the quarterly payout is the reward the book promises, so it gets its own moment, not another form. Debt: paying down debt reads as progress, with a debt-free date to aim for and the next payment day.
- **Visual:** the three web screens as tabs, starting on Income split.

### 8. Design system (consistent, scalable, safe with AI)
- **Eyebrow:** Design system
- **Heading:** A design system that scales without breaking
- **Intro:** We designed one system for the whole product: the website, web app and mobile app. It keeps every screen consistent, grows with new features, and lets AI work on it without breaking what's built.
- **Framing (user, 9 Dec):** we designed the whole system, so never call screens "drifted" or frame this as a cleanup. Screenshots, not numbers.
- **Screenshots (six boxes):**
  1. Full width (1200×560): the system across all three surfaces, the website, web app and mobile app side by side.
  2. Half width (576×380): components, the library shared by all three surfaces.
  3. Half width (576×380): tokens, color and type.
  4. Three columns (384×300), each with a label and one line:
     - *Consistent:* the same components and text styles on every screen, on every surface. (The same card on the website, web app and mobile app.)
     - *Scalable:* shared tokens and components, so a new screen starts from the system. (A new screen built from the system.)
     - *Safe with AI:* AI applies changes at speed, and designers review them before anything built changes. (A screen checked against its saved baseline.)
- **The rules, one line:** How AI works on it safely: exact matches are applied, close matches go to a designer, notes replace forced changes, and every module is checked pixel by pixel against a saved baseline.
- Source: sections 11 and 17 of `knowledge/profit-first-case-study-source.md`. Not published: names of internal reviewers and tooling.

### 9. Results
- **Eyebrow:** Results
- **Heading:** Early results, eight weeks after launch
- **Numbers (4):** 4x activation rate, new web accounts (7.7% to 30%; 7 of 91 from April to June 2026, then 16 of 53) · 2.4x core task completion (27% to 65%) · −71% median onboarding time (21 min to 6 min) · −68% bank connection failures per success (0.73 to 0.23)
- Cut in the reference pass (9 Dec): the before and after table (bank connection rate for new mobile accounts 2.4% to 15%, cancel tickets 334 to self serve, Settings #1 to 8th) and the live and fixed rows. Four numbers carry the section.
- **Note:** Product analytics for the 30 days to 8 December 2026, against the audit's analytics and tickets. Eight weeks and small samples, so read these as direction, not proof. Activation means a new account ran its first income split. [confirm client sign-off to publish these figures]

### 10. In their words
- **Eyebrow:** In their words
- **Quote:** [confirm client quote: 40 words or fewer on working with UXTeam]
- **Name:** [confirm name], [confirm role], Profit First App, with a small round photo. [confirm client photo]

## Words we use

One word per idea, so a reader who never read the book follows every number. Use these in the wireframe, the design and the coded page.

| Say | Meaning | Don't say |
|---|---|---|
| income split, first income split | Splitting a deposit across the five accounts; the app's key action | allocation, first allocation, Allocation Day (app jargon; say "split date") |
| activation, activation rate | A new account running its first income split; the share that does. Defined once in the results caveat and in the 4x card | activation without the definition |
| owners | Small business owners using the app | users, customers (exception: "app users" in the What we found stat, the user's wording) |
| readers | People who bought the book, before they sign up | leads, visitors (except for website analytics) |
| new accounts, new web accounts | Accounts created in the period; "web" when the figure is web only | signups, registrants, new users |
| connect a bank, bank connection rate | Linking a bank account to the app | bank linking, Plaid |
| onboarding | The setup steps from signup to the first income split | setup and onboarding mixed in one line |
| free trial | The 30 day trial | trial on its own |
| mobile app, web app, mobile web | The three surfaces | responsive web |
| website and product analytics | The data sources | GA4, Ripple |
| task completion, splitting income | The usability test task | core task completion |
| failed bank connections per successful one | Connection reliability | bank connection failures per success |
| Settings' rank among the most opened screens | Owners hunting for answers | Settings as a destination |

Headline caveat: the H1 says "4x activation rates". Activation is one rate, so "4x its activation rate" or "4x activation" is more accurate. [confirm H1 wording]

## Section brainstorms (4A)

**What we found (High).**
Idea: the app's best feature was switched off, and the audit shows the four reasons owners never reached it.
Keep: the key insight, the four findings, the old homepage, the heatmap, the funnel. Cut: the method explainer. Move: the funnel from the opening to finding 2.
Options: A) the key line large, then four numbered findings in a column beside a tall audit board of artifacts. B) four findings as cards, each with its own artifact. C) an annotated old homepage with hotspots.
Pick: A. One idea reads first, the artifacts prove it, and it differs from the card rows in the decisions.

**Three decisions (High).**
Idea: three calls, each tied to the metric, each with what it replaced.
Keep: decision titles, before and after in one line each, the metric it is measured by, one close-up of the screen it produced. Move: the four product screens to section 7.
Options: A) alternating rows of text and image. B) a Before → After → Measured by row per decision, then a wide strip of the screen. C) sticky text with scrolling visuals.
Pick: B (9 Dec). A looked like the deliverables grid; B reads as thinking first, and the strip proves it.

**Results (High).**
Idea: activation moved, measured early and honestly.
Keep: four numbers with baselines, the caveat, the source. Cut: the audit problems table and the live and fixed rows (reference pass, 9 Dec), and repeating the overview's two outcome cards word for word.
Options: A) four numbers in a row. B) one large number and three smaller ones. C) a before and after chart.
Pick: A. Every number is equal in weight and reads with its baseline.

## Open questions and placeholders
- Client sign-off for every figure on the page: [confirm client sign-off to publish these figures].
- Client quote, name and role: [confirm …].
- Company stage for the tag row: [confirm company stage].
- Arrow links on the tags need service and industry pages; until they exist, tags are plain.
- Hero action: the approved hero has a text link to the results, not a button. Keep it, or add Book a Discovery Call in the hero?
- Launch date: the source gives the app launch as 16 Oct 2026; the coded page says the mobile app went live on 16 Nov and the web app on 23 Nov. The wireframe follows the source ("eight weeks after launch"). [confirm launch date]
- The coded page still has the old found section (funnel from 1,310 signups, 334 cancel tickets, Settings #1) and "three weeks". Update it when the page is rebuilt from the approved design.
- Naming Jason Petro and Mike Michalowicz on the page needs the client's approval.
- The results table still uses figures from the Figma audit (334 tickets from people trying to cancel, Settings as the #1 screen). The source counts cancellation differently (44% of 875 tickets; 138 tickets from a failed self serve cancel). [confirm which figures to show]
