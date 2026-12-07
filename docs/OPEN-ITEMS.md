# Open items

Things that are placeholders, pending a decision, or waiting for a file. Remove a line when it is done.

## Needed from the developers

| Item | Why | Until then |
|---|---|---|
| `uxteam-about-us.html` (the About page body) | PART R (About) is live in the CSS, but its markup is not in the repo, so About sections cannot be reused | `uxt-about-*` classes are in the registry; build nothing on them until the markup arrives |
| The site wide scripts (FAQ toggle, header hide on scroll, anything else in the theme) | So previews behave like the live site and new pages rely only on what exists | The preview uses a stand-in FAQ script |
| Confirm the image paths in the footer global section (`UX-Team-Gray-logo.svg`, `UX-Team-bg-shape.svg`, `chintan_bhatt_founder_uxteam-web.webp`) | They came from a saved copy of the live page, so the folder `/wp-content/uploads/2026/10/` is a guess | Confirm in the WordPress media library |
| Aeonik font files, or confirmation the theme path `/wp-content/themes/salient/fonts/Aeonik/` stays | Previews outside WordPress fall back to Manrope | Headings show in Manrope in previews |
| What we do hero has no eyebrow above the H1 | LLM.md rule 20 (every hero has an eyebrow); `npm run check` warns on the developers' file | Raise with the developers; new pages must have one |
| Insights pages end with the footer only | The booking card is global; switching it off for Insights is a WordPress setting | Pages keep the global booking card |
| Agree PART S (`uxt-placeholder`, `uxt-nowrap`) | The first new PART, global, for image placeholders and no-wrap spans | In `dist/css/uxteam-site-additions.css`, not live yet |

## Careers page (`src/pages/careers.html`)

| Item | Until then |
|---|---|
| Nine team photos for the hero strip, color graded as a set (light white balance, exposure, contrast and saturation balancing; the two mirrored selfies, 05 and 09, flipped so text and logos read correctly), uploaded as `/wp-content/uploads/2026/12/careers-life-01.webp` to `-09.webp`, 760px tall at each photo's own shape (05 and 06 are 486 x 364 for the stacked pair). Graded files are ready to upload. Also two square headshots for the culture quotes, `careers-vishal-kumar.webp` and `careers-sanjana-muley.webp`, at least 128 x 128 | Paths are set; images show once uploaded |
| Sanjana Muley's current role (old site: Content Designer) and permission to reuse both team quotes and headshots | Shown as Content Designer, from the old site; Vishal Kumar shown as UX Lead, as on About (the old site said Product Designer) |
| Our oath: the two images (`/wp-content/uploads/2026/04/Engagement-Approach-Image-scaled.webp`, the concrete wall, and `UXTeam-Oath-Img.webp`, the oath board) come from the current site's "Why agencies choose UXTeam" page. Check they exist at the same paths on the new site | Paths are set as on the current site |
| How we hire: the four steps are a proposal | Shown without a placeholder at the owner's request; check with HR when convenient |
| Why build your career here: six points, four from approved company facts plus Industry sessions and Recreation sessions from the old Life at UXTeam section (no pay or benefits named) | Confirm with Chintan; add real benefits when HR shares them |
| Salient header in light mode for this page, as on About | Developer setting in WordPress |
| The booking card ("Book a Discovery Call") is global, so it also shows on Careers | Decide whether Careers should end with the footer only, like Insights |

## B2B SaaS and AI page (`src/pages/industry-b2b-saas-ai.html`)

The structure follows the reference sections the client chose (homepage approach columns, the What we do capability stack, the outcome cards, the approved process). What changed from the doc and what is still open:

