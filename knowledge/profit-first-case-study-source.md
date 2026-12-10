# Profit First App × UXTeam
## Full project journey (case study source document)

*Compiled Dec 9, 2026 from the project files, the discovery call, the proposal, the sprint timeline, project memory and every working session in this project (May 2026 to Dec 2026).*

---

## How to use this document

* This is the **raw source** for the case study. It has everything, in order. Cut it down for the published version.
* Lines marked **[Internal]** hold commercial terms, file references or client sensitive details. Remove or soften them before publishing.
* **The published length is six months, June to November 2026.** UXTeam confirmed on Dec 10, 2026 that the timeline stops at the end of November and that rollout started in mid October; use this whatever later sections of this document say.
* **The engagement is finished.** UXTeam confirmed on Dec 10, 2026 that the work is done, so never describe it as an ongoing partnership, whatever later sections of this document say.
* **Do not compare the planned length with the real one.** Never publish that the work was planned as 3.5 months and took longer.
* **Do not claim dark mode or dark theme work.** UXTeam confirmed on Dec 10, 2026 that it did not work on dark mode, whatever later sections of this document say. Also keep component, variant and token counts out of the published design system section.
* Numbers come from the client's own data (GA4, Ripple admin analytics, HubSpot and Ripple ticket exports, the discovery call). Where two sources give slightly different values, both are shown with their source.
* We do not yet have post launch results (conversion, activation, retention on the new designs). Section 18 lists what to collect before publishing.
* No dashes are used in the prose, per UXTeam's copy rule.

---

## Contents

1. Snapshot
2. The client and the product
3. The problem
4. Winning the work
5. Engagement plan and timeline
6. Phase 1: Discovery and research
7. Phase 2: Website audit
8. Phase 3: Website redesign and launch
9. Phase 4: Platform audit (web app and mobile app)
10. Phase 5: Strategy, information architecture and specs
11. Phase 6: Design system
12. Phase 7: Product design, module by module
13. Copy and content system
14. Testing, QA and handoff
15. Launch
16. Phase 8: Growth, CRO and marketing design
17. Phase 9: Design system sync across 400 screens
18. Outcomes, output volume and results to collect
19. Key decisions and principles
20. Challenges and how we handled them
21. Open items at time of writing
22. Case study angles, headlines and quotes
23. Appendix: glossary, people, tools, sources

---

## 1. Snapshot

| | |
|---|---|
| **Client** | Profit First App (PFA), the official app of Mike Michalowicz's bestselling book *Profit First* |
| **Client lead** | Jason Petro, co founder and product owner (Florida, US) |
| **Client tech lead** | Richard, CTO |
| **Industry** | Fintech, small business cash management |
| **Surfaces** | Marketing website, web app, mobile app (iOS and Android), plus a coach portal inside the web app |
| **Engagement** | UX audit, website redesign, full product redesign of web and mobile, design system, then CRO and marketing design |
| **Duration** | Late April 2026 (discovery and proposal) to December 2026 and ongoing |
| **UXTeam team** | Chintan Bhatt (Founder and Design Director), Vishal Kumar (UX), Utsav Shrivastava (strategy, design direction, client lead), UI designers for web and app, shared UX researcher |
| **Client side build** | PFA's own development team built the web app and mobile app from our designs. UXTeam designed and built the website. |
| **Headline outcome** | New website live. New app launched Oct 16, 2026. Roughly 400 designed screens across 3 surfaces, a full design system, and a move into CRO and marketing design. |

**One line story:** A product that genuinely changes small businesses was losing users as fast as it gained them. The book sold the promise, the website did not explain it, and the app dropped people on a dashboard with no path to the one action that made them stay. We rebuilt the journey from book to bank account around that one action.

---

## 2. The client and the product

### The method
*Profit First* flips the usual formula. Instead of Sales minus Expenses equals Profit, the owner takes profit first and runs the business on what remains. Money is split into separate bank accounts:

* **Income** (all deposits land here)
* **Profit**
* **Owner's Comp.** (also called Owner's Pay in parts of the product, see Section 20)
* **Tax**
* **Operating Expenses (Op. Ex.)**

Each account gets a percentage. Owners start at their **CAPs** (Current Allocation Percentages, profit often as low as 1%) and step up each quarter toward their **TAPs** (Target Allocation Percentages, e.g. 5/50/15/30 for a small business) over about eight quarters. Allocations run on a rhythm (originally the 10th and 25th, called Transfer Day, later renamed **Allocation Day**). Profit is distributed periodically.

### The product
The app answers the two questions every book reader has: *which accounts do I open* and *what percentages do I use*. It builds a custom plan, a rollout plan to move from CAPs to TAPs, scores each allocation, and offers tools such as the Profit Allocator, Debt Crusher, Vision tool and assessments.

### Three ways to run it
* **Dream First Bank (DFB):** PFA's partner bank. Accounts open together and the app moves money automatically. This is the hero path and the main revenue line (PFA earns from deposits and card swipes).
* **Plaid connected existing bank:** read only. The app shows what to move, the owner moves it by hand.
* **Manual / international:** no bank connection, the owner enters balances.

### Who uses it
* Micro businesses, roughly $250K to $500K revenue: lawn care, salons, trades, florists, agencies. Good at their craft, not at money, not very tech savvy. Jason's words: they want to "set it and forget it".
* **Profit First Professionals (coaches)** who use the app as a portal with their clients. A key distribution channel.
* About 600 active users at kickoff. 4 subscription plans, each with a 30 day free trial.

### Acquisition
The book sells about **2,000 copies a week**. A QR code at the back of the book sends readers to the website. Almost all growth was organic. A small marketing test brought 70 to 100 signups in a day.

---

## 3. The problem

