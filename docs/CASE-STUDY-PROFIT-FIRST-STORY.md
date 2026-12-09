# Profit First case study: story and content wireframe (v6)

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
3. The book sent readers. The website didn't explain the app, and the app didn't lead to the first step. 86% of cancellations were trials that ran out before owners connected a bank.
4. We fixed the story first, then the app in batches, testing against the metric.
5. Three decisions: sell the method, make connecting a bank the main event, answer "is this working?" on the home screen.
6. What owners see now, on one design system.
7. Early results, eight weeks after launch, with every baseline.
8. In their words.

## Plan

| # | Section | Weight (score) | Treatment | Repo file or new | Belief or objection it serves |
|---|---|---|---|---|---|
| 1 | Hero: the result | High (hero) | Title and sub, ending on a large image or video of the website and app together. No number chips | `case-study-profit-first.html` hero + showcase (PART W) | Opens with the point |
| 2 | Project overview | Medium (5: 1, 1, 2, 1) | Tag row on a grey band, then a white card: About the project (heading left, three paragraphs right, the brief quote bottom left) and two large outcome cards. Modeled on the user's reference (9 Dec) | Replaces the `uxt-cs-fact` strip and the tension section; new markup needs a PART W addition | Belief 1, objection 3 |
| 3 | What we found | High (6: 2, 2, 1, 1) | A journey in three columns (the book, the website, the app), each with its artifact, then the turn: 86% of cancellations were trials that ran out | Existing found section, rewritten as a journey | Belief 2 |
| 4 | How we worked | Medium (4: 1, 1, 1, 1) | The approved process steps, calm, no screens | `src/partials/sections/process.html` (PART C) | Belief 1, calm break between two High sections |
| 5 | Three decisions | High (7: 2, 1, 2, 2) | One chapter per decision, before and after where it exists | Existing decisions section | Beliefs 2 and 3, objection 2 |
| 6 | Inside the product | Medium (4: 2, 1, 0, 1) | Four screens with one line each, then the design system | Existing tour section (tabs) | Belief 3 |
| 7 | Results | High (7: 1, 2, 2, 2) | Four numbers with baselines, the before and after table, live and fixed | Existing status and results section | Belief 4, objection 1 |
| 8 | In their words | Low (3: 0, 1, 1, 1) | Quote block | Existing voice section | Belief 4 |
| 9 | Book a Discovery Call | n/a | Global booking card, right after the results and the quote | `footer-global.html` | Main action |

Three High sections after the hero (3, 5, 7). The calm process section (4) sits between the two heavy ones (3 and 5), and the product tour (6) sits between the decisions and the results. The overview (2) gives the reader the whole project before any detail. Body copy is about 850 words, a Flagship length (playbook section 5).

## Content brief

### 1. Hero
- **Eyebrow:** Success story · Fintech
- **H1:** How UXTeam helped Profit First App 4x activation rates
- **Sub:** A website and platform UX overhaul, built on an audit of real behavior and designed around one moment: a new user's first income split.
- **Visual:** a large image or video of the new website and the app home together, whole screens, nothing cropped. The hero ends here; the numbers move to the overview.

### 2. Project overview (after the hero image or video)
Modeled on the user's reference of 9 Dec 2026: a tag row, then one card with About the project and two large outcome cards.
- **Tag row (four columns, small caps label, tags below):**
  - Industry: Fintech · Small business
  - Services: UX audit · Web and marketing design · Product and app design · Design systems · Conversion optimization (service names from the brand guide)
  - Result: Activation · Onboarding
  - Stage: [confirm company stage]
  - Each tag links to its service or industry page with an arrow, once those pages exist. Until then, tags without arrows.
