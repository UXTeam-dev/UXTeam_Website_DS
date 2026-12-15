# Real estate platforms: content strategy

Page: `src/pages/industry-real-estate.html` · CSS: PART AA (`src/css/parts/part-aa-realty.css`) · Status: draft, copy pending sign-off from Chintan.

Reference: the FinTech and insurance page in Figma (3548:7104). Like that page, this one is about the industry and its problems. Client work is the proof, not the subject.

## 1. The page in one line

**Job:** show leaders of real estate platforms that UXTeam understands how their kind of platform works, where it loses people, and how we fix it.
**Reader:** founders, CPOs, growth and marketing leads at property portals and marketplaces, brokerage and agent platforms, rental and property management products, commercial real estate, investment platforms, and home buying and mortgage tools.
**Action:** Book a Discovery Call. The lower-commitment route is "Start with an Audit".

## 2. The strategy behind the story

- **Audience truth.** Every real estate platform has two sides: people who list (agents, brokers, landlords, property managers, owners) and people who look (buyers, renters, investors, occupiers). A deal happens only when both act, and each side drops off at different moments. Property is also a big, slow decision, so people stop the moment something is unclear: fees, availability, who will call them.
- **Brand truth.** UXTeam designs for both sides, starts with the platform's numbers, and has measured real estate results (VORO, AgentSelect).
- **Organizing idea: every deal needs two yeses.** The hero names the outcome (searches turned into deals), "Who we design for" shows the range, "Where platforms leak" shows where each side is lost, services show how we fix it, and the stories prove it.

What the page gives up: it does not list generic real estate features (virtual tours, maps) or claim clients in every segment. "Who we design for" describes what we design for each kind of platform, not who we have worked with.

## 3. Beliefs to build, and objections to answer

| The reader needs to believe | Where |
|---|---|
| They know my kind of platform | Who we design for: six kinds, what we design, who uses it |
| They understand where we lose people | Where platforms leak: six stops in our language, each with its metric |
| They can do what we need now | Services, grouped by the buyer's question |
| They have done it in real estate | Success stories: VORO, AgentSelect |
| Clients trust them | The AgentSelect COO quote, then three company numbers |
| Working with them is safe and fast | Process, Why UXTeam, FAQ |

| Objection | Answer on the page |
|---|---|
| "You are a generalist agency." | Six platform kinds, two sides, metrics named in our language |
| "We can't redesign everything." | Start with an audit: a prioritized report in about 3 days after analytics access |
| "Our listers and our searchers need different things." | That is the page's point: two lanes, two sets of metrics |
| "AI will be bolted on." | Services and FAQ: AI that shows its reasoning and keeps a person in control |
| "Our data and IP." | Why UXTeam and FAQ: mutual NDA, full IP ownership |

## 4. Structure

| # | Section | Story beat | Weight | Built from |
|---|---|---|---|---|
| 1 | Hero: "Design that turns property searches into deals" | Answer | High | Homepage hero + logo marquee (Part C), inner H1 64 |
| 2 | Who we design for: "Built for every kind of property platform" | Who it is for | High | **New:** `partials/sections/platform-types.html` |
| 3 | Where platforms leak: "Every deal needs two yeses" | Tension | High | **New:** `partials/sections/two-sided-journey.html` |
| 4 | What we do: "Services built for real estate platforms" | How (offer) | High | Services band, Deep Navy (Part C), real estate copy |
| 5 | Success stories: "How we've helped real estate platforms" | Proof | High | Outcome cards (Part C) |
| 6 | In their words: client quote and three numbers | Trust | Medium | **New:** `partials/sections/client-quote-numbers.html` |
| 7 | How we work: "From first audit to final result" | How (process) | Medium | `partials/sections/process.html`, unchanged |
| 8 | Why UXTeam: "Why real estate teams choose UXTeam" | Why us | Medium | **New:** `partials/sections/reasons-grid.html`, Warm Glow band |
| 9 | FAQs: "What we observe, think, and learn" | Objections | Low | FAQ (Part C), approved heading and groups |
| – | Booking card and footer | Ask | – | Global, not in the page |

Bands: one Deep Navy (services) and one Warm Glow (why). The lanes CTA is a Mist panel, not a band.

## 5. Brainstorm: the new sections

