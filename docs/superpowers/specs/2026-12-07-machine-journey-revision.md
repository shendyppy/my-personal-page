# Revision: one machine, one journey (2026-12-07)

Status: decided by Shenks, not built. Builds on `2026-12-07-henry-world-direction.md` (the spec machine hero, built and
uncommitted on `feat/playful-revamp`). Content, IA and the benchmark of `2026-12-07-playful-revamp-design.md` stay.

## Shenks' review of the spec-machine build (his words, summarised)

1. Nothing is in sync, in design or in workflow. The anatomy figure (Fig. 1) is good. Can it become 3D with a journey,
   like henryheffernan.com, or is that too heavy?
2. Selected work: one row shows its own picture and the others don't. Make them uniform. One freelance project
   has no screenshot, so its hover preview opens empty.
3. How I Work: the pinned transition is heavy, it sticks and jumps, and the drawing itself looks bad. Revise it totally.
4. Experience: the animation feels half-done and ugly (the bubbles filling and the date being circled). Fix it, in the
   docs or the code.
5. About is fine in content, but the layout does not sit right.

## Decisions

1. **Hybrid journey (chosen).** The hero keeps the SVG spec machine (fast, static H1, LCP safe). How I Work is replaced
   by a scroll journey through the *same* machine: the camera zooms into one station per step of the breakdown
   (`content/breakdown.ts`): hopper (one idea) → gears (6 domains, interview) → counter panel (15 epics) → belt and
   pushers (300 stories) → trays (121 tasks) → monitor (prototype). The text of each step sits beside the zoomed view.
   An optional "Enter in 3D" button lazy-loads three.js and shows the machine in true 3D (same dimensions from
   `organisms/spec-machine/view.ts`, same palette), with the camera flying between the same stations. No mandatory
   gate; reduced motion shows the stations as still frames in a list.
   - Zoom = animating the SVG `viewBox` (or a transform on one group) between station boxes computed from the world
     coordinates with `iso()`: no second drawing, no pin jank. Scroll drives a step index (snap), not a scrub.
   - The current `Breakdown` organism (Flip cells, bubbles, pin) is removed.
2. **Selected work, uniform (default, confirm on first view).** Every project is the same card: thumbnail slot, lead
   number in its `kind` colour, title, summary, role and tag. Projects without screenshots get a small
   anatomy-style figure from the kit instead of a screenshot. The cursor-following hover preview in `WorkList` is
   removed.
3. **Experience (default).** Drop the bubble fill and the circled date. A calm list: date as a pill, role, org, points;
   at most one simple reveal per item, and the line on the left drawn once.
4. **About (default).** Photo beside the bio in one row, "Off the clock" as a row of chips under it, then the globe
   block with the text and the globe aligned to one grid.

## Constraints that stay

Benchmark (5 s / 30 s / 3 min), CV parity, CV and email one click away, Lighthouse mobile ≥ 90 (now 90 locally: thin
margin, so the 3D stays opt-in and lazy), keyboard access, reduced motion = still frames, content unchanged, internal
work masked.

## Update, same day: How I work moves into the hero

The scroll zoom journey of decision 1 was built and rejected: the zoomed views read as screenshots, not as something
to play with. New direction from Shenks: the machine in the hero gets bigger (full container width under the hero text,
capped to fit the screen) and the breakdown is told *at the parts*: hovering, focusing or tapping a part opens a callout
beside it with that step's count, title and text (hopper = 1 idea, gears = 6 domains, the three trays = 15 epics,
300 stories, 121 tasks; panel, PRD sheet, belt and monitor say what they do). The How I Work section is removed; the
nav's "How I work" link points at the machine. The "Enter in 3D" option is still open.

## Update: Selected work trimmed

The freelance client project and its Experience entry are removed from the site entirely: the client asked not to be
named anywhere, so the site names neither the client, the platform nor the field. Nabunk,
a solo practice project, is removed too, like the other small builds that are not shown.

## Update: hero polish, anonymous project, Experience pulse