| Item | Until then |
|---|---|
| Capability stack script: the What we do script (`partials/sections/capabilities-script.html`) only runs inside `.uxt-wwd`, and a page may not add its own (CSS-GUIDE 4.6). Developers: let it also run on `.uxt-sector .uxt-sector-cap` (active tab following the scroll, tab bar under the site header, equal card heights, pinned tabs on tablet and mobile, the Salient `body { overflow: hidden }` fix) | CSS only: the tabs are anchor links with no active state; the tab bar sticks at the top of the screen and the cards stack with `position: sticky`. On WordPress, Salient's body overflow can stop sticky on desktop, so the tabs and cards may simply scroll. When the site header slides back in on scroll up, it covers the tab bar |
| Capability styles: PART M, N, P and Q are scoped to `.uxt-wwd`, so their `uxt-cap-*` and `uxt-ai-*` rules are copied into PART W for `.uxt-sector` (CSS-GUIDE 3.3). The copies keep the developers' font sizes (the check warns) | Developers may prefer one shared PART for both pages |
| Capability cards: pictures are the What we do card images (SaaS website design shows the VORO website, a real estate client). Arrow lists and "Where it fits" lines are drawn from the doc's own wording | Swap in SaaS pictures if wanted; confirm the lists |
| Two case cards (the homepage outcome cards): Qwary and My Traffic Tickets, two published SaaS and AI stories. Their stories give no figures (knowledge file section 10), so the metric and what it measures are `[confirm …]` placeholders and the product screens are labeled image boxes | Chintan to confirm the two cases, a metric for each, and screens |
| Section headings: the outcome cards use the doc's "Work that moved the numbers" (eyebrow "Success stories") instead of the homepage's "Outcomes we've delivered"; the process sits under the doc's "Built to fit your product team" instead of "From first audit to final result" (LLM.md 12.5). The process step copy is unchanged | Confirm, or switch back to the approved headings |
| How we work: the full process and the three fit points share one section, as the client asked (LLM.md 19.3 row 49 warns against this) | Keep as asked |
| Why UXTeam is white now: the problems section (homepage approach columns) carries the page's one Warm Glow band | |
| Build question: does UXTeam build, or design and hand off? It changes the FAQ and How we work wording. LLM.md 2.5 says "Design and build together" | Wording follows the doc ("developer-ready handoff") |
| AI proof: one AI project with a screen and a one-line outcome (Chintan to confirm which AI work can be shown) | Text placeholder under the AI cards. Any screen goes in a case card, not in the AI band (no mockups in approach sections) |
| "Designers embedded in your team" (Flexible engagement) is not one of the three ways to work (Audit, Project, Partnership) | Kept as written in the doc; confirm with Chintan |
| Cut from the doc: "Alongside your team" (the Why section's "An extension of your team" and the Qwary quote make the point) | Confirm the cut is fine |
| Testimonial: the doc asks for a SaaS founder, CPO or head of product | Vishal Rana's published Qwary quote; confirm it can be used here |
| Logo strip: the doc asks for SaaS and AI clients only | The shared logo marquee |
| Links: UXAudit page, AI agent experience, Conversion optimization, How we work | Point to the matching card on What we do (`/what-we-do/#cap-…`, `#how-we-work`); comments in the markup name the final page |
| Case card logos: Qwary SVG and the My Traffic Tickets success story PNG (`/wp-content/uploads/2026/09/`) | An SVG for My Traffic Tickets when the developers have one |
| SEO: title "B2B SaaS & AI UX Design Agency \| UXTeam", the meta description, FAQPage and Service schema | Written in the page's header comment; set in WordPress |
| Hero heading: the doc gives three alternatives | Uses the main heading, "UX design for B2B SaaS and AI products" |

## Waiting for files

| Item | Where it goes | Until then |
|---|---|---|
| Featured story video (Brent Weaver, E2M) | The featured story in `src/partials/sections/stories.html` (the developers' markup) | The play button shows the still only |
| Calendly booking link | The booking form in the footer global section (developers) | As on the live site |
| LinkedIn URLs for people | Story and author links | Links point to `#` |
| Real links for cards | `href` on cards and buttons | Links point to `#` |

## Placeholder copy (as in Figma)

- FAQ answers: only "Can you share results and client work?" (homepage) and "What is UXTeam?" (About) have answers. The rest show the Figma placeholder "Add answer here."
- Homepage outcomes: both cards carry the same headline and numbers in Figma, and the 3motionAI name is still waiting for approval.
- Article "Mapping User Flows" reuses the landing page audit image in Figma; the Google Analytics screen capture is still to come.

## Not built as uxt- sections yet

Each is built as a partial with a new PART the first time a page needs it (LLM.md section 14, CSS-GUIDE section 5). Their designs live in Figma and in `legacy/` (the old ux- system).

- Listing, case study, article and light heroes; the detail page kit (TOC rail, content blocks, related row); filter chips.
- From the Figma Graphics board (`2638:6786`): service row with scene, mini scene row, expectations row, numbers band, topic tiles, icon tiles. Old versions in `legacy/src/demos/ux-audit.html`.
- A CTA band for mid-page prompts with an action (LLM.md 13.9) and a comparison table section (LLM.md 13.8).
- Pages from the old system still to convert: Success Stories listing and detail, Insights listing and article, About (waiting for the developers' markup), the UX Audit demo. The other four industry pages (Fintech and insurance, Real estate platforms, Event platforms, eCommerce and D2C) can reuse the B2B SaaS and AI page and PART W.

## Images

- New sections never get real client mockups or screenshots, only labeled placeholders (`partials/elements/placeholder.html`, docs/GRAPHICS.md section 8). The team adds images later.

## To confirm

- The no gradient cards rule (LLM.md 8.5) keeps the G6 rows on the approved Success Story detail page as they are. Confirm, or switch them to white cards.
- The eyebrow rule (LLM.md 8.4) does not apply to detail pages, whose body blocks and "Other success stories" / "Other insights" rows have no eyebrow in Figma. Confirm, or add eyebrows there too.

## Copy to review

"Synergy" and "solutions" appear in approved Figma copy on the Insights article and the Squaircle success story (old system pages). Confirm with Chintan whether to keep or change them before those pages are converted.

## Not designed yet

- Tablet and mobile frames for Insights listing, Insights detail and About. They currently follow the rules of the designed pages (same breakpoints, the detail page TOC becomes the floating bottom menu).
- Header navigation dropdowns (carets are ready as buttons).
- Nav will change later; it is built as designed for now.

## Decisions made while building (old system pages, carry over when converting)

- Success Story detail, tablet and mobile: the TOC moves to a floating menu at the bottom of the screen (Figma shows it at the top, to be updated).
- Success Story detail hero, tablet and mobile: in Figma the person's role text fades into the white end of the gradient. In code the gradient is stretched to the hero so the text stays on Slate and readable.
- Insights detail hero title uses 40 on tablet and 32 on mobile, matching the Success Story detail frames.
