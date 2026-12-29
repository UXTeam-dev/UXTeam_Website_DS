# UX Audit page: strategy and copy notes

Page: `src/pages/ux-audit.html`. Styles: PART AD (`src/css/parts/part-ad-audit.css`). No Figma frame yet.

## Strategy

| | |
|---|---|
| Job of the page | Turn "something isn't working, should we redesign?" into a booked audit |
| Reader | Founder, product or marketing lead at a B2B company, before a redesign or a launch |
| Main action | Start with an Audit (goes to `#book-call`). Undecided readers get Book a Discovery Call |
| One idea | Know what is wrong, why, and what it costs before you pay to change it |
| Approach | Informative: every section answers one question about the audit. No invented company or running example, so a reader can start anywhere |

## Sections

| # | Section | Question it answers | Design source |
|---|---|---|---|
| 1 | Hero with a sample invoice approval product, the problem in one line and three reasons, logo strip | What is this? | New: a finding explains the number, not just the screen |
| 2 | What a UX audit is | What is it, and when do I need it? | Artkai: statement beside short text, then a band with both audit times and the fixed fee |
| 3 | When to audit | Is this me? | New, quote cards |
| 4 | When to audit, option B | Is this me, and where would you look? | Self-check: each sign is wired to its answer; the result bar stays in view from the first row on |
| 5 | What we look at | What do you check? | New: a finding explains the number, not just the screen |
| 6 | How we find it | What makes yours different? | Finance page: dark table |
| 7 | How we find it, option B | Same | New: four layers side by side, hover or click opens one |
| 8 | What you get | What do I get? | SaaS offer cards and glass drawings |
| 9 | What you get, option B | Same | Eleken and Baymard: see the report first |
| 10 | What we need from you | What do I have to prepare? | New: each source turns an estimate into a fact and raises the accuracy |
| 11 | How it runs | How long, and what do you need? | Halo Lab |
| 12 | Is an audit right for you | Why not AI, or a redesign? | Why choose UXTeam: comparison table |
| 13 | Audexa card | I run a store. Is there something faster? | A small card in Audexa's own colors, with its own logo, one sentence, four features and prices beside the button |
| 14 | Client work: VORO, Profit First, Qwary | Does it work? | The B2B SaaS page, same cases and design |
| 15 | Why UXTeam | Why you? | About page stats, soft glow |
| 16 | After the audit | Am I locked in? | New: a finding explains the number, not just the screen |
| 17 | FAQ | What's left? | Developers' FAQ |

Header and footer: the new ones (`src/global/site-header-new.html`, `site-footer-simple.html`, PART X). This page has no Let's talk block, so all its buttons open the Book a Discovery Call page.

Option B sections are there to compare. Only one of each pair goes live.

The five deliverables use the names on the What we do card: UX and Conversion Audit report, Key friction point analysis, Actionable recommendations, Prioritized improvement roadmap, Stakeholder walkthrough and discussion.

## What we need from you: how it works

The audit is always made; more data makes it more detailed and more accurate. Four cards on top say what to share. The problem is always on and is enough to start. Every line of the sample finding is always filled: without a source it is a labeled estimate, and switching the source on turns it into a measured fact and adds a layer to the sample sign-up screen (analytics: how many are left at each field; recordings: the pause; feedback: the quote).

A slim line right under the cards shows the accuracy as four small bars and a word, as a quiet cue: Good, Better, High, Highest. Beside it is the audit that fits: high-level with up to one extra source, detailed from two on.

## Motion

Cards never lift or shift. Only the logo strip and the Audexa player loop; the player has a pause button. Content never waits for the scroll.

| When | What |
|---|---|
| Load | One scan of the sample page, then score, notes and markers |
| In view | Client results and Why UXTeam numbers count up once (a small script). The layer lines and the stage line follow the scroll |
| Tick, switch or tab | The line to the answer draws and lights it; the finding fills in; the layer slides open |
| Hover | A hero note singles out its evidence; card drawings replay |

## Facts used

- High-level audit within 1 business week, detailed audit within 2: from the team's review, 29 Dec 2026. The brand guide and knowledge file still say about 3 days.
- Fixed fee quoted after one call, 450+ projects, 8+ years, mutual NDA: brand guide and knowledge file.
- Audexa: description, prices and screen from audexa.co, read on 29 Dec 2026.
- Client work repeats the B2B SaaS page, including numbers that still need a yes from the client (see `docs/OPEN-ITEMS.md`).
- The hero product and its numbers, the sample report, the sample finding and all drawings are illustrative.

## References

Read in full: Artkai, ThunderClap, Fireart, Baymard, Halo Lab, Phenomenon, Lazarev, Eleken.

Taken from them as ideas, never as copy: a report you can look at before buying (Eleken, Baymard), a self-check (ThunderClap), timing by day (Halo Lab), a fixed price stance (Eleken), impact and effort ranking and now, next, later grouping (Phenomenon), findings tied to cost and the option to audit one flow (Artkai), accessibility as its own area (Fireart). Added because they leave it out: what we need from the client, confidentiality, and what happens after.
