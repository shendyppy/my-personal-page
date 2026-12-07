# Playful revamp — design (2026-12-07)

Replaces the scroll-driven journeys (Deep Dive on `development`, One Orbit stashed as
`stash@{0}: one-orbit archive`). Branch: `feat/playful-revamp`.

## Why

A hiring-manager review of the old site found five problems:

1. **Positioning mismatch.** The H1 said "Software engineer"; the CV (7 Dec 2026) says
   "Product Analyst | Frontend-Focused Full Stack Engineer". Titles and dates also differed
   between the site, the seed and the CV.
2. **Slow time-to-signal.** Six pinned 100svh chapters, one project per scroll beat, metaphor
   chapter names (Dayside, Terminator). Nothing could be scanned; the CV sat in the last chapter.
3. **Product work invisible.** The strongest story (EngaugeMetrics: 15 epics, 300 stories,
   121 tasks in about 3 weeks) was absent; a wedding invitation was present.
4. **Activity, not impact.** "Scale code to be maintainable" instead of numbers.
5. **Craft on the wrong stage.** WebGL skill read as the headline for a Product Analyst.

## Benchmark (acceptance criteria)

| Test | Pass when |
| --- | --- |
| 5 seconds | Name, role (PA + engineer) and domain (HR Tech, FinTech) are on the first screen. |
| 30 seconds | The selected work can be scanned without scroll-jacking; each card carries an outcome. |
| 3 minutes | One deep case study (EngaugeMetrics) shows the thinking: problem, flow, decisions, numbers. |
| Consistency | Titles, dates and numbers match the CV word for word. |
| Access | CV download and email are one click from every page. |
| Performance | No scroll library; WebGL only opt-in and loaded on demand; Lighthouse mobile ≥ 90. |

## Direction: "product notebook"

Simple and scannable like leerob.com, warm and playful like joshwcomeau.com, with one
interactive toy that explains the work (the Henry Heffernan flavour, opt-in, never blocking).
Original visual language; no copying of either site.

- **Palette (light only, soft):** warm paper `#FBF7F0`, ink `#1E1A16`, terracotta accent `#A8553B`,
  butter marker `#F9E3A3`, dusty lavender for product work `#6A5A9E`, sage for engineering `#3C7068`,
  rose for side work `#94506F`. Toned down from the first saturated pass (7 Dec review); text colours keep
  4.5:1, pastel fills come from tints.
- **Type:** Gabarito (display), Instrument Sans (body), JetBrains Mono (labels).
- **Playful details:** hand-drawn squiggle under the key word, sticky-note stats, springy card
  lift on hover, a live Jakarta clock in the footer. All motion is CSS and stops under
  `prefers-reduced-motion`.
- **The toy — "Break it down":** one idea card splits step by step into 6 domains, 15 epics,
  300 user stories and 121 engineering tasks; the last step hands off to prototyping. It is the
  EngaugeMetrics breakdown, shown as data, with no confidential screens.
- **The 3D moment — a live globe:** in About, a globe lit by today's real sunlight with a pin on
  Jakarta. Opt-in behind a poster; three.js and ~200 KB of textures load only on click, render only
  on screen, and stop spinning under reduced motion. It keeps the 3D craft visible without making it
  the headline.
- **Flowcharts:** Mermaid, drawn in the browser on demand. The EngaugeMetrics case study shows the
  participant journey; a separate note (`/notes/ai-spec-workflow`) shows the AI-assisted spec workflow.

## Information architecture

Home (one page, normal scroll):

1. Header — wordmark, Work, Experience, Toolbox, "Get my CV".
2. Hero — role, one-line promise, availability, CV / email / LinkedIn, photo with stat notes.
3. How I work — the "Break it down" toy.
4. Selected work — EngaugeMetrics (featured), HR Tech product suite, UOB Infinity
   ; plus a short "also built" line for small client sites.
5. Experience — the CV timeline, word for word.
6. Toolbox — the CV skill groups.
7. About + footer contact — short bio, off-the-clock interests, email, CV, socials, local time.

Case study `/projects/[slug]`: summary and meta, the problem, the flow (numbered steps),
an optional Mermaid flowchart, outcome numbers, what I learned, screenshots (EngaugeMetrics shows
prototype screens with sample data only), previous / next.

## Data

Content lives in typed files under `src/content/` and every page is static. Prisma, Neon,
the seed and the queries are removed: every content change already needed a redeploy, so the
database added cost, cold starts and a second source of truth with no benefit. The full stack
signal now comes from real work instead of a CMS for
five projects.