### In Jason's words (discovery call)
* "We go through the onboarding process and we kind of dump them out to the dashboard. And there's really not much workflow."
* "We need the signups and the cancellations to diverge."
* On losing users he knows the method would help: "It's heartbreaking." and "I feel that I'm failing the user base."
* "80% or more of the users just want two or three of the features... to just work and work very, very well."
* What users love most: the allocation score. "They like to know, how did I do?" He compared it to checking a sleep score each morning.
* After seeing our audit approach: "That is our biggest problem... the user flow from onboarding to not guiding the user properly after that."

### What the data showed
**Business**
* 6 to 10 businesses signed up every day and 6 to 10 left every day. Net growth near zero.
* Marketing test: about 100 signups in one day, 39 cancelled within 30 days.
* 2026 to date at kickoff: about 1,020 companies signed up, about half picked a plan, about 315 finished onboarding, then steady decay.
* 102 businesses on Dream First Bank (offered from the start of 2026).

**Activation and retention (Ripple admin analytics and dashboards Jason shared)**
* **86% of cancellations were auto expired free trials.** Users did not leave because they disliked the product. The trial ran out before they connected a bank.
* Bank connection rate around **12.5% to 13%**. (Tracking plan analysis later put it as 87% of signups never connecting a bank, and only 8% reaching a first allocation.)
* 90 day retention around **2%**.
* Dream First users retained about **23 times better** at 90 days than the overall cohort.
* Onboarding drop off of 55 to 56% between steps.

**Support (875 tickets: 762 HubSpot, 113 Ripple)**
* 44% of tickets related to cancellation. The self serve cancel path failed (138 tickets, 18% of volume).
* About 12% were "billed after delete": deleting an account did not stop billing.
* Bank connection failures were the main activation blocker but had been logged as "low value" churn.
* Global acquisition met US only banking.

**Website (GA4, about 90 days, Feb to May 2026)**
* About 85% of traffic hit only the homepage. 61.8% bounce. About 1.1 pages per session. 33 to 35 seconds average engagement.
* Funnel: 100% of sessions, 55.4% engaged the homepage, **5.5% clicked forward**.
* Only **7 of about 2,500 sessions** reached the actual app.
* 86% never scrolled to the bottom of the page. The section that explained who the app is for was reached by only 10 to 15% of visitors.
* The bank account condition for the free tier sat in fine print under the main button.
* Monthly active users fell from about 3,000 to 810. Near zero returning visitors. Zero conversion events configured.
* Device split about 51% mobile, 48% desktop.

**Product usage**
* More than half of users on web, about a third on iPhone, 10% Android, 7% iPad. Jason asked us to prioritise web first.

### Our diagnosis
* **The failure was comprehension, not acquisition.** The book creates an expectation (simple, immediate, relief, clear steps). The website did not explain the product, and the app did not deliver the steps.
* **Bank connection is the real activation event**, not signup. Everything should lead there, with Dream First as the default.
* The cancellation spike was a **business mechanic** (trial expiry without bank connection), not product dissatisfaction.
* The app's information architecture was engineering shaped: a 15 step onboarding that buried the bank decision at step 12 as an optional choice, Settings acting as a financial control centre, an AI chat as the landing screen instead of a task dashboard, and the most loved feature (scoring) with no real presence.

---

## 4. Winning the work

### Pre sales research (before and around the first calls)
* Built a reusable "360 degree" research prompt for any app (USPs, complaints, Reddit, app store reviews, onboarding, competitors, business model, sentiment, growth signals) and ran it on PFA.
* Chintan and Vishal walked through the live app and website themselves.
* Built a first look deck for the follow up call, then rebuilt it three times:
  * **v1, 13 slides:** journey funnel, website and onboarding friction, dashboard issues, ecosystem, strengths to protect, questions for Jason, audit phases.
  * **v2, 16 slides:** added a primary KPI (**First Allocation Completion Rate**), a secondary KPI (**8 Week Habit Formation Rate**), psychology (Zeigarnik effect, Fogg behaviour model, peak end rule, endowed progress effect) and the gamification loop around the existing score.
  * **v3, 18 slides:** rebuilt on Jason's real dashboards. Surfaced the 86% auto expiry insight and the 23x Dream First retention gap. Primary KPI baseline set at 6.6% current vs 48% for Dream First users.
* Three research personas mapped to funnel failure points, later refined into the working set:
  * **Curious Reader:** read the book, skeptical, needs legitimacy before product.
  * **Overwhelmed Operator:** the core avatar. Skilled at their trade, avoids money tasks, wants automation and peace of mind.
  * **Disciplined Practitioner / Coach:** power user or Profit First Professional, wants to see the mechanism.
* App architecture review from the client's sitemap PDF (the 15 step onboarding finding came from here), restated in plain language for a non finance reader.

### Discovery call
Run by Chintan with Vishal. Covered pain points, the business model, the bank paths, users, testing, priorities and timeline. Vishal walked Jason through a past audit (a US fitness chain with about 400 locations) to show the method: discovery, analytics, user flow audit, all screens audit, competitive benchmarking, best practices, then UI uplift. Jason confirmed budget was allocated, the problem was his number one issue, and he was speaking to one other agency.

What he asked for: "the audit, the wireframe, and then the design that I can hand off to my software development team."

### The proposal (Apr 27, 2026, from Chintan)
* Framed as outcomes, not deliverables: more visitors become signups, onboarding that converts, a personal experience, fewer users leaving after day 30.
* **Homepage first cut:** instead of only describing changes, we built a rough homepage direction in a few hours that applied the audit observations (free tier surfaced, simplified hero, proof before pricing, setup shown not claimed).
* Scope: AI powered UX audit, marketing website redesign, app (web and mobile) redesign, then CRO.
* **[Internal]** Model A, project sprint: Audit $3,000, Website $3,000, App redesign $14,000, total $20,000 introductory, CRO optional at $2,500 per month. Model B, growth partner retainer: $4,000 per month, 6 month minimum.
* Team: UX strategist as main contact, UI designer (app), UI designer (web), shared UX researcher for the audit.
* Proof points used: Revive insurance app (claims drop off down 35% after cutting a flow from 11 steps to 5) and ABHA Health Locker (ID creation from 4 minutes to under 90 seconds, MAU up 60% in 90 days).