- **Card, left:** heading "About the project". Bottom left, in place of the reference's awards: eyebrow "The brief, in their words", the line "We need the signups and the cancellations to diverge." and "Jason Petro, co-founder, on the discovery call". No awards: this project has none to claim.
- **Card, right (two short paragraphs):**
  1. Profit First App is the official app of Mike Michalowicz's bestselling book Profit First, a cash management method for small business owners. The app was meant to be the next step after the book. For most readers who signed up, it wasn't.
  2. Over seven months, still ongoing, we audited the website and the app, redesigned and built the website, designed about 400 screens across the web and mobile apps for Profit First's developers to build, and created the design system behind them.
- **Size:** compact, about 870px at 1440 wide. Heading at Heading 2, body at 18, numbers at Stat/84, card padding 40. The brief quote sits right under the heading.
- **Two outcome cards (number, then a label that credits our work, then where it went from and to):** "4x", Activation for new web accounts after our redesign, From 7.7% to 30%, eight weeks after launch · "−71%", Onboarding time after we rebuilt the app's setup, Median, from 21 minutes to 6 minutes.
- Cut: the at a glance strip and the brief section (folded in here), the photo, the deposit split demo and the formula.

### 3. What we found (a journey, wide to narrow)
- **Eyebrow:** What we found
- **Heading:** The book sent readers. The website and the app lost them.
- **Intro:** We followed a reader from the last page of the book to their first weeks in the app, and checked each step against GA4, product analytics, 875 support tickets and the discovery call.
- **Three chapters, left to right with arrows, each with its artifact above:**
  1. *The book · The book made the promise.* Profit First sells about 2,000 copies a week. A QR code at the back sends readers to the website, expecting simple, clear steps. (Visual: the book and its QR code page [confirm image rights].)
  2. *The website · The website didn't explain the app.* About 85% of visits saw only the homepage, and the section explaining who the app is for reached only 10 to 15% of visitors. The free plan's bank condition sat in fine print. Only 7 of about 2,500 sessions reached the app. (Visual: the old homepage beside its scroll heatmap.)
  3. *The app · The app didn't lead to the first step.* Onboarding ran 15 steps and offered the bank connection at step 12, as an option, then left people on a dashboard with nothing to do next. 13% connected a bank and 8% reached a first allocation. (Visual: the funnel, signed up, chose a plan about half, connected a bank 13%, first allocation 8%, active at 90 days about 2%.)
- **The turn:** "86%" of cancellations were free trials that simply ran out. *Owners weren't leaving because they disliked the app. Their trial ended before they connected a bank.* So the problem was understanding, not traffic, and the moment that mattered was connecting a bank. Everything we designed leads there.
- **Source line:** GA4 (February to May 2026), product analytics, 875 HubSpot and Ripple support tickets, the discovery call. [confirm client sign-off to publish these figures]
- Cut: the 1,310 signup base (the source gives about 1,020 for 2026 at kickoff; percentages only until confirmed), "Settings was the most opened screen" and the 334 cancel tickets (the source gives 44% of 875 tickets).

### 4. How we worked
- **Eyebrow:** How we worked
- **Heading:** Seven months, one metric, four phases
- **The metric agreed first:** first allocation completion, which is how we measure activation.
- **Phases:** 1 Discovery and audit: book, website and app, side by side (GA4, product analytics, 875 support tickets, competitors, and the book read in full). 2 Website: belief before software, a new story in the order a reader asks (the problem, proof, the product, then the price), designed, built and live. 3 App: designed in batches, activation first (onboarding, then structure, then allocation and bank linking, then every other module, on mobile, web and responsive web). 4 System and growth: a design system across about 400 screens, QA of the build, then conversion optimization and marketing design.
- **Visual:** numbered phases with process icons. No screens (LLM.md 13.6).