**Who we design for.** Options: a row of industry chips (too thin to show understanding), a bento with image boxes (needs screens we don't have), or **six white cards** with a Navy audience tile (docs/GRAPHICS.md 4.2), what we design, and who uses it. Chosen: cards, because each names the platform's users, which sets up the two sides in the next section.

**Where platforms leak.** Options: a list of pain points (hides that both sides must meet), a funnel (has one side), or **two lanes of three stops** whose dashed paths meet at one node, "The deal". Chosen: the lanes. Each stop names the metric it moves, so the section also says "we measure". Below 1000px each lane is a vertical timeline with the deal between them.

**In their words.** The quote carries trust on its own, so it is a quiet, centered Besley Italic quote rather than a card, with three safe numbers under it.

**Why UXTeam.** The approved four-column why section needs the What we do scope, so this page has six reasons on a 3 by 2 hairline grid.

## 6. Copy

### Hero
- Eyebrow: Real estate platforms
- H1: Design that turns property searches into deals
- Sub: Product, web, and app design for property portals, brokerages, rental platforms, and PropTech teams, starting with where people stop short of getting in touch.
- CTA: Book a Discovery Call

### Who we design for
- Eyebrow: Who we design for
- H2: Built for every kind of property platform
- Intro: Each has two sides to serve, and each loses people in its own way.
- Property portals and marketplaces · Search, listing pages, and inquiries that help people choose a home and get in touch. · Buyers, renters, and sellers
- Brokerage and agent platforms · Recruiting sites, onboarding, and the CRMs and dashboards agents use all day. · Agents, brokers, and teams
- Rental and property management · Applications, leases, rent payments, and maintenance requests in one place. · Tenants, landlords, and managers
- Commercial real estate · Space search, deal rooms, and portfolio views for long, complex deals. · Occupiers, brokers, and owners
- Real estate investment · Onboarding, due diligence, and returns dashboards that investors can trust. · Investors and fund managers
- Home buying and mortgage tools · Affordability, pre-approval, offers, and closing, explained one step at a time. · First-time buyers and lenders

### Where platforms leak
- Eyebrow: Where platforms leak
- H2: Every deal needs two yeses
- Intro: Every platform has people who list and people who look. They drop off at different moments, and each moment has a metric we can move.
- Listing side (Agents, landlords, and property managers)
  - 01 Join · The pitch hides what it costs. · Listers weigh fees, commission, and tools first. Bury them and they go elsewhere. · Sign-up rate
  - 02 List · The first listing takes too long. · Long forms and photo uploads on a phone stall new accounts before anything goes live. · Time to first listing
  - 03 Respond · Leads land where no one is looking. · Inquiries, messages, and tour requests sit in different inboxes, so replies come late. · Lead response time
- Search side (Buyers, renters, and investors)
  - 01 Search · The filters don't match how people choose. · People shop by budget, commute, and schools, not only by beds and baths. · Search to listing view
  - 02 Decide · Listings raise more questions than they answer. · Missing fees, floor plans, or move-in dates send people to another site. · Listing to inquiry
  - 03 Reach out · The contact form feels like a trap. · People fear a flood of calls, so they never press send. · Cost per lead
- The deal: Both sides say yes.
- CTA band: Not sure which side is leaking? · A UX audit shows you where, in a prioritized report about 3 days after analytics access. · Start with an Audit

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

### In their words
- Quote: "UXTeam understands the commercial aspect of business. They communicate efficiently, deliver on time, maintain consistency in quality, and help us move from ideation to activation much faster." Karim Belcaid, COO, AgentSelect · Melbourne, Australia
- 450+ projects designed, across B2B and consumer products · 8+ years in business, with offices in India, the UAE, and the USA · 3 days typical time to a UX audit report, after analytics access

### Why UXTeam
We design for both sides · We start with your numbers · Senior people lead · Design and build together · AI speeds the work · Confidential from the first call. Lines in the page.

### FAQ
Our approach: What kinds of real estate platforms do you work with? · Can you design for both sides of a platform at once? · Do you use AI? · Do you guarantee results?
Working together: How do we get started? (open) · How much does it cost? · Can you work with our developers? · How do NDA and IP ownership work?

## 7. Claims check

- Numbers used: VORO (4.0% to 5.4%, 21% to 30.7%, 4-week A/B test, about 600K visitors per variant), AgentSelect (+20 to 30% lead generation), 450+ projects, 8+ years, about 3 days to an audit report. All from the knowledge file's safe list or the approved case studies.
- "Who we design for" says what we design for each kind of platform. It does not claim clients in each one. Only two real estate clients are named on the page, both in Success stories.
- The six stops are UXTeam's view of where platforms lose people, written as observations, not client data. No number is attached to them.
- Nothing taken from section 12 of the knowledge file.

## 8. Open questions

1. Can the page name AgentSelect and quote Karim Belcaid? (Both are on the live site.)
2. Are there other real estate clients (portals, rental, commercial, investment) we can name, or a third result?
3. Does Chintan agree with the six kinds of platform, the six stops, and their metrics?
4. Should the page get a Figma frame before it goes live?
