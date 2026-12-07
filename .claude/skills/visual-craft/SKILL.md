---
name: visual-craft
description: Shenks's craft standards for ANY UI/visual/styling/animation work in this repo — precision, aesthetics-first, responsiveness, playful-not-heavy motion, proportion over symmetry, clean code. Invoke before building or restyling any component, section, or animation, and when reviewing visual work.
---

# Visual craft standards

Shenks is an explorative developer with strong UI/UX instincts. Every visual change in this repo is judged against these principles — treat them as acceptance criteria, not suggestions.

## 1. Precision coding

- Pixel values, easing curves, and durations are chosen deliberately — no copy-pasted magic numbers. If a value is shared (radius, gap, duration), lift it to a token (`globals.css` theme vars, `constants/`).
- Spacing follows the existing 4px grid (`gap-2/4/6/8`); don't introduce odd one-off values without reason.
- Match existing motion vocabulary: `--ease-spring` for hover lifts, `--ease-out` for fades, and the existing keyframes (squiggle, wave, tile pop). One section = one consistent easing family.

## 2. Aesthetics first

- A change that works but looks flat is not done. Ask: does it have depth (shadow, the `card` / `lift` utilities), rhythm (spacing, stagger), and a focal point?
- Color identity per kind: violet = product, teal = engineering, plum = side. Reuse these tints and the marker yellow, don't invent new palettes per component.
- **Light-only warm palette:** paper `#fbf7f0`, ink, tomato accent. Every colour comes from the tokens on `:root` in `globals.css` (exposed through `@theme inline`) — never hardcode hex in a component; add a token first. Hairlines use `--border`.

## 3. Proportion over symmetry

- Prefer balanced asymmetry: 55/45 or 60/40 splits, golden-ratio-ish column weights — not rigid 50/50 grids.
- Visual weight (a screenshot, a photo) earns the larger share; text gets breathing room. Centering everything is the boring default — offset focal elements deliberately.
- Whitespace is part of the proportion: don't crowd edges; content never touches viewport edges (use the `container-page` utility).

## 4. Responsiveness is non-negotiable

- Design mobile-first, then enhance: every new layout needs explicit answers for base / `sm` / `lg` at minimum.
- Decoration is progressive enhancement — simplified or dropped on small screens, never just squeezed.
- Verify no horizontal overflow at 1440x900, 390x844 and 360x640, and no clipped/cut-off absolutely-positioned decor — decorations must be contained (`overflow-hidden` on the section *and* sane transform ranges).

## 5. Playful, not heavy

- At most **one interactive toy per page** (the Breakdown on the home page is it). Everything else is static and fast.
- Motion is **CSS only** — transitions for hover, keyframes for loops. No animation libraries, no canvases.
- Playful details are welcome: squiggles, sticky notes, springy lifts (`lift` + `--ease-spring`), a waving emoji. They add personality; they never carry meaning on their own.
- Never block reading: nothing hides copy behind an animation, nothing waits for scroll to become legible. The reduced-motion block at the end of `globals.css` disables all of it, so anything new that moves must be covered there.

## 6. Clean code

- Atomic design boundaries hold: atoms → molecules → organisms → sections/templates. No 300-line section files; extract molecules.
- Delete what you replace — no commented-out blocks, no orphaned exports/assets left behind.
- Server Components by default; `"use client"` only for the smallest interactive leaf (like `Breakdown`).

## Review checklist (run mentally before declaring done)

1. Looks intentional, and uses palette tokens only (no hardcoded hex)?
2. Mobile, tablet, desktop all resolved (not just "doesn't crash")?
3. Any decor clipped, overflowing, or colliding with siblings?
4. Motion is CSS only, uses `--ease-spring` / `--ease-out`, and is disabled by the reduced-motion block?
5. Could a reviewer find a magic number that has no reason? Lift it.
6. Did the change leave dead code behind?
