# ARInspect × UXTeam
## Case study source document

*Compiled Dec 11, 2026 from the five Figma files UXTeam shared: Assign Inspection (web, supervisors), Video Demo (inspector web portal and the business self assessments), Visual Designs New Resolutions (Android tablet app), Self Inspection (tablet, inspector and owner modules) and Tab (truck inspection, tablet). Also from `docs/CASE-STUDY-PLAYBOOK.md` (rows 5, 19 and type B) and public news of the acquisition.*

---

## How to use this document

* This is the **raw source** for the ARInspect case study. The story and page copy are in `docs/CASE-STUDY-ARINSPECT-STORY.md`.
* **[Internal]** lines are never published.
* **[Confirm …]** marks anything the files do not state, or client data that needs sign-off.
* No em dashes in the prose, per UXTeam's copy rule.

## Approval status

* The playbook (row 19) lists ARInspect as needing **client approval** before its name and screens go public. The case study lives only in the private Case Studies Figma file until then. [Confirm client approval]

## 1. Snapshot

| Item | Value |
|---|---|
| Client | ARInspect, Fairfax, Virginia: AI-powered field inspection and compliance software for environmental and public sector agencies |
| Industry | GovTech, environmental compliance |
| Users | Supervisors and managers (web), field inspectors (Android tablet and web), regulated businesses and site owners (self assessment portal) |
| UXTeam's role | Product strategy, information architecture, UX audit of the live tablet app, tablet and web app design, the business portal, a Material-based design system for the tablet |
| Engagement | [Confirm dates]. Sample data in the files runs from 2019 to 2022; live app screenshots date from Jan 2023 |
| Project type | Workflow redesign (playbook type B), one product across web and tablet |
| Approved results | None. Results are [X%] placeholders |

**Acquisition (public).** On Oct 31, 2023, Tyler Technologies announced it had acquired ARInspect. Terms were not disclosed. Shown in the hero as context, never credited to the design. [Confirm wording] Sources:
- https://www.nasdaq.com/press-release/tyler-technologies-acquires-arinspect-2023-10-31
- https://www.businesswire.com/news/home/20231030117013/en
- https://govtech.com/biz/tylers-new-ai-acquisition-focuses-on-government-field-work

## 2. The product, by role

* **Supervisors (web, Assign Inspection file `wfhMpNOaLdiuUYvngrzXDe`):** Mission Control (inspectors online by program and team; assignments, inspections, average risk profile and non-compliance by inspection type), Risk (risk summary radar by program, violation summary), Assign Inspections (Recommended Sites, All Sites, All Members, By Location; filters for dates, programs, compliance risk score, claim status and types; a map; recommended inspectors with reasons such as "inspected this site last"; slot, type and duration), site details (summary, report card, history), Productivity.
* **Inspectors (tablet, `jINvthhsaOhWmGN7MDsI8C`, and web, `l3yGgdtn3VFzcJyNbwW9Xj`):** a home dashboard (route, today's overview, totals, reviews, follow-ups, top high compliance risk sites), schedule, search, an inspection wizard (Profile, Checklist, Additional, Final Actions), checklist questions that cite the regulation and take In compliance, Out of compliance or Not applicable, evidence (photos, video, voice memos, scans, witnesses), violations as Order, NOV or Warning with outcomes and delivery, corrective actions and follow-ups with an official response, notifications, sync and conflict resolution (server or local), supervisor approve or reject.
* **Regulated businesses (web portal in Video Demo; owner module in Self Inspection `pmqS5IZDY03F26BvNyeoCO`):** follow-ups, inspections and self assessments; one question per step with instructions and attachments; a video call with the inspector; "sent for review". Owners register with a reference number.
* **Truck inspection (Tab `7VpeZRQRpvUSMCxmYt4BaC`):** truck certification, load tickets, e-certificates and signatures. Not used in the case study.
* **Before:** the old tablet home (3965:39653) and a live screenshot from Jan 2023 showing "Error in Inspection wizard opening" (11684:70403). These are the only before images.
* **Design system:** colors, type scale, buttons, cards and pop-overs on Android Material ("All interactions should be as per material guidelines"), frames 1526:1 and 1641:*.
* The files hold no research, personas, flows or wireframes. The audit, strategy and decisions in the story are UXTeam's reading of the work [Confirm].

## 3. Images used (all exported read-only, blurred, composed in the scratchpad)

Tablet: 3965:39653, 10325:66384, 11684:70403, 11675:70349, 3280:117, 7806:60196, 8276:64698, 327:10177, 841:17717, 3544:558, 8944:64753, 1526:1, 1641:1. Web: 179:12601, 179:12918, 114:995, 1557:0, 1561:14379, 451:0. Inspector web and portal: 26:4360, 222:17735, 452:27902, 2037:9955.

Blurred: every person's name, email, phone number and avatar; every street address; every facility and business name (gas stations, universities, landfills, MODOT, printers); the logged-in user's name; photos in the corrective action screen.

People section photos (Unsplash License, [Confirm license on each photo page]):
- Inspector with a tablet in a warehouse, photo-1730584474428-83f3cfc20a73 (Cemrecan Yurtman)
- Worker in a hard hat by an industrial building, photo-1759542877976-5d870f7cd0a9 (Mario Spencer)
- Inspector measuring a fixture, photo-1748027869634-fc2e545cfb0c (Citadel Life Safety)

## 4. Never publish

* [Internal] The Notice of Violation preview (222:19257, also inside 222:22698): State of New Jersey seal, real officials' names and an enforcement action ID.
* [Internal] The FAA-branded self assessment frames (for example 231:13165, 231:13469). Use the ARInspect-branded 2037:9955 only.
* [Internal] Live screenshots with real-looking data: 11729:70714 and the 12322:* frames.
* [Internal] A UXTeam staff email that appears in the tablet file.
* [Internal] Mock KPI values in Productivity (lives impacted, cost avoided, penalty amounts): demo data, not results.
* Any unblurred name, address, phone, email, VIN, plate, RFID or load ticket number.
* Filler counts of our own deliverables (pages, screens, components).

## 5. [Confirm] before publishing

1. Client approval for the name and screens.
2. Engagement dates and team.
3. User groups and the field conditions (signal) described in the journey.
4. The three problem placeholders in What we found and all four results.
5. The acquisition wording.
6. A quote and its owner.
7. The Unsplash license on each people photo.
