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

## UX Audit page (`src/pages/ux-audit.html`)

| Item | Until then |
|---|---|
| Three sections have an "option B" right below them: When to audit (quote cards or self-check), How we find it (table or side by side layers), What you get (cards or sample report) | The team picks one of each pair. Then delete the other partial, its include and its CSS, and remove ", option B" from the eyebrow |
| Client work images: the seven `saas-case-*` files in `assets/images/industry-b2b-saas/`, shared with the B2B SaaS page | Upload to `/wp-content/uploads/2026/12/` with the same file names (once, for both pages) |
| Client work numbers, same as the B2B SaaS page: the Qwary results are marked "illustrative, confirm with Qwary" in Figma; VORO +9 to 4 days and all three Profit First results are not in the approved claims list | Shown as on the B2B SaaS page. Confirm or change on both pages before launch |
| Read Case links | Point to `#`, as on the B2B SaaS page |
| Audit timing is now 1 business week (high-level) and 2 (detailed), as the team asked. `docs/BRAND-GUIDE.md`, `LLM.md`, the knowledge file and the live site still say about 3 days | Update them too, or the site says two things |
| The rule in What we need from you (two or more extra sources suggest a detailed audit) is a proposal | Confirm with Chintan |
| UX Audit, When to audit option B: the result bar uses `position: sticky`, which stops working if a parent has `overflow: hidden` | Check it once the page is in Salient |
| UX Audit has no Let's talk block (footer: `src/global/site-footer-simple.html`), so there is no `id="book-call"` on it | On WordPress, the header's Let's Talk button must open https://new.ux.team/book-a-discovery-call/ on this page. Keep the two footer files in step |
| Tool logos in What we need from you (Google Analytics, Mixpanel, Amplitude, Hotjar, FullStory, PostHog, Zendesk, Intercom, HubSpot) show examples, not partners | Upload the nine `ux-audit-tool-*.svg` files in `assets/images/ux-audit/`, same names. Microsoft Clarity was left out because no official logo file was at hand |
| Audexa card: presented as a separate product, "built by UXTeam" as audexa.co says. Prices ($99, free during beta) can change there | Check against audexa.co before launch. The player rebuilds the animation of the audexa.co hero, which has no video file; a real video can replace it. Upload the six `ux-audit-audexa-*` files in `assets/images/ux-audit/` to `/wp-content/uploads/2026/12/`, same names |
| New header, Let's talk and footer: copied from the B2B SaaS branch (PART X, `src/global/site-*-new.html`, `assets/images/site-footer/`), so both pages stay the same. The headline "Let's make your product easier to adopt" is the SaaS one | On WordPress, turn off Salient's header and the footer global section on this page. Upload the two footer images |
| FAQ answer for clients without analytics, and what we ask the client for (goal, view access to analytics, a test account, an hour for the walkthrough) | Confirm with Chintan |
| "See How the Audit Works" on the What we do card should link to this page | Developers' file: ask the developers |
| Agree PART AD (`uxt-audit-*`) and draw the page in Figma | In `dist/css/uxteam-site-additions.css`, not live yet |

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
- Header navigation dropdowns (carets are ready as buttons).
- Nav will change later; it is built as designed for now.

## Decisions made while building (old system pages, carry over when converting)

- Success Story detail, tablet and mobile: the TOC moves to a floating menu at the bottom of the screen (Figma shows it at the top, to be updated).
- Success Story detail hero, tablet and mobile: in Figma the person's role text fades into the white end of the gradient. In code the gradient is stretched to the hero so the text stays on Slate and readable.
- Insights detail hero title uses 40 on tablet and 32 on mobile, matching the Success Story detail frames.
