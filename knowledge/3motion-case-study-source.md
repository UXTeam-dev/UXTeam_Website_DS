# 3motionAI × UXTeam
## Case study source document

*Compiled Dec 11, 2026 from the four Figma files UXTeam shared: the 3MotionAI App design file (old app, new app, style guide, flash light, movement icons and illustrations), the 3MotionAI App file, the information architecture board (FigJam) and the Design-Updates file (launch email templates). Also from `knowledge/uxteam-website-knowledge.txt`, `docs/BRAND-GUIDE.md` and `docs/CASE-STUDY-PLAYBOOK.md`.*

---

## How to use this document

* This is the **raw source** for the 3motionAI case study. The story and page copy are in `docs/CASE-STUDY-3MOTION-STORY.md`.
* **[Internal]** lines are never published.
* **[Confirm …]** marks anything the files do not state, or client data that needs sign-off.
* No em dashes in the prose, per UXTeam's copy rule.

## Approval status: read first

* **3motionAI is not approved for publishing.** BRAND-GUIDE.md: "3motionAI results and name: Not approved. Keep it as a placeholder in designs, with no name, screens, or figures, until written approval arrives." The open item is written client approval for the name, screens and figures, or an anonymized version (owner: Chintan).
* The case study exists only in the private Case Studies Figma file, at UXTeam's request, with a visible [Confirm written approval …] line in the hero. **Nothing from it goes on the live site, a deck or social until approval arrives.**
* If approval does not come, publish an anonymized version: "an AI movement analysis app", no logo, no wordmark, no screens with the brand, no 210 figure.
* The only public figure is **210 biomechanical data points**, read from one phone camera (3motionAI's own onboarding and the playbook, row 14, "public"). Still [Confirm] before use.
* **Never publish the 4.0% to 5.4% homepage card.** It duplicates VORO's figure and the Exec Review says it must not be published.

---

## 1. Snapshot

**Investment (found Dec 11, 2026).** On Jan 30, 2025, workplace safety software company Benchmark Gensuite announced a strategic investment in 3motionAI (BusinessWire press release). Dealroom lists it as an acquisition; no other buyer was found. Shown in the hero and overview as context, never credited to the design. [Confirm whether it became an acquisition, and the wording.] Sources: https://www.businesswire.com/news/home/20250130853281/en/Benchmark-Gensuite-Announces-Strategic-Investment-in-3motionAI and https://app.dealroom.co/companies/3motionai

**People section photos (470:82):** a warehouse worker lifting (from the flash screen image f_final 2365:475), a runner (294:3592, cropped) and a baseball pitcher cutout (1488:4612) on a studio gradient. Stock photography from the 3motionAI files [Confirm image rights].


| Item | Value |
|---|---|
| Client | 3motionAI, an AI app that reads human movement from a phone camera and scores injury risk and performance |
| Industry | AI health tech, sports tech |
| Users | Assessors: coaches, clinicians and safety leads assessing workers, athletes and first responders [Confirm user groups] |
| UXTeam's role | Product strategy, information architecture, UX audit of the old app, mobile app design (capture, reports, members, settings), AI states, white-label setup, style guide, movement icons and illustrations, launch email templates |
| Engagement | About July to December [Confirm year and dates] |
| Project type | Product transformation of an AI product (playbook type A). The brief: redesign the whole experience and position 3motionAI as a proper product |
| Approved results | None |
| Launch status | Unknown [Confirm]. The flash light quick scan may be planned rather than live [Confirm launch status] |

## 2. The old app (before)

* Four tabs side by side: Reports, Capture, Members, Settings. Nothing told the assessor what the AI does or what to do next.
* Capture: one instruction screen, then a raw camera with "Scanning for human movement" and little else. Bad framing showed up as an error after the wait.
* Reports: a performance score with a goal range and a pop-up for risk level. No plain answer to "is this person at risk?"
* [Internal] Old screens show a real person's name; it is blurred in every image.

## 3. The strategy

* **Position:** a movement lab in your pocket. One product, not a set of tools.
* **One loop:** capture, understand, act.
* **From → To:** a list of tests → an assessment of a person; the camera as a black box → the camera as a coach; scores without meaning → scores with goals, history and plain risk; errors after the wait → a way back at every step.
* **Information architecture:** splash and login, then four areas: Reports (search, filter, my and all assessments, first-time state), Capture (movements and protocols, choose member, camera preview, demo, record, view recording, movement details), Members (my and all members, add, details), Settings. Reports end in assessment details: summary, 3D view, video view, download report, delete.

## 4. The five AI decisions

1. **Guide the camera before the AI judges.** A checklist of movements, an illustrated card per movement (movement, target, camera position, reps) and live cues like "Tilt your phone" while recording.
2. **Show what the AI sees.** Joints light up by risk on the video; each score sits on a body map; video and 3D views let an expert check the read.
3. **Scores that answer "so what?"** Each score shows its goal and the change since last time; risk reads low, medium or high by body area; the full report is one tap away.
4. **Keep a human in the loop.** The app asks about pain the camera can't see ("Pain experienced with movement"), explains errors with a way to recapture ("Uh-oh! Something went wrong"), and lets assessors request a review ("Request submitted") [Confirm who reviews].
5. **A quick scan first, the deep analysis when it matters.** Flash light scans a worker live, names the riskiest body area in plain words, then hands off to a full assessment [Confirm launch status; confirm the "RiskAI" name is not used].

## 4b. Iterations (from the Archive and Flash Screen Design pages)

* **Flash light, six rounds:** Capture V1 (a box around the person, "Human detected"), Capture V2 (a body map and a red glow, "Back joint risk detected"), Flash Screen Version 0 (grayscale camera, blue body map, risk meter, Start assessment), Version 1 (overall, upper and lower body scores on screen), Version 2 (skeleton on the body map), and the final flash screen.
* **The report, three rounds:** V1 (overall score and a carousel of protocol cards with a silhouette), V2 (an anatomy drawing on every card, plus notes), final (all movements in a grid, each with its icon and score).
* An app "Version 2" round (protocol, start assessment, members) and Capture V1 and V2 flows also exist in the Archive.
* [Internal] The report V2 anatomy drawing is a watermarked stock image. Never show it unblurred.

## 4c. Movement system

* 37 numbered movements and 5 protocols (athlete movement protocol, employee job analysis, low back pain, selective functional movement assessment, first responder movement analysis), each with one name and one icon [Confirm the count the AI scores].
* Icons in three sizes: 60, 48 and 32.
* Illustrated sequences (start, move, end) on dark: multi-segment flexion and rotation, shoulder rotation and forward flexion (left and right), lunge backward. Range-of-motion moves mark the target angle on the figure (0°, +90°, −45°).
* Used in the capture grid, the movement list, the demo card and the report cards.

## 5. Deliverables

Splash and sign-in, forgot password, capture (movements, protocols, choose member, demo cards, recording), reports (list, search, filters, sort, first-time state, assessment details, movement detail), members (list, details, edit, add), settings (units, countdown, log out), AI states (pain, errors, request review), flash light (live scan, session summary), white-label splash, movement icons in three sizes (60, 48, 32), movement illustrations, launch email templates.

## 6. Figma sources (read only)

| What | File (key) |
|---|---|
| Design-Updates (email templates) | `IgXcXMJn9KNASdmTwM9bY3` |
| 3MotionAI App | `BCh6PKF6p20mnom1jJniW1` |
| Information architecture (FigJam) | `taXebaPBHXo0LWP2BtfMNq` |
| 3MotionAI (App) | `LT0ppCckVTaxMNTpSI3ppp` |

## 7. Never publish

* [Internal] The 4.0% to 5.4% figure from the homepage card.
* [Internal] Partner and customer company names in the email templates, and the person named in them. The email templates are listed as an output only, never shown.
* [Internal] The white-label tenant's logo and name (blurred on the white-label splash; the tenant name in settings and member details is blurred).
* [Internal] Every member name and avatar, and the real person's name in the old screens (blurred).
* [Internal] Phone home screens with third-party app icons (not used).
* [Internal] Stock photos of workers inside the app [Confirm image rights].
* [Internal] The "RiskAI" label in the flash light screens [Confirm whether it can be shown].

## 8. Open [Confirm] items

1. Written approval for the name, screens and figures (or switch to the anonymized version).
2. User groups (coaches, clinicians, safety leads).
3. Dates and year.
4. The share of assessments that needed a recapture, and permission to share any client data.
5. Who does the human review.
6. Launch status of the redesign and of flash light.
7. The four result values.
8. A client quote with name and role.
9. Image rights for worker photos in the screens.
