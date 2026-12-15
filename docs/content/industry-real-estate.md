# Real estate platforms: content strategy

Page: `src/pages/industry-real-estate.html` · CSS: PART AA (`src/css/parts/part-aa-realty.css`) · Status: draft, copy pending sign-off from Chintan.

Reference only: the FinTech and insurance page in Figma (3548:7104). This page keeps its system and section order where they serve the reader, and changes the story to fit how real estate platforms work.

## 1. The page in one line

**Job:** show the leaders of real estate platforms that UXTeam understands both sides of their market and has measured results on each.
**Reader:** founders, CPOs, growth and marketing leads at brokerages, agent platforms, portals and PropTech products (B2B and B2B2C).
**Action:** Book a Discovery Call. The lower-commitment route is "Start with an audit".

## 2. The strategy behind the story

- **Audience truth.** A real estate platform is a two-sided market. Agents, brokers and teams (supply) and buyers, sellers and renters (demand) both have to act before a deal happens. A platform can lose either side, and it usually loses them at different moments.
- **Brand truth.** UXTeam has measured proof on both sides: VORO on the agent side (sign-ups and onboarding) and AgentSelect on the customer side (homeowner leads).
- **Organizing idea: both sides of the deal.** Every section answers one part of it. The hero names it, the lanes section shows where each side leaks, the results prove one win per side, and the FAQ handles "can you do both at once?".

What the page gives up: it does not claim to know the reader's metrics, and it does not list generic real estate features (virtual tours, maps). It stays on the two places money is lost: agents who don't join or stay, and customers who don't reach out.

## 3. Beliefs to build, and objections to answer

| The reader needs to believe | Where |
|---|---|
| They understand our market, not just design | Lanes section: six stops in our language, each with its metric |
| They have done this for platforms like ours | Results: VORO and AgentSelect, one per side |
| Clients trust them | The AgentSelect COO quote, then three company numbers |
| They can do what we need now | Services grouped by the buyer's question, and the process |
| Working with them is safe and fast | Why UXTeam, the FAQ |

| Objection | Answer on the page |
|---|---|
| "You are a generalist agency." | Two real estate results and the two-sided view |
| "We can't redesign everything." | Start with an audit: a prioritized report in about 3 days after analytics access |
| "Agents and customers need different things." | That is the page's point: two lanes, two sets of metrics |
| "AI will be bolted on." | Services and FAQ: AI that shows its reasoning and keeps an agent in control |
| "Our data and IP." | Why UXTeam and FAQ: mutual NDA, full IP ownership |

## 4. Structure

| # | Section | Story beat | Weight | Built from |
|---|---|---|---|---|
| 1 | Hero: "We design for both sides of the deal" | Answer | High | Homepage hero + logo marquee (Part C), inner H1 64 |
| 2 | Where platforms leak: "Every deal needs two yeses" | Tension | High | **New:** `partials/sections/two-sided-journey.html` |
| 3 | Measured results: "Results on both sides of the market" | Proof | High | Outcome cards (Part C) |
| 4 | In their words: client quote and three numbers | Trust | Medium | **New:** `partials/sections/client-quote-numbers.html` |
| 5 | What we do: "Services built for real estate platforms" | How (offer) | High | Services band, Deep Navy (Part C), real estate copy |
| 6 | How we work: "From first audit to final result" | How (process) | Medium | `partials/sections/process.html`, unchanged |
| 7 | Why UXTeam: "Why real estate teams choose UXTeam" | Why us | Medium | **New:** `partials/sections/reasons-grid.html`, Warm Glow band |
| 8 | FAQs: "What we observe, think, and learn" | Objections | Low | FAQ (Part C), approved heading and groups |
| – | Booking card and footer | Ask | – | Global, not in the page |

Bands: one Deep Navy (services) and one Warm Glow (why). The lanes CTA is a Mist panel, not a band.

## 5. Brainstorm: the new sections

**Where platforms leak.** Options considered:
1. Two columns of pain points, agent and customer. Rejected: reads as a list and hides the point that both sides must meet.
2. A funnel. Rejected: a funnel has one side.
3. **Chosen:** two lanes of three stops each (Join, Set up, Work / Search, Decide, Reach out) whose dashed paths meet at one node, "The deal". Each stop names the metric it moves, so the section also says "we measure". Text sits on the outside of each lane so the paths run close and one fixed SVG joins them. Below 1000px each lane is a vertical timeline with the deal between them.

