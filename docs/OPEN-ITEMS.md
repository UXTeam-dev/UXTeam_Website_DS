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

Built from the final Figma frame 3440:13000 ("Page variation 3 · Problem first" on the page "B2B AI & SaaS"). The client designed it, so where it differs from LLM.md the page follows the design and the difference is listed here.

| Item | Until then |
|---|---|
| Hero: six image boxes for SaaS and AI project work | Mist boxes with a hairline (family 6), hidden at 999px and below. Send the project images and their sizes (274 wide; 400, 290, 290 and 295, 357, 290 tall) |
| Vishal Rana's photo for the Results quote | Dashed peach circle |
| Project lengths: SaaS website "about 10 weeks" (weeks 1-2, 3-4, 5-7, 8-10) and product or app "about 16 weeks" (1-2, 3-5, 6-11, 12-16), also in the FAQ answer | From the doc and the Figma chart; Chintan to confirm |
| FAQ "Do you also handle development?": no confirmed answer | Visible `[Answer to come: …]` placeholder (the check warns) |
| Section "Let's talk" in Figma (heading "Let's make your product easier to adopt", founder card and form) | Not built: the booking card is global (`src/global/footer-global.html`) and shows under every page. If the page needs its own heading and copy, that is a change for the developers |
| Design choices that differ from LLM.md: left-aligned hero with image boxes; a static SaaS client row instead of the logo marquee; G4 on the stats strip; three tinted areas (checklist band, Warm Glow ways band, Deep Navy services); a Secondary and a Primary together in the CTA band; both FAQ columns start with an open item; FAQ heading "Frequently asked questions" instead of the approved one | Built as designed. The scorecard's drop shadow is left out (no shadows, LLM.md) |
| Outcome cards: the homepage cards reused exactly (3motionAI and VORO). 3motionAI is not approved yet and both cards carry the same headline and numbers, as on the homepage; "Read Case" links point to `#` | Same as the homepage until the cards are updated there |
| Client row "SaaS and AI companies we have worked with": six logos to choose (168 x 64 each). The media library already has Qwary, VORO, BlueGenAI, AgentSelect, HighMatch and Elision (`/wp-content/uploads/2026/09/*-featured-logo.png`, `2026/10/voro-homepage.svg`) | Six labeled logo boxes, as the client asked. Put an `<img>` in each `<li>` once the logos are chosen |
| Links: UXAudit page, AI agent experience, Conversion optimization, terms and pricing | Point to the matching card on What we do (`/what-we-do/#cap-…`, `#how-we-work`); comments in the markup name the final page |
| Timeline tabs: no script is allowed on the page (CSS-GUIDE 4.6), so the two tabs are radio buttons and CSS shows the chosen track | Works without a script; arrow keys switch tracks |
| What we design: the homepage services section as on the homepage, as the client asked. Figma's intro line ("One team designs your product, your website, and your AI features…") and the "See everything we do" button are left out | Add them back if wanted |
| Testimonials: Vishal Rana (Qwary) and Daniel Shamooil (VORO), both published | Confirm both can be used here |
| SEO: title "B2B SaaS & AI UX Design Agency \| UXTeam", the meta description, FAQPage and Service schema | Written in the page's header comment; set in WordPress |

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
