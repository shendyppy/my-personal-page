# Direction reset: a small interactive world (2026-12-07)

Status: built 7 Dec 2026 (uncommitted, branch feat/playful-revamp): the spec machine in the hero, warm palette, Bricolage headlines. Supersedes the visual layer of `2026-12-07-answer-sheet-redesign.md`.
Content, information architecture and the benchmark of `2026-12-07-playful-revamp-design.md` stay.

## Why the answer-sheet build was rejected

Shenks' verdict after seeing the build: "jelek banget", nothing follows the references given at the start
(leerob.com, joshwcomeau.com, henryheffernan.com). Screenshots of the three (1440x900, 7 Dec 2026) show what
they share and what the build lacked:

| Reference | What it does |
| --- | --- |
| leerob.com | Plain, warm text in a narrow column, underlined links, no chrome. All the colour comes from one large illustration. |
| joshwcomeau.com | An illustrated world (sky, clouds, a 3D character, a rainbow arc) with strong personality; friendly rounded type; light-blue tags. |
| henryheffernan.com | The portfolio is itself a small interactive world behind a retro "click start" gate. |

Common thread: one handmade object or world is the face of the page, and the text around it stays relaxed.
The answer-sheet build was typography only (grey sheet, pink hairlines, graphite), with no illustration, no
character and no object, so it read as corporate. The earlier "tells of AI design" list is no longer the
brief: the references themselves use warm paper, serif text and tracked kickers, and Shenks' references win.

## Decisions (Shenks, 2026-12-07)

1. Direction: a small interactive world in the spirit of Henry Heffernan, not the answer-sheet typography.
2. The centre of the world is a crafted object built with the `anatomy` skill. Size: Hero (80 to 150 parts,
   about 2 to 4 hours, a page that opens within the first hour, then deepened).
3. Proposed object, to confirm when building: an optical mark reader (OMR scanner) for answer sheets. A sheet
   feeds in, bubbles are read, and a readout counts to the real numbers (15 epics, 300 stories, 121 tasks).
   It ties to the EnGauge domain and replaces the hero.

## Constraints that stay

- The benchmark: 5 seconds (name, role, domain), 30 seconds (scan the work), 3 minutes (one deep case
  study), CV parity, CV and email one click from every page, Lighthouse mobile at least 90.
- The world must never block reading: no mandatory "start" gate, plain accessible text for every part of it,
  keyboard access, `prefers-reduced-motion` shows a still frame.
- Heavy code (three.js, large SVG sets) loads on demand; the H1 stays static HTML.
- Content in `apps/web/src/content` is unchanged; internal work stays masked (AGENTS.md rule 7).

## Open questions for the build session

- How much of the page is the world: only the hero, or the work list too (for example sheets that feed in
  per project)?
- Palette: warm and colourful like the references. The current grey and pink tokens are to be replaced.
- Which parts of the current build survive: Timeline, StepList, case-study structure, Breakdown scene, the
  tooltip and menu work, and the verification scripts are candidates; the grey sheet look and the section
  bubble marks are not.

## State of the working tree

The answer-sheet build is complete but uncommitted on `feat/playful-revamp` (lint, tsc, 16 tests and build
pass). Treat it as a working base to restyle, not as the target look.
