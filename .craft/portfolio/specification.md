# Shoon Lae Htoo: a portfolio for junior software engineering roles

Revision 1 · Confirmed · Read with [the proposed data model](data-model.md). All labels are new. The website is a separate local build requested alongside this specification.

## Goal

- **Assess fit:** As a recruiter, I want to understand Shoon’s skills and education, so that I can assess her for a junior role. — G1
- **Inspect work:** As an engineering interviewer, I want to examine a project and its source, so that I can discuss the decisions behind it. — G2
- **Start conversation:** As a hiring manager, I want to contact Shoon, so that I can share an opportunity. — G3

## Specification

*Introduction and navigation*

- **First impression:** A visitor sees Shoon Lae Htoo’s profile with her portrait, junior software engineering role and a short introduction. (Assess fit G1) — S1
- **Section access:** A visitor can jump to About, Skills, Services, Qualifications, Projects or Contact from the header without losing the section heading behind it. (Assess fit G1, Inspect work G2, Start conversation G3) — S2
- **Résumé download:** A recruiter can download a one-page summary of the profile using the same contact channels as the site. (Assess fit G1) — S3
- **Small screens:** A visitor can use every section and open detail view at phone and desktop widths without horizontal scrolling. (Assess fit G1, Inspect work G2, Start conversation G3) — S4

*Skills and background*

- **Skill groups:** A recruiter can scan the skills grouped by the kind of work they support. (Assess fit G1) — S5
- **Service examples:** Opening a service shows examples of how Shoon applied it in her work. (Assess fit G1, Inspect work G2) — S6
- **Qualification views:** A recruiter can switch between education and project experience with dates, with coursework clearly identified. (Assess fit G1) — S7

*Projects*

- **Opening selection:** A visitor initially sees six projects, each with its title and a screenshot from that project. (Inspect work G2) — S8
- **Project filter:** Selecting a category shows only matching projects, starting with up to six. (Inspect work G2) — S9
- **Expand selection:** A visitor can reveal the remaining matching projects when more than six match. (Inspect work G2) — S10
- **Project details:** Opening a project shows its purpose, implementation choices and tools. (Inspect work G2) — S11
- **Screenshot gallery:** A visitor can move through three captioned screenshots per project in either direction. (Inspect work G2) — S12
- **Source access:** A visitor can follow each project’s source link to its own public repository. (Inspect work G2) — S13
- **Dismiss details:** A visitor can close a project or service with the close control, the backdrop or Escape and return to the triggering control with their selection intact. (Inspect work G2, Assess fit G1) — S14

*Contact*

- **Contact channels:** A visitor can reach Shoon via her email address, professional profile and code profile. (Start conversation G3) — S15
- **Draft validation:** If a name or message is blank or the email address is invalid, the visitor sees which field needs attention and retains all entries without opening a draft. (Start conversation G3) — S16
- **Hand off draft:** A visitor submitting a valid message is prompted to open an addressed draft with their name, reply address and message for review before sending. (Start conversation G3) — S17
- **Draft fallback:** A visitor without a mail app can copy the destination address and still read their message. (Start conversation G3) — S18

## Acceptance Criteria

- **Phone navigation:** At 375 × 812, selecting Projects in the compact menu closes it and exposes the heading. The same section fits at 1440 × 900. (Section access S2, Small screens S4) — A1
- **Contact privacy:** The downloaded summary shows the three professional channels and excludes Shoon’s phone number. (Résumé download S3, Contact channels S15) — A2
- **Background switch:** Selecting project experience shows the hospital coursework from 2025. Education restores Polytechnic University Kyaing Tong from November 2022. (Qualification views S7) — A3
- **Nine projects:** With All selected, revealing more expands six entries to nine and removes the expansion action. Data & AI then shows just Customer Segmentation and Color Classifier. (Opening selection S8, Project filter S9, Expand selection S10) — A4
- **Gallery round trip:** With Data & AI selected, opening Color Classifier and advancing twice shows the blue sample and the incorrect silver prediction. Escape returns focus to Color Classifier with two entries visible. (Screenshot gallery S12, Dismiss details S14) — A5
- **Service return:** A keyboard user opens the back-end service, reads the appointment example and dismisses it with Escape. Focus returns to that service. (Service examples S6, Dismiss details S14) — A6
- **Incomplete message:** With name Jo, email jo@ and message Interview, continuing identifies the email error and preserves all three entries. (Draft validation S16) — A7
- **Draft punctuation:** With Jo, jo@example.org and “R&D + engineering?”, the draft addressed to Shoon preserves the ampersand, plus sign and question mark. The form stays filled even without a mail app. (Hand off draft S17, Draft fallback S18) — A8

## Domain Model