- The hero fills the first screen on large displays, centred: intro, the three stats and the contact links on the left,
  the machine on the right running to the window edge. No readout and no "Feed a request" button: the red button on the
  machine is the control (click, Enter or Space), pointed at by a scribbled "psst… press me" until first pressed, and an
  info mark under the machine explains how to play with it, next to the "How the workflow runs" link.
- Moving to another page of the site shows the machine's two gears turning over a veil for at least half a second.
- The freelance project comes back anonymised, in Selected work and in Experience: "Assessment platform for a client in
  Japan", confidential client, no screens, no name, no field. Experience rows now say where the work happened.
- The current role's dot on the timeline pulses.

## Update: hero polish, second round

- The machine no longer runs by itself: a run starts only when the red button is pressed. The "psst… press me" note
  stays until the first press.
- The info mark under the machine is gone (Shenks: cleaner). The intro paragraph now ends "Poke the machine, or read
  how the workflow runs", with the link to the workflow note. Section padding and three gaps went from 1.5rem to
  1.25rem so the longer paragraph still fits 1024×768.
- The hero is centred by measurement, not by eye: the machine stays inside the container (no bleed to the window
  edge) and spills only its own empty margin, so the drawn machine's right edge mirrors the text's left edge.
  Measured with `getBoundingClientRect` on the drawn shapes: outer margins 176/177 px at 1440×900, 139/140 at
  1366×768, 32/33 at 1024×768; the text and the machine share the hero's vertical centre within 7 px, and all of it
  fits the first screen at those three sizes.
- The yellow marker under "Analyst" is gone; the title keeps only its letter hop.

## Update: content and About (decision 4 built)

- Experience keeps the Front End Developer role at DDI short and word for word with the CV (product list included);
  the Product Analyst bullets stay the shortened CV lines. The journey through DDI's products lives in the
  `hr-tech-suite` case study instead: six products grouped by kind (assessment, learning, assessment as a service,
  career discovery, talent, AI), in release order, then what ran across all of them. Six, not seven: the CV names six.
- "Also built" adds a Java Spring Boot + React Native banking practice app (no name, no link, no row).
- About uses one two-column grid for both of its rows: the title and bio beside the photo, then the globe text beside
  the globe, so the photo and the globe share a column. "Off the clock" is a row of chips between them. The globe is
  unchanged: opt-in and lazy.
- Open: the CV PDF still names the freelance client and its field, against the anonymity rule; Shenks replaces the
  file. The site's work locations ("Remote, ...") are not in the CV yet.

## Update: identity (mark, icons, background)

- The header's full name is replaced by a logo mark, option C of three shown to Shenks (single gear, gear pair, mini
  machine): the spec machine in miniature (tomato body with its dark status window, cream deck, yellow hopper, a small
  gear, the red button), built with the same kit, camera (55°, 32°) and material classes, plus the short name
  "Shendy". The link's accessible name is "Shendy Putra Perdana Yohansah, home".
- favicon.ico (32 px), icon.svg and apple-icon.png (180 px) are generated from the rendered mark by
  `npm run icons`, with computed colours written as hex. The explicit `icons` metadata is gone, so Next's file
  conventions put all three in the head. The Open Graph card is white, carries the mark, and its headline is smaller
  so it no longer touches the byline.
- The page is white with a faint ink dot grid (22 px) instead of cream. Text contrast on white: ink 15.7, muted 6.7,
  tomato 6.0, violet 6.5, teal 5.2, rose 6.0; the lowest on the cream bands is teal at 4.7. Theme colour is white.

## Update: round 3 (Toolbox, About, palette, identity, locations)

- Toolbox switches group as the page scrolls (Shenks approved the draft). The track is `100svh - header + 4 × 55svh`
  tall and its stage is CSS-sticky (no GSAP pin); a ScrollTrigger on the track picks the group from its progress. Each
  switch lifts the title letter by letter (SplitText with a mask) and deals the chips in with a small random tilt;
  the panel enters from below when scrolling down and from above when scrolling up. A rail of the five groups jumps to
  a group (bars on phones, names from `lg`). Reduced motion: no track and no rail, all five groups at once. The groups
  are now the CV's skills section word for word, including Languages. The old deep-dive sonar switched on hover, not
  on scroll; only its idea of one group at a time came over.
