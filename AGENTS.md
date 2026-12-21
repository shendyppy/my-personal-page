# AGENTS.md — Working with this repo as an AI assistant

The one file that tells AI coding agents (Claude Code, Cursor, Copilot, etc.) what they need to make safe, idiomatic changes here. There is no second AGENTS.md under `apps/web`; everything lives here.

> **Convention:** when both `AGENTS.md` and a tool-specific file (e.g. `CLAUDE.md`) exist, AGENTS.md is the single source of truth. Tool-specific files only contain harness/preference settings, not project knowledge.

---

## What this repo is

Personal site of **Shendy Putra Perdana Yohansah** (https://shendyppy.vercel.app), a Product Analyst with a frontend-focused full stack background. One scannable home page (hero, selected work, "How I work" told by the parts of the hero machine, experience, toolbox, about with a 3D globe) plus one case study per project and a short note on the AI-assisted spec workflow. A small interactive world: the hero is the "spec machine", an isometric figure built with the anatomy skill (`docs/superpowers/specs/2026-12-07-henry-world-direction.md`); it must pass the benchmark in `docs/superpowers/specs/2026-12-07-playful-revamp-design.md` (5-second, 30-second and 3-minute tests, CV parity).

One app in `apps/web`; the repo root holds only docs and shared config (no root `package.json`).

```
my-personal-page/
├── AGENTS.md                  ← you are here
├── README.md
├── .gitignore                 ← the only one; covers apps/web too
├── apps/web/                  ← Next.js 16 App Router; all scripts run here
│   ├── public/assets/         ← CV PDF, photo, project screenshots, Earth textures (WebP)
│   └── src/
├── docs/superpowers/specs/    ← design specs, newest is the current direction
└── .claude/skills/            ← project-specific Claude skills
```

---

## Tech stack at a glance

| Layer     | Choice                                     | Notes                                                                 |
| --------- | ------------------------------------------ | --------------------------------------------------------------------- |
| Runtime   | Node ≥ 18.18                               |                                                                       |
| Framework | Next.js 16 (App Router, Turbopack)         | every page is static; client code only in small leaves                |
| UI        | React 19 + Tailwind CSS 4 + lucide-react   | atomic design (`atoms/molecules/organisms/sections/templates`)        |
| Content   | Typed TS files in `src/content/`           | no database: content changes ship with a deploy                       |
| Motion    | GSAP (ScrollTrigger, SplitText, DrawSVG, Flip) in client leaves; CSS for hovers and tooltips | `lib/gsap.ts` `withMotion` wraps `gsap.matchMedia`; three.js for the globe |
| Diagrams  | Mermaid, rendered in the browser on demand | `organisms/Flowchart`; the source shows as text until it draws        |
| Images    | `next/image` + WebP-only assets            | `npm run images:optimize` converts                                    |
| Analytics | `@vercel/analytics`                        | wired in `app/layout.tsx`                                             |

---

## How to run things

```bash
cd apps/web
npm install
npm run dev                     # dev server (Turbopack)
npm run build                   # production build
npm run lint                    # ESLint
npm test                        # Vitest (src/**/*.test.{ts,tsx})
npm run images:optimize         # WebP conversion (idempotent)
npm run icons                   # favicon.ico, icon.svg, apple-icon.png from the footer LogoMark (dev server running)
```

Verify a change with `npm run lint && npx tsc --noEmit && npm test`, then `npm run build`. For UI changes, check 1440×900, 390×844 and 360×640 with no horizontal overflow.

---

## Directory map (`apps/web/src`)

```
src/
├── app/                     # layout (header + footer on every page), page.tsx (home), projects/[slug] (SSG), notes/, metadata routes
├── content/                 # site.ts (links, stats, experience, toolbox), projects.ts (case studies), breakdown.ts (breakdown steps)
├── components/
│   ├── atoms/               # LogoMark (the spec machine in miniature: header, footer, favicon, OG), IconLink (icon button + rising tooltip), PencilLink, SectionHead (kicker + headline), LocalTime, ReportFigure (thumbnail for a project that can show no screens)
│   ├── molecules/           # ProjectRow
│   ├── organisms/           # SiteHeader (+ AutoHideHeader), SiteFooter, ShotZoom (an image that opens full size in a native <dialog>: case-study screens and the About polaroid), HeroTitle, spec-machine/ (the hero figure, whose parts open callouts with the breakdown; RouteGear, the gear veil between pages), Timeline (comic whisper balloons), StepList, ToolSwitch (Toolbox: one group at a time as the page scrolls), Globe, Flowchart (all but the header and footer are client)
│   ├── sections/home/       # one server component per home section
│   └── templates/           # CaseStudy
├── constants/config.ts      # site URL and metadata defaults
├── hooks/                   # useWibClock
└── lib/                     # utils.ts (cn), globe.ts (three.js scene, loaded on demand), iso/ (anatomy kit: geometry, Solid/Line/Dots, iso.css)
```

Imports flow downward only: `templates` / `sections` → `organisms` → `molecules` → `atoms`.

---

## Content

- All content is typed data in `src/content/`. Pages import it directly; there is no database and no API.
- Adding a project: append to `PROJECTS` (order = home order; the first one is the featured card), give every screenshot its real `width`/`height`, run `npm test`.
- `kind` colours the card: `product` lavender, `engineering` sage, `side` rose. Labels live in `KIND_LABEL`.
- A project can carry a `flow` (Mermaid source) drawn under its steps. Keep charts `flowchart TD` so they fit a phone.
- The logo mark (`atoms/LogoMark`) is drawn with the same kit, camera and materials as the hero machine and sits in the footer (`data-logo-mark`). The header logo is the same LogoMark beside "Shendy." set in Press Start 2P (`font-pixel`, loaded through `next/font` for this wordmark only, 16 px so the pixels stay crisp), both on the header's middle line. The tab icons in `src/app/` (`npm run icons`) are rendered from the footer mark: rerun it after changing the mark or the palette. `opengraph-image.tsx` embeds `icon.svg` and repeats the palette as literals (Satori), so update those too.
- The CV lives at `public/assets/CV_Shendy Putra Perdana Yohansah.pdf` (no date in the name); replace the file in place.

---

## Styling and motion

- Warm light palette on white paper with a faint dot grid (`--grid-dot`, `--grid-step` on `body`; sections with `bg-band` are solid lavender-mist bands over it). Base colours on `:root` in `globals.css` (`paper` = white, `ink`, `muted`, `sky`, `sun`, `tomato`, `violet`, `teal`, `rose`, `cream` for the machine only, `band` for alternating sections), semantic tokens on top (`background`, `surface`, `foreground`, `muted-foreground`, `line` for hairlines, `accent` = tomato for links and kickers, `done`), all exposed through `@theme inline`. Sky, sun and cream are fills only, never text; text keeps 4.5:1 (also on the band). Project `kind` colours: product violet, engineering teal, side rose. Utilities: `container-page`, `head` (Bricolage headline), `kicker` (small tracked tomato label), `bubble` (circle; `--fill` 0 to 1 grows the dot).
- Type: Bricolage Grotesque for headlines (`font-display`, via `head`), Archivo for body, Press Start 2P for the header wordmark only (`font-pixel`). Rounded corners on cards and frames. The hero title has no marker or underline stroke.
- Icon-only controls use `IconLink`: it needs a `label` (accessible name and tooltip) and an `align` that keeps the tooltip inside the viewport. Every icon button is a 3D press button (`.press` + `.press-face` in globals.css): a coloured face on a darker rim that lifts on hover, sinks on press and stays down for the current page. Pick the colour with `tone` (tomato default, violet, teal, rose, sun, `white` (the email button: white face, ink icon, grey rim), and the brand colours `linkedin` and `github`, tokens `--linkedin`/`--github`, for those two buttons only; GitHub's rim is grey so the black face keeps its depth). Every `.press` shows the pointer cursor; nav: work violet, Experience teal, Notes rose, CV tomato, menu sun. The header nav stays icon-only at every width (Shenks prefers it to labelled pills); below `sm` its links and the CV sit in a menu, each name beside its coloured press button. The header (`AutoHideHeader`) slides away while scrolling down and returns on the first scroll up or on keyboard focus; there is no `scroll-padding-top`, because sections pad more than the header is tall. A `.press` is positioned by a wrapper, never by its own `absolute` class (the unlayered rule wins). `.press` sets `position`, so a fixed one (BackToTop) sets it in its own class.
- Motion: every GSAP call lives in a client leaf and goes through `withMotion` (`lib/gsap.ts`), so reduced motion gets final states. No GSAP pins: a scroll scene is a tall track with a CSS-sticky stage (`motion-safe:` classes, so reduced motion gets the plain layout), as in `ToolSwitch`. Animate transform, opacity, font-stretch and custom properties only. Hovers and tooltips stay CSS.
- Sound: `organisms/MusicToggle` (rose press button, bottom left, in the layout) plays an original chiptune loop through Web Audio (`lib/sound.ts`): no audio file, nothing licensed. While it plays, the machine's red button gives a blip on press and a ding when the run is done (`cue`); every other control stays silent. On by default: browsers block audible autoplay, so play starts at the visitor's first interaction (click, tap, or key) and the tooltip says to press the button to stop; pauses while the tab is hidden, keeps playing across pages, stays pressed (`aria-pressed`) while on. Never use music from a game or any other copyrighted source.
- The one live 3D moment is the globe in About: opt-in (a poster until clicked, with a loading pill until the first frame), three.js and its textures load only then, it renders only while on screen, and it stops spinning under reduced motion. Any new 3D follows the same rules and must keep Lighthouse mobile ≥ 90.
- The hero H1 is static server HTML (LCP). `HeroTitle` only lifts its letters after hydration. The spec machine (`organisms/spec-machine`) is one client component on purpose: its path data is rendered once into HTML instead of twice (HTML + RSC payload). At rest it shows the final frame and never runs by itself: a run starts only when the red button is pressed (click, Enter or Space). Its idle loop (the gears) starts only after the page has loaded, runs only on screen, and never under reduced motion. Nothing sits under it: the link to the workflow note lives in the hero's intro paragraph. On large screens the drawing spills its own empty margin so the drawn machine sits on the container edge: measure with `getBoundingClientRect` before changing the hero layout. Every colour in it comes from the palette through material classes (`m-tomato`, `m-sun` ...) in `lib/iso/iso.css`; its counts come from `content/breakdown.ts`. How I work lives in the hero: every `data-part` opens a callout (`Callout.tsx`) whose text and anchor come from `parts.ts`; the part's aria-label carries the same text. Never draw the machine a second time.

---

## Branching & PR conventions

- **Default branch:** `development` (Vercel deploys production from it).
- **Feature branches:** `feat/<short-kebab-description>`. One PR per branch back to `development`.
- **Commit prefix:** `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `style:`. Imperative present tense.
- **PRs:** title under 70 chars; body has a short Summary + Test plan checklist.
- **Never** commit, push, or open a PR without the user explicitly asking.
- **Never** force-push to `development` or `main`.

---

## Hard rules — do these and don't ask

1. **Use the dedicated tools.** `Read` not `cat`, `Edit` not `sed`, `Glob` not `find`, `Grep` not `grep`.
2. **Server Components by default.** `"use client"` only for hooks, browser APIs or event handlers, in the smallest leaf.
3. **The CV is the source of truth.** Titles, dates and numbers in `src/content/` match the PDF in `public/assets/` word for word. Update both together.
4. **Images are WebP and `next/image`.** Screenshots in `src/content/projects.ts` carry their real width and height; a test checks them.
5. **Atomic layering.** A molecule imports atoms only; an organism imports anything below it; a section lays out one home-page region; a template lays out a whole page. Never import sideways.
6. **Light-only palette.** Colours are tokens on `:root` in `globals.css`; never hardcode a hex in a component.
7. **Internal work stays masked.** EngaugeMetrics (Daya Dimensi Indonesia) may show prototype screens with sample data only. Never show production screens, client or colleague names, repo or ticket names, plan tiers, endpoint or table names, or spec text. The freelance client is never named or described (no name, platform, company or field) in site copy, docs or tests. The one exception is the CV PDF itself, which may name it (Shenks's call, 2026-12-07: the PDF is not indexed by search engines); do not flag the PDF for it.
8. **Heavy code loads on demand.** three.js, mermaid and anything like them are imported dynamically inside a client leaf, never on the first paint.
9. **No commented-out code in commits.** Delete it; git history remembers.

---

## Where to look first

| If you're touching… | Read first                                                    |
| ------------------- | ------------------------------------------------------------- |
| Copy or numbers     | `apps/web/src/content/*` and the CV PDF                       |
| Visual / layout     | `apps/web/src/app/globals.css` + `components/sections/home/*` |
| How I work          | `components/organisms/spec-machine/parts.ts` + `Callout.tsx` + `content/breakdown.ts` |
| The globe           | `components/organisms/Globe.tsx` + `lib/globe.ts`             |
| A case study        | `components/templates/CaseStudy.tsx` + `content/projects.ts`  |
| Design direction    | `docs/superpowers/specs/2026-12-07-playful-revamp-design.md`  |

---

## When in doubt

- Ask the user before destructive operations (deleting files, force-pushing, changing CI).
- Prefer one focused PR over a sprawling one.
- Surface trade-offs explicitly; Shenks values the "why" behind a choice.
