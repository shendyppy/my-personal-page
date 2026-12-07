---
name: add-section
description: Add a brand-new page section (Hero variant, Testimonials, Blog teaser, etc.) wired into the landing page with proper atomic decomposition and CSS-only motion. Use when Shenks asks to add a new visible block to the landing page.
---

# Adding a new landing-page section

## Decision tree

- **New copy or data?** → add typed data to `src/content/site.ts` (or a new file in `src/content/` if it is large) and import it in the section. There is no database: content ships with a deploy.
- **Reuses existing data?** → just add the component and import the existing export from `src/content/`.
- **Restates the CV (titles, dates, numbers)?** → it must match the CV word for word; see the `update-cv` skill.

## Component layout

```
src/components/sections/home/<Name>.tsx         ← the section (server component)
src/components/molecules/<Name>Card.tsx         ← if the section has repeated cards
src/components/atoms/<Name>Badge.tsx            ← any reusable primitive that doesn't fit existing atoms
```

Skeleton (server component, no hooks):

```tsx
import { SectionHead } from "@/components/atoms/SectionHead";
import { ITEMS } from "@/content/site";

export const NewSection = () => (
  <section id="<x>" className="container-page py-20">
    <SectionHead kicker="Kicker" title="Heading." />
    <ul className="grid gap-6 md:grid-cols-2">
      {ITEMS.map((item) => (
        <li key={item.name} className="card lift p-6">
          {item.name}
        </li>
      ))}
    </ul>
  </section>
);
```

See `Experience.tsx` for a full example.

## Wire-up checklist

1. Add the section to `app/page.tsx` (between existing sections).
2. Give it an `id` and, if it should be reachable from the header, add a link to `NAV` in `components/organisms/SiteHeader.tsx`.
3. Run `npm run dev` and check 1440x900, 390x844 and 360x640 for no horizontal overflow.
4. Run `npm run lint && npx tsc --noEmit && npm test`.

## Animation conventions to respect

- **CSS only.** Hover lifts use `lift` / `--ease-spring`, fades use `--ease-out`. Decorative loops (squiggle, wave, tile pop) are keyframes in `globals.css`. No animation libraries.
- **Never hide copy behind motion.** Content must be legible without any animation running.
- **Respect reduced motion:** any new keyframe or transition must be covered by the reduced-motion block at the end of `globals.css`.
- **Colours come from tokens** on `:root` — never hardcode hex in the component.
