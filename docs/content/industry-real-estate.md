# Real estate platforms: content strategy

Page: `src/pages/industry-real-estate.html` · CSS: PART AA (`src/css/parts/part-aa-realty.css`) · Status: draft, copy pending sign-off from Chintan.

Reference: the FinTech and insurance page in Figma (3548:7104). Like that page, this one is about the industry and its problems. Client work is the proof, not the subject.

## 1. The page in one line

**Job:** show leaders of real estate platforms that UXTeam understands how their kind of platform works, where it loses people, and how we fix it.
**Reader:** founders, CPOs, growth and marketing leads at property portals and marketplaces, brokerage and agent platforms, rental and property management products, commercial real estate, investment platforms, and home buying and mortgage tools.
**Action:** Book a Discovery Call. The lower-commitment route is "Start with an Audit".

## 2. The strategy behind the story

- **Audience truth.** Every real estate platform has two sides: people who list (agents, brokers, landlords, property managers, owners) and people who look (buyers, renters, investors, occupiers). A deal happens only when both act. Property is a big, slow decision made on a small screen, so people stop the moment something is unclear: fees, availability, who will call them, what happens next.
- **Brand truth.** UXTeam designs for both sides, starts with the platform's numbers, and has measured real estate results (VORO, AgentSelect).
- **Organizing idea: every deal needs two yeses.** The hero names the outcome (searches turned into deals). The journey shows where deals stall, stage by stage, and ends at the goal: keys in hand. Results at a glance proves it early. Services and success stories show the range and the proof. The platform check turns the idea into six checks on both sides, with the audit as the first step.

What the page gives up: it does not list generic real estate features (virtual tours, maps) or claim clients in every segment. Earlier drafts had "Who we design for", "Where platforms leak", a real estate UX audit preview and client voices. The owner asked for sections in the spirit of the FinTech and insurance page instead, so each of its section types now has a real estate version (section 5).

## 3. Beliefs to build, and objections to answer

| The reader needs to believe | Where |
|---|---|
| They know where people drop off on a platform like mine | Where deals stall: five stages from search to close |
| Other real estate teams trust them, and it shows in numbers | Results at a glance: Karim Belcaid of AgentSelect, VORO's onboarding result |
| They can do what we need now | Services, grouped by the buyer's question |
| They have done it in real estate | Success stories: VORO, AgentSelect |
| They know what good looks like, on both sides | Platform check: six checks, for searchers and for listers |
| There is a low-risk way to start | Platform check closing row: a prioritized report in about 3 days, fixed fee quoted after one call |
| Working with them is safe and fast | Process, Why UXTeam (with Daniel Shamooil of VORO), FAQ |

| Objection | Answer on the page |
|---|---|
| "You are a generalist agency." | A journey and six checks specific to property platforms, two real estate clients in their own words |
| "We can't redesign everything." | Start with an audit: a prioritized report in about 3 days after analytics access |
| "Our listers and our searchers need different things." | The platform check tags each check for searchers or listers; FAQ: "How is real estate platform design different?" |
| "AI will be bolted on." | Services and FAQ: AI that shows its reasoning and keeps a person in control |
| "Our data and IP." | Why UXTeam and FAQ: mutual NDA, full IP ownership |

## 4. Structure

| # | Section | Story beat | Weight | Built from |
|---|---|---|---|---|
| 1 | Hero: "Design that turns property searches into deals" | Answer | High | **New:** `partials/sections/hero-split-realty.html` (split hero on the homepage hero base, logo marquee) |
| 2 | Where deals stall: "Where property journeys lose people" | Tension | High | **New:** `partials/sections/journey-goal.html` |
| 3 | Results at a glance: a client quote and three numbers | Early proof | Medium | **New:** `partials/sections/results-glance-realty.html` |
| 4 | What we do: "Services built for real estate platforms" | How (offer) | High | Services band, Deep Navy (Part C), real estate copy |
| 5 | Success stories: "How we've helped real estate platforms" | Proof | High | Outcome cards (Part C) |
| 6 | Platform check: "What makes a property platform easy to act on?" | What good looks like, and the first step | High | **New:** `partials/sections/platform-check.html`, Warm Glow band |
| 7 | How we work: "From first audit to final result" | How (process) | Medium | `partials/sections/process.html`, unchanged |
| 8 | Why UXTeam: "Why real estate teams choose UXTeam", then a client quote | Why us | Medium | `partials/sections/reasons-grid.html` |
| 9 | FAQs: "What we observe, think, and learn" | Objections | Low | FAQ (Part C), approved heading and groups |
| – | Booking card and footer | Ask | – | Global, not in the page |

