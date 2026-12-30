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
| One idea | Agree on what to build before you pay to build it |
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

| # | Section | Question it answers | Weight (score) | Design source |
|---|---|---|---|---|
| 1 | Hero with the workshop board, logo strip | What is this? | High | Existing hero and `sections/logos`; the approved board drawing from the What we do card |
| 2 | Four answers, one problem | Is this us? | High (6) | New: four opinions on the left settle into one shared statement |
| 3 | What to bring | What do you need from us? | Medium (4) | New: five things, not people, in one hairline row, icon and one line each |
| 4 | What we decide together | What happens in the session? | High (6) | New: three columns in the board's own colors, on the page's Deep Navy band |
| 5 | How it runs | What does it ask of us? | Medium (4) | Process steps (`sections/process` markup), three steps, new step icons |
| 6 | What you leave with, closing button | What do I get? | High (7) | New: one large roadmap tile and four smaller tiles |
| 7 | Is a workshop right for you | Why not an audit, or just start? | Medium (4) | The comparison table from the UX Audit page |
| 8 | What clients say | Can they think, or only draw? | Medium (5) | Three quote cards (the B2B SaaS testimonial design needs photos and results we don't have for these clients) |
| 9 | Why have us run it | Why not run it ourselves? | Medium (4) | Why grid with icons, the page's one Warm Glow band |
| 10 | After the workshop | Am I locked in? | Low (3) | Three columns, as on the UX Audit page |
| 11 | FAQ | What's left? | Low (3) | `sections/faq` |
| | Booking card and footer | | | Global, not part of the page |

Four sections score High, one over the limit of three (LLM.md 6.4). Section 4 gets the Deep Navy band for rhythm but no drawing, so sections 2 and 6 carry the visuals after the hero.

## 3. Content

**One example runs through the page.** The drawings in sections 1, 2, 4 and 6 use the example already on the approved board: people who want to get started and give up before they finish. It names no industry and no job role, so it fits a website, an app or an internal tool. It replaces the sign-up and demo example on the approved board. It is invented, uses no client data and is labeled "Illustrative".

### Section 1. Hero

- **Eyebrow:** UX strategy workshop
- **H1:** Agree on what to build before you build it
- **Sub:** A working session with your team that ends in a prioritized roadmap, tied to the result you care about most.
- **Button:** Book a Discovery Call
- **Graphic:** the workshop board with Problem, Journey and Priorities columns, notes with votes, and three cursors: You, Your team, UXTeam
- **Below:** logo strip, "Trusted by B2B companies worldwide"

### Section 2. Four answers, one problem

- **Eyebrow:** Sound familiar?
- **Heading:** Ask four people what's wrong, get four answers
- **Intro:** Each of them is partly right. The trouble starts when design begins before anyone has settled it.

- **The four answers (no names or roles):** "It takes too many steps." / "People can't find what they need." / "It's missing key features." / "The whole thing feels dated."

- **What they agree on after the workshop:** "People who want to get started give up before they finish."
- **Label under it:** One problem, in words everyone signed off on
- **Graphic:** the four quotes as separate notes, joined by hairlines to the one statement

### Section 3. What to bring

- **Eyebrow:** What to bring
- **Heading:** Bring what you know and we'll shape the rest
- **Intro:** Every project is different, so we decide with you who joins. These are the answers we need in the room.

| What | Text |
|---|---|
| The goal | What has to change, and why now |
| The people you serve | Who they are, and what they come to you for |
| What you've tried | What worked, what didn't, and what you learned |
| The limits | The budget, timing, and rules you work within |
| The final say | Someone who can say yes to the plan |

- **Closing line:** Missing one? Bring what you have, and we'll plan around the gaps.

### Section 4. What we decide together

- **Eyebrow:** In the session
- **Heading:** Three decisions, in the right order
- **Intro:** We don't talk about screens until the first two are settled.

| | 1. Problem | 2. Journey | 3. Priorities |
|---|---|---|---|
| Question | What are we solving, and how will we know it worked? | Who is it for, and where do they get stuck? | What do we design first, and what can wait? |
| How we settle it | Everyone writes their version down before anyone speaks. Then we work toward one. | We walk the path as your users would, step by step. | We weigh each idea by its effect on the metric and the effort it takes. |
| Decided | One problem and one metric | The moments that matter most | An order everyone can defend |
| Notes on the board | People give up before they finish | Getting started takes 6 steps | Cut getting started to 2 steps |

### Section 5. How it runs

- **Eyebrow:** How it runs
- **Heading:** We do the homework, so your team can do the thinking

| Step | Title | Text |
|---|---|---|
| 1. Before | We get up to speed. | We talk through your goal, read what you already have, and agree with you who should join. |
| 2. In the session | We run the room. | A senior facilitator keeps it moving, makes sure everyone is heard, and pushes for a decision. |
| 3. After | We write it up. | You get the roadmap and a summary your team can share with anyone who wasn't there. |

- **Line under the steps:** There's no fixed format. We shape the session around your team and your project, and you'll know the plan before you commit.

### Section 6. What you leave with

- **Eyebrow:** What you get
- **Heading:** Decisions on paper, not a wall of sticky notes
- **Intro:** Everything is written so your team can use it the next morning, with or without us.

| Tile | Title | Text | Drawing |
|---|---|---|---|
| Large | A prioritized roadmap | What to design first, what comes next, and what can wait, each with the reason beside it. | Now, Next, Later columns: Cut getting started to 2 steps / Put key details first / Show progress along the way |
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
| Works from | What your team knows, and the data you have | Your live product and your analytics | A clear brief |
| Your team's part | Join the session and make the calls | Share access and answer questions | Review and approve as we go |
| You end with | A prioritized roadmap everyone agreed to | A report on what's wrong and what to fix first | Finished designs |
| Works for a new product | Yes | No, there has to be something to audit | Yes, once the plan is settled |

- No link to the UX Audit page yet: its address is not set

### Section 8. What clients say

- **Eyebrow:** What clients say
- **Heading:** Partners in the thinking, too
- **Quotes:** published on the live site, used word for word

> "UXTeam became a trusted extension of our innovation team, helping us rapidly transform ideas into meaningful digital experiences across multiple markets. Their strategic thinking, responsiveness, and ability to consistently deliver high-quality prototypes made them an invaluable partner throughout our innovation journey."
> Murtaza Ghulamali Kanchwala, Former Group Head of Innovation, FWD Group

> "UXTeam helped us improve complex insurance and investment journeys into more intuitive, conversion focused experiences driven by UX strategy and structured execution, while maintaining clarity and trust for end users."
> Hussain Fakhruddin, Group CTO, Alfred Holdings

> "Working with UXTeam never felt like a supplier engagement. It felt like an extension of our team. Their clarity of thinking, ownership in delivery, and reliability has meaningfully improved how we scale and deliver work across clients."
> Saravanan Vijayakumar, Founder and CEO, Squaircle

These clients speak about our strategic work, not about a workshop, so the page must not say they attended one. The VORO and AgentSelect numbers stay off this page for the same reason.

### Section 9. Why have us run it

- **Eyebrow:** Why UXTeam
- **Heading:** It helps when the person running the room has no side
- **Intro:** You could run this yourselves. Here's what changes when we do.

| Title | Text |
|---|---|
| No side to take | We come from outside, so we can ask the question nobody wants to. |
| Senior people lead | Experienced designers and strategists run it, not a note taker with a template. |
| Plans you can build | We design and develop, so we'll say when an idea costs more than it looks. |
| Private, and yours | Mutual NDA from the start. You own everything that comes out of it. |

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

1. **What happens in a UX strategy workshop?** We bring your key stakeholders together to agree on the problem, the users, and the priorities. You leave with a clear roadmap of what to design first. *(Word for word from What we do.)*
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
- **Description:** A working session with your team. Agree on the problem, the users, and the priorities, and leave with a prioritized roadmap.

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
