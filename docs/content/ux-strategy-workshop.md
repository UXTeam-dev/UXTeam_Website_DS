# UX Strategy Workshop page: outline and content

Status: outline approved and coded, 30 Dec 2026. Revised after review the same day: no job roles and no industry anywhere on the page, because every project is different. No placeholders on the page: open facts use our best judgment for now (section 5).
Files: `src/pages/ux-strategy-workshop.html`, PART AE (`src/css/parts/part-ae-workshop.css`), wrapper `uxt-home uxt-workshop`.
Previous capability page, for consistency: `src/pages/ux-audit.html` (branch `claude/affectionate-pascal-5hcfbb`, not merged yet).

## 1. Strategy

| | |
|---|---|
| Job of the page | Turn "we're about to build, but we don't agree on what" into a booked discovery call |
| Reader | Product, marketing or company lead at a B2B company, about to start a redesign or a new product |
| Main action | Book a Discovery Call |
| One idea | UXTeam never starts blind: we review your product, users, and data first, lead the session, and write the plan |
| Pillars | Outcomes (agree the metric first). Experience (senior people run the room) |
| Arrives from | The What we do card, the homepage service list, the UX Audit page |
| Goes next | Booking card, or the UX Audit page if the problem is still unknown |

**How it differs from the UX Audit page.** The audit is for a live product when nobody knows what is wrong. The workshop is for a team that has plenty of opinions and needs one decision. The audit page is about evidence; this page is about agreement.

**Beliefs to earn**

1. Our disagreement is the thing slowing us down, and it is normal. (Section 2)
2. This is a session with decisions at the end, not one more meeting. (Sections 4, 5)
3. We leave with something our team can use. (Section 6)
4. These people can run a room with my leadership in it. (Sections 8, 9)

**Objections to answer**

1. "We can do this ourselves." (Section 9)
2. "Shouldn't we just get an audit, or start designing?" (Section 7)
3. "Our people are busy." (Sections 3, 5)
4. "Is this a sales pitch for a bigger project?" (Section 10, FAQ)

## 2. Outline

**Page order, set in review on 1 Jan 2027** (section numbers below are the original ones; designs did not change; How it works was removed from the page):

