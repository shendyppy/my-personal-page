---
name: update-cv
description: Replace the downloadable CV PDF with a fresh version, then bring the copy in src/content/ in line with it. Use when Shenks drops a new CV file or says "update my CV".
---

# Update the downloadable CV

The CV is a **single canonical PDF** at `apps/web/public/assets/CV_Shendy Putra Perdana Yohansah.pdf` — no date suffix, no "Latest" tag. `CV_PATH` in `src/content/site.ts` points at it, and the header and About section link to that constant. The downloaded file name follows the path's basename, so keeping the on-disk filename clean is what gives the visitor a clean download name.

**The CV is the source of truth.** Titles, dates, employers and numbers in `src/content/` must match it word for word. There is no database: content changes ship with a deploy.

## Steps

1. **Replace the PDF in place** at `apps/web/public/assets/CV_Shendy Putra Perdana Yohansah.pdf`. Overwrite the existing file. Do NOT append a date or version tag to the filename.
2. **Delete any other `CV_*.pdf`** in `public/assets/` — there should only ever be ONE current CV file.
3. **Compare the CV against the content.** Read the new PDF, then check it against:
   - `src/content/site.ts` — `stats`, `EXPERIENCE` (titles, companies, dates, bullets), `TOOLBOX`, and any other copy that restates the CV.
   - `src/content/projects.ts` — project names, roles, dates and the numbers quoted in each case study.
4. **Update the copy** wherever the two differ. Change the content, never the CV, to resolve a mismatch. Hero and About text that quotes years of experience or counts must change too.
5. **Run the tests:**
   ```bash
   npm test
   ```
   `src/content/content.test.ts` catches broken screenshot dimensions and malformed entries.
6. **Verify** with `npm run dev`: click "Get my CV" in the header. The saved file should be named `CV_Shendy Putra Perdana Yohansah.pdf`, and the page copy should read the same as the PDF.

## Caveats

- The filename includes spaces — keep the quoting consistent in `CV_PATH` and any direct references.
- Don't commit screen recordings or alternate CV variants to `public/` — keep it lean (one canonical PDF).
- If you ever need to version CVs for your own records, keep those copies outside the repo — the public asset stays canonical.