### Before kickoff
* Internal review of the proposal for scope gaps: timeline mismatches, undefined page counts, design vs build ambiguity, revision caps, out of scope, IP, change orders, and the usability testing and accessibility promised on the call.
* Built the month by month and week by week plan, then a 6 sheet workbook (overview, pre engagement checklist, weekly plan, phase boundaries, master boundaries, proposal coverage). Key rules: the clock starts only when all access is received; designs go in batches so the dev team is never idle; mobile is a full third surface.
* Access requirements document sent to the client: analytics (GA4, product analytics, book QR data), behaviour tools, test accounts (trial, paid, coach, admin view), support tickets and cancellation notes, revenue and plan data, segments, brand assets, known bugs and roadmap.
* Planned a Notion knowledge base as single source of truth (hub, 6 sub pages, 5 databases).
* Prepared for the intro call with Jason's development team: position UXTeam as collaborative partners, light process and handoff questions only.

---

## 5. Engagement plan and timeline

### Planned (client facing sprint timeline, start Mon Jun 1, 2026)

| Week | Website | Web app | Mobile app |
|---|---|---|---|
| 1 (Jun 1 to 5) | Kickoff, access, research and audit. Website audit done | Starts week 2 | Starts week 2 |
| 2 (Jun 8 to 12) | Design, client feedback (48h) | Audit begins, tracking and behavioural baseline | Audit begins, small screen review |
| 3 (Jun 15 to 19) | Design and dev handoff, sign off | Session analysis, journey mapping | Journey and store listing review |
| 4 (Jun 22 to 26) | Website live | Audit done: top 10 and journey maps | Audit done |
| 5 to 7 | Live and monitored | Module design round 1 | Module design round 1 |
| 8 | | Design iteration, sign off | Design iteration |
| 9 to 11 | | Module design round 2 | Module design round 2 |
| 12 | | States and edge cases | States and edge cases |
| 13 | | Prototype and usability testing | Prototype and usability testing |
| 14 | | Iterate from testing, polish | iOS and Android specifics |
| 15 (Sep 7 to 11) | | Design system and handoff, final sign off | iOS and Android screens and handoff |
| 16 onward | CRO: monthly analysis, A/B designs, before and after report, 60 min review | | |

Five working conditions: 48 hour feedback turnaround, one voice for feedback, access starts the clock, we design and PFA builds the app, CRO depends on go live.

### Actual (how it really ran)

| Period | What happened |
|---|---|
| Late Apr to May | Research, discovery call, proposal, planning, access |
| Early Jun | Data inventory, website analytics study, book to website gap analysis, website audit, competitive analysis |
| Jun 8 to 10 | Website audit deck, competitor ranking, new sitemap |
| Jun 12 to 24 | Homepage visual direction and redesign, How It Works, pricing, resources pages |
| Jun 21 to Jul 6 | Platform data received. Ticket analysis, platform audit, competitor teardowns, issue register, audit deck, roadmap |
| Jul | Mobile design file set up. Website style guide and tokens. Responsive homepage. Illustrations, copy, onboarding research |
| Aug | Onboarding redesign, activation flow (wireframes, prototype, spec), IA v1 to v4.1, design system foundations, website copy and FAQs |
| Sep | Dashboard (mobile and web), settings, allocation, scoring, profit distributor, debt crusher, profit planner, coaching portal, consistency audit across 435 screens, beta test plan, SEO vendor scope |
| Oct | Web and responsive parity, coach portal business model, pre allocation fix, guided tours, QA of the built platform, tracking plan, CRO pitch, **app launch Oct 16**, email and carousel pitch pieces |
| Nov | Visual QA, design system build out, colour and token system, dark theme, 2FA, badges and seal, owner's draw, social media, vendor alignment, rollout plan |
| Dec | Rollout plan redesign, design system sync across about 400 screens (mobile done Dec 8, web mobile in progress) |