Bands: one Deep Navy (services) and one Warm Glow (platform check).

## 5. From the FinTech and insurance page: what we took, and the twist

| FinTech and insurance section | Real estate version | Why it differs |
|---|---|---|
| Split hero with product screens fading out | The same layout, with six real estate screens (search with a map, listing, tour booking, application, agent dashboard, landlord portal); the logo strip stays under the hero | Real estate buyers recognize their own screens first |
| Journey strip, five stages on a dashed path | Search, compare, tour, apply, close, each named by what goes wrong; the path ends at a G4 node: "Keys in hand" | A property journey has a clear finish line, so the path leads somewhere |
| Results at a glance, numbers on a gradient strip | Karim Belcaid's quote, then 21% to 30.7% (VORO onboarding), 450+, 3 days on a Mist panel with hairlines | The system keeps gradients for G4 accents and bands; a Mist panel is the content surface |
| Trust check, a white scorecard on Deep Navy | Platform check, a white scorecard on Warm Glow, each check tagged "For searchers" or "For listers", the audit in a Mist closing row; no shadow | Navy is already the services band (one per page); trust in real estate is about both sides acting, not only security |
| Why grid and a client quote | Six reasons on hairlines, then Daniel Shamooil's quote beside the VORO logo | Same shape; the reasons speak to two-sided platforms |
| FAQ with "How is FinTech design different?" | "How is real estate platform design different?" | Same question, real estate answer |
| Its own "Let's talk" section | The global booking card | The booking card and footer are global on every page |

## 6. Copy

### Hero
- Eyebrow: Real estate platforms
- H1: Design that turns property searches into deals
- Sub: Product, web, and app design for property portals, brokerages, rental platforms, and PropTech teams, starting with where people stop short of getting in touch.
- CTA: Book a Discovery Call
- Screens: property search with a map, tour booking, rental application, listing page, agent dashboard, landlord portal

### Where deals stall
- Eyebrow: Where deals stall
- H2: Where property journeys lose people
- Intro: Buying or renting is a big decision made on a small screen. When a step feels slow or unclear, people go back to search.
- 01 Search · Filters miss how people choose. · People shop by budget, commute, and schools, not only by beds and baths.
- 02 Compare · The real cost stays hidden. · Fees, deposits, and service charges show up late, so shortlists fall apart.
- 03 Tour · A viewing takes a phone call. · No open times online, so people wait for a callback, or book elsewhere.
- 04 Apply · The form asks for everything at once. · Documents and references up front, and no way to save and come back.
- 05 Close · Nobody says what happens next. · Silence between offer and keys means more calls and fewer referrals.
- Goal: Keys in hand

### Results at a glance
- Eyebrow: Results at a glance
- "UXTeam understands the commercial aspect of business. They communicate efficiently, deliver on time, maintain consistency in quality, and help us move from ideation to activation much faster." Karim Belcaid, COO, AgentSelect, Melbourne, Australia
- 21% → 30.7% · VORO agent onboarding, in a 4-week A/B test
- 450+ · Projects designed, across B2B and consumer products
- 3 days · To a UX audit report, after analytics access

### What we do
- UX audit: Find where searches, listings, and inquiries lose people, before you redesign.
- UX strategy workshop: A working session with your product, growth, and sales leads that ends in a prioritized roadmap tied to your growth metrics.
- Product and app design: Search, listing pages, tenant and agent portals, and the dashboards people use every day.
- Web and marketing design: Websites that explain your platform to both sides and turn visits into sign-ups and inquiries, built in Webflow or WordPress.
- AI design for B2B products: Search assistants, valuation tools, and lead routing that show their reasoning and keep a person in control.
- Conversion optimization: Sign-up, listing, inquiry, and application funnels, tested and measured.
- Design systems: One system for every product, market, and team shipping your platform.