### 5. Three decisions
- **Eyebrow:** What we did
- **Heading:** Three decisions, each judged by activation
- **Chapter 01 · Website.** *We sold the method, not the author.* The old homepage led with "the official app" and four price tiers, with the free plan's bank condition in fine print. The new one follows a reader's questions in order: the problem, proof, the product, then the price, with the free plan in the hero. Measured by: visit-to-signup rate. Visual: before and after homepage.
- **Chapter 02 · App onboarding.** *We made connecting a bank the main event.* Onboarding ran 15 steps and offered the bank connection at step 12, as an option. Now one question, annual revenue, shows a personal plan with real dollar amounts, signing up saves that plan, and four steps lead to connecting a bank and running the first allocation. Measured by: bank connection rate, activation rate. Visual: the four onboarding screens.
- **Chapter 03 · App home.** *We answered "is this working?" on the home screen.* The app opened on an AI chat instead of a task, the jar graphics could fill to 520%, and the score owners love most had no real place. The new home leads with income waiting to be split, the next Allocation Day and the score, in plain words. Measured by: 90-day retention, trial-to-paid rate. Visual: before and after home screen.

### 6. Inside the product
- **Eyebrow:** Inside the product
- **Heading:** What owners see now
- **Four screens, one line each:** Home: income to split and the next split date come first, then how the year is going. Income split: one screen to split income, with current and target percentages explained where they appear. Profit: the quarterly payout is the reward the book promises, so it gets its own moment, not another form. Debt: paying down debt reads as progress, with a debt-free date to aim for and the next payment day.
- **Design system line:** About 83 components and 108 text styles, in light and dark themes. One system behind about 400 screens on mobile, web and responsive web. The brand colors were rebuilt after we found 15 contrast failures.
- **Visual:** the four web screens (tabs or a 2×2), then the design system specimen.

### 7. Results
- **Eyebrow:** Results
- **Heading:** Early results, eight weeks after launch
- **Numbers (4):** 4x activation rate, new web accounts (7.7% to 30%; 7 of 91 from April to June 2026, then 16 of 53) · 2.4x core task completion (27% to 65%) · −71% median onboarding time (21 min to 6 min) · −68% bank connection failures per success (0.73 to 0.23)
- **The problems the audit named, before and after:** bank connection rate for new mobile users 2.4% to 15% · support tickets from people trying to cancel 334 to self serve · Settings as a destination, #1 screen to 8th
- **Live:** website, web app and mobile app. **Fixed:** cancelling takes a minute in the app, not a ticket.
- **Note:** Product analytics for the 30 days to 8 December 2026, against the audit's analytics and tickets. Eight weeks and small samples, so read these as direction, not proof. [confirm client sign-off to publish these figures]

### 8. In their words
- **Eyebrow:** In their words
- **Quote:** [confirm client quote: 40 words or fewer on working with UXTeam]
- **Name:** [confirm name], [confirm role], Profit First App

## Section brainstorms (4A)

**What we found (High).**
Idea: the app's best feature was switched off, and the audit shows the four reasons owners never reached it.
Keep: the key insight, the four findings, the old homepage, the heatmap, the funnel. Cut: the method explainer. Move: the funnel from the opening to finding 2.
Options: A) the key line large, then four numbered findings in a column beside a tall audit board of artifacts. B) four findings as cards, each with its own artifact. C) an annotated old homepage with hotspots.
Pick: A. One idea reads first, the artifacts prove it, and it differs from the card rows in the decisions.

**Three decisions (High).**
Idea: three calls, each tied to the metric, each with what it replaced.
Keep: decision titles, one paragraph each, the metric it is measured by, before and after visuals. Cut: screen-by-screen explanations. Move: the four product screens to section 7.
Options: A) alternating rows of text and image. B) one full-width visual per chapter with text above. C) sticky text with scrolling visuals.
Pick: A for the wireframe. It keeps the decision and its proof side by side; the design concepts can vary it.

**Results (High).**
Idea: activation moved, measured early and honestly.
Keep: four numbers with baselines, the audit problems table, live and fixed, the caveat. Cut: repeating the overview's two outcome cards word for word (the results add baselines and samples).
Options: A) four numbers in a row, then the table. B) one large number and three smaller ones. C) a before and after chart.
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