The plan was 3.5 months of audit and redesign. The real engagement became a continuous partnership: the client kept adding modules (Profit Planner, Owner's Draw, badges, 2FA, dark theme) as the redesign proved itself.

---

## 6. Phase 1: Discovery and research

**Inputs gathered**
* Discovery transcript, proposal, audit requirements
* Website data pack (GA4, funnel and path exploration, heatmaps for home, FAQ and videos on desktop and mobile)
* App flow boards for web (about 46 screens) and mobile (about 60 screens)
* HubSpot tickets (762, Sep 2024 to Feb 2026) and Ripple tickets (113, Feb to May 2026)
* Ripple admin analytics (6,120 business accounts) and in app GA4
* Competitor exports for Relay, YNAB (web and mobile), Found and Xero
* The *Profit First* book itself, read in full to ground every decision in the method

**Work done**
* A **data inventory and map** of every source with depth, confidence tier and deck readiness, plus a strategy section (organising thesis, audience correction, leverage hierarchy, recommended deck spine).
* A **book to website gap analysis**: what the book promises vs what the site delivers, verified against the live site. Findings: the assessment tool existed only as a pricing table bullet, "free" was conditional on opening partner bank accounts, the mechanism was listed rather than shown, and social proof mixed one real app testimonial with old book endorsements and placeholder images.
* A **seven phase audit pipeline**: framing, book to site expectation gap, funnel and flow audit, hypotheses, heatmap validation, heuristic and accessibility audit, competitive benchmarking, then solutioning.
* **Competitor landscape** in three tiers: method specific (Relay, the official Profit First spreadsheet, calculators), bank connection competitors (Holdings, Mercury, NorthOne, Novo, Found, Lili), and SMB cash tools (Float, Fathom, QuickBooks, Xero, Rho). Ranked by threat to PFA's three failure points (homepage comprehension, bank activation, early trial churn), with **Relay** as the top threat: free, founder endorsed, and owning the "official Profit First bank" mental model, with a native percentage based auto transfer rule.
* Competitor UI research on Mobbin (Mercury, YNAB, Copilot, Monzo, Revolut, Vivid and others). Relay and Found were not on Mobbin, so their PDFs were read directly.

---

## 7. Phase 2: Website audit

**Method:** analytics first, then hypotheses, then heatmap validation, heuristics and WCAG, then competitors. Findings only, no solutions, until the final chapter.

**Deliverables**
* **Data, insights and visitor behaviour** report (Word, plain language), three rounds deep, ending in an element by element homepage breakdown.
* **Ten UX insights** each with observation, interpretation, root cause, user impact, business impact, recommendation and severity. Two critical: the homepage failing the comprehension test, and zero conversion tracking.
* **Twelve testable hypotheses**, three top priority: the homepage does not bridge book to app for QR visitors, the free tier should be the primary offer, and tracking must be installed before anything can be measured.
* **Website audit workbook:** Read Me, data pack, homepage audit (37 rows, section and element level), FAQs and videos audit, each finding tagged Universal, Mobile or Desktop. Desktop findings HP 00 to HP 36, plus 8 mobile specific findings (dead first viewport on mobile, broken header when the menu opens, CTA losing affordance and others).
* **Website audit deck** for Jason: scope and method, what PFA is, our reading of the book, the expectation contract, personas and first contact moment, book to website gap, homepage findings condensed from 41 to 6 or 7 client ready points, competitor benchmarking (Relay, Found, YNAB, Xero) with a positioning quadrant, a proposed homepage outline, and a User Path Behaviour Study chapter.
* **Discovery readout deck** (built as a 1920×1080 HTML deck): our understanding of the book, top five website issues, the book to website gap, redesign direction.

**Central thesis Jason approved:** the website's failure is comprehension, not acquisition.

---

## 8. Phase 3: Website redesign and launch

### Strategy
* **New sitemap** built on "belief before software": prove the method, then the product. Primary nav: Home, How It Works, Features, Pricing, Reviews, Resources. One persistent primary CTA ("Get Started Free" / "Start Free") routing toward bank connection.
* We deliberately avoided the conventional SaaS feature catalogue structure (internally the "Xero pattern").
* Visual direction re derived from the personas upward, then the existing brand tested against it with keep, drift or change verdicts.

### Homepage
* Wireframe (v10 in project files) as the structural base.
* Visual explorations: editorial (Relay inspired), then Stripe inspired, then a hero direction inspired by Jasper's typographic restraint with a hub and node animated graphic.
* Story order: problem, proof, product, price. Free tier in the hero. Mike's endorsement above pricing.
* Hero diagram rebuilt to show a real Income account distributing to four named accounts.
* How It Works rebuilt as an equal toggle between Dream First and own bank, with row by row steps and product style graphic cards, honest about the manual step for Plaid users ("What you do" vs "The app does").
* Dream First Bank trust section moved to sit right before pricing, so the free tier never references a bank the visitor has not met yet.
* Allocation calculator, book to app section, archetypes ("who it's for"), testimonials, FAQs, app download.
* Allocation percentages corrected to the book (5/50/15/30 for under $250K) after a fact check against the product.

### Inner pages
* **How It Works:** ten sections, including a category level comparison ("Most tools watch your money. This one acts."), a six card "Why Profit First App" grid, and "Behind the method", rebuilt around behavioural science from the book (Parkinson's law, primacy effect, friction over willpower, rhythm removing decision fatigue) with everyday object analogies.
* **Pricing:** plan cards, comparison table with 17 hover tooltips (written and built in Figma), an "Always included" bento grid in a "UI as illustration" style, "Most popular" moved to the Advanced plan as a full card treatment, ROI calculator ("pennies on the profit you achieve") based on the book's TAP bands, add ons section, Dream First discount banner. Monthly and yearly toggle removed because no annual pricing existed.
* **Resources:** Videos ("Watch Mike walk you through it"), Articles, FAQs. Recommended splitting a help centre (product organised) from a public learn hub (problem organised) for acquisition.
* **FAQs:** 30 answers written in plain language, two to four sentences each, grounded in the book and the live product.

### System and build
* Website style guide and tokens in Figma: colour variables, 4pt spacing scale, radius, opacity, 42 body text styles in Overused Grotesk Roman with a dual line height system, a Recoleta audit, and a token style guide generated from live variables.
* Full responsive homepage at 392px (17 sections).
* Marketing illustrations: five accounts from one deposit, iOS / Android / web sync, and a bank grade security card that honestly separates Dream First (automated, insured) from Plaid (view only).
* Blog featured images and video thumbnails, pushed toward fewer elements each round.
* Meta titles and descriptions for six pages from the client's GTM keyword list.
* Oct 1 copy update applied to a duplicated section with green review dots on all 14 changes.

### Website went live
The redesigned website is live. **[Collect: live URL, launch date, before and after GA4 numbers.]**

---

## 9. Phase 4: Platform audit (web app and mobile app)

**Ticket and analytics analysis**
* Classified 875 tickets into severity ranked issue buckets: the cancellation exit trap, billed after delete, bank connection failures mislabeled as low value churn, the global vs US only banking mismatch. Built a churn mis attribution analysis and anonymised voice of customer quotes.
* Pulled Ripple and GA4 metrics from image only exports.

**Audits**
* Heuristic and WCAG 2.2 AA audit of 20 plus screens on mobile and desktop: signup, every onboarding step, dashboards, allocation flows, Plan hub (assessment, rollout plan, vision), debt paydown, bank settings. Findings tied to business numbers.
* **Screen inventory:** 40 mobile and 37 web screens.
* **Issue register:** grew to 118 element level issues in journey order (14 stages), then 165 after cross referencing the deck, then consolidated to a tight **66 issue register** (34 universal, 17 web, 15 mobile) plus 15 Book Gap rows and 11 ticket themes. Format: hypothesis, data, heuristic, WCAG, severity, solution direction.
* **Book Non Negotiables:** 15 mechanics from the book scored Present / Partial / Missing. Example gaps: transfers defaulted to manual despite the book's automation thesis, starting profit seeded at 10% vs the book's 1%, the dashboard putting income and a debit card promo above profit.
* **Competitor teardowns** (Relay web, YNAB web and mobile, Found mobile): progress rails and named chapters in long KYC flows, blame free personal onboarding copy, building the plan before asking for signup, rule based percentage splits, transparency through logs and alerts.
* **Platform audit deck**, finding only, mirroring the website deck. A 63 page UX audit PDF exists in the project.

**Roadmap**
* We first proposed a risk led order (billing defects and activation first). Utsav resequenced it to be **comprehension led**: Onboarding, then Information Architecture, then Allocation combined with bank linking, then the remaining modules, each designed as a complete unit. Engineering fixes for billing and reliability ran in parallel from week 1.

---

## 10. Phase 5: Strategy, information architecture and specs

* **Onboarding model, a give to get loop:** ask one question (annual revenue), show a personal allocation plan with five accounts and a real dollar figure for the first allocation, then use account creation as the way to *save the plan*, not as a gate. Removed the business type question from intake (the book's own Instant Assessment assumes $0 materials and subs unless above 25%) and replaced it with an inline "Assumes $0 materials and subs · Adjust" link.
* **Information architecture** document v1 to v4.1, a master specification, a Figma sitemap, and user flows (six core flows plus pricing) presented as a client review board with wireframe thumbnails, research learnings and handoff chips.
* **Activation flow specification:** 27 user stories, 38 scenarios, screen level IA, and open questions that grew from 30 to **94** across visual language, legal and regulatory, system behaviour and business model.
* **Activation wireframes:** greyscale HTML wireframes for all 38 scenarios, then a fully interactive prototype with a scenario launcher and failure injector, then 44 native Figma frames.
* **Milestone framework:** analysed Jason's 8 milestone, 18 month lifecycle document in plain language. Main points: it is really a guided checklist that should live in the app; nearly everyone fails at step 1 before the trial ends; bank connection should be the default, not optional.
* **System model** of eleven core concepts (allocation, transfer, assessment, rollout plan, profit allocator, debt crusher, vision tool, CAP and TAP, the two bank user types, allocatable Real Revenue) as one pipeline.
* **Visualisation research:** replaced the confusing "jar" metaphor. Showed "Goal" was a per cycle flow figure, so jar fills produced numbers like 520%. Recommended flow or waterfall views and milestone trackers, because CAPs change quarterly, not per deposit.
* **Industry and business type pickers:** 19 industries and 79 business types, each silently tagged with a Real Revenue profile (service, materials, subcontractor heavy) so the app only asks about materials and subs when it matters.
* **Navigation:** open shell with gated actions for users still activating (access is free, actions are earned), after rejecting two other approaches; modelled on Mercury's pattern.

---

## 11. Phase 6: Design system

**Foundations (Jul to Sep)**
* New mobile design file and a separate design system file. Licensed fonts: **Recoleta** (display) and **Overused Grotesk Roman** (body and UI). Solved Figma API font access issues.
* Semantic colours (success, warning, error, info) that do not fight the brand, keeping green exclusive to money outcomes.
* Neutral grey ramp, input field component (12 states), button, inputs, selection controls (chip, toggle, radio, checkbox), spacing (16 tokens), radius (8 tokens), layout grids.
* Text styles in three groups: **Mobile**, **Web**, and **Web (Mobile)** for responsive web. A 304 screen text style audit led to a list of 68 new styles to create.
* Component documentation template: anatomy, properties, layout and spacing.
* A design system changelog reconstructed from version history (60 entries, Aug 7 to Sep 10), written back into Figma.

**Build out (Nov)**
* Extended inputs (password, dropdown, date, action, prefix, code, PIN, prefix and suffix).
* Catalogued about 37 hand built patterns across 329 screens, then built about **83 platform components** organised by surface.
* Account card rebuilt into 51 realistic variants, extras moved to a Legacy set so existing screens do not break.
* Documented 108 text styles with live bound previews.
* Final audit as a shared sheet: 44 categorised issues with per surface counts.

**Colour and theming (Nov)**
* Rebuilt colour ramps in OKLCH (50 to 900) for red, green, yellow, blue and the brand colours.
* Semantic token architecture with Light and Dark modes: Surface, Background, Foreground (text and icon), Border, Account, Score, Chart, Partner. "On Solid" and "Fixed" tokens for elements that must look the same in both themes.
* Rule: light theme values unchanged (already developed); new colours enter only through dark mode. Borders use solid colours, not low opacity.
* **Accessibility review of PFA's original colours** (#029BDC blue, #DC9122 orange): 15 WCAG AA failures documented, built as Figma frames, to make the case for the newer PF Blue #0D67ED and PF Orange #F45405.
* Account colours updated: Profit #A3296E, Owner's Comp. #4277CE, Tax #F97F50, Op. Ex. #4F135E.

---

## 12. Phase 7: Product design, module by module

Each module was designed for **three surfaces**: mobile app (390), web app (1440), and web mobile responsive (390 with web header). Rule we set: a full screen on mobile is a full page on web and responsive, never a drawer. Mobile popups have either a close or a back, never both.

**Onboarding**
* Gamified, polished direction researched from Duolingo, Headspace, Noom, Strava and fintech references.
* Pre signup value carousel, plan preview, account creation as saving the plan.

**Activation**
* Steps: your Profit First system saved, connect your bank, add business details, run your first allocation.
* Bank choice cards (Dream First, current bank via Plaid, manual), Plaid and Dream First modals, Plaid failure routed to manual, account mapping, first allocation with live dollar and percentage inputs.
* Dream First "application in review" state handled as a connected spine with gated steps.
* Later fix for Dream First users who reached "first allocation" before accounts existed (up to 24 hours): prototyped both team proposals and recommended a waiting / ready / needs attention state model. v1 decision: skip to dashboard available to all users, so onboarding completion is no longer tied to running the first allocation.
* Web activation HTML prototype with 13 scenarios.

**Home and dashboard**
* Mobile dashboard prototypes.
* Web dashboard as HTML prototypes v1 to v3 with a **22 scenario state engine** (bank path × lifecycle × billing × connection health), then Figma with top nav and side nav variants. Sections include income to allocate, account cards, Real Revenue, score, wealth accumulation, CAP vs TAP, past allocations, tools, coach, activity.
* Home scenario mapping: 27 scenarios across 9 dimensions.

**Allocation**
* Allocation tab with four purposeful sections: status, breakdown (primary CTA), score, compact CAP vs TAP. Flexes by bank path.
* Recommended one deposit level variance line instead of per account "Gap" values, because a positive delta means opposite things on Profit vs Op. Ex.
* Web allocation page with hero, rules, last allocation, CAP vs TAP sliders, Profit Allocator, Track your goal, past allocations, five side panels.

**Settings**
* Restructured into five user shaped sections (from an engineering shaped taxonomy where one "Company" screen held six screens), with references from Chime, Starling, Revolut Business and others. Built missing screens: account security, help centre, app information, data and privacy, plan.
* Notification preferences: eight toggles in four groups, based on what leading finance apps keep.
* Membership checkout reframed as a paid upgrade with plan summary left and Stripe payment right.
* Profit First Professional status and main company (8 states).
* **Owners and Members** rework per Richard: My Members is the single place to add people and assign roles (Owner/Admin, Owner, Bookkeeper/Accountant, Employee). Add member cut from 3 or 4 steps to 2. Body copy kept to 4 or 5 words.
* **Two factor authentication:** authenticator app, text message, backup codes, all states. Text message is the default at signup, authenticator recommended. "Remove and set up again" instead of a toggle, because a dormant key is a risk.

**Scoring and milestones**
* Client fixed structure: 8 segment ring, semicircle Momentum gauge, overall score badge. After trying to add more, the accepted version added only five words of context ("Overall score", "Milestone 4 of 8", "3 of 8 milestones complete").
* **Stage badges and the Profit First Master seal:** 7 stages with a material ladder that escalates (Wood, Stone, Bronze, Silver, Gold, Platinum, Diamond), purpose drawn icons, coin and medallion explorations, a final seal that can be lost if performance declines. Badge vault, stage drawers and share modals on web.

**Profit Distributor**
* 4 steps: set distribution rules, set aside first, pay the owners, review. Clear hierarchy: editable fields white with a border and a $ / % switch, calculated values as plain text, envelopes dashed. A math bar always shows the full equation.
* Client asked not to put the whole web experience in a drawer, so web was rebuilt as full page steps. Stress tested with 7 owners and 3 set aside accounts.

**Debt Crusher**
* Full flow: first use, debt type (7 types), Plaid or manual for credit cards only, details, accounts list, dashboard with a reduction chart, repay from Op. Ex. or manual, errors, paid off debts, debt free celebration. Snowball and avalanche methods.
* Numbers rebuilt from one source of truth so every total reconciles across 22 frames.

**Profit Planner (new module)**
* Combines Vision, Quick Assessment and Rollout Plan into one guided five step flow that outputs accounts, savings goals, debt payoff order, tax CAP, quarterly rollout and a preconfigured Profit Distributor. 33 plus mobile screens across 6 flows.
* Becomes the third bottom tab with illustrated top tabs (Overview, Debt, Distributor). Overview redesigned to measure **pace** (is the plan working) rather than **position** (a static percentage), because a static percentage reads as failure on a multi year plan. Projected fields removed in favour of stored data to keep development cost sensible. Reviewed through the eyes of "Florence the florist".

**Rollout Plan redesign (Nov to Dec)**
* Client complaint: read only, not solving the problem. We diagnosed root causes first (disconnected data, broken maths, no editing after pauses, blind step ups, no readiness check).
* Owner and coach can edit. Edit one quarter (later quarters adjust) or edit all. Every change shows its impact on taxes, expenses, savings goals and debts with a recommended fix. Quarterly check in, confirmed by default if not answered. Interactive HTML prototype to test the edit and impact flow.

**Owner's Draw (new feature)**
* Pays active owners' salary from Owner's Comp. on each Allocation Day by % or $ per owner, with each owner's bank for auto transfer. Shares do not need to total 100%. Manage screen with transfer history that scales from 1 to 5 owners, Home intro, Settings entry, full error and empty states.

**Pre allocation (Materials and Subs)**
* Richard flagged the release had dropped pre allocation accounts that contractors and agencies need. Rule: Income minus "taken out first" equals Real Revenue, then CAPs split Real Revenue.
* Utsav chose the label **"Taken out first"** over jargon. One Add Account button with the type chosen inside. Mobile first with before and after pairs, then web and responsive on a review page. Materials and Subs and Real Revenue columns added to 41 web and 35 responsive tables.

**Coaching portal (inside the web app)**
* Client wireframe redesigned: HTML prototype then 22 Figma frames (roster, client detail, tools, seats and earnings, invite, overlays).
* Restructured so the **business**, not the owner, is the unit of record. One license per business however many members.
* Tools: run assessment (upload P&L, connect QuickBooks, or enter manually), expense analysis, launch report. 1920px roster with five action placement variants.
* **ORCA AI assistant:** Chat, Tools, Past chats tabs. Performance summary with date range and charts in a side drawer.
* Plain text PDF exports (Assessment, Launch Plan, Expense Analysis) redesigned as branded A4 documents.
* Full mobile responsive set.

**Other**
* Notifications: date grouped, generic copy so developers add no dynamic logic, reminders only 2 days ahead. Web as a side panel.
* Guided tours (coach marks) for activation, allocation, distributor and debt crusher across three surfaces.
* Floating AI button placed on about 247 screens with correct layering under overlays.
* Favicon redesign rounds.
* **Dark theme:** five directions, two chosen (Graphite and Cobalt), applied to 15 screens across all surfaces, then built properly as token modes.

---

## 13. Copy and content system

* Screen copy across activation, dashboard, allocation states, celebrations, locked features, Plaid failures, usually as five options per element with a recommendation.
* Website copy for 14 homepage sections and all inner pages, in a simple, warm, semi professional voice that explains any money term the moment it appears. Brand line: "Take Your Profit First."
* **Consistency audit across 435 screens** (158 mobile, 150 web, 127 responsive): 260 buttons converted to Title Case, 3,354 text layers to sentence case, dates standardised to "MMM D, YYYY" with no leading zeros.
* Standing rules: no dashes, sentence case, Title Case buttons, "Allocation Day" not "Transfer Day", avoid "unlock" for earned features, never say the app or Dream First "opens" accounts (the user applies), never hardcode "each quarter" for distributions.
* Social media knowledge base for PFA's Instagram, Facebook and LinkedIn.

---

## 14. Testing, QA and handoff

* **Beta usability test** (unmoderated, with current power users, run by PFA's marketing team): four tasks (get onboarded, activate, split your first income, add another business), 1 to 7 difficulty ratings, follow ups and comparison questions for power users.
* **QA of the built platform** (production) through key user journeys, logging issues for the client's developers.
* **Visual QA page:** design vs live build across 15 flows, issue cards with severity, each design screen linked to the developer facing Figma file. Fixed counts, removed duplicates, matched about 109 screens.
* **File index** on the cover page: one row per module with links for mobile, web and responsive and a status.
* Figma annotations used throughout for "Jason flags" (open business rules) and "missing text style" notes, instead of silently guessing.

---

## 15. Launch

* **Website:** redesigned site live.
* **App:** PFA launched the new app on **Oct 16, 2026** (launch email from the client's team).
* Post launch we moved straight into QA, fixes the release had missed (pre allocation), and new modules.

---

## 16. Phase 8: Growth, CRO and marketing design

**CRO and measurement**
* **Tracking plan:** started as 213 events, then reshaped (per Utsav) into plain language KPIs, funnels and tasks because event code belongs to the GTM vendor. Ranked priority flows by real drop off. Self review as a CRO specialist cut it to a 12 KPI scorecard, guardrails and a test backlog (P1 items from 100 plus to 25). Final workbook: 5 tabs with a "Have" column (yes / partly / no). Gaps found: no conversions counted on site or web app, 93% of new app users attributed as "Direct", no mobile analytics despite 43% mobile usage, no session recordings.
* CRO approach: learn on the new designs for 5 to 6 weeks, then test in monthly cycles. No old vs new comparison.
* **CRO retainer pitch deck** in Figma (14 slides), built around Jason's own goal that signups and cancellations must diverge. No KPI promises, no fixed test cadence.

**Vendor alignment**
* Scope of work for the incoming SEO, GEO and analytics vendor, written as governance ("remains with" rather than "owned by").
* Later, a "Working together" page for MSW Interactive Designs: UXTeam owns all design and new website and email builds for brand consistency; the vendor owns SEO, CRM, automation and hosting. Never negative about the vendor.

**Marketing design (pitch pieces that won more scope)**
* Redesigned launch email (600 and 375), with an email build constraints note and font fallback previews, plus an Apple style version.
* Instagram launch carousel (v1 to v5; v5 accepted: 5 slides, aligned to the site, with Mike and real UI).
* Social post audits with annotated review boards.
* Blog article redesign as an editorial template.
* Tutorial video ("How to make an allocation") built from real Figma screens with real app transitions; final version silent with captions.
* Next step agreed: a brand kit for all collaterals.

---

## 17. Phase 9: Design system sync across about 400 screens

**The problem:** about 400 designed (and largely developed) screens were more than 50% out of line with the updated design system.

**Process Utsav set:** text styles, then colours, then components, one module at a time, audit before changing, exact matches applied, near matches reviewed by him, nothing that changes the look of developed screens, annotate instead of forcing. Final pixel comparison against a saved baseline.

**Result so far**
* **Mobile app complete Dec 8, 2026: 268 screens, 11 sections.** New display styles (Size Weight naming, 110% line height). Colours bound to semantic tokens, with annotations only where a visible hex changed. Detached elements replaced with library components (cards, alerts, headers, inputs, step icons).
* Web mobile responsive in progress: 103 visual conflicts across 85 screens listed for decision. Web app next.

---

## 18. Outcomes, output volume and results to collect

### Shipped
* New website, live.
* New app (web and mobile) launched Oct 16, 2026, built by PFA's team from our designs.
* Engagement extended from audit and redesign into CRO, QA, design system, marketing design and new feature design.

### Output volume (approximate)
| Item | Count |
|---|---|
| Support tickets analysed | 875 |
| Issues logged (platform register) | 118, consolidated to 66 plus book and ticket themes |
| Screens in the consistency audit | 435 |
| Designed screens across 3 surfaces | about 400 |
| Mobile screens aligned to the design system | 268 |
| Activation scenarios / client questions | 38 / 94 |
| Dashboard state engine scenarios | 22 |
| Platform components built | about 83 |
| Text styles documented | 108 |
| Text layers corrected for case / buttons | 3,354 / 260 |
| FAQs written | 30 |
| Industries / business types mapped | 19 / 79 |
| Modules designed | onboarding, activation, home, allocation, settings, scoring, badges, profit distributor, debt crusher, profit planner, rollout plan, owner's draw, pre allocation, coaching portal, ORCA, notifications, 2FA, membership, guided tours, dark theme |

### Results to collect before publishing
* Website: homepage engagement, bounce, scroll depth, click through to signup (baseline 5.5%), sessions reaching the app (baseline 7 of about 2,500).
* App: bank connection rate (baseline about 12.5 to 13%), first allocation completion (baseline 6.6% or 8%), trial to paid, 90 day retention (baseline about 2%), share choosing Dream First.
* Support: cancellation ticket share (baseline 44%), billed after delete tickets.
* Beta usability test task success and difficulty scores.
* A quote from Jason or Richard.
* Client approval to publish, and which numbers may be shown.

---

## 19. Key decisions and principles

* **Bank connection is the activation event.** 86% of trials expired without it. Design surfaces it, never buries it.
* **Comprehension before conversion.** Honour the book's promise of simplicity and clear steps.
* **Dream First is the hero path.** Plaid and manual are secondary, and the copy is honest about the manual work.
* **Colour grammar is semantic.** Green only for positive money outcomes. Action blue only for interactive elements. Orange is accent only.
* **Account names carry meaning.** Naming conflicts are comprehension failures, not cosmetics.
* **CAPs change quarterly.** Use checkpoint trackers, not smooth progress bars.
* **Measure pace, not position** for long plans.
* **Remove before adding.** The most stripped back version usually won (score labels, blog images, carousel).
* **Show, do not invent:** marketing copy only claims what real screens show.
* **Flag, do not assume:** open business rules go to Jason as flags rather than being designed around.
* **Never break what is built:** later system work keeps developed screens visually stable.

---

## 20. Challenges and how we handled them

* **Owner's Comp. vs Owner's Pay.** The book says Owner's Comp, parts of the app said Owner's Pay. Flagged from June onward as a blocker across every surface.
* **Three names for one score** (Allocation Score, Financial Health Score, Profit First Score). Flagged for a single decision.
* **The jar metaphor** produced 520% fills. Replaced with flow and checkpoint thinking.
* **Coach portal model shift** from people to businesses mid design. Rebuilt roster, licensing and every flow around the business.
* **Release regressions** (pre allocation dropped) fixed with mobile first before and after reviews.
* **Client feedback loops:** the web Profit Distributor in a drawer was rejected, rebuilt as full pages. A tabbed manage screen was rejected, replaced with single screen layouts. Over built score designs were cut back to the client's structure.
* **Original brand colours failed accessibility.** Built the evidence rather than just asserting it.
* **Working with an incoming marketing vendor** without overlap or friction, by defining ownership clearly and staying positive.
* **Developed screens vs a new design system:** aligned 268 screens without visible change to what was already built.

---

## 21. Open items at time of writing

* Owner's Comp. vs Owner's Pay naming.
* Score name and band labels; score formula.
* Canonical orange hex.
* Debt Crusher rules (interest inclusion, remainders, validation).
* Profit Distributor percentage base and envelope behaviour.
* International / manual mode pricing.
* Mid cycle upgrade proration.
* Rollout plan edit rules sign off.
* Web mobile and web app design system alignment.

---

## 22. Case study angles, headlines and quotes

**Possible titles**
* "From book to bank account: redesigning the Profit First App around the one action that keeps users"
* "Signups and cancellations were tracking each other. We designed them apart."
* "86% weren't leaving. Their trial was just running out."

**Story arcs**
1. **The activation story:** data showed the real churn driver, we redesigned everything toward bank connection.
2. **The comprehension story:** a bestselling book sends 2,000 readers a week to a site that did not explain the product.
3. **The partnership story:** a fixed scope audit became an ongoing design partnership across 3 surfaces, launch, CRO and marketing.
4. **The system story:** 400 screens, 3 surfaces, one design system, aligned without breaking a developed product.

**Client quotes (from the discovery call)**
* "We need the signups and the cancellations to diverge."
* "We go through the onboarding process and we kind of dump them out to the dashboard."
* "We have the developers, we have the marketing and the branding, we're just missing this piece."

**Visuals to pull**
* Before and after homepage (old site vs new hero).
* Old 15 step onboarding vs new activation checklist.
* The audit funnel (100% → 55.4% → 5.5%).
* Dashboard on 3 surfaces side by side.
* Profit Planner overview, badges material ladder, dark theme pair.
* Design system token board.

---

## 23. Appendix

### Glossary
* **CAP / TAP:** current and target allocation percentages.
* **Real Revenue:** deposits minus materials and subcontractor pass throughs.
* **Allocation Day:** the day money is split (formerly Transfer Day).
* **Rollout plan:** quarterly steps from CAPs to TAPs.
* **DFB:** Dream First Bank, the automated partner bank path.
* **PFP:** Profit First Professional (coach).
* **Momentum / milestones:** the 8 milestone scoring system.
* **ORCA:** the AI coaching assistant in the coach portal.

### People
* **Jason Petro:** co founder, product owner, decision maker on naming, rules, pricing and book fidelity.
* **Richard:** CTO, business rules and data logic.
* **Mike Michalowicz:** author of *Profit First*.
* **UXTeam:** Chintan Bhatt, Vishal Kumar, Utsav Shrivastava, plus UI designers and researcher.

### How we worked (optional section for the case study)
UXTeam ran this as an AI enabled studio with human oversight: research synthesis, ticket classification, audit registers, HTML prototypes and large scale Figma operations (audits, style alignment, multi surface builds) were accelerated with AI tools connected directly to Figma and Mobbin, while every direction, decision and review stayed with the team.

**[Internal] Key files**
* Product design file: `wCF3nLffB5tNBZPOSN2QzM`
* Developer facing design file: `rznYmRqEGCRIa4HiTG7kZj`
* Design system file: `c6sMgpcsvn4dWVrkrlPhgS`
* Design system sync file: `u6JjrzDAQ9Tqb06KiEjCiN`
* Website file: `qM0eVUwrav7Q4aMKF2gqbV` (also `r5T8JMkEX0ramiQEq5r4V3` for pricing and copy updates)
* Decks file: `3RSAbgaZDfUgOpf4UNyabj`

### Sources
Project files: Discovery Transcript, ProfitFirst Proposal 1, PFA Requirements for Audit, profitfirst sprint timeline, Website Data, Key Competitors, Mobile App Flow, Webapp Flow, HubSpot and Ripple ticket exports, Ripple Analytics, App Google Analytics, PFA Support Ticket Pattern Analysis, competitor PDFs (YNAB, Found, Relay), pfa homepage v10, the *Profit First* book, PFA social knowledge base. Plus project memory and working sessions from May 2 to Dec 9, 2026.
