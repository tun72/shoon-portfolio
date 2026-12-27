# Shoon Lae Htoo: portfolio content model

Revision 1 · Confirmed · Proposed records for Static content T2, Mail handoff T3 and Public destinations T4 in [the specification](specification.md).

The site owner supplies all content through the project source. Visitors have read access and can change only their local selection, gallery position and draft. The records describe the content even when a value appears as fixed text. There is a single profile, so its child collections have one implicit owner. No existing portfolio records require migration.

| Record | Key and values | Constraints and references |
| --- | --- | --- |
| Profile | One record, name and role as text, introduction as text, portrait and résumé as local paths | Match the same person across both assets. Profile D1, First impression S1, Résumé download S3, Static content T2 |
| Skill | Group and skill name as a unique text pair | The name is unique within that group. Skill D2, Skill groups S5, Static content T2 |
| Service | Unique title as text, summary as text, examples as a text list | Every service cites demonstrated work. Service D3, Service examples S6, Static content T2 |
| Qualification | View and title as a unique text pair, date range and description as text | Use education or project experience. Qualification D4, Qualification views S7, Static content T2 |
| Project | Repository slug as unique text, category, title and description as text, technologies as a text list | A single category and one public source under ShoonLH. List order determines the initial six. Project D5, Opening selection S8, Project filter S9, Source access S13, Public destinations T4 |
| Screenshot | Project slug and ordinal as key, asset path and caption as text | Ordinals 1 to 3 under one existing project. Change the captions and images together. Screenshot D6, Screenshot gallery S12, Static content T2 |
| Contact channel | Channel name as unique text, label and destination as text | One each for email, LinkedIn and GitHub. Contact channel D7, Contact channels S15, Public destinations T4 |

Message D8 exists only while composing. Name, reply address and message are required text. The visitor may edit all three. The destination belongs to the fixed email channel. The site neither stores a message record nor tracks delivery. This follows Draft validation S16, Hand off draft S17 and Mail handoff T3.

Update each project, its gallery and its source as one content change. Keep the summary and profile in sync when changing public contacts. Assets must resolve inside the static build.