- About is one row on large screens: title on top, then bio with the Off the clock chips, the photo, and the globe
  with its caption, side by side (868 px tall at 1440×900, one screen). Tablets put the globe and its caption under
  the first two as a row of their own; phones stack all three. The globe is unchanged: opt-in and lazy.
- The globe's night side adds "moonlight": the day map, dim and blue (×0.26/0.31/0.42), under the city lights, so the
  land still reads where it is dark.
- The alternating band (Selected work, footer) is no longer cream: `--band` is violet 8 % into white (#f0f1fc), a calm
  lavender mist. Text on it: ink 14.0, muted 6.0, tomato 5.3, violet 5.8, rose 5.3, teal 4.6 (the lowest). Cream stays
  as a machine material only.
- The header's "Shendy" is a wordmark (`.wordmark` in globals.css): Bricolage 800, extruded down and right like an iso
  solid, a 1 px sun edge then tomato, the machine's own colours. A tomato full stop was tried and dropped: it melted
  into the extrusion. The hero still fills exactly one screen at 1440×900, 1366×768 and 1024×768.
- The footer's contact buttons are no longer ink/outline: `.press` makes them 56 px, coloured like the machine's
  red button (CV tomato, LinkedIn violet, GitHub teal) on a darker rim, lifting 3 px on hover and pressing in on
  click. White icons sit on all three at 5:1 or more.
- Work locations follow the CV: "Jakarta, Indonesia" for DDI and IDE Asia, "Remote" for the confidential freelance
  client (still no name or field). Experience says once, under its title: "Places are as on my CV. In practice, most
  of this work was done remotely."
- Experience is no longer one column down the page (Shenks, mid-round): from `lg` the line runs down the middle, the
  roles alternate sides as cards with their date inside, and each card tucks 6 rem under the one before (same-side
  cards keep at least 80 px between them, measured at 1440 and 1024). A tomato fill follows the reader down the line
  (scrubbed, no pin), each card slides in from its own side once, the current role's dot still pulses. Phones and
  tablets keep the line on the left. 1240 px tall at 1440, from 1606 for the first zig-zag.
- The CV PDF may keep naming the freelance client (Shenks: it is not indexed by search engines). Everything else,
  site copy, docs and tests, stays anonymous. AGENTS rule 7 records the exception.
- Last round (Shenks, same day): every icon button is a 3D press button (`.press`: coloured face on a darker rim,
  lifts on hover, sinks on press, the current page stays pressed): header, hero, footer and the case-study pages.
  The nav drops "How I work" (it pointed back at the hero) for Experience. The header logo is now a still image:
  the mini machine beside "SHENKS" as a 3D anime-style title (cream rim, ink outline, deep red extrusion, sun to
  tomato face with a gloss), rendered by `npm run logo` from the LogoMark, which moved to the footer beside the
  copyright (the icons script reads it there). A sun back-to-top press button pops in after the first screen and
  pulses softly. Experience roles are comic whisper balloons (dashed outline, tail at the dot) that pop out of their
  tail as they scroll in, after the dot pops. About: the photo is pinned beside the bio as a polaroid, the globe is
  big (512 px at 1440) and raised beside the title, nothing covers it. Toolbox titles have room for descenders
  (the masked letter rise clipped the g of Languages).

## Update: round 4 (logo, About, review findings, outsider pass)

- Header logo (Shenks picked draft a over the mark alone): the LogoMark at 40 px beside "Shendy." in Press Start 2P,
  a pixel game face loaded through `next/font` for this wordmark only. 16 px (a multiple of the font's 8 px grid, so
  the pixels stay sharp), ink with a 2 px sun pixel shadow and a tomato full stop. Mark and text share the header's
  middle line (both centred at 31.5 of 64 px). It stays on the left; "centred" meant vertically. The still WebP title
  and `npm run logo` are gone.
- About no longer gives the photo a share of the bio column: the polaroid is pinned to the title, tilted 6° to the
  right (3°, 6°, 10° and 45° were compared; 45° overlaps the title and turns the caption sideways, 10° touches
  "then", 3° reads as a misalignment). The title is 48 px from `lg` (60 px would wrap to four lines beside the
  photo), the globe's caption moved under the globe, and the section pads 40 px from `lg`. Result: 685 px tall at
  1440×900 and 1366×768 (available 836 and 704 under the header), 682 at 1024×768. The globe is 480 px from `xl`
  (384 at `lg`), still opt-in and lazy, and nothing overlaps it. Phones float the photo beside the title.
- Review findings, fixed (Shenks approved all five): Selected work summaries no longer repeat the row's lead number
  (15 epics, 80+, 20+ stay in the lead and the case study's metrics); the header nav names itself beside each icon
  from `lg` (labelled press pills, the tooltip steps aside; phones keep the menu, tablets the icons with tooltips);
  Toolbox scrolls 35svh per group instead of 55 (track 2096 px at 1440×900, 1.4 screens of scrolling instead of 2.2);
  Experience says "Based in Jakarta; most of this work was done remotely."; the hero intro drops "4+ years", which
  the stat already says ("Coming from HR Tech and FinTech frontends, I now own ...").
- Outsider pass (walkthrough 5/6 steps, copy-check, ui-ux-pro-max), all findings fixed with Shenks' approval: the
  phone menu lists Download CV; Toolbox rail targets are 44 px tall on phones; case-study titles size down on phones
  (`clamp(2.25rem, 10.5vw, 6rem)`) so the longest word fits; "All work" is a 44 px target; copy stutters removed
  (hero "After building HR Tech and FinTech apps, ...", Selected work row 1 "Defined the full revamp ...", "HR Tech
  product suite" renamed "HR Tech suite", row 2 "Frontends for six HR Tech apps", EngaugeMetrics captions shortened
  under one note, "participant" dropped from two HR Tech suite captions). "EnGauge" (the existing platform) and
  "EngaugeMetrics" (the revamp) stay as they are. The spec machine's hydration mismatch is gone: edge-on faces keep
  one winding order on server and browser (`oriented` tolerates float noise) and lamp centres are rounded.
- Shenks' last round: the nav goes back to icon-only (he prefers it to labelled pills), and the phone menu shows
  each name beside its coloured press button, as colourful as the desktop nav. The header hides while scrolling down
  and comes back on the first scroll up (or keyboard focus), and `scroll-padding-top` is gone, so Experience, like
  Selected work, lands on its own top edge (it used to overshoot by 215 px: Next focused the section after scrolling,
  and its `tabIndex={-1}` let that focus scroll again mid-way). The Notes page uses the full page width: the flowchart
  sticks beside the steps, and a new section tells the Speq story (the docs hub, CLI and AI skills built with the
  engineers; no repository or ticket names). Case-study screens open full size in a native dialog (Esc, close button
  or backdrop; focus returns), and the About polaroid pops out straight on hover.
- The About polaroid was soft: it crops a 1600×1061 landscape photo to 4:5 and grows 125 % on hover, so it needs
  about 300 CSS px of image, not the 128 its `sizes` asked for. It now asks for 320 px (the 640w file on 2x screens)
  and opens full size in the same dialog as the case-study screens. The dialog sizes its image from the image's
  ratio (a fit-content dialog cannot size an image held to `max-width: 100%`).
- Brand buttons and music (Shenks, closing round): LinkedIn and GitHub buttons wear their brand colours (`--linkedin`,
  `--github`; GitHub's rim is grey so the black face keeps its depth), and every press button shows the pointer.
  Shenks asked for Ragnarok's Payon theme as background music; it is Gravity's, so instead a small rose button
  bottom left plays an original D minor pentatonic town loop through Web Audio (no file, nothing licensed), off until
  pressed, paused while the tab is hidden, kept across pages. While it plays, the red button blips on press and
  dings when the run is done (`lib/sound.ts`); nothing else makes a sound. The hero email button is white.
- Large screens: the zoom dialog had a 90rem cap while its image did not, so at 2560 px the photo spilled out of the frame. The dialog now only caps at 94vw and the image at the screen, the screen's height and the file's own width (no upscaling past the source). Checked every screen at 2560 and 1920.
