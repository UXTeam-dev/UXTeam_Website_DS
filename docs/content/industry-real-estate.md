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
- **Organizing idea: every deal needs two yeses.** The hero names the outcome (searches turned into deals). The audit section turns that into a concrete first step: the six places we check on both sides of a platform. Client voices and the numbers build trust early, services show the range, and the success stories prove it.

What the page gives up: it does not list generic real estate features (virtual tours, maps) or claim clients in every segment. An earlier draft had "Who we design for" (six kinds of platform) and "Where platforms leak" (two lanes of drop-off points). Both were descriptive, so they were replaced with sections the reader can act on (the audit) and trust (client voices).

## 3. Beliefs to build, and objections to answer

| The reader needs to believe | Where |
|---|---|
| They know what goes wrong on a platform like mine | Real estate UX audit: six checks across search, listings, inquiries, onboarding, lead routing and mobile |
| There is a low-risk way to start | Real estate UX audit: a prioritized report in about 3 days, fixed fee quoted after one call |
| Other real estate teams trust them | Client voices: AgentSelect and VORO, in their words |
| They can do what we need now | Services, grouped by the buyer's question |
| They have done it in real estate | Success stories: VORO, AgentSelect |
| Working with them is safe and fast | Process, Why UXTeam, FAQ |

| Objection | Answer on the page |
|---|---|
| "You are a generalist agency." | Six checks specific to property platforms, two real estate clients in their own words |
| "We can't redesign everything." | Start with an audit: a prioritized report in about 3 days after analytics access |
| "Our listers and our searchers need different things." | The audit checks both: listing and onboarding for listers, search, listings and inquiries for searchers |
| "AI will be bolted on." | Services and FAQ: AI that shows its reasoning and keeps a person in control |
| "Our data and IP." | Why UXTeam and FAQ: mutual NDA, full IP ownership |

## 4. Structure

| # | Section | Story beat | Weight | Built from |
|---|---|---|---|---|
| 1 | Hero: "Design that turns property searches into deals" | Answer | High | Homepage hero + logo marquee (Part C), inner H1 64 |
| 2 | Real estate UX audit: "See where your platform loses people, in about 3 days" | A concrete first step | High | **New:** `partials/sections/industry-audit.html` |
| 3 | Client voices: "What real estate teams say about working with us", then three numbers | Trust | Medium | **New:** `partials/sections/client-voices.html` |
| 4 | What we do: "Services built for real estate platforms" | How (offer) | High | Services band, Deep Navy (Part C), real estate copy |
| 5 | Success stories: "How we've helped real estate platforms" | Proof | High | Outcome cards (Part C) |
| 6 | How we work: "From first audit to final result" | How (process) | Medium | `partials/sections/process.html`, unchanged |
| 7 | Why UXTeam: "Why real estate teams choose UXTeam" | Why us | Medium | **New:** `partials/sections/reasons-grid.html`, Warm Glow band |
| 8 | FAQs: "What we observe, think, and learn" | Objections | Low | FAQ (Part C), approved heading and groups |
| – | Booking card and footer | Ask | – | Global, not in the page |

Bands: one Deep Navy (services) and one Warm Glow (why).

## 5. Brainstorm: the new sections

Options weighed for sections 2 and 3: a real estate UX audit preview, client voices, six concrete real estate projects, and the approved ways to work section. Chosen with the owner: the audit and client voices. Projects overlapped the services band, and ways to work would repeat the audit pitch.

**Real estate UX audit.** The brand guide's UXAudit row asks for what is inside the report, a preview of a sample report, turnaround, what we need, and the price or "quoted after one call". Here it is made specific to property platforms: a sample report image box beside six checks written as the questions we ask (Phosphor Light 24 on hairlines), then three "what you get" cells and Start with an Audit.

**Client voices.** Three published quotes as equal white cards, name, role, company and city on the card's foot, then three safe numbers. The numbers avoid "3 days", which the audit section above already says.

