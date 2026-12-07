# Answer-sheet redesign — plan (2026-12-07)

Status: **approved 2026-12-07, ready to build** (decisions below). Replaces the visual layer of
`2026-12-07-playful-revamp-design.md`; the content, the benchmark and the information
architecture of that spec stay.

Inputs: `frontend-design`, `ui-ux-pro-max` (design system, GSAP presets, type pairings),
`design-skills:journey-mapping`, `vectorlab-ux-skills:anti-slop`, `ui-ux-behaves:review`.

## Decisions (Shenks, 2026-12-07)

1. Direction: the answer sheet. The "redline" fallback is rejected.
2. Hero: a plain statement, no question. The hero-question idea and the Flip re-order of
   Selected work are dropped.
3. Header navigation and the CV button are **icon buttons, not words**. Each has a custom
   tooltip that rises slowly and fades in (a springy pop that drifts upward, the playful
   "notification bubble" feel), not the browser or a stock tooltip. Accessibility floor: every
   icon button has an accessible name, the tooltip also shows on keyboard focus, and on touch
   the tooltip shows on press before the action (or the name is visible in a mobile menu).
4. The ui-ux-behaves review runs again **after** the new design is built; the findings in this
   spec describe the old build and are fixed only if they still apply.

## Why the current build reads as AI-generated

Measured against the frontend-design calibration list and the anti-slop rules:

| Tell in the current build | Where |
| --- | --- |
| Warm cream background with a terracotta/clay accent (the single most common generated look) | `globals.css` tokens |
| SaaS card kit: every block a white rounded card with the same soft shadow and the same radius | Work, Breakdown, About, case-study steps |
| Tracked-out uppercase mono labels above headings | `label` utility, `SectionHead` kicker |
| Meta joined with middle dots ("Product Analyst · Frontend-focused …", "HR Tech · Assessment") | Hero, cards, case study |
| One accented word in the headline (squiggle under "actually ship.") | Hero |
| Sticky notes tilted a few degrees, waving-hand emoji, decorative pills on static text | Hero, header |
| Motion = hover lifts on every card + a fade per element; no orchestrated moment | Everywhere |

The content is good; the costume is the default one.

## The subject, the audience, the job

- **Subject:** a Product Analyst who turns fuzzy requests into specs engineers can ship, and who
  still builds. His product is an **assessment platform** (EnGauge: answer sheets, item banks,
  test delivery).
- **Audience** (journey map below): a recruiter arriving from the CV link, a hiring manager for
  a PA role, a CTO or engineering lead.
- **Primary job:** in 5 seconds show who and which role; in 30 seconds let each visitor find
  the work that matters to *them*; in 3 minutes show how he thinks.

## Journey map (proto, from the review, not from interviews)

| Phase | Recruiter | Hiring manager (PA) | CTO / eng lead |
| --- | --- | --- | --- |
| Arrive | Clicks the link on the CV, often on a phone | Opens from a referral or the CV | Opens from LinkedIn or the CV |
| Thinks | "Is this the same person and role as the CV?" | "Does he think in problems and trade-offs?" | "Can he really build, or only write docs?" |
| Does | Scans the first screen, looks for the CV | Opens the featured case study | Plays with the toy, checks the craft |
| Feels | Rushed | Curious, sceptical of buzzwords | Picky |
| Moment of truth | First screen matches the CV | The EngaugeMetrics flow and numbers | The interactions feel engineered, not templated |
| Opportunity | Name, role, CV in the first screen; nothing to decode | Route straight to the product work | Make the craft itself the proof (motion, 3D) |

Opportunity that serves all three: **a plain first screen that matches the CV, then proof
that each visitor can reach in one move** (featured case study for the PA reader, the toy and
the craft for the engineer). A hero question that re-ordered the page was considered and
dropped (decision 2).

## Direction: "the answer sheet"

