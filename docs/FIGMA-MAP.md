# Figma map

> The coded pages and paths below are from the old system in `legacy/` (paths relative to `legacy/src/`). The Figma nodes are current. Live uxt- code: homepage (`src/pages/homepage.html`, Figma 1968:7235) and What we do (`src/pages/what-we-do.html`, Figma 1852:10874). New PARTs name their Figma node in their header.

Where each coded piece comes from in the Figma file **UXTeam Website 2026** (file key `9JQFLWC1KBelhUEaEZ6I1C`). Open a node with:

`https://www.figma.com/design/9JQFLWC1KBelhUEaEZ6I1C/?node-id=<id with - instead of :>`

## Figma pages

| Figma page | Node | Used for |
|---|---|---|
| Final Design Pages | 1231:508 | All pages |
| Assets & Components | 1231:897 | Components and interactions |
| Design System Guideline | 2351:577 | Rules (see LLM.md, sections 8 to 13) |
| Graphics | 2638:6786 | Icons, spot illustrations, product scenes, mini scenes, image uses. Guide: `docs/GRAPHICS.md`; screenshots: `reference/graphics/` |

## Pages

| Coded page | Desktop | Tablet | Mobile |
|---|---|---|---|
| `pages/index.html` | 1968:7235 | 2599:652 | 2603:652 |
| `pages/success-stories.html` | 2099:474 | 2605:652 | 2605:908 |
| `pages/success-story-squaircle.html` | 2099:877 | 2610:652 | 2611:652 |
| `pages/insights.html` | 2102:3047 | not designed | not designed |
| `pages/insight-content-strategy.html` | 2102:3181 | not designed | not designed |
| `pages/about.html` | 2516:14841 | not designed | not designed |

## Components

| Code | Figma |
|---|---|
| `components/button` | CTA / 01 Arrow Glide, 1271:70 |
| `components/blog-card` | Blog Card, 1347:24555 |
| `components/faq` | FAQ Item 2615:775, FAQ List 2616:1602 |
| `components/service-card` | Service Cards, 1231:46 |
| `components/social-link` | Social Media Animation 1 to 3, 1390:223, 1390:279, 1390:282 |
| `components/industry-card` | Industry Card 1 to 4, 1282:3567, 1288:3741, 1288:3826, 1288:3865 |
| `components/eyebrow`, `section-header` | SL-04 section header, shared element |
| `components/story-card` | SL-22 |
| `components/outcome-card` | SL-20 |
| `components/video-card` | SL-21 |
| `components/stat` | SL-31 |
| `components/toc` | SL-50 |
| `components/detail-blocks` | SL-51 to SL-59 |
| `components/chip`, `form-field`, `logo-tile`, `person` | Shared elements listed on Guideline board 08 |

## Sections

SL numbers are the Section Library ids on Guideline board 10 (2354:659).

| Code | Figma |
|---|---|
| `sections/site-header` | SL-01. Inner pages 2099:476, light version 2516:14843 |
| `sections/booking-cta` | SL-02. Homepage 1968:8011, inner pages 2099:842 and 2099:1319 |
| `sections/site-footer` | SL-03, 1968:7945 |
| `sections/hero-home`, `logo-marquee` | SL-10 |
| `sections/hero-listing` | SL-11 |
| `sections/hero-case-study` | SL-12 |
| `sections/hero-article` | SL-13 |
| `sections/outcomes` | SL-20 |
| `sections/featured-story` | SL-21 |
| `sections/approach` | SL-30 + SL-31 |
| `sections/services` | SL-32 |
| `sections/process` | SL-33 |
| `sections/engagement` | SL-35 |
| `sections/filter-bar` | SL-41 (Insights filter chips) |
| `sections/detail-layout` | SL-50 + SL-51 |
| `sections/article-body` | SL-58 |
| `sections/related-row` | SL-60 |
| `sections/hero-light` | About, 2516:14842 |
| `sections/logo-grid` | About, 2516:14897 |
| `sections/story-split` | About, 2516:15022 |
| `sections/team` | About, 2516:15041 |
| `sections/beliefs` | About, SL-30 grid on Warm Glow |

