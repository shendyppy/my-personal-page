import { describe, expect, it } from "vitest";

import { STEPS } from "@/content/breakdown";

import { PARTS } from "./parts";

describe("machine parts", () => {
  it("tells every breakdown step at one part, and points inside the drawing", () => {
    const titles = Object.values(PARTS).map((p) => p.title);
    for (const s of STEPS) expect(titles).toContain(s.title);
    for (const { at } of Object.values(PARTS)) {
      expect(at[0]).toBeGreaterThan(0);
      expect(at[0]).toBeLessThan(100);
      expect(at[1]).toBeGreaterThan(0);
      expect(at[1]).toBeLessThan(100);
    }
  });
});
