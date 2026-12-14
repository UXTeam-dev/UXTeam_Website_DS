# Figma map

> The coded pages and paths below are from the old system in `legacy/` (paths relative to `legacy/src/`). The Figma nodes are current. Live uxt- code: homepage (`src/pages/homepage.html`, Figma 1968:7235) and What we do (`src/pages/what-we-do.html`, Figma 1852:10874). New PARTs name their Figma node in their header. FinTech and insurance (`src/pages/industry-fintech-insurance.html`, PART W) follows the B2B, SaaS and AI frame (3440:13000) section by section: hero 3440:13830, results 3463:31852, case studies 3446:7736, trust check 3470:33573, why UXTeam 3447:31031, let's talk 3447:31364. The Who we design for bento section has no Figma node yet.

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

## Approved live references (not in Figma)

| Page | Live URL | Blueprint |
|---|---|---|
| What we do | https://new.ux.team/what-we-do/ | LLM.md 15.4 |