1. Hero. 2. Trusted by brands (logo strip). 3. The problem. 4. What we need from you. 5. In the session (the three decisions). 6. What you get, followed by After the workshop (the next steps). 7. Workshop, audit or straight to design. 8. What clients say. 9. Why UXTeam. 10. FAQs. 11. Final CTA (Let's talk, in the global footer).

| # | Section | Question it answers | Weight (score) | Design source |
|---|---|---|---|---|
| 1 | Hero with the workshop board, logo strip | What is this? | High | Existing hero and `sections/logos`; the approved board drawing from the What we do card |
| 2 | The problem | Is this us? | High (6) | New: three problems joined to what the workshop does about them |
| 3 | How it works | What does it ask of us? | Medium (4) | Process steps (`sections/process` markup), three steps, new step icons |
| 4 | What we decide together | What happens in the session? | High (6) | New: three columns in the board's own colors, on the page's Deep Navy band |
| 5 | What we need from you | What do you need from us? | Medium (4) | New: four things, not people, in one hairline row, icon and one line each |
| 6 | What you leave with, closing button | What do I get? | High (7) | New: one large roadmap tile and four smaller tiles |
| 7 | Is a workshop right for you | Why not an audit, or just start? | Medium (4) | The comparison table from the UX Audit page |
| 8 | What clients say | Can they think, or only draw? | Medium (5) | The client tabs from the B2B SaaS page |
| 9 | Why have us run it | Why not run it ourselves? | Medium (4) | Why grid with icons, on white with no top line |
| 10 | After the workshop | Am I locked in? | Low (3) | Three columns, as on the UX Audit page |
| 11 | FAQ | What's left? | Low (3) | `sections/faq` |
| | Booking card and footer | | | Global, not part of the page |

Four sections score High, one over the limit of three (LLM.md 6.4). Section 4 gets the Deep Navy band for rhythm but no drawing, so sections 2 and 6 carry the visuals after the hero.

## 3. Content

**One example runs through the page.** The drawings in sections 1, 2, 4 and 6 use the example already on the approved board: people who want to get started and give up before they finish. It names no industry and no job role, so it fits a website, an app or an internal tool. It replaces the sign-up and demo example on the What we do card. It is invented, uses no client data and is labeled "Illustrative".

### Layouts

Each layout comes from what the section says.

| Section | Layout | Why |
|---|---|---|
| Hero | Flow drawing | Shows the order: we review, we lead, you get a plan |
| The problem | Two sides, joined row by row | Each problem sits next to what changes with us |
| How it works | Homepage steps | Same pattern as the homepage |
| In the session | Three columns on Deep Navy | Three decisions with the same parts |
| What we need from you | Heading left, a sheet with the four details right | The details stay easy to read |
| What you get | One large tile, four small | Each deliverable is previewed |
| Is it right for you | Table | Choosing between three options |
| What clients say | Client tabs | As on the B2B SaaS page |
| Why UXTeam | Title, four cards, three numbers below | Reasons first, then the proof |
| After the workshop | One roadmap, three routes | The same plan can go three ways |

### Section 1. Hero

- **Eyebrow:** UX strategy workshop
- **H1:** Know what to build before you build it
- **Sub:** We review your product, users, and data first. Then we lead your team through a focused session that ends in a clear plan.
- **Button:** Book a Discovery Call
- **Graphic:** how UXTeam runs it. "What we review first" (your product, your users, your data) leads into "Your workshop, led by UXTeam", which leads to "A clear plan" (now, next, later)
- **Below:** logo strip, "Trusted by B2B companies worldwide"

### Section 2. The problem

- **Eyebrow:** The problem
- **Heading:** Projects slow down when they start with guesses
- **Intro:** When nobody has looked closely at the problem, time and budget go into the wrong things.

| When you start with guesses | When you start with UXTeam |
|---|---|
| **Everyone has a different goal.** People agree that something has to change, but not on what or why. | **One goal, agreed together.** We lead your team to one problem and one result to aim for. |
| **Choices come down to opinion.** Nobody has checked what users do, so it's hard to say which idea is right. | **Choices come from facts.** We review your product, users, and data before the session. |
| **Finished work gets redone.** Feedback arrives after the design is done, so the work starts again. | **Fewer surprises later.** The big questions are settled before design starts. |

### Section 3. How it works (removed from the page, 1 Jan 2027)

- **Eyebrow:** How it works
- **Heading:** How we run your workshop

| Step | Title | Text |
|---|---|---|
| 1. Before | We do the homework. | We review your product, your users, and the data you have. |
| 2. During | We lead the session. | We share what we found and guide your team to each decision. |
| 3. After | We write the plan. | You get a roadmap that says what to do first, and why. |

### Section 4. What we decide together

- **Eyebrow:** In the session
- **Heading:** We guide your team through three decisions
- **Intro:** We bring what we found to each one, so nobody has to guess.

| | 1. Problem | 2. Journey | 3. Priorities |
|---|---|---|---|
| Question | What are we solving, and how will we know it worked? | Who is it for, and where do they get stuck? | Which user problem do we fix first, and what can wait? |
| How we lead it | We share what we found and help your team agree on one problem and one number to track. | We show how people use your product today, and where they stop. | We compare each idea by how much easier it makes things for your users, and how much work it takes. |
| You leave with | One problem and one metric | The moments that matter most | A clear order, based on what users need |

### Section 5. What we need from you

- **Eyebrow:** What we need from you
- **Heading:** Bring what you know and we'll do the rest
- **Intro:** You don't need to prepare a presentation. A few basics give us a head start, and we decide with you who joins.

| What | Text |
|---|---|
| The problem statement | What isn't working today, in a sentence or two. Rough is fine. |
| The people you serve | Who they are, what they need, and what they tell you. |
| What you've tried | What worked, what didn't, and any data you already have. |
| The goal and the limits | The result you want, your budget and timing, and who can say yes. |

- **Closing line:** Missing any of these? Bring what you have, and we'll help you find the rest.
- **Button:** Book a Discovery Call

### Section 6. What you leave with

- **Eyebrow:** What you get
- **Heading:** We turn the session into a plan you can use
- **Intro:** We write everything up, so your team can start the next morning, with or without us.

| Tile | Title | Text | Drawing |
|---|---|---|---|
| Large | A prioritized roadmap | Which user problems to fix first, which come next, and which can wait, each with the reason beside it. | Now, Next, Later columns: Fewer steps to start / Clearer navigation / More features |
| 1 | A clear problem statement | One sentence your whole team can repeat. | The sentence from section 2 |
| 2 | Success metrics | The number you want to move, and where it stands today. | One dial: people who finish |
| 3 | Mapped user journeys | Each step your users take, with the biggest opportunities marked. | A path of six steps, one marked |
| 4 | A workshop summary | What was decided, why, and what we recommend next. | A one page document |

- **Button:** Book a Discovery Call

### Section 7. Is a workshop right for you

- **Eyebrow:** Is it right for you
- **Heading:** Three ways to start, and when to pick each
- **Intro:** They aren't rivals. Some teams start with an audit and bring the findings to a workshop.

| | UX strategy workshop | UX audit | Straight to design |
|---|---|---|---|
| Best when | You have many opinions and no shared plan | Something's off and you don't know what | The problem, the users, and the scope are already agreed |
| Works from | Our review, your team's knowledge, and your data | Your live product and your analytics | A clear brief |
| Your team's part | Join the session and make the calls | Share access and answer questions | Review and approve as we go |
| You end with | A prioritized roadmap everyone agreed to | A report on what's wrong and what to fix first | Finished designs |
| Works for a new product | Yes | No, there has to be something to audit | Yes, once the plan is settled |

- No link to the UX Audit page yet: its address is not set

### Section 8. What clients say

Same design as the B2B SaaS page: three client tabs, quote, result, photo.

- **Eyebrow:** What clients say
- **Heading:** What it's like to work with us
- **VORO:** Daniel Shamooil, with agent sign-ups 4.0% to 5.4% and onboarding completion 21% to 30.7% (as on the B2B SaaS page)
- **Squaircle:** Saravanan Vijayakumar. Takes the place of Profit First, which has no approved quote yet
- **Qwary:** Vishal Rana. No photo supplied, so the logo shows
- **Read Story:** links to each client's published success story

Quotes are word for word from the live site. The clients speak about working with us, not about a workshop, so the page must not say they attended one.

### Section 9. Why have us run it

- **Eyebrow:** Why UXTeam
- **Heading:** Why teams trust us to lead the room
- **Intro:** We know what to ask and what to look for, because we do this work every day.
- **Numbers:** 450+ projects designed, 8+ years in business, 3 locations: India, UAE, USA

| Title | Text |
|---|---|
| We come prepared | We study your product, users, and data before the session starts. |
| Senior people lead | Experienced designers and strategists run it, not a note taker with a template. |
| An outside view | We're not tied to any side, so we can ask the questions others avoid. |
| Plans you can build | We design and develop, so we'll say when an idea costs more than it looks. |

### Section 10. After the workshop

- **Eyebrow:** After the workshop
- **Heading:** Take the roadmap wherever you like
- **Intro:** It's yours, and it stands on its own.

| Label | Title | Text |
|---|---|---|
| You have the team | Run with it in-house | Your own people start on the first item. The reasons are written down, so nobody has to guess. |
| You want it built | Turn it into a project | We design and build the first priorities as one defined piece of work. |
| You want to keep going | Make it a partnership | Senior design and testing every month, measured against the metric you agreed in the room. |

### Section 11. FAQ

- **Eyebrow:** FAQs
- **Heading:** Questions we hear before a workshop

**About the workshop**

1. **What happens in a UX strategy workshop?** We review your product, users, and data first. Then we bring your key stakeholders together to agree on the problem, the users, and the priorities. You leave with a clear roadmap of which user problems to fix first.
2. **How long does it take?** It depends on how many people and decisions are involved, so there's no fixed length. We suggest a format after the first call, and you'll know it before you commit.
3. **How much does it cost?** It's scoped to your team and project, and quoted after a discovery call. You'll know the price before any work starts.
4. **Is it remote or in person?** Either works. If your team is spread out, we run it online. If you'd rather be in one room, we'll plan that with you on the discovery call.

**Working together**

5. **Should we do an audit first?** If your product is live and you don't know what's wrong, yes. If you're starting something new, or your team knows the issues but can't agree on the order, start with the workshop.
6. **What if we can't agree in the room?** That's useful to know before you build. We write down what's open, what would settle it, and who decides, so it doesn't stall the rest.
7. **Do we have to design with you afterward?** No. The roadmap and summary are complete on their own. If you'd like us to design or build it, that becomes a separate project.
8. **Is what we share kept confidential?** Yes. Every engagement has a mutual NDA, you own the work, and we use your data only for the project.

### Page title and description

- **Title:** UX Strategy Workshop for B2B Teams | UXTeam
- **Description:** We review your product, users, and data, then lead your team through a focused session. Agree on the problem, the users, and the priorities, and leave with a prioritized roadmap.

## 4. Section brainstorms

**Section 2, four answers.** Idea: your team isn't aligned, and that's fixable.
Options: A) four quote cards; B) four notes that settle into one statement; C) a checklist of warning signs.
Pick: B. It shows the result of the workshop in one look. A repeats the audit page's Common concerns.

