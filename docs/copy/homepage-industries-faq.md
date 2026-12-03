# Homepage copy: industries and FAQ

Draft copy for two homepage sections (new.ux.team) that still carry placeholders. Written 3 Dec 2026 from `docs/BRAND-GUIDE.md` and `knowledge/uxteam-website-knowledge.txt`. Every fact and number here is one those files mark as safe.

**Status: draft, needs Chintan's sign-off.** `src/pages/homepage.html` is the developers' file and is not edited in this repo. Once approved, the developers paste the text below into the homepage, and `src/partials/sections/industries.html` and `faq.html` get the same text.

## What was on the page (3 Dec 2026)

- **Industries:** all four cards share one line, "We agree the business metric first, diagnose what's blocking." That's an unfinished sentence borrowed from the process section. Every card shows "21 Projects" and links to `#`.
- **FAQ:** 9 of the 10 answers are "Add answer here." The tenth ("Can you share results and client work?") defines a white label agency, which doesn't answer the question.

---

## 7. Industries we design for

Heading stays as it is. The eyebrow "Industries we specialise" needs American spelling and is missing its last word: **"Industries we specialize in"**.

| Card | Description (`uxt-p uxt-p-sm`) | Count |
|---|---|---|
| SaaS and AI | Onboarding, dashboards, and AI features your users adopt and trust. | [confirm count] Projects |
| FinTech | Complex insurance and investment journeys made clear enough to act on. | [confirm count] Projects |
| eCommerce | Storefronts, product pages, and checkouts designed to turn browsing into orders. | [confirm count] Projects |
| B2B Events | Event brands, websites, and onsite design that keep pace with the event calendar. | [confirm count] Projects |

Where each line comes from:

- **SaaS and AI:** the Product and app design service ("onboarding, dashboards, and workflows users adopt") and AI design (trust and transparency). Work: Qwary, Elision, HighMatch, BlueGenAI.
- **FinTech:** Alfred Holdings (InsuranceMarket.ae, InvestmentMarket.ae: "decision clarity"), FWD Group, Enoviq.
- **eCommerce:** the eCommerce capability (storefront UX, product detail pages, checkout optimization). Work: Cupshe, Fitcart, Blossom, ViralStyle.
- **B2B Events:** the Event and experience capability (branding, websites, onsite design, timelines tied to the event calendar). Work: Trescon, DXB Live, Dubai Fintech Summit.

Open items:

- **Counts:** "21" is a placeholder on all four cards. Per-industry counts aren't in any approved source (only the total, 450+ projects designed), so each needs a real number from Chintan. If counts can't be confirmed, drop them rather than repeat one figure.
- **Links:** all four go to `#`. Only a B2B SaaS and AI industry page exists (old system, not yet converted).

---

## 10. FAQ: What we observe, think, and learn

Eyebrow, heading, group labels and questions stay as they are. Answers go in each item's `<p class="uxt-p uxt-p-sm">`.

### Our approach

**How are you different from other agencies?**
We start with the metric, not the screen. We agree one business metric with you, diagnose what's holding it back, then design, build, test, and report against it. Senior people lead every engagement, and AI speeds up the work.

**Do you design and build, or only design?**
We do both. Our in-house developers work alongside our designers, so nothing gets lost between design and code. If you'd rather use your own developers, we hand over structured design files, responsive layouts, and documentation.

**Do you use AI?**
Yes, where it speeds the work: first-pass analysis, drafts, variations, and audits at volume. Our people frame the problem, set priorities, and own the recommendation. We use AI. We don't outsource the decision.

**How do you measure success?**
Before any design starts, we agree one business metric with you, such as demo requests, sign-ups, or activation. Then we test what ships against it and report the result honestly, with the baseline and the time period.

**Do you guarantee results?**
No. Nobody can honestly promise a result before seeing your data. What we do promise is to agree one metric at the start, work toward it, and report against it openly.

### Working together

**Can you share results and client work?**
Yes, where clients have approved it. Voro's agent sign-ups rose from 4.0% to 5.4% in a 4-week homepage A/B test, and AgentSelect saw a 20 to 30% increase in lead generation after launch. Some of our work is under NDA, so we'll walk you through more on a call.

**How do we get started?**
Book a Discovery Call. We'll talk through your goals and what's holding growth back, then recommend where to start: a UX audit, a project, or a partnership. Every project opens with a small audit, so decisions rest on evidence.

**How much does it cost?**
It depends on scope, complexity, and timeline, so we scope each engagement individually and send you a clear proposal. A standalone UX audit is a fixed fee, quoted after one call. We don't sell fixed hourly packages.

**Who do you work with?**
Mostly product, growth, and marketing leaders at B2B companies in SaaS and AI, FinTech and insurance, real estate, and events. We also work with select eCommerce brands, and with agencies as a white label partner. Our clients are in the USA, Canada, the UAE and wider Middle East, Southeast Asia, and Australia.

**How do NDA and IP ownership work?**
Every engagement includes a mutual NDA, and you own full IP in everything we create for you. Your data is used only for your project. We're happy to sign before you share any details.

Notes for review:

- The Voro and AgentSelect figures are the two results the brand guide approves. Voro is attributed to the homepage test, as the guide asks. AgentSelect has no timeframe yet (pending with Chintan), so it says "after launch".
- The client regions are the brand guide's list, which leaves out the UK (still pending).
- Answers match the brand guide's wording for pricing, the audit, AI, NDA and IP, so they can be reused on How we work and What we do without changes.
