---
name: pr-review
description: Guide for reviewing pull requests in this repo — code quality, visual fidelity, architecture compliance, and testing. Invoke when reviewing a PR, preparing a self-review before pushing, or helping the user write PR descriptions.
---

# PR review standards

Use this skill when reviewing code changes (yours or someone else's), writing PR descriptions, or doing a self-review before pushing.

## PR title

Same format as a commit message — `<type>(<scope>): <subject>`. If the PR contains multiple commits, the title summarizes the overall intent. Max ~70 chars.

```
feat(hero): add squiggle underline and waving emoji
fix(projects): correct case-study banner dimensions
```

## PR description

Use this template:

```markdown
## Summary

One or two sentences describing what this PR does and why.

## Changes

- Bullet list of notable changes, grouped by area if needed
- Focus on the "what" and "why", not line-by-line diffs

## Test plan

- [ ] `npm run lint && npx tsc --noEmit && npm test && npm run build` passes
- [ ] Checked 1440x900, 390x844 and 360x640 for no horizontal overflow
- [ ] (if applicable) Content checked against the CV
- [ ] (if applicable) Tested reduced-motion
```

## Review checklist

When reviewing a PR (or self-reviewing), check each of these areas:

### Architecture & conventions

- [ ] Atomic design boundaries respected — no sideways imports
- [ ] Server Components by default — `"use client"` only where truly needed
- [ ] No `useEffect + fetch` — content is typed data imported from `src/content/`
- [ ] Content matches the CV word for word (titles, dates, numbers in `src/content/`); screenshot width/height are real
- [ ] No commented-out code in the diff

### Visual & UX

- [ ] Responsive at all breakpoints — mobile / sm / md / lg / xl
- [ ] No horizontal overflow or clipped decorations
- [ ] Motion is CSS only and uses the shared tokens (`--ease-spring`, `--ease-out`) and keyframes
- [ ] Reduced motion honoured — new motion is covered by the reduced-motion block at the end of `globals.css`

### Code quality

- [ ] No magic numbers, no hardcoded hex — values lifted to tokens or constants
- [ ] No dead imports, unused variables, or orphaned files
- [ ] Naming is descriptive — component names match what they render
- [ ] Props are typed — no `any`, no implicit typing where explicit is clearer

### Performance

- [ ] No new heavy dependency for something CSS or a few lines can do
- [ ] Images use `next/image` with WebP format
- [ ] No unnecessary re-renders (stable callbacks, proper deps arrays)

### Testing (when applicable)

- [ ] Unit tests cover new utility functions or hooks
- [ ] E2E smoke tests cover critical user flows
- [ ] Test commands documented in the PR description

## Review tone

- Be direct but constructive — explain _why_ something should change
- Distinguish between blocking issues and suggestions (use "nit:" prefix for non-blocking)
- Praise good patterns worth preserving — it reinforces the codebase style
- If a change is good but could be better, say so explicitly: "This works, but consider X for Y reason"

## Testing guidance

Unit tests run with `npm test`. E2E is optional — add Playwright only for a flow worth guarding.

### Unit tests (Vitest)

Good candidates:
- Utility functions (`lib/utils.ts`)
- Custom hooks (`hooks/useWibClock.ts`)
- Content invariants (`src/content/content.test.ts`) and data transformations
- Type guards and validators

### E2E tests (Playwright, optional)

Good candidates:
- Navigation flows (click nav link → scrolls to section)
- Responsive behavior (resize → layout changes correctly)
- The Breakdown toy (steps advance, nothing needed to read the page)

### Test file conventions

Unit tests are co-located with the code as `src/**/*.test.{ts,tsx}`. If Playwright specs are added, keep them in `apps/web/e2e/`.