### Success stories
- Eyebrow: Success stories
- H2: How we've helped real estate platforms
- Intro: Recent work for a PropTech brokerage and an agent matching platform.
- VORO (PropTech · Brokerage platform): Redesigned the website and app for independent agents. Sign-ups and onboarding both rose. · 4.0% → 5.4% agent sign-ups
- AgentSelect (Real estate · Agent matching): Restructured the website that matches homeowners with agents. More paid visits became leads. · +20 to 30% lead generation
- Note: VORO: agent sign-ups rose from 4.0% to 5.4% and onboarding from 21% to 30.7% in a 4-week A/B test of the new homepage, with about 600K visitors per variant. AgentSelect: lead generation and conversion measured after launch.
- CTA: Read All Success Stories

### Success stories
- Eyebrow: Success stories
- H2: How we've helped real estate platforms
- Intro: Recent work for a PropTech brokerage and an agent matching platform.
- VORO (PropTech · Brokerage platform): Redesigned the website and app for independent agents. Sign-ups and onboarding both rose. · 4.0% → 5.4% agent sign-ups
- AgentSelect (Real estate · Agent matching): Restructured the website that matches homeowners with agents. More paid visits became leads. · +20 to 30% lead generation
- Note: VORO: agent sign-ups rose from 4.0% to 5.4% and onboarding from 21% to 30.7% in a 4-week A/B test of the new homepage, with about 600K visitors per variant. AgentSelect: lead generation and conversion measured after launch.
- CTA: Read All Success Stories

### Platform check
- Eyebrow: Platform check
- H2: What makes a property platform easy to act on?
- Intro: Six things we check on every real estate platform we work on, for the people who look and the people who list.
- Scorecard head: Real estate platform check · 6 checks · both sides
- For searchers · The full cost shows on the listing. · Price, fees, and deposits appear before anyone has to ask.
- For searchers · Every listing answers the first questions. · Floor plan, availability, and the area are a scroll away, not a phone call.
- For searchers · A viewing takes one step. · Open times online, and a way to reach out without being chased.
- For searchers · Applications and offers show their status. · People see where things stand, and save their progress as they go.
- For listers · Listers can post from a phone. · Agents and landlords get a listing live without sitting at a desk.
- For listers · Every lead gets a fast, named reply. · Inquiries reach the right person, and people see who will answer and when.
- Closing row: Our UX audit checks all six, plus your key flows. · A prioritized report in about 3 days after analytics access. A fixed fee, quoted after one call. · Start with an Audit

### Why UXTeam
- We design for both sides · We start with your numbers · Senior people lead · Design and build together · AI speeds the work · Confidential from the first call. Lines in the page.
- "UXTeam has been a reliable and professional partner that consistently delivers high-quality work while integrating seamlessly with our team. They've made scaling and execution significantly easier for us." Daniel Shamooil, Founder and CEO, VORO, New York, USA

### FAQ
Our approach: What kinds of real estate platforms do you work with? · How is real estate platform design different? · Can you design for both sides of a platform at once? · Do you use AI? · Do you guarantee results?
Working together: How do we get started? (open) · How much does it cost? · Can you work with our developers? · How do NDA and IP ownership work?

## 7. Claims check

- Numbers used: VORO (4.0% to 5.4%, 21% to 30.7%, 4-week A/B test, about 600K visitors per variant), AgentSelect (+20 to 30% lead generation), 450+ projects, the founder's 20+ years in design, about 3 days to an audit report. All from the knowledge file's safe list.
- "3 days" appears twice (results at a glance and the platform check's closing row), as on the FinTech and insurance page. Drop one if it reads as repetition.
- Quotes are verbatim from the knowledge file, section 9.
- The journey stages and the six checks describe common problems and what we look for, not findings about any client. No number is attached to them.
- Nothing taken from section 12 of the knowledge file.

## 8. Open questions

1. Can the page name AgentSelect and VORO and quote Karim Belcaid and Daniel Shamooil? (All on the live site.)
2. Which six client screens can the hero show?
3. Are there other real estate clients (portals, rental, commercial, investment) we can name, or a third result?
4. Does Chintan agree with the five journey stages and the six platform checks?
5. Should the page get a Figma frame before it goes live?
