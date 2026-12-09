# Profit First case study: story and content wireframe (v6)

Written 9 Dec 2026 with the `uxteam-page-strategy` skill, before any design. The Figma wireframe of this plan is on page "Profit First · content wireframe v6" in the Case Studies file. Facts come only from the coded page `src/pages/case-study-profit-first.html`; `[confirm …]` placeholders stay visible.

**Why a new story.** Versions 4 and 5 opened on the bank connection drop-off. That is one finding from the audit, so leading with it made the story feel narrow and jumped into detail before the reader knew who the client was or what they wanted. The new arc starts wide and narrows: the result, the client and their goal, what we found, what we decided, how it looks, what changed.

```
Page: Profit First App case study     Reader: a product or growth leader at a B2B SaaS or fintech company whose signups don't turn into active customers
Job: prove UXTeam diagnoses an activation problem, designs the fix across website and app, and measures it honestly
Main action: Book a Discovery Call
Pillars: Outcomes (the metric agreed first), Experience (senior judgment, shown as decisions)
Proof: 4x activation (7.7% to 30%), 2.4x core task completion, −71% onboarding time, −68% bank connection failures, the audit findings, the discovery call quote. All early, three weeks after launch, small samples, [confirm client sign-off to publish these figures]
```

**Beliefs to earn**
1. They started from our business goal, not from screens.
2. Their calls came from evidence about real behavior.
3. They can carry one idea across a website, a web app and a mobile app, at a high level of craft.
4. They report results honestly, including what is early or small.

**Objections to answer**
1. "These are early numbers." Answered in the results: three weeks, small samples, read as direction.
2. "Did they just make it look better?" Answered by the decision trail: each chapter is a call with its reason.
3. "Is this like my product?" Answered in the project overview: the tag row (industry, services, result, stage) and the last paragraph of About the project, which names who the case study is for.

## The story in one line per section (the skim test)

1. Profit First App's activation rate went up 4x after we rebuilt the website and the app around one moment.
2. Who they are, what they wanted, what we did, and the two outcomes that matter most.
3. Our audit found the app's best feature switched off, and four reasons owners never reached it.
4. We fixed the story first, then the app in batches, testing against the metric.
5. Three decisions: sell the method, make connecting a bank the main event, answer "is this working?" on the home screen.
6. What owners see now, on one design system.
7. Early results, three weeks after launch, with every baseline.
8. In their words.

## Plan

| # | Section | Weight (score) | Treatment | Repo file or new | Belief or objection it serves |
|---|---|---|---|---|---|
| 1 | Hero: the result | High (hero) | Title and sub, ending on a large image or video of the website and app together. No number chips | `case-study-profit-first.html` hero + showcase (PART W) | Opens with the point |
| 2 | Project overview | Medium (5: 1, 1, 2, 1) | Tag row on a grey band, then a white card: About the project (heading left, three paragraphs right, the brief quote bottom left) and two large outcome cards. Modeled on the user's reference (9 Dec) | Replaces the `uxt-cs-fact` strip and the tension section; new markup needs a PART W addition | Belief 1, objection 3 |
| 3 | What we found | High (6: 2, 2, 1, 1) | One key insight, then four findings beside the audit artifacts (old homepage, heatmap, funnel) | Existing found section, extended with the funnel as one finding | Belief 2 |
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
  - Services: UX audit · Web and marketing design · Product and app design · Design systems (service names from the brand guide)
  - Result: Activation · Onboarding
  - Stage: [confirm company stage]
  - Each tag links to its service or industry page with an arrow, once those pages exist. Until then, tags without arrows.
- **Card, left:** heading "About the project". Bottom left, in place of the reference's awards: eyebrow "The brief, in their words", the line "We need the signups and the cancellations to diverge." and "Profit First team, discovery call". No awards: this project has none to claim.
- **Card, right (three paragraphs):**
  1. Profit First App is the companion app to Profit First, a cash management method for small business owners: take profit first and run the business on what's left. The app was meant to be the next step after the book. For most readers who signed up, it wasn't.
  2. Over seven months of partnership, still ongoing, we audited the website and the app side by side, agreed one number before any design (activation for new accounts), then redesigned the website, the web app and the mobile app. The mobile app went live on 16 November 2026 and the web app on 23 November.
  3. This case study is for fintech and SaaS teams whose signups don't turn into active users.
