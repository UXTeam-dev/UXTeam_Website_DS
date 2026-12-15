# Real estate platforms, version 2: content strategy

Page: `src/pages/industry-real-estate-v2.html` · CSS: PART AA, "Version 2" sections (`src/css/parts/part-aa-realty.css`) · Status: an alternative to version 1 (`industry-real-estate.html`), for the owner to choose from or mix. Copy pending sign-off from Chintan.

## 1. The page in one line

**Job:** show leaders of real estate platforms that UXTeam turns the traffic they already pay for into sign-ups, inquiries and leads, and prove it with the work behind two measured results.
**Reader:** founders, CPOs, growth and marketing leads at property portals, brokerages, rental platforms and PropTech companies. Most spend heavily on paid acquisition.
**Action:** Book a Discovery Call. Lower-commitment route: Start an Audit (in ways to work).
**Pillars:** Outcomes (lead), AI and people (support).

## 2. Why a second version

Version 1 explains the industry: where deals stall, what good looks like (the platform check). Version 2 is more commercial and more useful to someone close to buying. It answers four questions a buyer asks before a call:

1. **Have you done this for a platform like mine, and how?** Two case studies told as problem, change, measure, result, instead of two outcome cards.
2. **What do you think about AI on our platform?** A point of view with a concrete line of control for each feature.
3. **How are you different from the agency we used last time?** A comparison table, line by line.
4. **How do we start?** The approved ways to work section (Audit, Project, Partnership).

What it gives up: the journey strip, results at a glance, the platform check, process and the six-reason grid. Results move into the hero and the case studies; process is covered by "What we changed" in each case and by ways to work.

## 3. Beliefs to build, and objections to answer

| The reader needs to believe | Where |
|---|---|
| This team cares about my numbers, not only the look | Hero: "Make every visit you pay for count", two results under the CTA |
| They have changed real estate numbers, and can show how | Success stories in depth: VORO and AgentSelect, step by step |
| They can do what we need now | Services, grouped by the buyer's question |
| AI will help, not create risk | AI on property platforms: four features, each with its line of control |
| They are not another rotating agency | Why UXTeam comparison |
| There is a low-risk way to start | Ways to work: UX Audit first |

| Objection | Answer on the page |
|---|---|
| "We have tried agencies; nothing moved." | Case studies show what changed and how it was measured |
| "AI will be bolted on." | AI section and the comparison's AI row |
| "Juniors will learn on our product." | Comparison: senior designers, founder with 20+ years in design |
| "We can't commit to a redesign." | Ways to work: UX Audit, report in about 3 days (FAQ) |
| "Our data and IP." | FAQ: mutual NDA, full IP ownership |

## 4. Structure

| # | Section | Story beat | Weight | Built from |
|---|---|---|---|---|
| 1 | Hero: "Make every visit you pay for count", two results | Answer with proof | High | **New:** `partials/sections/hero-proof-realty.html` (homepage hero, Part C, logo marquee) |
| 2 | Success stories in depth: "What we changed, and what it moved" | Evidence | High | **New:** `partials/sections/case-depth.html` |
| 3 | AI on property platforms: "AI that helps people decide, with a person in control" | Point of view | Medium | **New:** `partials/sections/ai-control.html` |
| 4 | What we do: "Services built for real estate platforms" | Offer | High | Services band, Deep Navy (Part C), version 1 copy |
| 5 | Why UXTeam: "What changes when we design your platform" | Why us | Medium | **New:** `partials/sections/compare-table.html`, Warm Glow band |
| 6 | Ways to work: "Hire our judgment, not just our hands" | How to start | Low | `partials/sections/engage.html`, unchanged |
| 7 | FAQs: "What we observe, think, and learn" | Objections | Low | FAQ (Part C), version 1 answers |
| – | Booking card and footer | Ask | – | Global |

The AI section sits between the case studies and the services, so two High sections are never back to back. The main CTA follows the strongest section (the case studies). Bands: one Deep Navy (services), one Warm Glow (comparison).

## 5. Section brainstorms

**Success stories in depth.** Idea: the numbers are believable because you can see the work behind them. Keep: problem, what we changed, how it was measured, result, one client sentence. Cut: the long story and the six-question Q&A (the case page has them). Options: A) zigzag rows with a device image; B) a white card with three steps on hairlines and a Mist results panel; C) a tabbed switcher. Pick: B. It reads in five seconds, keeps both cases in one layout (LLM.md 12.6) and needs no client image.

**AI on property platforms.** Idea: we design AI that helps people decide and keeps a person in control. Keep: four features real estate teams ask about (search, listing drafts, lead triage, price estimates), one control line each. Cut: model names, accuracy figures, anything that implies AI work for a named client. Options: A) four columns; B) 2 by 2 white cards with a control line under a hairline; C) a split with a product scene. Pick: B. Two lines per item need the width.

