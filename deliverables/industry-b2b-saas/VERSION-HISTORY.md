# B2B SaaS industry page: version history

Design: Figma "Industry - B2B SaaS", node `4156:4308`. Source: `src/pages/industry-b2b-saas.html` and `src/css/parts/part-w-saas.css`.

| Version | Date | What changed |
|---|---|---|
| [v1.4](v1.4/) | 29 Dec 2026 | "How a project runs" on phones (767px and below): new timeline from Figma `4209:163`, with the weeks on a navy rail. HTML and CSS changed |
| [v1.3](v1.3/) | 28 Dec 2026 | Phone hero graphic: cards 1 to 4 connect to lines 11, 2, 8 and 5. Only the CSS changed |
| [v1.2](v1.2/) | 28 Dec 2026 | Hero graphic: phone version from Figma `4188:4565` at 564px and below. Header no longer runs past a 320px screen. One new image, `saas-hero-threads-mobile.svg` |
| [v1.1](v1.1/) | 28 Dec 2026 | New header and new footer (with the Let's talk cards and message form) in both files. Page content unchanged. Later the same day: a CSS only file added, the two HTML files unchanged |
| [v1.0](v1.0/) | 28 Dec 2026 | First version, built from the approved design |

Each version folder has these files (the CSS only file from v1.1 on):

- `industry-b2b-saas.html`: HTML only. Paste it into one Salient "Raw HTML" element.
- `industry-b2b-saas.css`: CSS only, no HTML. Block 1 is the design system (already live), block 2 is this page with the new header and footer. On WordPress add only block 2.
- `industry-b2b-saas-with-css.html`: HTML + CSS in one file. Opens in a browser, with images inside. Style block 2 is the CSS to add to Salient > Custom CSS.

From v1.1 the files include the header and footer. In WordPress, turn off the theme's header and the footer global section on this page, or they show twice. For the page body alone use `dist/wordpress/industry-b2b-saas.html`.

**Next version:** change the source, run `npm run build`, then `node deliverables/export-page.mjs industry-b2b-saas saas 1.5`, and add a row above. Older versions are never changed.

## Style check, v1.0

### Text styles

| In Figma | In the code | Result |
|---|---|---|
| H1 90, H2 50, H3 30, Body 20/18/16, Label 16, Accent 18, Eyebrow 14, Button 17 | Existing PART B classes | Match |
| H3 Large 40, H4 22, Quote 30, Accent 16, Body 14 | New in PART W | In the Figma styles, missing in PART B. Worth adding to PART B |
| Problem card titles 24 | `uxt-h3-sm` 25 | Off scale in Figma, moved to the nearest style |
| Checklist panel title 28 | `uxt-h3` 30 | Off scale, moved |
| Why UXTeam paragraph 17 | `uxt-p-sm` 18 | Off scale, moved |
| Logo bar text 15 | `uxt-p-xs` 16 | Off scale, moved |
| Timeline labels Besley 12 | 14, as the eyebrow | Off scale, moved |
| Why UXTeam H2 line height 1.06 | 1.0 | Detached from the H2 style, moved |
| FAQ questions 20, answers 16, group line 2px | The live FAQ component: 25, 18, 4px | Detached in Figma, uses the live component |
| Hero card text Aeonik 20 | New in PART W | No style in Figma or PART B |

Much of the body text in Figma has the right size but is not linked to a text style: the section intros and most 18px card text.

### Color styles

| In Figma | In the code | Result |
|---|---|---|
| Navy, ink, charcoal, steel, sky, peach, mist, white | Existing colors | Match |
| H2 in Why UXTeam, Testimonials and FAQ is ink `#0d1315` | Navy `#0a1b33` | The other sections and the guide use navy, so all H2s are navy |
| Testimonials eyebrow line is green `#8ce4b9` | Sky blue `#a5ecff` | Not in the palette, corrected |
| Slate `#5c6d85` | Same hex | In the palette, but has no CSS variable |
| Red `#c62f35` in the first problem graphic, and the middle stops of the service and checklist gradients | Kept inside the graphics and backgrounds | Not in the palette. Add them to the style guide or replace them |
| Text opacity: problem card 1 is 80%, the other five 100% | 100% on all six | Made equal |

### Copy corrected

- "Takes bout 3 days" is now "Takes about 3 days".
- "Get prioritized plan" is now "Get a prioritized plan".
- "Underperformed Product or website" is now "Underperforming product or website".
- "Faster where technology helps." lost its period, like the other titles.