- **Two outcome cards:** "4x" activation rate for new web accounts, three weeks after launch · "−71%" time to finish onboarding. Both carry the results' caveat by link, not by repeating it.
- Cut: the at a glance strip and the brief section (folded in here), the photo, the deposit split demo and the formula.

### 3. What we found
- **Eyebrow:** What we found
- **Heading:** The app's best feature was switched off
- **Intro:** We read the website and the app side by side: analytics, heatmaps and support tickets from February to June 2026, four competitors and the book. The app's one unique promise, splitting every deposit automatically, was off by default.
- **Findings (4, one line each):**
  1. *The homepage lost people on the first screen.* 86% of visitors never scrolled past it. (Visual: the old homepage and its heatmap.)
  2. *Connecting a bank was a cliff.* Of 1,310 signups, 60% chose a plan and 13% connected a bank. No main screen had a button for it. (Visual: the funnel.)
  3. *Owners went looking for answers.* Settings was the most opened screen, ahead of the dashboard.
  4. *Leaving took a ticket.* 334 support tickets came from people who couldn't cancel on their own.
- **Source line:** Website and product analytics, heatmaps and support tickets, February to June 2026. [confirm client sign-off to publish these figures]

### 4. How we worked
- **Eyebrow:** How we worked
- **Heading:** Seven months, one metric, four steps
- **Steps (approved process copy):** 1 Kickoff: one metric, agreed first, and the data to judge it by. 2 Audit: website and app, side by side. 3 Website: a new story, then a new site. Now live. 4 App: designed in batches, activation first, so the team could build as we went.
- **Visual:** numbered steps with process icons. No screens (LLM.md 13.6).

### 5. Three decisions
- **Eyebrow:** What we did
- **Heading:** Three decisions, each judged by activation
- **Chapter 01 · Website.** *We sold the method, not the author.* The old homepage led with "the official app", a founder photo and four price tiers, with the free plan in fine print. The new one names the payoff, shows a deposit splitting and keeps one call to action. Measured by: visit-to-signup rate. Visual: before and after homepage.
- **Chapter 02 · App onboarding.** *We made connecting a bank the main event.* Onboarding asked five business questions and for a card before showing any value. Now four steps show where you are, connecting a bank is the one primary button, and the first income split runs with recommended percentages in the first session. Measured by: bank connection rate, activation rate. Visual: the four onboarding screens.
- **Chapter 03 · App home.** *We answered "is this working?" on the home screen.* The old dashboard showed red jars with no legend and a main button that couldn't work without a bank. The new home leads with income waiting to be split, the next split date and the year so far, in plain words. Measured by: 90-day retention, trial-to-paid rate. Visual: before and after home screen.

### 6. Inside the product
- **Eyebrow:** Inside the product
- **Heading:** What owners see now
- **Four screens, one line each:** Home: income to split and the next split date come first, then how the year is going. Income split: one screen to split income, with current and target percentages explained where they appear. Profit: the quarterly payout is the reward the book promises, so it gets its own moment, not another form. Debt: paying down debt reads as progress, with a debt-free date to aim for and the next payment day.
- **Design system line:** 10 component families, light and dark themes. Shared tokens, type and components, with brand colors checked for contrast.
- **Visual:** the four web screens (tabs or a 2×2), then the design system specimen.

### 7. Results
- **Eyebrow:** Results
- **Heading:** Early results, three weeks after launch
- **Numbers (4):** 4x activation rate, new web accounts (7.7% to 30%; 7 of 91 from April to June 2026, then 16 of 53) · 2.4x core task completion (27% to 65%) · −71% median onboarding time (21 min to 6 min) · −68% bank connection failures per success (0.73 to 0.23)
- **The problems the audit named, before and after:** bank connection rate for new mobile users 2.4% to 15% · support tickets from people trying to cancel 334 to self serve · Settings as a destination, #1 screen to 8th
- **Live:** website, web app and mobile app. **Fixed:** cancelling takes a minute in the app, not a ticket.
- **Note:** Product analytics for the 30 days to 8 December 2026, against the audit's analytics and tickets. Three weeks and small samples, so read these as direction, not proof. [confirm client sign-off to publish these figures]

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