**Why UXTeam.** The approved four-column why section needs the What we do scope, so this page has six reasons on a 3 by 2 hairline grid.

## 6. Copy

### Hero
- Eyebrow: Real estate platforms
- H1: Design that turns property searches into deals
- Sub: Product, web, and app design for property portals, brokerages, rental platforms, and PropTech teams, starting with where people stop short of getting in touch.
- CTA: Book a Discovery Call

### Real estate UX audit
- Eyebrow: Real estate UX audit
- H2: See where your platform loses people, in about 3 days
- Intro: We review both sides of your platform against your analytics, then hand you a prioritized report your team can act on.
- Image box: Sample page from a real estate UX audit report
- What we check:
  - Search and filters · Do filters match how people choose: budget, commute, and schools?
  - Listing pages · Are fees, photos, floor plans, and availability where people look for them?
  - Inquiries and tour booking · Can people reach out or book a viewing without fearing a flood of calls?
  - Lister onboarding · How fast can an agent or landlord get a first listing live?
  - Lead routing · Do leads reach the right person, and how fast do people hear back?
  - Mobile · Does every key step work on a phone, where most searches start?
- What you get · A prioritized report · Every issue ranked by its effect on sign-ups, inquiries, and leads.
- How fast · In about 3 days · From the day we get analytics access. A fixed fee, quoted after one call.
- What happens next · A clear first step · Quick wins your team can ship now, and the bigger fixes to plan for.
- CTA: Start with an Audit

### Client voices
- Eyebrow: Client voices
- H2: What real estate teams say about working with us
- "UXTeam understands the commercial aspect of business. They communicate efficiently, deliver on time, maintain consistency in quality, and help us move from ideation to activation much faster." Karim Belcaid, COO, AgentSelect, Melbourne, Australia
- "UXTeam has been a reliable and professional partner that consistently delivers high-quality work while integrating seamlessly with our team. They've made scaling and execution significantly easier for us." Daniel Shamooil, Founder and CEO, VORO, New York, USA
- "UXTeam has been a reliable white-label partner, supporting both design execution and strategic input as we scale our delivery." Karim Belcaid, COO, AgentSelect, Melbourne, Australia
- 450+ projects designed, across B2B and consumer products · 8+ years in business, with offices in India, the UAE, and the USA · 20+ years in design behind our founder, Chintan Bhatt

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

### Why UXTeam
We design for both sides · We start with your numbers · Senior people lead · Design and build together · AI speeds the work · Confidential from the first call. Lines in the page.

### FAQ
Our approach: What kinds of real estate platforms do you work with? · Can you design for both sides of a platform at once? · Do you use AI? · Do you guarantee results?
Working together: How do we get started? (open) · How much does it cost? · Can you work with our developers? · How do NDA and IP ownership work?

## 7. Claims check

- Numbers used: VORO (4.0% to 5.4%, 21% to 30.7%, 4-week A/B test, about 600K visitors per variant), AgentSelect (+20 to 30% lead generation), 450+ projects, 8+ years, the founder's 20+ years in design, about 3 days to an audit report. All from the knowledge file's safe list.
- Quotes are verbatim from the knowledge file, section 9.
- The audit report's contents ("ranked by effect", "quick wins and bigger fixes") follow the knowledge file's "prioritized improvement roadmap"; the exact contents are an open question for Chintan.
- The six audit checks are questions we ask, not findings about any client. No number is attached to them.
- Nothing taken from section 12 of the knowledge file.

## 8. Open questions

1. Can the page name AgentSelect and VORO and quote Karim Belcaid and Daniel Shamooil? (All on the live site.)
5. Is there a generic or anonymized audit report page we can show?
2. Are there other real estate clients (portals, rental, commercial, investment) we can name, or a third result?
3. Does Chintan agree with the six audit checks, and what exactly goes into the report?
4. Should the page get a Figma frame before it goes live?
