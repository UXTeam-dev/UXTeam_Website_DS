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

## New site header and footer (`src/global/site-header-new.html`, `site-footer-new.html`)

| Item | Until then |
|---|---|
| Put both on the live site, with PART X and PART AG, and turn off Salient's header and the older footer global section | The live site keeps the older ones |
| Upload both files in `assets/images/site-footer/` to `/wp-content/uploads/2026/12/`, same names | Previews carry the images themselves |
| Careers link in the footer | The link shows, as designed. Publish the careers page or remove the link |
| Send one real test message from the footer form on the live site | Tested only with a simulated reply |

## Careers page (`src/pages/careers.html`)

| Item | Until then |
|---|---|
| Nine team photos for the hero strip, color graded as a set (light white balance, exposure, contrast and saturation balancing; the two mirrored selfies, 05 and 09, flipped so text and logos read correctly), uploaded as `/wp-content/uploads/2026/12/careers-life-01.webp` to `-09.webp`, 760px tall at each photo's own shape (05 and 06 are 486 x 364 for the stacked pair). Graded files are ready to upload. Also two square headshots for the culture quotes, `careers-vishal-kumar.webp` and `careers-sanjana-muley.webp`, at least 128 x 128 | Paths are set; images show once uploaded |
| Sanjana Muley's current role (old site: Content Designer) and permission to reuse both team quotes and headshots | Shown as Content Designer, from the old site; Vishal Kumar shown as UX Lead, as on About (the old site said Product Designer) |
| Our oath: the two images (`/wp-content/uploads/2026/04/Engagement-Approach-Image-scaled.webp`, the concrete wall, and `UXTeam-Oath-Img.webp`, the oath board) come from the current site's "Why agencies choose UXTeam" page. Check they exist at the same paths on the new site | Paths are set as on the current site |
| How we hire: the four steps are a proposal | Shown without a placeholder at the owner's request; check with HR when convenient |
| Why build your career here: six points, four from approved company facts plus Industry sessions and Recreation sessions from the old Life at UXTeam section (no pay or benefits named) | Confirm with Chintan; add real benefits when HR shares them |
| The booking card ("Book a Discovery Call") is global, so the Let's talk section also shows on Careers | Decide whether Careers should end with the footer only, like Insights |

## Profit First case study (`src/pages/case-study-profit-first.html`)

| Item | Until then |
|---|---|
| This page uses real client screens, an exception to "no real client mockups" (LLM.md 8.6), agreed for the first Flagship case study. Confirm the client is happy for the screens to be public | Screens are in the page |
| Upload the 20 images in `assets/images/case-studies/profit-first/` to `/wp-content/uploads/2026/12/` with the same names (`pf-*.webp`, 1.4 MB in total) | `npm run check` warns that the images are not on the server yet; previews show broken images |
| Client sign-off to publish the audit figures (funnel 100/60/13/8/2%, 86%, 334 tickets, Settings as the top screen) and the early results from the PostHog check (Figma App Audit 353:2): 7.7% to 30% (4x), 27% to 65% (2.4x), 21 to 6 minutes, 0.73 to 0.23 Plaid failures per link, 2.4% to 15% bank connection, self serve cancel, Settings #1 to 8th, non-US 6 of 10, phone verification 28%. Also confirm the client is happy to show phone verification as the next problem | A visible `[confirm client sign-off to publish these figures]` line under each set of numbers |
| Client quote "We need the signups and the cancellations to diverge." Approve the wording and the attribution "Profit First team, discovery call" (from the CRO deck) | Shown as is |
| The two lifestyle photos (`pf-life-cafe`, `pf-life-bakery`) come from the new Profit First website. Confirm their source and that we may reuse them | Shown as is |
| "Partnership, 7 months and ongoing" in the at a glance row | Confirm the length |
| Early results rest on three weeks of data and small samples (53 web registrants, 39 new mobile accounts, 3 cancellations). Re-run the PostHog insights after a full billing cycle and in mid-February 2027 for 90-day retention, then update the cards and table | The page says "read these as direction, not proof" |
| Client quote for the closing "In their words" block: 40 words or fewer on working with UXTeam, with name and role (ask on the KPI call, docs/CASE-STUDY-PLAYBOOK.md section 6) | Visible `[confirm …]` placeholders |
| Page URL: the page is now a case study (`case-study-profit-first`). Decide the WordPress slug and whether the Work listing calls these case studies or success stories | Named case study in this repo |
| Profit First facts: the project source is now `knowledge/profit-first-case-study-source.md`. It gives the app launch as 16 Oct 2026 (the coded page says mobile 16 Nov, web 23 Nov) and counts cancellation tickets as 44% of 875 (the coded page shows 334). Confirm both, then update the coded page when it is rebuilt from the approved v6 design | The v6 wireframe follows the source; the coded page is unchanged |
| `case-study-script.html` is new site script | The developers review it before it goes live |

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

- Listing, article and light heroes; the detail page kit (TOC rail, content blocks, related row); filter chips.
- From the Figma Graphics board (`2638:6786`): service row with scene, mini scene row, expectations row, numbers band, topic tiles, icon tiles. Old versions in `legacy/src/demos/ux-audit.html`.
- A CTA band for mid-page prompts with an action (LLM.md 13.9) and a comparison table section (LLM.md 13.8).
- Pages from the old system still to convert: Success Stories listing and detail, Insights listing and article, About (waiting for the developers' markup), the UX Audit demo, the B2B SaaS and AI industry page.

## Images

- New sections never get real client mockups or screenshots, only labeled placeholders (`partials/elements/placeholder.html`, docs/GRAPHICS.md section 8). The team adds images later.

## To confirm

- The no gradient cards rule (LLM.md 8.5) keeps the G6 rows on the approved Success Story detail page as they are. Confirm, or switch them to white cards.
- The eyebrow rule (LLM.md 8.4) does not apply to detail pages, whose body blocks and "Other success stories" / "Other insights" rows have no eyebrow in Figma. Confirm, or add eyebrows there too.

## Copy to review

"Synergy" and "solutions" appear in approved Figma copy on the Insights article and the Squaircle success story (old system pages). Confirm with Chintan whether to keep or change them before those pages are converted.

## Not designed yet

- Tablet and mobile frames for Insights listing, Insights detail and About. They currently follow the rules of the designed pages (same breakpoints, the detail page TOC becomes the floating bottom menu).

## Decisions made while building (old system pages, carry over when converting)

- Success Story detail, tablet and mobile: the TOC moves to a floating menu at the bottom of the screen (Figma shows it at the top, to be updated).
- Success Story detail hero, tablet and mobile: in Figma the person's role text fades into the white end of the gradient. In code the gradient is stretched to the hero so the text stays on Slate and readable.
- Insights detail hero title uses 40 on tablet and 32 on mobile, matching the Success Story detail frames.