## Profit First case study sources (other Figma files)

`src/pages/case-study-profit-first.html` has no page design in the website file. Its content and screens come from the client project files. Images were exported to `assets/images/case-studies/profit-first/`.

The finished page design (desktop 1440, editable layers rebuilt from the coded page, layer names match the code classes) is in the Case Studies file `d1Heup6oaDl6XPhdkZYQQg`, page "Profit First case study": frame 13:3, with design notes in 16:79. It is a record of the code, so when the page changes, the code wins until the frame is rebuilt.

Five alternative case study designs for Profit First, each in a different agency's style, are on page "Profit First · 5 case study concepts" (19:2) in the same file: A Lazarev 20:2, B Work & Co 22:2, C Clearleft 24:2, D ustwo 25:2, E frog 26:2. They are explorations, not built pages; see [CASE-STUDY-STYLES.md](CASE-STUDY-STYLES.md). Copies reworked in UXTeam branding with fuller stories are on page "Profit First · 5 concepts v2 (UXTeam brand)" (30:2): A 30:3, B 32:2, C 33:2, D 34:2, E 35:2. Refined v3 copies (luxury, minimal, more visuals) are on page "Profit First · 5 concepts v3 (refined)" (40:2): A 42:2, B 44:2, C 45:2, D 46:2; E was not built (superseded by v4). Version 4, three concepts built from the user's feedback, is on page "Profit First · 3 concepts v4" (56:2): 1 light showcase 56:3, 2 centered brief 60:123, 3 dark 66:2, each with a spec card above it (68:165, 68:178, 68:191) and purple "Spec · interaction" layers (hidden) that describe behavior. Their image galleries are 74:27 and 60:4 (1), 75:23 and 65:6 (2), and 76:33 and 68:56 (3). Concept 4, Connected in frog's Connected World style, is 85:2 with spec card 88:344; its audit accordion is 104:2. Each concept's "Our approach" section, with process icons, is 100:2 (1), 100:32 (2), 100:62 (3) and 100:92 (4). All text and colors in the four concepts use the file's local styles named `UXTeam/…`: text styles (Heading 1 to Heading 3 Small, Body, Button, Accent, Subheading, Quote, Stat/<size>) and paint styles (Color, Color/Support, Color/Tints, Gradient G1 to G8 and Photo scrim, and the plate moods Plate/<mood> with their glows). The quote sections are 60:38 (1), 68:81 (3) and 88:202 (4). Story sections, where a paragraph leads into large images, are 126:2 and 126:21 (1), 127:2 and 127:22 (2), 128:2 and 128:27 (3), and 129:2 and 129:17 (4); the images they added to the asset library page are 124:2 (pf-site-before), 124:3 (pf-heatmap) and 124:4 (pf-app-before-mobile). Version 5, the four concepts rebuilt from scratch with one story told once, is on page "Profit First · 4 concepts v5" (135:2): 1 editorial light 135:3, 2 brief and collage 135:4, 3 dark editorial grid 135:5, 4 zigzag chapters 135:6, each with a short note above it. The screens it added to the asset library are 133:2 to 133:6 (pf-app-allocate-web, pf-app-debt-web, pf-app-profit-web, pf-app-allocate-mobile, pf-app-debt-mobile). The v6 content wireframe, the new story in grey boxes with real copy and a notes column on each section's weight and job, is on page "Profit First · content wireframe v6" (153:2, frame 153:3); its plan is [CASE-STUDY-PROFIT-FIRST-STORY.md](CASE-STUDY-PROFIT-FIRST-STORY.md). Version 7, two visual designs of that wireframe with real screens, is on page "Profit First · 2 designs v7" (180:2): Design A light showcase 180:3 and Design B bold contrast 183:197, each with a note above it. The user's working copy of A is 181:125; its v8 copy, "Design A · v8 detailed deliverables" (190:2), has the vertical funnel in What we found (190:77), four deliverable chapters in What we delivered (190:139: audit, website before and after, app, gamification with medals), Design system right after (190:259) and a slope chart with a ring in Results (190:322). Version 9, "Design A · v9 simple" (195:2), now tells the work as a story in its own sections: 4 What we found (195:77, a horizontal funnel from the book through the website to the app, each group on its own stated base), 5 Website audit (208:2) and 6 App audit (208:14) as big image cards with no captions, 7 Three decisions (195:363, the user's section), 8 Website (208:26, long full page before and after plates (195:180, 195:189): the old homepage from the Website Audit deck's desktop capture (21:75) and the new homepage stacked from the asset library sections, hero to the quiet tricks, without the book section, both cropped to the same length; then How it works 249:2, Pricing 249:18, then How it works steps 250:28, Why Profit First App 250:44 and Pricing comparison 250:60), 9 Web and mobile apps (208:29, the overview plate, a web app before and after on dark plates with the 4x result band, a mobile onboarding before (8 of 15 old steps) and after (4 steps, with 15 → 4), the 20 modules intro, then Allocation 249:82, Profit planner 249:98 (module plates carry a title and screen, no description), a Mobile app strip of five phones 249:114, Debt crusher 249:135, Profit distributor 249:151, Rollout plan 249:167, then Coach portal, Owner's draw, Savings goals, Notifications and Allocation in full; the Early results card 199:43 is hidden; all screens reuse the asset library images), 10 Gamification (208:32: habit loop of five phones, why it works, stage names on the medals, the score), then Design system (195:300: the user's intro and pillars, then an AI design operations diagram 279:2 (design system card, AI in Figma node, designer check, three devices), tokens and naming, sizes and components), Inside the product, Results (195:421, four summary cards) and In their words. Version 10, "Design A · v10 black and white" (290:2, note above it), is the same content in alternating black and white sections with one interaction per section (scroll sticker, photo stack, number track, heatmap fold handle, decision tabs 290:287, homepage wipe slider in 290:330, web app toggle and drifting module rows in 290:401, flip cards, tokens theme switch, typographic results 290:971); its Design system section opens with a header and a bento of real design system pages (color system, text styles, balance card variants, icon library); interaction notes are in the layer names. A second "Design A · v9 simple" (298:1690) is the user's working copy, aligned to the brand rules: Phosphor Light icons, Besley step numerals in rings, and one circular "End user personas" stamp on the Owners at work photos (298:1763). It now sits on page "Final" (298:1688) and is the approved reference case study, described in [CASE-STUDY-REFERENCE.md](CASE-STUDY-REFERENCE.md). Its dark "How we worked" timeline (325:2), June to November from the source doc's actual timeline, sits before Results. The audit images are crops from the client's internal audit decks, not slides: Website Audit (WQBbYTNggr33EMCtYwOhwW) the old homepage (asset library 124:2) with a title and short description beside it (no book image, it is not cleared for use), and the desktop heatmap (asset library 124:3) with the drop marked; a "Where visits went" chart of nested circles sized by area (242:2) sits under the first card (100% landed, 55% engaged, 5.5% clicked forward, 0.3% reached the app); the positioning map, from 141:716, is redrawn in Figma as the last card; App Audit (Ra92HQLk0kRI9uaTnEW871) in three rows: the old web onboarding (158:683) in a browser frame with a title and short description; the old mobile signup (158:733), business details (158:1072) and dashboard (158:750) as device frames on a Mist panel with a title and short description; then the old web dashboard (158:1031) with its debit card banner outlined, beside where signups went, drawn as horizontal bars in percent from the deck's company stages 158:433 (232:134). Screens use the decks' original full resolution images. They need client sign-off before publishing. Page "Profit First · asset library" (50:2, frame 50:3) collects 130 sections, screens, elements, badges and photos from the client's Profit First files, each named img:lib-<slug>.webp with its source node, for reuse in any concept. On Dec 22, 2026 the Final frame (298:1690) gained a new section 2b, "How Profit First works" (537:2), between the overview and the owners: the usual formula against Profit First, the five accounts as a split diagram, three steps, where the app comes in (with the allocation screen from the asset library, 133:2) and a definition of activation. Charts got plain context in place: the website heatmap (298:1861, with a color legend) and the positioning map (298:1866) each have a title and a how-to-read line; the visits circles name their base; the app audit bars (298:1952) say "of every 100 accounts that signed up"; the old dashboard (298:1945) has a callout; the Why it works cards (298:2394) show a plain meaning on the front; the AI diagram (298:2497) explains how AI was used, and "Bind" is now "Link"; the token, spacing and component lines are rewritten without jargon; each result card (298:2663) gives its from and to. On Dec 29, 2026 the Final frame (renamed "Design A · v9 simple · five steps") was restructured into the five steps of CASE-STUDY-REFERENCE.md section 13, with the Dec 2026 before and after report woven in: step bands 579:2, 579:22, 579:42, 579:62 and 579:82; a new Business challenge section (580:2); "From audit to action" blocks in the Website (298:2018) and Web and mobile apps (298:2089) sections, the second replacing the old 4x result strip; Results (298:2663) rebuilt as the conversion funnel, three journey cards and How we measured; a new Continuous optimization section (581:2). The hero and overview now say 5x (7.7% to 41.7%). A version was saved in Figma history before the change. The previous version, as it stood on Dec 22, 2026 (before the five steps: 4x activation, the apps result strip, four result cards), is kept beside it on the Final page as "Design A · v9 simple · previous (Dec 22, 2026, before the five steps)" (584:2), with its own note (584:1700); it was rebuilt from a copy of the current frame plus the original strip (277:31) and result cards from the v9 frame 195:2. UXTeam's own working copy of the previous version sits left of the current frame (576:2, page renamed "Profit First App"). On Dec 29, 2026 its people section (576:158) became a header ("Who it is for", *Three owners the app had to work for*) and three Mist cards inside the 120px margins (persona cards), each with its photo, a "Persona 0X" label, a name (the shop owner, the trades owner, the service business owner) and a one line description; the End user personas stamp sits in the first photo's corner. All three Profit First frames on that page use the grid style "UXTeam/Grid/Desktop 1440 · 12 columns" (12 columns, 24px gutters, 120px margins; an 8px grid hidden by default).

| What | File (key) | Node |
|---|---|---|
| Kickoff deck: metric options, batch plan | Decks `3RSAbgaZDfUgOpf4UNyabj` | 86:1185 |
| CRO proposal: status, client quote | Decks | 362:227 |
| Website audit deck: analytics, heatmap, benchmarks | Website Audit `WQBbYTNggr33EMCtYwOhwW` | 112:190 (heatmap slide 142:42, old homepage slide 155:40) |
| App audit deck: funnel, tickets, roadmap | App Audit `Ra92HQLk0kRI9uaTnEW871` | 59:2 (old app screens 29:2, 29:10, 83:118) |
| New homepage | VD Website `r5T8JMkEX0ramiQEq5r4V3` | 654:10059 (sections 1206:8793) |
| App: home, allocate, profit, debt (web / mobile) | VD App `rznYmRqEGCRIa4HiTG7kZj` | 1797:159976 / 2363:37911, 2363:78332 / 2363:53525, 1789:138118 / 2227:1186, 2569:143535 / 2570:10862 |
| Early results: audit vs now and KPIs that improved (PostHog check, 8 Dec 2026) | App Audit | Section 353:2 (headline numbers 338:24, wins 346:2 and 346:44, before and after 346:86 to 346:144) |
| App: onboarding and activation | VD App | 1:1736, 2440:36501, 2440:35771, 2440:35887 |
| Design system: color ramps, account cards | Design System `c6sMgpcsvn4dWVrkrlPhgS` | 1269:11, 1032:1000 |

## VORO case study sources (other Figma files)

The VORO case study is told as VORO's customer experience, in six agent journey stages. Its plan and copy are in [CASE-STUDY-VORO-STORY.md](CASE-STUDY-VORO-STORY.md); facts and what must never be published are in `knowledge/voro-case-study-source.md`. It is built in the Case Studies file `d1Heup6oaDl6XPhdkZYQQg`, page "VORO" (370:2), frame 370:3, on the design of the approved Profit First case study. Sections: Hero 370:4, Overview 370:43, Agents at work 370:94, What we found 370:142, The agent journey (CX map 375:7) 375:2, 01 Discover 382:2, 02 Consider (sitemap by audience) 383:2, 03 + 04 Join and onboard (before filmstrip and new path diagram) 379:2, 05 Work (service blueprint) 384:2, 06 Advocate (growth loop) 385:2, Behind every stage (brand direction, voice and tone, design system with AI; the AI diagram 391:82 reuses the Profit First pattern 298:2497) 385:86, How we worked timeline and working-model cards 370:1091, Results 370:1138, Quote 370:1155. The Phosphor icons it uses are in the frame "_icons · VORO" (378:2) on the same page. Screens with prices, splits, commission, VORO platform stats, test emails or the placeholder testimonial are blurred in the uploaded images. v2 minimal is frame 422:2 beside v1, cut to 1,852 words. **v3 by process is frame 464:2**: research, brand, four numbered decisions, test and system, each step ending on Outputs; section IDs in the story doc. Later on Dec 11: Step 01 Research (465:48) gets four method tiles under the old sign-up filmstrip (analytics and funnel, the website by audience from the sitemap board 44:382, the portal mapped, brokerages and deal tools as unnamed cards). All client files below were only read. **v4 story-led (current) is frame 502:113** beside the older frames, which stay as history: the story sets the structure (see [CASE-STUDY-STORIES.md](CASE-STUDY-STORIES.md)), and its hero plate is one rendered device scene with a breadcrumb and industry chips above it.

| What | File (key) |
|---|---|
| IA | `8hPuEjFxncesQ1icwsahtG` |
| User flows | `hn7jSAWSj8T9CbjNqbhVms` |
| Client portal and sign-up | Voro - Client `vJTHbnyrkyABpA0twhLOBu` |
| Extra screens | VORO Extra `ux2HGmMyF3xW7qmKsZ8fTi` |
| Website (earlier) | VORO - Website `YEehunvOkVjZAffTI6A4sI` |
| Visual design (internal) | `VNstSghQ1zOtdjx2uhwPDJ` |
| Brand guidelines | `98qLbbhzIlIvOt3gz7Mznx` |
| Client file (sign-up, teams) | `9bPjrZQ6emTDI3AklrFD25` |
| Deck (internal, never publish its figures) | `PXx8ubu2nzMPxBPAjvfJ5Y` |
| Website sitemap (FigJam) | `6U82sGOpWCHCvDn1LIt1l1` |
| Website, ready for dev | `QYdLpmTjvRJtz5slssjLC8` |
| Portal design system | `pMbZQ0br4B4jinvcuwebFN` |
| Real estate portal | `O8A0cwSTZSrE1qnnScXo4U` |
| Marketing collaterals | `irpDjxeRrPI9nVM4wmYPUb` |

## Cupshe case study sources (other Figma files)

The Cupshe case study is told as one goal (confident first orders, measured by new-shopper conversion) built around one moment, picking a size without doubt. It was checked section by section against Profit First for storytelling. Its plan, copy and [Confirm] list are in [CASE-STUDY-CUPSHE-STORY.md](CASE-STUDY-CUPSHE-STORY.md); facts and what must never be published are in `knowledge/cupshe-case-study-source.md`. It is built in the Case Studies file `d1Heup6oaDl6XPhdkZYQQg`, page "Cupshe" (432:2), frame 432:3, on the Profit First design. Sections: Hero 432:4, Overview 432:43, The shopper journey 432:688, What we found 432:659, Our approach 435:2 (cloned from Profit First 330:2840), The audit 435:48, The menu 432:340, The homepage 432:237, Collections and search 432:261, The product page 432:394, Bag and checkout 432:742, Design system 432:438, How we worked 432:555, Results (four KPI placeholders) 432:604, Quote 432:652. Icons come from "_icons · VORO" (378:2). Influencer names, prices, counters, model names, order values, addresses and payment logos are blurred in every screen. The work was done through a partner agency that is never named. **v2 brand story (current) is frame 441:620** beside v1, told around the brand refresh (vacation, every day): brief, diagnosis, strategy (From → To, 441:1115), roadmap (441:1188), five numbered decisions with the menu before and after and a what-changed-and-why table (446:2), handover, results; its section IDs are in the story doc. **v3 by process is frame 453:2** beside v2, structured by our four steps instead of by page (Audit, Strategy, Design decisions and The redesign, Handover), each step ending on an Outputs strip; its section IDs are in the story doc. Later on Dec 11: a people section, 3 · Fast fashion shoppers (470:2), sits after the overview with three campaign photos from the homepage "Shop by Occasion" cards and the stamp; Step 01 Audit (453:204) replaces the navigation slide with four method tiles (476:14 analytics and funnel, 476:26 refunds and surveys, 476:38 every screen every device, 476:43 competitive benchmarking); a new Step 03 · The Fit Guide section (473:2) shows the measuring drawings and the fit and fabric icons. Sections are renumbered 1 to 15. All client files below were only read. **v4 story-led (current) is frame 500:2** beside the older frames, which stay as history: the story sets the structure (see [CASE-STUDY-STORIES.md](CASE-STUDY-STORIES.md)), and its hero plate is one rendered device scene with a breadcrumb and industry chips above it.

| What | File (key) |
|---|---|
| Research (FigJam) | `yEypqxt6XbHHfym9VSRR2w` |
| UX audit deck | `PFpFCp5DyrF7TlfpUch86R` |
| User journey | `vixBc2gV0KUjdE9FYkRaCu` |
| Navigation menu | `y4W0kaOhSh06cA8xDK2nKb` |
| Outlines | `HIi9zopt9cMKn7in1SYvtk` |
| Wireframes | `uPV593pW7Go1F9m2KRaeMB` |
| Visual design (1920, 1440, 768, 375) | `c5AyTaAF3xIv6ezgMtrmKH` |
| Design system | `GuAm6tuo8eJN68NYK3mR5M` |

## 3motionAI case study sources (other Figma files)

**Not approved for publishing** (BRAND-GUIDE.md): the build is private and carries a visible [Confirm written approval …] line. The 3motionAI case study is told as an AI product redesign, structured by process: one loop (capture, understand, act) and five AI decisions. Its plan and copy are in [CASE-STUDY-3MOTION-STORY.md](CASE-STUDY-3MOTION-STORY.md); facts, the approval flag and the never-publish list are in `knowledge/3motion-case-study-source.md`. It is built in the Case Studies file `d1Heup6oaDl6XPhdkZYQQg`, page "3Motion" (455:2), frame 455:3, cloned from Cupshe v3. Sections: Hero 455:4, Overview 455:43, The assessor journey 455:90, What we found 455:130, Our process 455:159, Step 01 Audit 455:205, Step 02 Strategy 455:232, Step 03 Five AI decisions 455:265, Step 03 The redesign 455:386, Step 03 Iterations 462:102, Step 04 Movement system 455:450, How we worked 455:490, Results 455:539, Quote 455:561. Later on Dec 11: a people section, 3 · Workers and athletes (470:82), after the overview; Step 01 Audit (455:205) gets three method tiles under the old app plate (capture flow, reports, information architecture), and the member name in the old Members screen is blurred; the overview mentions Benchmark Gensuite's 2025 investment [Confirm]. Sections are renumbered. Member names and avatars, a real person's name in an old screen and the white-label tenant's logo and name are blurred. All client files below were only read. **v4 story-led (current) is frame 496:114** beside the older frames, which stay as history: the story sets the structure (see [CASE-STUDY-STORIES.md](CASE-STUDY-STORIES.md)), and its hero plate is one rendered device scene with a breadcrumb and industry chips above it.

| What | File (key) |
|---|---|
| Design-Updates (email templates, never shown) | `IgXcXMJn9KNASdmTwM9bY3` |
| 3MotionAI App | `BCh6PKF6p20mnom1jJniW1` |
| Information architecture (FigJam) | `taXebaPBHXo0LWP2BtfMNq` |
| 3MotionAI (App) | `LT0ppCckVTaxMNTpSI3ppp` |

## ARInspect case study sources (other Figma files)

**Client approval needed** (playbook row 19): the build is private. The ARInspect case study is told as a workflow redesign by process: one loop (assign by risk, inspect, decide, close) across three roles (supervisors on the web, inspectors on a tablet, regulated businesses in a portal). Its plan and copy are in [CASE-STUDY-ARINSPECT-STORY.md](CASE-STUDY-ARINSPECT-STORY.md); facts, the Tyler Technologies acquisition (context [Confirm]) and the never-publish list are in `knowledge/arinspect-case-study-source.md`. It is built in the Case Studies file `d1Heup6oaDl6XPhdkZYQQg`, page "ARInspect" (486:2), frame 486:3, cloned from the 3motionAI frame. Sections: Hero 486:4, Overview 486:37, Field inspectors 486:84, The inspector journey 486:131, What we found 486:171, Our process 486:200, Step 01 Audit 486:246, Step 02 Strategy 486:287, Step 03 Five design decisions 486:325, Step 03 The redesign 486:443, Step 04 Design system 486:483, How we worked 486:522, Results 486:571, Quote 486:593. Every name, email, phone, avatar, address and facility name is blurred. All client files below were only read. **v4 story-led (current) is frame 493:2** beside the older frames, which stay as history: the story sets the structure (see [CASE-STUDY-STORIES.md](CASE-STUDY-STORIES.md)), and its hero plate is one rendered device scene with a breadcrumb and industry chips above it.

| What | File (key) |
|---|---|
| Assign Inspection (web: Mission Control, risk, assignment) | `wfhMpNOaLdiuUYvngrzXDe` |
| Visual Designs New Resolutions (Android tablet app, design system) | `jINvthhsaOhWmGN7MDsI8C` |
| Video Demo (inspector web portal, business self assessments) | `l3yGgdtn3VFzcJyNbwW9Xj` |
| Self Inspection (tablet: inspector and owner modules) | `pmqS5IZDY03F26BvNyeoCO` |
| Tab (truck inspection, not used) | `7VpeZRQRpvUSMCxmYt4BaC` |

## Qwary case study sources (other Figma files)

The Qwary case study is told as one platform (collect, understand, act) and the seven-step process that built it, not as product generations. Its plan, copy and KPI placeholders are in [CASE-STUDY-QWARY-STORY.md](CASE-STUDY-QWARY-STORY.md); facts and what must never be published are in `knowledge/qwary-case-study-source.md`. It is built in the Case Studies file `d1Heup6oaDl6XPhdkZYQQg`, page "Qwary" (397:2), frame 397:3, cloned from the VORO frame on the Profit First design and rewritten. Sections: Hero 397:4, Overview 397:43, What we walked into 397:140, The platform 411:4, Who it is for (six personas) 416:2, Our process (seven steps) 411:89, Ch 01 Structure 412:2, Ch 02 Collect 413:2, Ch 03 Understand 413:97, Ch 04 AI 406:2, Ch 05 Design system 413:161, Ch 06 Website and sales 404:2, How we worked 397:1011, Results (KPI placeholders) 397:1073, Quote 397:1090. Every chapter ends on a "What we measured here" KPI strip with placeholder values. Icons come from "_icons · VORO" (378:2). The research tools are shown as part of Qwary; their own name and logo are blurred or cropped out of every image, as are logos, ratings, sample brands, a dev URL and people in stock video. Persona photos come from the 2024 website design, rights [Confirm]. v2 minimal is frame 422:1096 beside v1, cut to 1,640 words, with work sections labeled by process step (never "chapter") and KPIs only in Results; its section IDs are in the story doc. **v3 by process is frame 466:2**: structure, three design decisions, the platform, handover and launch, each step ending on Outputs; IDs in the story doc. Later on Dec 11: Step 01 Structure (466:236) gets three method tiles under the IA plate (roles and jobs to be done, leading feedback tools as unnamed cards, the first study step by step). All client files below were only read. **v4 story-led (current) is frame 506:2** beside the older frames, which stay as history: the story sets the structure (see [CASE-STUDY-STORIES.md](CASE-STUDY-STORIES.md)), and its hero plate is one rendered device scene with a breadcrumb and industry chips above it.

| What | File (key) |
|---|---|
| IA | `8hPuEjFxncesQ1icwsahtG` |
| User flows | `hn7jSAWSj8T9CbjNqbhVms` |
| Client portal and sign-up | Voro - Client `vJTHbnyrkyABpA0twhLOBu` |
| Extra screens | VORO Extra `ux2HGmMyF3xW7qmKsZ8fTi` |
| Website (earlier) | VORO - Website `YEehunvOkVjZAffTI6A4sI` |
| Visual design (internal) | `VNstSghQ1zOtdjx2uhwPDJ` |
| Brand guidelines | `98qLbbhzIlIvOt3gz7Mznx` |
| Client file (sign-up, teams) | `9bPjrZQ6emTDI3AklrFD25` |
| Deck (internal, never publish its figures) | `PXx8ubu2nzMPxBPAjvfJ5Y` |
| Website sitemap (FigJam) | `6U82sGOpWCHCvDn1LIt1l1` |
| Website, ready for dev | `QYdLpmTjvRJtz5slssjLC8` |
| Portal design system | `pMbZQ0br4B4jinvcuwebFN` |
| Real estate portal | `O8A0cwSTZSrE1qnnScXo4U` |
| Marketing collaterals | `irpDjxeRrPI9nVM4wmYPUb` |

## Qwary case study sources (other Figma files)

The Qwary case study is told as a product design partnership across four product shifts (2020 survey platform, 2022 research platform, 2024 product insights, 2026 AI experience platform). Its plan and copy are in [CASE-STUDY-QWARY-STORY.md](CASE-STUDY-QWARY-STORY.md); facts and what must never be published are in `knowledge/qwary-case-study-source.md`. It is built in the Case Studies file `d1Heup6oaDl6XPhdkZYQQg`, page "Qwary" (397:2), frame 397:3, cloned from the VORO frame on the Profit First design and rewritten. Sections: Hero 397:4, Overview 397:43, What we walked into 397:140, The story at a glance (four shifts graphic) 400:30, Chapter 01 survey platform 401:2, Chapter 02 research platform (IA board, wireframe to final pairs) 403:2, Chapter 03 three website generations (five homepage options, mega menu, NPS page, mobile, deck) 404:2, Chapter 04 AI people can trust 406:2, A design system for every generation 406:63, How we worked timeline and cards 397:1011, Results 397:1073, Quote 397:1090. Icons come from "_icons · VORO" (378:2). The research platform is shown as part of Qwary; its own name and logo are blurred or cropped out of every image, as are logos, ratings, sample brands, a dev URL and people in stock video. All client files below were only read.

| What | File (key) |
|---|---|
| 2026 website (homepage, NPS page, five options) | Qwary - 2026 `KaY30KadO00Qcmgxhtqvp6` |
| 2024 website | Qwary Website 2024 `RLsLwd94XI1ZHdGl0zGUVl` |
| 2024 website workspace | `L99Iovy3MTaQCcg0Vgha8c` |
| First website (2020) | Qwary Website `a6RUlzn0jrcquG2L8GUI7B` |
| Web app and style guide (2020) | Qwary-WebApp `CYBNtKo6Cy8LPaT0CUr82s` |
| Sales deck (never publish pricing or recognitions slides) | `v7km7FmbBlM4I4eS8fdmt0` |
| Research platform IA and user flow (FigJam, internal name never published) | `tmVRErSX7Ulh9BWa0tVX2O` |
| Research platform wireframes | `jlzXbA3S4lYMjJKo0llfLX` |
| Research platform visual design | `fYrG3Yki5G6pnj7NswXPS2` |

## Approved live references (not in Figma)

| Page | Live URL | Blueprint |
|---|---|---|
| What we do | https://new.ux.team/what-we-do/ | LLM.md 15.4 |
- Profit First, Dec 30 2026: frame 707:10 "Design A · v9 simple · KPIs at the screens" (copy of 576:2 at x -3026) adds before data at the old screens and KPI tiles at the redesigned screens, from the App Audit KPI table (Ra92HQLk0kRI9uaTnEW871, node 425:3).