```mermaid
erDiagram
    PROFILE ||--|{ SKILL : lists
    PROFILE ||--|{ SERVICE : describes
    PROFILE ||--|{ QUALIFICATION : has
    PROFILE ||--|{ PROJECT : presents
    PROFILE ||--|{ CONTACT_CHANNEL : offers
    PROJECT ||--|{ SCREENSHOT : illustrates
    PROFILE ||--o{ MESSAGE : addresses
```

- **Profile:** Shoon’s identity and professional summary, shared across the page and résumé. (First impression S1, Résumé download S3) — D1
- **Skill:** An ability from Shoon’s CV or coursework, grouped by application. (Skill groups S5) — D2
- **Service:** A type of development supported by examples from Shoon’s work. (Service examples S6) — D3
- **Qualification:** A dated education or coursework milestone. Coursework does not imply employment. (Qualification views S7) — D4
- **Project:** One portfolio entry with a category, source and description tied to the same piece of work. (Project filter S9, Project details S11, Source access S13) — D5
- **Screenshot:** A captioned view of one project. A simulated demonstration is identified as such. (Opening selection S8, Screenshot gallery S12) — D6
- **Contact channel:** A professional destination belonging to Shoon. (Contact channels S15, Draft fallback S18) — D7
- **Message:** A visitor’s draft addressed to Shoon that stays under the visitor’s control. (Draft validation S16, Hand off draft S17) — D8

## Technical Design

*Client and content*

- **React and Vite:** The client uses React and Vite. *Why:* the developer selected this stack for the interactive portfolio. (Section access S2, Project filter S9, Dismiss details S14) — T1
- **Static content:** Ship the proposed [content records](data-model.md), fonts, screenshots and résumé with the site. *Why:* all project material is supplied up front and must remain available without an external content service. (Résumé download S3, Opening selection S8, Screenshot gallery S12) — T2

*External boundaries*

- **Mail handoff:** Use a mailto link with a fixed recipient and encoded subject and body. Keep form values in the visitor’s tab. *Why:* the visitor reviews and sends through their own mail app without transmitting form contents to a site backend. (Hand off draft S17, Draft fallback S18, Draft punctuation A8) — T3
- **Public destinations:** Use the profiles from the CV and the nine matched public GitHub URLs. *Why:* employers need directly inspectable source and accurate contact details. (Source access S13, Contact channels S15) — T4

## Out of scope

- Publication, a hosting account, tracking, a database and automatic delivery of messages.
- A full private CV, phone number, unverified employment, third-party social handles and the reference owner’s content.
- Unprovided live demos and introduction video. Project galleries and source links provide the evidence.

## Sources

- Conversation — “take the screen shots as reference and start develop the Portfolio project” for Shoon Lae Htoo and the job search informs Assess fit G1, Inspect work G2 and Start conversation G3.
- Reference 1 — white canvas, horizontal navigation, two-column introduction, strong name, colored role and portrait inform First impression S1 and Section access S2.
- References 2–4 — qualification switch, three service cards and detail views inform Qualification views S7, Service examples S6 and Dismiss details S14.
- References 5–6 — six initial thumbnails, filters, expansion and project detail inform Opening selection S8 through Dismiss details S14.
- References 7–8 — two-column contact area, required fields and footer inform Contact channels S15 through Draft fallback S18.
- Developer answer — “React and Vite” selects React and Vite T1.
- Developer answer — “Email, LinkedIn and GitHub, with a form that opens an email draft” determines Contact channels S15 and Hand off draft S17. The contact list excludes a public phone number.
- Current state — no earlier portfolio, site stack, data store, specification or decision record. All outcomes are new. The sibling coursework folders remain separate.
- Latest CV in the workspace, “Shoon Lae Htoo - Resume - Updated Skills.pdf” — identity, portrait, roles, education, skills, contact destinations and nine projects inform Profile D1 through Project D5 and Contact channel D7.
- Local project READMEs and the matching LinkedIn project folders with content.json and screenshots — sample data, test limitations and actual views support Service D3, Project D5 and Screenshot D6.
- GitHub project search for ShoonLH — all nine CV repositories were public when checked, supporting Public destinations T4.
- Assumed — use a one-page professional summary for recruiters in place of the reference video because no personal video was supplied. This affects Résumé download S3 and Contact privacy A2. Preserve prior CV files.
- Author’s choices — a blue accent, keyboard support, three captures per project, a compact menu and the viewport examples in Phone navigation A1 keep the supplied layout practical across screens. The category names and ordering in Nine projects A4 reflect the available work.
- Author’s choices — the proposed records and Static content T2 keep the first version self-contained. Draft validation S16 and Draft fallback S18 cover missing or malformed input and unavailable mail handlers.
- External checks — no host was chosen. Publication and media permissions should be reviewed before making the bundled assets public. This affects future distribution of Profile D1 and Screenshot D6 only. The local build has no external delivery dependency.
