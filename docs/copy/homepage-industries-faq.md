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
We agree one business metric first, then design, build, and report against it. Senior people lead every project.

**Do you design and build, or only design?**
Both. Our in-house developers build what we design, so nothing gets lost in handoff.

**Do you use AI?**
Yes, to speed up analysis, drafts, and audits. We use AI. We don't outsource the decision.

**How do you measure success?**
By one business metric we agree with you upfront, like sign-ups or demo requests. We report against it honestly.

**Do you guarantee results?**
No. We agree one metric at the start, work toward it, and report the result openly.

### Working together

**Can you share results and client work?**
Yes, where clients approve it. Voro's agent sign-ups rose from 4.0% to 5.4% in a 4-week homepage A/B test.

**How do we get started?**
Book a Discovery Call. We'll recommend where to start: a UX audit, a project, or a partnership.

**How much does it cost?**
It depends on scope and timeline. A UX audit is a fixed fee, quoted after one call.

**Who do you work with?**
Product, growth, and marketing leaders at B2B companies, mostly in SaaS and AI, FinTech, real estate, and events.

**How do NDA and IP ownership work?**
Every engagement includes a mutual NDA, and you own full IP in everything we create.

Notes for review:

- Answers are one or two short sentences (under 25 words), so the accordion stays light. Fuller versions belong on How we work.
- Voro is the brand guide's approved result, attributed to the homepage test as the guide asks.
- Wording matches the brand guide for pricing, the audit, AI, NDA and IP, so it can be reused on other pages unchanged.