**In their words.** The quote carries the trust beat on its own, so it gets a quiet, centered Besley Italic treatment rather than a card. Three safe numbers sit under it on hairlines, so trust is followed by scale.

**Why UXTeam.** The approved four-column why section needs the What we do scope, so this page has its own six reasons on a 3 by 2 hairline grid, with Phosphor Light icons and label-style titles.

## 6. Copy

### Hero
- Eyebrow: Real estate platforms
- H1: We design for both sides of the deal
- Sub: Product, web, and app design for real estate platforms, starting with where agents drop off and where buyers, sellers, and renters stop short of reaching out.
- CTA: Book a Discovery Call

### Where platforms leak
- Eyebrow: Where platforms leak
- H2: Every deal needs two yeses
- Intro: Agents and customers drop off at different moments. We design for both, and track the metric each stop moves.
- Agent side (Agents, brokers, and teams)
  - 01 Join · The pitch skips the money question. · Agents weigh splits, fees, and tools first. Bury them and they leave. · Agent sign-up rate
  - 02 Set up · Setup stalls before the first listing. · Paperwork comes first and the payoff comes late, so new agents go quiet. · Onboarding rate
  - 03 Work · The tools add work to a full day. · Leads, listings, and clients live in different places, and the phone view is an afterthought. · Weekly active agents
- Customer side (Buyers, sellers, and renters)
  - 01 Search · The filters don't match how people choose. · People shop by budget, commute, and schools, not only by beds and baths. · Search to listing view
  - 02 Decide · Listings raise more questions than they answer. · Missing fees, floor plans, or dates send people back to the portal. · Listing to inquiry
  - 03 Reach out · The contact form feels like a trap. · People fear a flood of calls, so they never press send. · Cost per lead
- The deal: Both sides say yes.
- CTA band: Not sure which side is leaking? · A UX audit shows you where, in a prioritized report about 3 days after analytics access. · Start with an Audit

### Measured results
- Eyebrow: Measured results
- H2: Results on both sides of the market
- Intro: One platform needed more agents, the other more homeowners reaching out.
- VORO (PropTech · Agent side): Redesigned the website and app for independent agents. Sign-ups and onboarding both rose. · 4.0% → 5.4% agent sign-ups
- AgentSelect (Real estate · Customer side): Restructured the website that matches homeowners with agents. More paid visits became leads. · +20 to 30% lead generation
- Note: VORO: agent sign-ups rose from 4.0% to 5.4% and onboarding from 21% to 30.7% in a 4-week A/B test of the new homepage, with about 600K visitors per variant. AgentSelect: lead generation and conversion measured after launch.
- CTA: Book a Discovery Call

### In their words
- Quote: "UXTeam understands the commercial aspect of business. They communicate efficiently, deliver on time, maintain consistency in quality, and help us move from ideation to activation much faster." Karim Belcaid, COO, AgentSelect · Melbourne, Australia
- 450+ projects designed, across B2B and consumer products · 8+ years in business, with offices in India, the UAE, and the USA · 3 days typical time to a UX audit report, after analytics access

### What we do
Seven services under the three buyer questions, copy in the page. Each line names a real estate use: agent drop-off and lead loss (audit), brokerage leads in the workshop, agent dashboards and search and listing flows (product), websites that win agents and inquiries (web), search assistants and lead routing that keep an agent in control (AI), sign-up, inquiry and lead funnels (conversion), one system across every market (design systems).

### Why UXTeam
We've worked both sides · We start with your numbers · Senior people lead · Design and build together · AI speeds the work · Confidential from the first call. Lines in the page.

### FAQ
Our approach: Which real estate platforms do you work with? · Can you design for agents and customers at once? · Do you use AI? · Do you guarantee results?
Working together: How do we get started? (open) · How much does it cost? · Can you work with our developers? · How do NDA and IP ownership work?

## 7. Claims check

- Numbers used: VORO (4.0% to 5.4%, 21% to 30.7%, 4-week A/B test, about 600K visitors per variant), AgentSelect (+20 to 30% lead generation), 450+ projects, 8+ years, about 3 days to an audit report. All from the knowledge file's safe list or the approved case studies.
- The six stops are UXTeam's view of where platforms lose people, written as observations, not client data. No number is attached to them.
- Nothing taken from section 12 of the knowledge file.

## 8. Open questions

1. Can the page name AgentSelect and quote Karim Belcaid? (Both are on the live site.)
2. Are there other real estate clients (portals, rental, commercial) we can name, or a third result?
3. Does Chintan agree with the six stops and their metrics?
4. Should the page get a Figma frame before it goes live?
