# VORO × UXTeam
## Case study source document

*Compiled Dec 11, 2026 from the fourteen VORO Figma files UXTeam shared: the IA and user flow boards, Voro - Client, Voro Client - Chintan, VORO Extra, VORO - Website, [Internal] VORO - Visual Design, VORO - Brand Guidelines, the [Internal] VORO Deck, and a second batch: the VORO Website - Sitemap board, [Ready for Dev] VORO - Website, VORO (Portal - Design System), VORO (Real Estate Portal) and VORO - Marketing Collaterals. Also from `knowledge/uxteam-website-knowledge.txt` (live story #15, the published testimonial, the approved results) and `docs/BRAND-GUIDE.md`.*

---

## How to use this document

* This is the **raw source** for the VORO case study. The story and page copy are in `docs/CASE-STUDY-VORO-STORY.md`.
* **[Internal]** lines are never published.
* **[Confirm …]** marks anything the files do not state: a gap UXTeam asked us to fill ourselves. Each one stays visible on the page until UXTeam or VORO confirms it.
* **The only approved numbers** are the homepage A/B test results: agent sign-ups 4.0% to 5.4%, onboarding 21% to 30.7%, a 4-week test with about 600K visitors per variant. The work covered the whole website and product, but **the numbers come from the homepage test, and the page must say so** (BRAND-GUIDE.md, claims rules).
* None of the fourteen Figma files mention the A/B test, its variants or its results. The figures come from the brand guide only.
* No em dashes in the prose, per UXTeam's copy rule.

---

## 1. Snapshot

| Item | Value |
|---|---|
| Client | VORO (Virtual Online Realty Office), a cloud real estate brokerage for independent agents |
| Where | New York, USA. Offices in Manhasset, NY and Boca Raton, FL (email footers and deck) |
| Founded | 2010 or 2012 [Confirm]: email footers say "©2010-2025", the website timeline and deck say 2012 |
| Industry | PropTech, real estate brokerage |
| Founder | Daniel Shamooil, Founder and CEO (published testimonial) |
| UXTeam's role | Embedded design partner: brand, website, sign-up and onboarding, agent and team portal, emails, marketing design (billboards, social, deck) |
| Engagement | About three years, 2024 to 2026 [Confirm]. Evidence: deck UI dated July 2024, "©2010-2024" on the first sign-up redesign, IA comment Feb 5, 2025, client review May 16 to June 19, 2025, "Brand Guidelines 2025", website timeline to 2026. Live story #15 calls it ongoing [Confirm whether still ongoing] |
| Approved results | Agent sign-ups 4.0% to 5.4%; onboarding 21% to 30.7%; 4-week homepage A/B test; about 600K visitors per variant |
| Testimonial (published) | "UXTeam has been a reliable and professional partner that consistently delivers high-quality work while integrating seamlessly with our team. They've made scaling and execution significantly easier for us." Daniel Shamooil, Founder & CEO, Voro |

## 2. The client and the business

* VORO is a cloud brokerage: agents work from anywhere, keep a larger share of their commission and get the back office from VORO.
* Brand line: **"Freedom for agents. Trust for clients."**
* Mission: "Empower real-estate agents to operate independently and maximize commission via a high-tech cloud-based brokerage."
* Vision: "Build the most agent-centric virtual brokerage in the U.S., driving innovation and agent success nationwide."
* Values: Empowerment, Innovation, Transparency, Community, Growth.
* Two audiences on one website: agents (to recruit) and buyers, sellers and renters (clients of those agents).
* Business model: membership plans per state. [Internal] Plan prices, commission splits, caps, sign-up fees, referral payouts and multi-state discounts are commercial terms; never publish them.
* **Why sign-ups are the one metric:** a brokerage like VORO grows by the number of good agents who join and stay. Every agent who signs up and finishes onboarding is revenue; every one lost in the website or the sign-up was already paid for in marketing (billboards, social, referrals).

## 3. The people (end users)

* **Independent agents**, often licensed in several states, deciding whether to move their license to VORO. They weigh what they keep, the support they get and how hard the move is. [Confirm: inferred from the sign-up questions and the Join Us page]
* **Team leads**, who run a team inside VORO: seats, invites, plans and commission splits for their agents.
* **Invited agents**, who join through a team lead's invitation.
* **Brokerage admins** at VORO, who review each transaction's documents before an agent can close.
* Clients (buyers, sellers, landlords, tenants) and third parties (lenders, title, escrow) appear only as contacts and signers, not as users.

## 4. The problem

* **Website:** no screenshot of the old voro.com homepage is in the files, and the web archive is blocked from this environment. [Confirm: old homepage capture from VORO or the web archive] The audit finding on the page (one message for every audience, the case for joining buried) is inferred from the new design's choices: the new homepage puts "Join VORO" in the hero, the menu and repeated bands, and adds Join Us, Pricing and For Teams pages. [Confirm the finding]
* **Sign-up (real "before", VORO Extra, Screenshots page, groups 20:2 and 20:10):** the old live flow had a "Hi, I'm Jessica!" helper avatar, one question per screen ("What is your date of birth?", "What is your address in USA?", "Are you a member of a Board of Realtors?"), a six-stage bar (Create account, Application, Plan selection, ICA, Payment, Thank you), plain plan cards, an embedded agreement and a long checkout-style billing form. There was no path for teams. [Internal] The captures hold test personal data (a name, an email, a birth date, an address); crop or blur before publishing.
* **Daily work:** NAR survey quoted in VORO's deck: 45% of agents say paperwork and admin take the most time of their job. [Confirm: NAR survey year and source before publishing]
* **Baselines:** 4.0% of homepage visitors signed up as agents, and 21% completed onboarding, on the control side of the homepage test. [Confirm the base of the 21%: of agents who started onboarding]

## 5. What UXTeam did

### 5.1 Discovery, IA and flows (2025 boards, both [Internal])
* Information architecture of the VORO portal: Home, Login or Register, Choose Module (CRM, Transaction Management, VORO Academy). Transaction Management fully mapped: top navigation plus nine sidebar sections (Dashboard, Transactions, Listings, Documents, Tasks and Reminders, Reports, Analytics, Settings, Help and Support).
* Five end-to-end user flows (listings, transactions, documents, forms, tasks): about 375 steps and 15 decision points. Three ways to add a property (MLS search, an existing form file, or an address entered by hand). Closing a deal is gated by the brokerage admin's document review.
* UXTeam proposed the report KPIs (transaction volume, average cycle time, revenue generated, commission earned, time in each stage); VORO agreed.
* [Internal] Competitor names used as benchmarks on the boards (three transaction-management tools) are never published. Say "benchmarked leading transaction tools" if needed. The e-signature and payment vendors are VORO's stack: [Confirm before naming them].

### 5.2 Brand identity (Brand Guidelines 2025)
* Nine chapters: brand core, logo, colors, typography, iconography, imagery, graphics and patterns, UI elements, applications.
* Logo: VORO wordmark with a custom angular V, plus a standalone V mark. Sub-brands: VORO Real Estate, Insurance, Abstract (title), Lending. [Confirm which sub-brands launched]
* Colors: Royal Purple #5E42BC (primary), Electric Pink #F982FF (accent), Dark Indigo, Jet Black, Ghost White, plus Vivid Amber tints.
* Type: Plus Jakarta Sans; Mozilla Text tested for titles.
* Imagery rule: "We use only real-life imagery, no staged stock photos."
* Applications: billboards ("Be a Real Estate Entrepreneur. Operate your real estate business from anywhere, anytime."), print ad, Instagram posts, standing banner.
* An early website exploration used black and lime (Archive 292:351); the brand moved to Royal Purple and Electric Pink.

### 5.3 Website (VORO - Website)
* Final homepage 2948:25396 (1440), 2522:117890 (1920), tablet and mobile versions. Hero: "Results That Move you. Ready. Set. VORO." CTAs Join VORO and Find a Property.
* Pages: Home, Explore Listings (with and without map), Listing details, Join Us ("Winning is a Team Sport"), Pricing (individuals and teams), For Teams, About, Explore Agents, Explore Teams, News, Culture and Community, VORO Lending, VORO Title, VORO Academy, plus four forms (team questionnaire, join a team, title order, lending application).
* Style guide (colors, type scale, grid, spacing, icons) and a component library.
* Homepage concepts in dark and light, a typeface test and hero copy options (620:3326).
* [Internal] Site stats ($10B, 1,300+ agents, 50,000+, $250MM, 12 states) are VORO's own claims and contradict each other across files (1,000+ vs 1,200 vs 1,300+ agents; 10 vs 12 states). Never publish them as facts.

### 5.4 Sign-up and onboarding (Voro Client - Chintan, Visual Design)
* Get Started (4089:4905): "Getting Started is Simple": registration, onboarding review, orientation.
* Individual or team choice (4371:8920), then one Create an Account for everyone (VORO asked to unify registration, May 30, 2025).
* Eight steps with a vertical stepper always in view: Basic details, Agent credentials, Professional details, VORO membership, Review, Payment, W-9, Agreement. Team leads add Team details.
* Licenses across several states entered as a table (state, license number, expiry, MLS, board), with "Add state" and "state not listed".
* Membership chosen inside the flow, per state, with the cost broken down before payment.
* Three paths: individual agent, team lead, agent invited by a team (co-branded with the team's name).
* Every onboarding and seat event has an email (about 17 lifecycle emails across three audiences), placed inside the flow so VORO could check there were no gaps.
* Client direction during review: silver and grey instead of orange as the secondary color, less cartoonish illustrations, one formal icon style across product and emails.

### 5.5 Agent portal and team tools
* Dashboard: total sales year to date, commission earned, active deals, referral revenue, a monthly chart, notifications and quick links.
* Transactions: list with status (draft, active, closed, paid) and checklist progress; create transaction in steps; contacts, commission, compliance checklist (upload, in review, approved, close) and activity log.
* Team lead portal: seats, plans and commission split per agent, invites (pending, accepted, rejected, expired after seven days), pending payments, my agents with history.
* VORO Connect referral program: personal share code and link, referral overview, payouts and a monthly leaderboard. [Confirm VORO Connect is live]
* [Internal] Demo people and data in the screens (agent names, team names, addresses, emails) are fictional; blur emails if shown large. The founder's welcome letter, photo and signature on the thank-you screen need VORO's permission.

### 5.6 Marketing design
* Agent-recruitment billboards (1760×480 and 2240×720), social posts, a standing banner, and VORO's company profile deck. [Internal] The deck's financials, funding, investors, projections, team list and competitor table are never published.

### 5.7 Sitemap and the ready-for-dev website (second batch)
* Sitemap board (6U82sGOpWCHCvDn1LIt1l1): an old flat sitemap (25:919), the final sitemap (44:382) and a rationale note (44:381). Seven top-level items: Home, About Us, For Agents, For Teams, For Buyer/Sellers (Find an Agent, Find a Property, Sell a Property), Services (Mortgage Lending, Title Services) and Pricing. Secondary pages (News, Community and Culture, Training and Mentorship, Agent Resources, Contact) moved to the footer "to keep the focus on the primary conversion paths". Roughly 20 to 25 pages.
* [Internal] The rationale note names three competitor brokerages as references. Never publish them.
* [Ready for Dev] VORO - Website (QYdLpmTjvRJtz5slssjLC8): every page at desktop 1440, 1920, tablet 768 and mobile 375, in batches, plus a style guide, components and section components. Key frames: Homepage 4119:67732, Explore Listings with map 4119:67237, Listing Details 4119:65699, the page for states without listings 4119:66830, Join Us 4119:65456, For Teams 4119:63247, Explore Agents 4119:64396, Agent Details 4119:62941, forms (team questionnaire, team leader application from 4119:60680, title order, lending application, connect with a local expert 4119:61326, agent referral 6052:26453).
* Client-side experience: the hero pairs Join VORO Now with Find a Property; "match with a local expert" repeats across the site; in states without listings the page becomes a lead form ("While listings are currently displayed for New York and Florida, our agents serve clients across the U.S."); each listing shows its VORO agent beside the property with Order a title and Apply for lending, open house add to calendar and a mortgage calculator.
* No chat widget and no blog page were designed.
* [Internal] Frame 4119:61428 "Checklist" is a pasted internal document that routes form leads to named staff and email addresses. Never publish it. Pricing pages show plan prices and splits: never publish.

### 5.8 Portal design system and the real estate portal (second batch)
* VORO (Portal - Design System) (pMbZQ0br4B4jinvcuwebFN), marked Completed, last update Sep 8, 2025. Foundations (colors as variables: Royal Purple #5E42BC, Electric Pink #F982FF, neutral, blue, green, orange and red ramps, alpha; type: Plus Jakarta Sans for UI, Mozilla Text for headings; icons; logos; spacing on a 4px base; radius, borders, elevation) and components (alert, badge for statuses, button, cards, inputs with states, agent and admin navigation, vertical and horizontal steppers, tabs, tables, tooltips, pagination). The table family gives each record its own row type (transaction, listing, checklist, uploaded checklist with Get signed, document library, form template, e-sign envelope, activity log) with empty, default and hover states. No written principles. Do not publish component or token counts.
* VORO (Real Estate Portal) (O8A0cwSTZSrE1qnnScXo4U), marked ongoing: Email Templates, Onboarding, Team Lead Portal (new) and the Agent Portal.
* Agent portal: dashboard 3883:47233; Manage Transactions 3511:50848; Create Transaction wizard 3381:53173 (who you represent, contract type, other agent, property, documents, address); transaction detail stepper (transaction, contacts, bank account, commission); Document Checklist 3463:77655 with required and if-applicable documents moving through uploaded, signed, in review and approved (in review 3036:70027, approved 3036:69833); Activity Logs 3036:70251.
* Broker approval loop, from the designers' own notes [Internal wording]: the agent uploads everything, sends it for review, VORO admin approves, then the agent can close the transaction. On screen: Send for review, In review, Approved, Close transaction, with a comment field on each document.
* Team lead portal: My Invites 3029:110102 (pending, viewed, accepted, expired, with "expires in 3 days" and the next action: send reminder, make payment, resend), My Agents, Pending Payments 3029:110732 and payment success.
* Emails: an original set and an [UPDATED] set for team leads (application received, manage invitations, seat payment, invitations sent), invited agents (invitation 3990:7744, reminder, accepted, access granted, access removed, commission updated) and individual agents (application received, accepted).
* Expectations set in the screens: review within 24 to 48 hours, onboarded over the next two weeks, a refund if the application is not approved. "Any questions? Please call" sits on every onboarding screen. [Confirm before publishing the refund promise]
* No mobile screens and no designed empty states.

### 5.9 Marketing collaterals (second batch)
* VORO - Marketing Collaterals (irpDjxeRrPI9nVM4wmYPUb), marked completed: in-tool ads shown to agents inside the transaction software they already use (VORO Lending, Abstract, Insurance and Refer an Agent, 667:124), window stickers, a broker brochure, broker email templates, stationery (letterhead 499:575, folder 246:347, envelope 246:259), an attorney flyer, a recruiting highlight sheet, webinar promo banners and an insurance brochure.
* Recurring lines: "One Platform. Every Transaction. Zero Friction.", "Refer an Agent to VORO and get paid today!", "You are in control".
* [Internal] Never publish: the name of the transaction software that hosts the ads; the brokerage acquisition campaign (called confidential in the emails); staff, attorney and founder names, photos and contact details; pricing, splits, caps and platform stats in the brochures; the webinar banners with the founder's photo; the internal ChatGPT note on the ads slide.

## 6. Timeline [Confirm all phase timing]

Inferred from file dates only; rows on the page carry no dates.

| Phase | Inferred period |
|---|---|
| Brand and marketing | 2024 to 2025 H1 (deck UI July 2024, Brand Guidelines 2025; collaterals continue into 2026) |
| Sign-up and portal | 2024 H2 to 2025 H2 (first sign-up redesign 2024, final May to June 2025, design system updated Sep 2025) |
| Journeys and sitemap | 2025 H1 (IA comment Feb 2025) |
| Website and design system | 2025 H1 to 2026 H1 (ready for dev in batches) |
| Teams, test and rollout | 2026 (team lead portal marked new, 4-week homepage A/B test) |

## 7. Never publish

* Anything from the investor deck: revenue, funding ask, round terms, investors, projections, the competitor table, staff names.
* Competitor names used as references on the IA board and the website References page, and their screenshots.
* Client comment threads and reviewer names.
* Plan prices, commission splits, caps, fees and referral payouts.
* VORO's platform stats (agents, sales volume, commissions paid, transactions closed, states, retention, rankings) unless VORO confirms them in writing.
* The test personal data in the old sign-up captures.
* The founder's photo, signature or welcome letter without permission.
* The placeholder testimonial on the onboarding rail.
* Competitor brokerages named in the sitemap rationale, and the transaction software that hosts VORO's in-tool ads.
* The internal lead-routing checklist (4119:61428) and any staff or attorney contact details.
* The brokerage acquisition campaign and its emails.
* VORO Connect payouts, earnings and leaderboard figures.