**Why UXTeam comparison.** Idea: line by line, how a project with us differs. Keep: six rows built only from approved facts (LLM.md 2.5 to 2.7). Cut: prices, team size, anything about named competitors. Options: A) a table in a white card; B) two columns of cards; C) six reasons. Pick: A. A table compares fastest; on mobile each row stacks into one labeled block (the live site's swipe-to-compare table is listed as an issue).

## 6. Copy

### Hero
- Eyebrow: Real estate platforms
- H1: Make every visit you pay for count
- Sub: Product, web, and app design for property portals, brokerages, rental platforms, and PropTech teams. We find where searchers and agents drop off, design the fix, and measure it.
- CTA: Book a Discovery Call
- Results: 4.0% → 5.4% · VORO agent sign-ups, in a 4-week A/B test | +20 to 30% · AgentSelect lead generation, after launch

### Success stories in depth
- Eyebrow: Success stories · H2: What we changed, and what it moved · Intro: Two real estate platforms, two measured results. Here is the work behind each number.
- VORO (PropTech · Brokerage platform · New York): A new brokerage model, explained so agents sign up
  - The problem: VORO is a cloud brokerage for independent agents. Its homepage had to explain a new model and turn agent visits into sign-ups.
  - What we changed: We audited the website, rewrote the messaging around what agents gain, and made each feature clear. We also design VORO's agent dashboards and marketing as an ongoing partner.
  - How we measured: A 4-week A/B test of the new homepage against the old one, with about 600K visitors per variant.
  - What it moved: 4.0% → 5.4% agent sign-ups; 21% → 30.7% agent onboarding
  - Quote: "They've made scaling and execution significantly easier for us." Daniel Shamooil, Founder and CEO, VORO
- AgentSelect (Real estate · Agent matching · Melbourne): Paid traffic was growing. Leads were not.
  - The problem: AgentSelect matches homeowners with real estate agents. Visits from Google Ads and Facebook grew, but conversions did not follow.
  - What we changed: UX discovery and conversion analysis first. Then new landing pages, a restructured website, and clearer journeys from ad to inquiry, with ongoing support after launch.
  - How we measured: Lead generation and conversion, tracked after the new pages went live.
  - What it moved: +20 to 30% lead generation and conversion, within weeks of launch
  - Quote: "UXTeam understands the commercial aspect of business." Karim Belcaid, COO, AgentSelect
- CTA: Book a Discovery Call

### AI on property platforms
- Eyebrow: AI on property platforms · H2: AI that helps people decide, with a person in control · Intro: Where AI earns its place on a real estate platform, and how we keep it honest. We use AI. We don't outsource the decision.
- Search in plain words · People type "two bedrooms near a good school, under $3,000 a month" and see it turn into filters. · Every filter shows, and every filter can be changed.
- Listing drafts for agents · A first description from the photos and details, written in the agent's own tone. · Nothing goes live until the agent approves it.
- Lead triage · New inquiries sorted by intent, so agents call the people who are ready to move first. · Agents see why a lead was ranked, and can move it.
- Price estimates that explain themselves · Estimates that show the recent sales and features behind the number. · A range and its sources show, not a single figure.

### What we do
As version 1 (`docs/content/industry-real-estate.md`).

### Why UXTeam
- Eyebrow: Why UXTeam · H2: What changes when we design your platform · Intro: How a project with us differs from a typical design project, line by line.
- Where it starts: A brief and a moodboard | Your numbers: sign-ups, inquiries, and leads
- Who it designs for: One kind of user | Both sides of the deal, each measured on its own
- Who does the work: Designers who rotate between projects | Senior designers, guided by a founder with 20+ years in design
- From design to code: Files handed over at the end | Design and build together, with our in-house developers
- AI: Added late, if at all | Designed in from the start, with a person in control
- How you know it worked: A launch date | One metric agreed up front, then reported against

### Ways to work and FAQ
The approved ways to work section, unchanged. FAQ as version 1.

## 7. Claims check

- Numbers: VORO (4.0% to 5.4%, 21% to 30.7%, 4-week A/B test, about 600K visitors per variant), AgentSelect (+20 to 30% lead generation and conversion, within weeks of launch, from its story), the founder's 20+ years in design. All on the knowledge file's safe list.
- Quotes: one full sentence from each published quote, word for word (knowledge file section 9). Confirm with Chintan that a single sentence is fine; the full quotes are in version 1.
- Case steps follow the knowledge file's story details (sections 7 and 8). VORO's "had to explain a new model" is our reading of a conversion-focused redesign for agents; confirm with Chintan.
- The AI section describes features we design, not work for a named client. No accuracy or speed figures.
- The comparison's "typical" column describes a common way of working, not a named company.
- Nothing from section 12 of the knowledge file.

## 8. Open questions

1. Version 1, version 2, or a mix? (For example, version 2 with version 1's journey strip after the hero.)
2. Is a single sentence from each client quote acceptable?
3. Does VORO's problem statement match how Chintan describes the project?
4. Has UXTeam designed any of the four AI features for a client we can name?
5. The AgentSelect logo, and the Read Case links.