The page borrows the vernacular of a printed answer sheet (lembar jawab komputer): pale form
paper, form lines and bubbles printed in a soft dropout pink, answers filled in with graphite
pencil. It is his domain (an assessment platform), it is a spec turned into structure, and it
is playful by nature: bubbles get filled, items get ticked, scribbles resolve into type.

### Colour (light only, soft)

| Name | Hex | Role |
| --- | --- | --- |
| Sheet | `#F3F4F6` | page background (cool form paper, not cream) |
| Paper white | `#FFFFFF` | the few raised surfaces |
| Graphite | `#26282C` | text, filled bubbles, pencil marks |
| Dropout pink | `#F0A3B1` | printed form lines, empty bubbles, grids (decoration only, never text) |
| Form red | `#B8324D` | the printed-ink colour when it must carry text or a CTA (≥ 4.5:1 on sheet) |
| Checked green | `#1E7A5A` | "passed / done" states: ticked criteria, shipped outcomes |

Graphite does the talking; the pink is the form, so the page reads soft (the pastel request)
without pastel text.

### Type

- **Archivo** (variable, width axis 62–125): one family, used in two widths. Condensed and
  heavy for headlines (like a form's printed headers), normal width for body. The width axis is
  animated: headlines are set wide and condense into place as they resolve (type as an active
  element, not a delivery vehicle).
- **Pencil marks are drawn, not typed:** SVG strokes (bubble fills, ticks, circled words,
  margin notes) drawn with GSAP DrawSVG. No handwriting font.
- No uppercase tracked labels, no mono labels, no middle-dot meta strings. Meta becomes plain
  sentence text or a real form field ("Role", "Period") where the form metaphor earns it.

### Layout

Left aligned on a visible form grid (the pink lines), with a numbered left margin **only where
the content is a sequence** (the case-study steps, the breakdown, the experience timeline).

```
┌──────────────────────────────────────────────────────────────┐
│ Shendy Putra Perdana Yohansah     [work] [how] [notes] [CV] │
├──────────────────────────────────────────────────────────────┤
│ PRODUCT ANALYST           (condensed, huge, graphite)        │
│ who still ships the frontend                                 │
│                                                              │
│ I turn fuzzy requests into specs engineers can ship,         │
│ and I still build the frontend.          photo, clipped as  │
│                                           an ID photo box    │
│ [CV icon] [mail icon] [LinkedIn icon]   (rising tooltips)    │
└──────────────────────────────────────────────────────────────┘
  Selected work   rows, not cards: outcome number | title | role
                  hover / focus: screenshot follows the pointer
  How I work      one pinned scroll scene: the breakdown
  Experience      timeline drawn in pencil as you scroll
  Toolbox         plain grouped lists, no ratings
  About + globe   short bio; the live globe stays as the 3D moment
```

### Principles

1. **One metaphor, used for function.** Bubbles are inputs (the toy), ticks
   are states (acceptance criteria met, outcomes shipped). Nothing is printed just to decorate.
2. **Spend the boldness in two places:** the hero resolve and the pinned breakdown. Everything
   else stays quiet and on the grid.
3. **Motion answers or explains.** Each animation shows a change (an answer, a breakdown step,
   progress through a timeline). No fade-up on every section, no hover lift on every block.
4. **Hierarchy has shape.** Featured work is bigger than the rest; one radius for inputs
   (bubbles are circles), square form boxes elsewhere. No identical card grid.

### Review of the plan against the brief

- First draft kept the "product notebook" idea with new colours: still cream paper plus a warm
  accent, i.e. tell #1. Replaced by the answer sheet, which only this person's domain explains.
- First draft used a handwriting font for notes: replaced by drawn SVG pencil strokes (fonts
  like Caveat read as template).
- `ui-ux-pro-max` proposed brutalism, Rubik / Nunito Sans and a blue accent: generic for any
  portfolio, so only its GSAP presets and the reduced-motion rules were kept.

## Motion plan (GSAP)

`gsap` (ScrollTrigger, SplitText, DrawSVG and Flip are all in the free package) loaded in client
leaves only; `gsap.matchMedia()` renders every final state at once under
`prefers-reduced-motion`. Native scroll, no smooth-scroll library.

| Moment | Trigger | What moves | Why |
| --- | --- | --- | --- |
| Hero resolve (the page-load moment) | load, once | SplitText headline condenses from width 125 to 70 while letters settle; pencil underline-of-the-form draws in | Fuzzy to precise, his whole pitch in 1.2 s |
| Icon tooltips | hover, focus, press | tooltip scales from 0.9, rises ~8 px and fades in on a slow spring (~400 ms); leaves faster (~150 ms) | Interactive labels for icon-only nav |
| Breakdown scene (the one pin) | scroll scrub, ~250% | one idea sentence splits into words → 6 domain columns → 15 epic boxes → 300 bubbles filled row by row → 121 ticks; Flip between layouts; step buttons still work | Shows the work, not a claim |
| Work rows | hover / focus | screenshot follows the pointer with `quickTo`, number counts to its value once | Proof on demand without a card grid |
| Experience | scroll scrub | a pencil line draws down the timeline; each role's period gets circled as it passes | Progress through time |
| Case-study steps | scroll, once each | the step number bubble fills, the acceptance tick draws | Sequence made visible |
| Globe | click | unchanged (opt-in three.js) plus a loading ring while textures load | Fixes the blank gap found in review |
| Footer | hover on email | the address gets circled in pencil | One small reward at the end (peak-end) |

Budget: one pinned section, no parallax on text, every scroll animation on transform /
opacity / font-variation only, Lighthouse mobile ≥ 90 kept.

## Behaviour review of the current build (ui-ux-behaves)

| Severity | Principle | Place | Fix |
| --- | --- | --- | --- |
| High | H1 visibility of status | Globe, between click and first frame | Show a loading ring until textures load; keep the poster until then |
| Medium | H4 consistency (one action, one name) | Header "Get my CV" vs hero "Download CV" | One label: "Download CV" |
| Medium | H8 minimalist design | Squiggle, sticky tilts, pills, kicker labels | Remove (see tells table) |
| Medium | H1 / perception | Flowchart shows raw Mermaid source until it draws | Show a quiet placeholder with the same height and keep the source for screen readers only |
| Low | Language | Meta strings joined with middle dots | Plain sentences |
| Low | H7 flexibility | Breakdown has no keyboard shortcut beyond Tab | Arrow keys step the toy when it has focus |
| No finding | H2, H3, H5, H6, H9, H10 | | |

Works well and stays: CV one click from every page, static H1 for LCP, reduced motion
respected, heavy assets (globe, Mermaid) opt-in or on demand, case-study structure.

## Acceptance criteria

1. Given a first visit on a 390 px phone, when the page loads, then name, role, and the CV
   button are visible without scrolling, and the hero animation ends within 1.5 s.
2. Given an icon button in the header or hero, when it gets hover, keyboard focus or a touch
   press, then its tooltip rises into view, and the button has an accessible name without it.
3. Given `prefers-reduced-motion: reduce`, when any section enters, then it shows its final
   state at once and nothing is pinned.
4. Given the How I work section, when the visitor scrolls through it, then the breakdown goes
   from one sentence to 121 ticks in order, and the step buttons reach the same states.
5. Given the globe is clicked, when the textures are still loading, then a loading indicator
   shows in place of the poster button.
6. Given any page, when inspected, then no uppercase tracked labels, middle-dot meta strings,
   identical card grids, or hardcoded hex values remain.
7. Given a Lighthouse mobile run on the preview deploy, then performance is ≥ 90 and CLS < 0.1.
8. Given 1440×900, 390×844 and 360×640, then there is no horizontal overflow.
