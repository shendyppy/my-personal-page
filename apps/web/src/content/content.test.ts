import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";

import { STEPS } from "./breakdown";
import { PROJECTS } from "./projects";
import { CV_PATH } from "./site";

const publicFile = (src: string) => path.join(import.meta.dirname, "../../public", src);

describe("content", () => {
  it("gives every project a unique slug", () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("points every screenshot at a real file with its real size", async () => {
    for (const shot of PROJECTS.flatMap((p) => p.shots)) {
      const { width, height } = await sharp(publicFile(shot.src)).metadata();
      expect({ src: shot.src, width, height }).toEqual({ src: shot.src, width: shot.width, height: shot.height });
    }
  });

  it("ships the CV it links to", () => {
    expect(existsSync(publicFile(CV_PATH))).toBe(true);
  });

  it("gives every project a contribution focus, highlights, and valid breakdown counts", () => {
    for (const project of PROJECTS) {
      expect(project.focus.trim().length).toBeGreaterThan(0);
      expect(project.highlights.length).toBeGreaterThan(0);
      for (const h of project.highlights) {
        expect(h.label.trim().length).toBeGreaterThan(0);
        expect(h.detail.trim().length).toBeGreaterThan(0);
      }
    }
    for (const step of STEPS) {
      expect(step.count).toBeGreaterThan(0);
    }
  });
});