**Section 4, in the session.** Idea: decisions happen in an order.
Cut: names of exercises and methods, which mean little to this reader.
Options: A) an agenda with times; B) three board columns; C) tabs.
Pick: B. It continues the hero board. A would publish a length, and C hides text.

**Section 6, what you get.** Idea: you leave with documents, not memories.
Keep: the deliverables on the What we do card. Moved: "a facilitated session", which sections 4 and 5 cover. "Problem statement and success metrics" becomes two tiles.
Options: A) an arrow list, as on the card; B) one large roadmap tile and four small ones; C) a flip through document.
Pick: B. The roadmap is what people pay for, so it gets the space.

**Section 7, comparison.** Idea: choose the start that fits, even if it isn't this one.
Options: A) table; B) three cards; C) a short quiz.
Pick: A. The reader is comparing the same points side by side.

## 5. Open questions

| Question | Who | Until then |
|---|---|---|
| Remote, in person, or both? | Chintan | FAQ 4 says either works (our judgment, 30 Dec 2026) |
| Has a client done this workshop, and can we quote them? | Chintan | Section 8 uses published quotes about our strategic work |
| Is the way we run it (sections 4 and 5) how the team really does it? It is a proposal based on the card and common practice | Chintan | Marked as draft |
| Is a senior person always the facilitator? The claim must be true every time | Chintan | Kept, as it follows the "senior people lead" rule |
| Can we say the price is quoted after a discovery call? The brand guide only says "scoped per client" | Chintan | FAQ 3 says so, without a figure |

**To fix elsewhere:** in this repo the UX Strategy Workshop card on What we do still shows the UX audit intro ("Clarity before the commitment..."). The right one is in the latest design: "Alignment before the build. A focused session with your product, marketing, and leadership teams to agree on the problem, users, and priorities before anyone opens a design file." It is the developers' file, so ask them to change it.
