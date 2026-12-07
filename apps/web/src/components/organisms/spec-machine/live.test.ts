import { describe, expect, it } from "vitest";

import { END, fractions } from "./live";
import { OUTPUTS } from "./view";

describe("spec machine run", () => {
  it("starts empty and ends with every tray full, so the counters land on the CV numbers", () => {
    expect(fractions(0)).toEqual([0, 0, 0]);
    expect(fractions(END)).toEqual([1, 1, 1]);
    expect(OUTPUTS.map((o) => o.count)).toEqual([15, 300, 121]);
  });
});
