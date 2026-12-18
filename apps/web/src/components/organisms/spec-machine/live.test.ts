import { describe, expect, it } from "vitest";

import { beltCardAt, END, fractions, pusherAt, TIMES } from "./live";
import { CARD, OUTPUTS, PUSH_X } from "./view";

describe("spec machine run", () => {
  it("starts empty and ends with every tray full, so the stacks match their target proportions", () => {
    expect(fractions(0)).toEqual([0, 0, 0]);
    expect(fractions(END)).toEqual([1, 1, 1]);
    expect(OUTPUTS.map((o) => o.count)).toEqual([15, 300, 121]);
  });

  it("never lets a card riding the belt collide with an extended pusher", () => {
    for (let t = 0; t <= END; t += 0.01) {
      for (let k = 0; k < TIMES.length; k++) {
        const card = beltCardAt(k, t);
        if (!card || card.dy > 0) continue; // only check cards still riding along the belt lane
        const cardX = PUSH_X[0] + card.dx;
        for (let i = 0; i < PUSH_X.length; i++) {
          if (i === TIMES[k].tray) continue;
          const extended = pusherAt(i, t) > 0.5;
          const overlapsX = Math.abs(cardX - PUSH_X[i]) < CARD.w;
          expect(extended && overlapsX).toBe(false);
        }
      }
    }
  });
});
